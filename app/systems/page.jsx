"use client";

import { useEffect } from "react";

export default function SystemsPage() {
  useEffect(() => {
    const video = document.getElementById("physicsVideo");
    const overlayCanvas = document.getElementById("trackingOverlay");
    const avatarCanvas = document.getElementById("physicsAvatarCanvas");
    const toggleOverlayBtn = document.getElementById("toggleOverlayBtn");
    const togglePlayBtn = document.getElementById("togglePlayBtn");
    const tfFrame = document.getElementById("tfFrame");
    const tfTime = document.getElementById("tfTime");
    const tfRWrist = document.getElementById("tfRWrist");
    const tfRIndex = document.getElementById("tfRIndex");
    const tfLWrist = document.getElementById("tfLWrist");
    const tfProgress = document.getElementById("tfProgress");

    if (!video || !overlayCanvas || !avatarCanvas) return;
    video.muted = true;
    video.play().catch(() => {});
    const oCtx = overlayCanvas.getContext("2d");
    const aCtx = avatarCanvas.getContext("2d");

    let showOverlay = true;
    let trackingData = null;
    let rafId = 0;
    let cancelled = false;

    const FINGER_CHAINS = [
      [0, 1, 2, 3, 4],
      [0, 5, 6, 7, 8],
      [0, 9, 10, 11, 12],
      [0, 13, 14, 15, 16],
      [0, 17, 18, 19, 20],
    ];

    const FINGER_SPECS = [
      { idx: [0, 1, 2, 3, 4], widths: [5.5, 4.7, 3.8, 3.2] },
      { idx: [0, 5, 6, 7, 8], widths: [4.9, 4.2, 3.5, 2.9] },
      { idx: [0, 9, 10, 11, 12], widths: [4.9, 4.2, 3.5, 2.9] },
      { idx: [0, 13, 14, 15, 16], widths: [4.6, 3.9, 3.3, 2.7] },
      { idx: [0, 17, 18, 19, 20], widths: [4.1, 3.5, 3.0, 2.5] },
    ];

    const onToggleOverlay = () => {
      showOverlay = !showOverlay;
      toggleOverlayBtn.textContent = showOverlay ? "Tracking Overlay: ON" : "Tracking Overlay: OFF";
    };

    const onTogglePlay = () => {
      if (video.paused) {
        video.play();
        togglePlayBtn.textContent = "Pause";
      } else {
        video.pause();
        togglePlayBtn.textContent = "Play";
      }
    };

    toggleOverlayBtn?.addEventListener("click", onToggleOverlay);
    togglePlayBtn?.addEventListener("click", onTogglePlay);

    function drawTrackingOverlay(rawFrame) {
      const w = overlayCanvas.width;
      const h = overlayCanvas.height;
      oCtx.clearRect(0, 0, w, h);
      if (!showOverlay || !rawFrame) return;

      const pt = (p) => [p[0] * w, p[1] * h];
      const pose = rawFrame.pose;

      oCtx.strokeStyle = "rgba(250, 248, 245, 0.85)";
      oCtx.lineWidth = 2.4;
      oCtx.lineCap = "round";
      const pairs = [
        [pose.r_shoulder, pose.l_shoulder],
        [pose.r_shoulder, pose.r_elbow],
        [pose.r_elbow, pose.r_wrist],
        [pose.l_shoulder, pose.l_elbow],
        [pose.l_elbow, pose.l_wrist],
      ];
      pairs.forEach(([a, b]) => {
        const pA = pt(a), pB = pt(b);
        oCtx.beginPath();
        oCtx.moveTo(pA[0], pA[1]);
        oCtx.lineTo(pB[0], pB[1]);
        oCtx.stroke();
      });

      [rawFrame.r_hand, rawFrame.l_hand].forEach((hand) => {
        if (!hand) return;
        oCtx.strokeStyle = "#EF4444";
        oCtx.lineWidth = 2.2;
        for (const chain of FINGER_CHAINS) {
          oCtx.beginPath();
          chain.forEach((idx, k) => {
            const [x, y] = pt(hand[idx]);
            if (k === 0) oCtx.moveTo(x, y);
            else oCtx.lineTo(x, y);
          });
          oCtx.stroke();
        }
        hand.forEach((p, idx) => {
          const [x, y] = pt(p);
          oCtx.fillStyle = idx === 0 ? "#FAF8F5" : "#FCA5A5";
          oCtx.strokeStyle = "#1C1917";
          oCtx.lineWidth = 1;
          oCtx.beginPath();
          oCtx.arc(x, y, idx % 4 === 0 && idx > 0 ? 3.5 : 2.3, 0, Math.PI * 2);
          oCtx.fill();
          oCtx.stroke();
        });
      });
    }

    function drawAvatar(avFrame, nowSec) {
      const w = avatarCanvas.width;
      const h = avatarCanvas.height;
      aCtx.clearRect(0, 0, w, h);
      if (!avFrame) return;

      const COAL = "#1C1917";
      const IVORY = "#FAF8F5";
      const PALM_FILL = "#EFEAE0";

      const size = Math.min(w, h) * 0.96;
      const ox = (w - size) / 2;
      const oy = (h - size) / 2 + 8;
      const pt = (p) => [ox + p[0] * size, oy + p[1] * size];

      const { pose, r_hand, l_hand } = avFrame;
      const [hx, hy] = pt(pose.head);
      const rs = pt(pose.r_shoulder), ls = pt(pose.l_shoulder);
      const re = pt(pose.r_elbow), le = pt(pose.l_elbow);
      const rw = pt(pose.r_wrist), lw = pt(pose.l_wrist);
      const midS = [(rs[0] + ls[0]) / 2, (rs[1] + ls[1]) / 2];
      const blink = Math.sin(nowSec * 0.9) > 0.97 ? 0.15 : 1;

      aCtx.strokeStyle = COAL;
      aCtx.lineCap = "round";
      aCtx.lineJoin = "round";

      aCtx.fillStyle = IVORY;
      aCtx.lineWidth = 2.4;
      aCtx.beginPath();
      aCtx.moveTo(rs[0], rs[1]);
      aCtx.lineTo(ls[0], ls[1]);
      aCtx.lineTo(midS[0] + size * 0.10, oy + size * 0.94);
      aCtx.lineTo(midS[0] - size * 0.10, oy + size * 0.94);
      aCtx.closePath();
      aCtx.fill();
      aCtx.stroke();

      aCtx.beginPath();
      aCtx.moveTo(hx - 10, hy + 28); aCtx.lineTo(midS[0] - 12, midS[1]);
      aCtx.moveTo(hx + 10, hy + 28); aCtx.lineTo(midS[0] + 12, midS[1]);
      aCtx.stroke();

      aCtx.fillStyle = IVORY;
      aCtx.beginPath();
      aCtx.ellipse(hx, hy, size * 0.08, size * 0.105, 0, 0, Math.PI * 2);
      aCtx.fill();
      aCtx.stroke();

      aCtx.lineWidth = 1.8;
      aCtx.beginPath();
      aCtx.moveTo(hx - 16, hy - 9); aCtx.quadraticCurveTo(hx - 9, hy - 12, hx - 3, hy - 9);
      aCtx.moveTo(hx + 3, hy - 9); aCtx.quadraticCurveTo(hx + 9, hy - 12, hx + 16, hy - 9);
      aCtx.stroke();

      aCtx.fillStyle = COAL;
      aCtx.beginPath();
      aCtx.ellipse(hx - 10, hy - 2, 2.4, 2.8 * blink, 0, 0, Math.PI * 2);
      aCtx.ellipse(hx + 10, hy - 2, 2.4, 2.8 * blink, 0, 0, Math.PI * 2);
      aCtx.fill();

      aCtx.lineWidth = 1.8;
      aCtx.beginPath();
      aCtx.moveTo(hx - 7, hy + 16); aCtx.quadraticCurveTo(hx, hy + 19, hx + 7, hy + 16);
      aCtx.stroke();

      function drawSeg(p0, p1, w0, w1) {
        const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
        const ln = Math.hypot(dx, dy) || 1;
        const nx = -dy / ln, ny = dx / ln;
        aCtx.fillStyle = IVORY;
        aCtx.strokeStyle = COAL;
        aCtx.lineWidth = 2.0;
        aCtx.beginPath();
        aCtx.moveTo(p0[0] + nx * w0, p0[1] + ny * w0);
        aCtx.lineTo(p1[0] + nx * w1, p1[1] + ny * w1);
        aCtx.lineTo(p1[0] - nx * w1, p1[1] - ny * w1);
        aCtx.lineTo(p0[0] - nx * w0, p0[1] - ny * w0);
        aCtx.closePath();
        aCtx.fill();
        aCtx.stroke();
      }
      drawSeg(rs, re, 7.5, 6.0); drawSeg(re, rw, 6.0, 4.4);
      drawSeg(ls, le, 7.5, 6.0); drawSeg(le, lw, 6.0, 4.4);

      [re, le].forEach((j) => {
        aCtx.fillStyle = IVORY; aCtx.strokeStyle = COAL; aCtx.lineWidth = 2.0;
        aCtx.beginPath(); aCtx.arc(j[0], j[1], 4.8, 0, Math.PI * 2); aCtx.fill(); aCtx.stroke();
      });

      [r_hand, l_hand].forEach((handPts) => {
        const palmLoop = [0, 1, 2, 5, 9, 13, 17];
        aCtx.fillStyle = PALM_FILL; aCtx.strokeStyle = COAL; aCtx.lineWidth = 1.8;
        aCtx.beginPath();
        palmLoop.forEach((idx, k) => {
          const [x, y] = pt(handPts[idx]);
          if (k === 0) aCtx.moveTo(x, y); else aCtx.lineTo(x, y);
        });
        aCtx.closePath(); aCtx.fill(); aCtx.stroke();

        for (const f of FINGER_SPECS) {
          for (let k = 1; k < f.idx.length - 1; k++) {
            const pA = pt(handPts[f.idx[k]]), pB = pt(handPts[f.idx[k + 1]]);
            aCtx.strokeStyle = COAL; aCtx.lineWidth = f.widths[k] + 2.0;
            aCtx.beginPath(); aCtx.moveTo(pA[0], pA[1]); aCtx.lineTo(pB[0], pB[1]); aCtx.stroke();
            aCtx.strokeStyle = IVORY; aCtx.lineWidth = f.widths[k] - 0.5;
            aCtx.beginPath(); aCtx.moveTo(pA[0], pA[1]); aCtx.lineTo(pB[0], pB[1]); aCtx.stroke();
          }
          const tip = pt(handPts[f.idx[4]]);
          aCtx.fillStyle = COAL;
          aCtx.beginPath(); aCtx.arc(tip[0], tip[1], 1.7, 0, Math.PI * 2); aCtx.fill();
        }
      });
    }

    fetch("/assets/physics-tracking.json")
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        trackingData = data;
        function tick(nowMs) {
          if (cancelled) return;
          if (trackingData && trackingData.frame_count > 0) {
            const dur = trackingData.duration_s || 3.76;
            const t = (video.currentTime || 0) % dur;
            const idx = Math.min(
              trackingData.frame_count - 1,
              Math.max(0, Math.floor((t / dur) * trackingData.frame_count))
            );
            const rawF = trackingData.raw[idx];
            const avF = trackingData.avatar[idx];

            drawTrackingOverlay(rawF);
            drawAvatar(avF, nowMs / 1000);

            if (tfFrame) tfFrame.textContent = `${idx + 1} / ${trackingData.frame_count}`;
            if (tfTime) tfTime.textContent = `${t.toFixed(2)}s`;
            if (tfRWrist) tfRWrist.textContent = `[${rawF.pose.r_wrist[0].toFixed(2)}, ${rawF.pose.r_wrist[1].toFixed(2)}]`;
            if (tfRIndex) tfRIndex.textContent = `[${rawF.r_hand[8][0].toFixed(2)}, ${rawF.r_hand[8][1].toFixed(2)}]`;
            if (tfLWrist) tfLWrist.textContent = `[${rawF.pose.l_wrist[0].toFixed(2)}, ${rawF.pose.l_wrist[1].toFixed(2)}]`;
            if (tfProgress) tfProgress.style.width = `${((idx + 1) / trackingData.frame_count) * 100}%`;
          }
          rafId = requestAnimationFrame(tick);
        }
        rafId = requestAnimationFrame(tick);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      toggleOverlayBtn?.removeEventListener("click", onToggleOverlay);
      togglePlayBtn?.removeEventListener("click", onTogglePlay);
    };
  }, []);

  return (
<main className="container-wide">
    <div className="readme-shell">
      
      <aside className="readme-toc">
        <div className="readme-toc-title">On This Page</div>
        <a href="#flow">1. Information Flow Graph</a>
        <a href="#physics-lab">2. Physics: Human → Avatar</a>
        <a href="#latency">3. Latency Budget &amp; Graph</a>
        <a href="#cache-protocol">4. Motion Cache &amp; Protocol</a>
        <a href="#scaling">5. Scaling Topology</a>
      </aside>

      
      <article className="readme-doc">
        <div className="readme-filebar">
          <span><strong>ishara</strong> / docs / <strong>systems-design.md</strong></span>
          <span>Updated for BUCC Aethermind Hackathon</span>
        </div>

        <div className="readme-badges">
          <span className="readme-badge"><span className="k">pipeline</span><span className="v red">Audio → Gloss (No
              ASR)</span></span>
          <span className="readme-badge"><span className="k">p95 latency</span><span className="v">~331 ms</span></span>
          <span className="readme-badge"><span className="k">audio</span><span className="v">16 kHz PCM</span></span>
          <span className="readme-badge"><span className="k">rig</span><span className="v">60 fps · 21-pt Hands</span></span>
          <span className="readme-badge"><span className="k">tier-1 cache</span><span className="v">&lt; 0.05 ms</span></span>
        </div>

        <h1>Ishara Systems Design &amp; Architecture</h1>
        <p className="readme-lead">
          Instead of chaining slow <code>ASR → Text → Machine Translation</code> (which loses speaker prosody and
          mangles STEM terms), Ishara streams raw 16 kHz PCM audio directly to <strong>Gemini 3.8 Live</strong> for
          structured ASL Gloss + Non-Manual Marker generation, then renders co-articulated 21-point hand skeletons at 60
          fps.
        </p>

        <blockquote className="readme-blockquote">
          <strong>Design Principle:</strong> Audio goes straight to sign commands. Every new sign language requires a
          new sign library and grammar rules—never a rebuilt product.
        </blockquote>

        
        <section id="flow" className="readme-section" style={{marginTop: "0", paddingTop: "24px"}}>
          <h2><span className="hash">##</span> 1. End-to-End Information Flow</h2>
          <p>
            Signal paths from live audio capture and human WLASL reference clips through Gemini 3.8 Live inference,
            3-tier motion lookup, and the 60 fps browser rig.
          </p>

          <div className="graph-card">
            <svg viewBox="0 0 880 300" width="100%" xmlns="http://www.w3.org/2000/svg" role="img"
              aria-label="End-to-end information flow diagram">
              <defs>
                <marker id="arrowCoal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6"
                  orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
                </marker>
                <marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6"
                  orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
                </marker>
              </defs>

              
              <rect x="14" y="40" width="150" height="86" rx="12" fill="#FAF8F5" stroke="#DFD8CA" strokeWidth="1.5" />
              <text x="26" y="64" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="700"
                fill="#B91C1C">01 · INGEST</text>
              <text x="26" y="85" fontFamily="Inter, sans-serif" fontSize="14.5" fontWeight="700" fill="#1C1917">16
                kHz PCM</text>
              <text x="26" y="105" fontFamily="Inter, sans-serif" fontSize="12.5" fill="#57534E">+ 1s Lookahead</text>

              
              <line x1="164" y1="83" x2="204" y2="83" stroke="#1C1917" strokeWidth="2" className="flow-pulse"
                marker-end="url(#arrowCoal)" />

              
              <rect x="208" y="40" width="146" height="86" rx="12" fill="#FAF8F5" stroke="#DFD8CA" strokeWidth="1.5" />
              <text x="220" y="64" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="700"
                fill="#B91C1C">02 · GATEWAY</text>
              <text x="220" y="85" fontFamily="Inter, sans-serif" fontSize="14.5" fontWeight="700" fill="#1C1917">WSS
                Pods</text>
              <text x="220" y="105" fontFamily="Inter, sans-serif" fontSize="12.5" fill="#57534E">Stateless
                Node.js</text>

              
              <line x1="354" y1="83" x2="394" y2="83" stroke="#B91C1C" strokeWidth="2.2" className="flow-pulse"
                marker-end="url(#arrowRed)" />

              
              <rect x="398" y="32" width="176" height="102" rx="14" fill="#1C1917" />
              <text x="412" y="57" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="700"
                fill="#FCA5A5">03 · NATIVE MODEL</text>
              <text x="412" y="80" fontFamily="Inter, sans-serif" fontSize="15.5" fontWeight="700"
                fill="#FAF8F5">Gemini 3.8 Live</text>
              <text x="412" y="100" fontFamily="Inter, sans-serif" fontSize="12.5" fill="#D6D3D1">Audio → ASL
                Gloss</text>
              <text x="412" y="117" fontFamily="Inter, sans-serif" fontSize="12.5" fill="#D6D3D1">+ NMM
                (Brows/Tilt)</text>

              
              <line x1="574" y1="83" x2="614" y2="83" stroke="#1C1917" strokeWidth="2" className="flow-pulse"
                marker-end="url(#arrowCoal)" />

              
              <rect x="618" y="40" width="126" height="86" rx="12" fill="#FAF8F5" stroke="#DFD8CA" strokeWidth="1.5" />
              <text x="628" y="64" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="700"
                fill="#B91C1C">04 · CACHE</text>
              <text x="628" y="85" fontFamily="Inter, sans-serif" fontSize="14.5" fontWeight="700"
                fill="#1C1917">Motion Pack</text>
              <text x="628" y="105" fontFamily="Inter, sans-serif" fontSize="12.5" fill="#57534E">RAM &lt;
                0.05ms</text>

              
              <line x1="744" y1="83" x2="770" y2="83" stroke="#B91C1C" strokeWidth="2.2" className="flow-pulse"
                marker-end="url(#arrowRed)" />

              
              <rect x="774" y="40" width="92" height="86" rx="12" fill="#B91C1C" />
              <text x="784" y="64" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="700"
                fill="#FEE2E2">05 · RIG</text>
              <text x="784" y="85" fontFamily="Inter, sans-serif" fontSize="14.5" fontWeight="700" fill="#FAF8F5">60
                fps</text>
              <text x="784" y="105" fontFamily="Inter, sans-serif" fontSize="12.5" fill="#FEE2E2">SLERP</text>

              
              <path d="M 681 126 L 681 182" stroke="#78716C" strokeWidth="1.5" strokeDasharray="4 4"
                marker-end="url(#arrowCoal)" />
              <rect x="556" y="186" width="310" height="86" rx="12" fill="#FAF8F5" stroke="#DFD8CA"
                strokeWidth="1.5" />
              <text x="572" y="210" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="700"
                fill="#57534E">CACHE MISS FALLBACK</text>
              <text x="572" y="232" fontFamily="Inter, sans-serif" fontSize="13.5" fontWeight="600"
                fill="#1C1917">Tier 2: Redis Long-Tail (~4ms)</text>
              <text x="572" y="253" fontFamily="Inter, sans-serif" fontSize="13" fill="#57534E">Tier 3: Fingerspell
                Synth (21-pt)</text>

              <path d="M 486 134 L 486 182" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="4 4"
                marker-end="url(#arrowRed)" />
              <rect x="14" y="186" width="510" height="86" rx="12" fill="#FAF8F5" stroke="#DFD8CA" strokeWidth="1.5" />
              <text x="30" y="210" fontFamily="ui-monospace, monospace" fontSize="11.5" fontWeight="700"
                fill="#B91C1C">ISHARA STUDIO + DEAF QA LOOP</text>
              <text x="30" y="232" fontFamily="Inter, sans-serif" fontSize="13.5" fontWeight="600"
                fill="#1C1917">Interactive Gloss Editor → Swap Signs / Fingerspell STEM Terms</text>
              <text x="30" y="253" fontFamily="Inter, sans-serif" fontSize="13" fill="#57534E">BullMQ + Headless WebGL
                + FFmpeg Worker → Single Composited MP4</text>
            </svg>
            <div className="graph-caption">
              <span>Fig 1. Live streaming &amp; Studio export information flow</span>
              <span>Solid/pulsing = live path (~331ms p95) · Dashed = fallback &amp; async Studio</span>
            </div>
          </div>
        </section>

        
        <section id="physics-lab" className="readme-section">
          <h2><span className="hash">##</span> 2. Live Finger Tracking → Avatar Retargeting (<code>"PHYSICS"</code>)</h2>
          <p>
            Every sign in Ishara’s motion pack starts from a real Deaf signer recording. Below, MediaPipe Pose +
            21-point Hand Landmarker tracks the human signer’s fingers in real time (<strong>left</strong>), retargets
            those coordinates into canonical shoulder-normalized space (<strong>center</strong>), and drives our 2D
            avatar rig frame-for-frame (<strong>right</strong>).
          </p>

          <div className="tracking-lab">
            <div className="tracking-toolbar">
              <div style={{display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap"}}>
                <span className="readme-badge"><span className="k">WLASL CLIP</span><span className="v red">PHYSICS (94 frames ·
                    3.76s)</span></span>
              </div>
              <div style={{display: "flex", gap: "8px"}}>
                <button id="toggleOverlayBtn" className="btn" style={{padding: "7px 14px", fontSize: "12px"}}>Tracking Overlay:
                  ON</button>
                <button id="togglePlayBtn" className="btn btn-primary"
                  style={{padding: "7px 14px", fontSize: "12px"}}>Pause</button>
              </div>
            </div>

            <div className="tracking-stage">
              
              <div className="track-panel">
                <div className="track-panel-head">
                  <span>1. Human ASL Clip + Finger Tracking</span>
                  <code>21-pt Hands</code>
                </div>
                <div className="human-video-wrap">
                  <video id="physicsVideo" src="/assets/physics-human.mp4" autoPlay muted loop playsInline></video>
                  <canvas id="trackingOverlay" width="480" height="360"></canvas>
                </div>
              </div>

              
              <div className="transfer-bridge">
                <div>
                  <div className="transfer-arrow">VECTOR STREAM →</div>
                  <div className="transfer-kv">
                    <div><span>gloss</span><span className="val" style={{color: "#FCA5A5"}}>"PHYSICS"</span></div>
                    <div><span>frame</span><span className="val" id="tfFrame">0 / 94</span></div>
                    <div><span>time</span><span className="val" id="tfTime">0.00s</span></div>
                    <div><span>r_wrist</span><span className="val" id="tfRWrist">[0.00, 0.00]</span></div>
                    <div><span>r_index</span><span className="val" id="tfRIndex">[0.00, 0.00]</span></div>
                    <div><span>l_wrist</span><span className="val" id="tfLWrist">[0.00, 0.00]</span></div>
                  </div>
                </div>
                <div>
                  <div style={{display: "flex", justifyContent: "space-between", marginBottom: "5px", color: "#A8A29E"}}>
                    <span>retarget sync</span>
                    <span>60 fps</span>
                  </div>
                  <div className="transfer-bar-track">
                    <div id="tfProgress" className="transfer-bar-fill"></div>
                  </div>
                </div>
              </div>

              
              <div className="track-panel">
                <div className="track-panel-head">
                  <span>2. Ishara Avatar Rig</span>
                  <code>Canonical Rig</code>
                </div>
                <div className="avatar-stage-wrap">
                  <canvas id="physicsAvatarCanvas" width="480" height="360"></canvas>
                </div>
              </div>
            </div>
          </div>
        </section>

        
        <section id="latency" className="readme-section">
          <h2><span className="hash">##</span> 3. Latency Budget &amp; Pipeline Comparison</h2>
          <p>
            Removing the intermediate ASR transcription step cuts end-to-end latency by ~5× and keeps live conversation
            under the 500 ms conversational threshold.
          </p>

          <div className="graph-card">
            <svg viewBox="0 0 840 190" width="100%" xmlns="http://www.w3.org/2000/svg" role="img"
              aria-label="Latency comparison bar chart">
              
              <line x1="335" y1="18" x2="335" y2="156" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="342" y="28" fontFamily="ui-monospace, monospace" fontSize="12.5" fontWeight="700"
                fill="#B91C1C">500ms live threshold</text>

              
              <text x="12" y="65" fontFamily="Inter, sans-serif" fontSize="13.5" fontWeight="600"
                fill="#57534E">Cascaded ASR → MT</text>
              <rect x="190" y="45" width="226" height="28" rx="5" fill="#D6D3D1" />
              <text x="198" y="64" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#1C1917">ASR
                ~780ms</text>
              <rect x="418" y="45" width="122" height="28" rx="5" fill="#A8A29E" />
              <text x="426" y="64" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#1C1917">MT
                ~420ms</text>
              <rect x="542" y="45" width="188" height="28" rx="5" fill="#78716C" />
              <text x="550" y="64" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#FAF8F5">Sign
                ~650ms</text>
              <text x="738" y="64" fontFamily="ui-monospace, monospace" fontSize="12.5" fontWeight="700"
                fill="#57534E">1,850ms+</text>

              
              <text x="12" y="123" fontFamily="Inter, sans-serif" fontSize="13.5" fontWeight="700"
                fill="#1C1917">Ishara Native Live</text>
              <rect x="190" y="103" width="14" height="28" rx="4" fill="#57534E" />
              <rect x="206" y="103" width="80" height="28" rx="4" fill="#B91C1C" />
              <rect x="288" y="103" width="10" height="28" rx="4" fill="#1C1917" />
              <text x="306" y="122" fontFamily="ui-monospace, monospace" fontSize="12.5" fontWeight="700"
                fill="#1C1917">~331ms p95 (35ms + 280ms + 0.05ms + 16ms)</text>

              
              <line x1="190" y1="156" x2="770" y2="156" stroke="#DFD8CA" strokeWidth="1" />
              <text x="190" y="176" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#78716C">0ms</text>
              <text x="322" y="176" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#B91C1C">500ms</text>
              <text x="466" y="176" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#78716C">1,000ms</text>
              <text x="612" y="176" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#78716C">1,500ms</text>
              <text x="744" y="176" fontFamily="ui-monospace, monospace" fontSize="11.5" fill="#78716C">2,000ms</text>
            </svg>
          </div>

          <div className="readme-table-wrap">
            <table className="readme-table">
              <thead>
                <tr>
                  <th>Dimension</th>
                  <th>Traditional Cascaded (ASR → MT)</th>
                  <th>Ishara Native (Audio → Gloss)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Live p95 Latency</strong></td>
                  <td>1,500 – 3,500 ms+ (WhisperLive ~780ms @ 7.7% WER)</td>
                  <td><strong>~331 ms p95</strong> (~0 ms perceived with 1s YT lookahead)</td>
                </tr>
                <tr>
                  <td><strong>STEM Vocabulary</strong></td>
                  <td>Mangles terms like <em>eigenvalue</em>, <em>mitochondria</em></td>
                  <td>Acoustic + context-aware glossing &amp; fingerspell fallback</td>
                </tr>
                <tr>
                  <td><strong>Facial Grammar (NMM)</strong></td>
                  <td>Dropped when speech becomes plain text</td>
                  <td>Preserved directly from speaker pitch, stress &amp; pause</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        
        <section id="cache-protocol" className="readme-section">
          <h2><span className="hash">##</span> 4. Zero-DB Motion Cache &amp; Wire Protocol</h2>
          <p>
            Gemini 3.8 Live streams compact NDJSON sign commands over WebSockets. The browser resolves each gloss in
            RAM/IndexedDB in under <code>0.05 ms</code> and blends transitions using Catmull-Rom + SLERP interpolation.
          </p>
          <pre className="readme-code"><span className="c-muted">// Streamed NDJSON frame from Gemini 3.8 Live -&gt; Client Rig</span>
{"{"}
  <span className="c-key">"t_ms"</span>: 1420,
  <span className="c-key">"gloss"</span>: <span className="c-str">"PHYSICS"</span>,
  <span className="c-key">"nmm"</span>: {"{"} <span className="c-key">"brow"</span>: <span className="c-str">"neutral"</span>, <span className="c-key">"head"</span>: <span className="c-str">"nod"</span> {"}"},
  <span className="c-key">"dur_ms"</span>: 680,
  <span className="c-key">"cache_tier"</span>: <span className="c-str">"L1_INDEXEDDB"</span>
{"}"}</pre>
        </section>

        
        <section id="scaling" className="readme-section">
          <h2><span className="hash">##</span> 5. Production Scaling Topology</h2>
          <p>
            Interactive live streams and heavy Studio MP4 exports are isolated into independent horizontal tiers so
            export spikes never add jitter to live calls.
          </p>
          <div className="grid-2">
            <div className="card">
              <div className="card-kicker">Realtime Tier</div>
              <h3>Horizontal WebSocket Gateway</h3>
              <p>Stateless Node.js/TypeScript gateway pods terminate client WSS connections and hold warm upstream
                Gemini Live sessions, scaling cleanly behind a load balancer.</p>
            </div>
            <div className="card">
              <div className="card-kicker">Batch Studio Tier</div>
              <h3>Ishara Studio Export Workers</h3>
              <p>Subscription video jobs run asynchronously on BullMQ + headless WebGL + FFmpeg workers to output
                standalone, Corner PiP, or Side-by-Side MP4s.</p>
            </div>
          </div>
        </section>
      </article>
    </div>
  </main>
  );
}
