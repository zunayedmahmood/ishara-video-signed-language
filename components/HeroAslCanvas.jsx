"use client";

import { useEffect, useRef } from "react";

export default function HeroAslCanvas() {
  const canvasRef = useRef(null);
  const wordRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wordEl = wordRef.current;
    if (!canvas || !wordEl) return;
    const ctx = canvas.getContext("2d");

    const COAL = "#1C1917";
    const IVORY = "#FAF8F5";
    const PALM_FILL = "#EFEAE0";
    const SIGN_DUR = 1.40; // 0.75x speed

    const FINGER_SPECS = [
      { idx: [0, 1, 2, 3, 4],     widths: [6.5, 5.5, 4.5, 3.8] },
      { idx: [0, 5, 6, 7, 8],     widths: [5.8, 5.0, 4.2, 3.4] },
      { idx: [0, 9, 10, 11, 12],  widths: [5.8, 5.0, 4.2, 3.4] },
      { idx: [0, 13, 14, 15, 16], widths: [5.4, 4.6, 3.9, 3.2] },
      { idx: [0, 17, 18, 19, 20], widths: [4.8, 4.2, 3.5, 2.9] },
    ];

    const lerp = (a, b, t) => a + (b - a) * t;
    const lerpPt = (p0, p1, t) => [lerp(p0[0], p1[0], t), lerp(p0[1], p1[1], t)];
    const smoothstep = (t) => {
      const c = Math.max(0, Math.min(1, t));
      return c * c * (3 - 2 * c);
    };

    function sampleClip(frames, normT) {
      const last = frames.length - 1;
      const fIdx = Math.min(last, Math.max(0, normT * last));
      const i0 = Math.floor(fIdx);
      const i1 = Math.min(last, i0 + 1);
      const frac = fIdx - i0;
      const a = frames[i0], b = frames[i1];
      const pose = {};
      for (const k in a.pose) pose[k] = lerpPt(a.pose[k], b.pose[k], frac);
      const r_hand = a.r_hand.map((_, j) => lerpPt(a.r_hand[j], b.r_hand[j], frac));
      const l_hand = a.l_hand.map((_, j) => lerpPt(a.l_hand[j], b.l_hand[j], frac));
      return { pose, r_hand, l_hand };
    }

    function blendFrames(fA, fB, alpha) {
      const pose = {};
      for (const k in fA.pose) pose[k] = lerpPt(fA.pose[k], fB.pose[k], alpha);
      const r_hand = fA.r_hand.map((_, j) => lerpPt(fA.r_hand[j], fB.r_hand[j], alpha));
      const l_hand = fA.l_hand.map((_, j) => lerpPt(fA.l_hand[j], fB.l_hand[j], alpha));
      return { pose, r_hand, l_hand };
    }

    function drawAvatar(frame, nowSec) {
      const w = 600;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { pose, r_hand, l_hand } = frame;
      const pt = (p) => [p[0] * w, p[1] * w];
      const hx = pose.head[0] * w, hy = pose.head[1] * w;
      const rs = pt(pose.r_shoulder), ls = pt(pose.l_shoulder);
      const re = pt(pose.r_elbow), le = pt(pose.l_elbow);
      const rw = pt(pose.r_wrist), lw = pt(pose.l_wrist);
      const midS = [(rs[0] + ls[0]) / 2, (rs[1] + ls[1]) / 2];
      const blink = Math.sin(nowSec * 0.85 + 1.2) > 0.97 ? 0.15 : 1;

      ctx.strokeStyle = COAL;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.fillStyle = IVORY;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(rs[0], rs[1]);
      ctx.lineTo(ls[0], ls[1]);
      ctx.lineTo(midS[0] + 62, 560);
      ctx.lineTo(midS[0] - 62, 560);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(hx - 16, hy + 48); ctx.lineTo(midS[0] - 20, midS[1]);
      ctx.moveTo(hx + 16, hy + 48); ctx.lineTo(midS[0] + 20, midS[1]);
      ctx.stroke();

      ctx.fillStyle = IVORY;
      ctx.beginPath();
      ctx.ellipse(hx, hy, 48, 62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(hx - 28, hy - 16); ctx.quadraticCurveTo(hx - 16, hy - 21, hx - 6, hy - 16);
      ctx.moveTo(hx + 6, hy - 16); ctx.quadraticCurveTo(hx + 16, hy - 21, hx + 28, hy - 16);
      ctx.stroke();

      ctx.fillStyle = COAL;
      ctx.beginPath();
      ctx.ellipse(hx - 17, hy - 5, 4, 4.5 * blink, 0, 0, Math.PI * 2);
      ctx.ellipse(hx + 17, hy - 5, 4, 4.5 * blink, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(hx - 12, hy + 28); ctx.quadraticCurveTo(hx, hy + 32, hx + 12, hy + 28);
      ctx.stroke();

      function drawSeg(p0, p1, w0, w1) {
        const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
        const ln = Math.hypot(dx, dy) || 1;
        const nx = -dy / ln, ny = dx / ln;
        ctx.fillStyle = IVORY;
        ctx.strokeStyle = COAL;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(p0[0] + nx * w0, p0[1] + ny * w0);
        ctx.lineTo(p1[0] + nx * w1, p1[1] + ny * w1);
        ctx.lineTo(p1[0] - nx * w1, p1[1] - ny * w1);
        ctx.lineTo(p0[0] - nx * w0, p0[1] - ny * w0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawSeg(rs, re, 11, 8.5); drawSeg(re, rw, 8.5, 6);
      drawSeg(ls, le, 11, 8.5); drawSeg(le, lw, 8.5, 6);

      [re, le].forEach((j) => {
        ctx.fillStyle = IVORY; ctx.strokeStyle = COAL; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(j[0], j[1], 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

      [r_hand, l_hand].forEach((handPts) => {
        const palmLoop = [0, 1, 2, 5, 9, 13, 17];
        ctx.fillStyle = PALM_FILL; ctx.strokeStyle = COAL; ctx.lineWidth = 2.2;
        ctx.beginPath();
        palmLoop.forEach((idx, k) => {
          const [x, y] = pt(handPts[idx]);
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath(); ctx.fill(); ctx.stroke();

        for (const f of FINGER_SPECS) {
          for (let k = 1; k < f.idx.length - 1; k++) {
            const pA = pt(handPts[f.idx[k]]), pB = pt(handPts[f.idx[k + 1]]);
            ctx.strokeStyle = COAL; ctx.lineWidth = f.widths[k] + 2.4;
            ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.stroke();
            ctx.strokeStyle = IVORY; ctx.lineWidth = f.widths[k] - 0.6;
            ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.stroke();
          }
          const tip = pt(handPts[f.idx[4]]);
          ctx.fillStyle = COAL;
          ctx.beginPath(); ctx.arc(tip[0], tip[1], 2.2, 0, Math.PI * 2); ctx.fill();
        }
      });
    }

    let rafId = 0;
    let swapTimer = null;
    let cancelled = false;

    fetch("/assets/hero-asl-motion.json")
      .then((r) => r.json())
      .then((signs) => {
        if (cancelled || !signs.length) return;
        const totalDur = signs.length * SIGN_DUR;
        let lastLabel = "";

        function tick(nowMs) {
          if (cancelled) return;
          const nowSec = nowMs / 1000;
          const loopT = nowSec % totalDur;
          const idx = Math.floor(loopT / SIGN_DUR);
          const localT = loopT - idx * SIGN_DUR;
          const normT = Math.min(1, localT / SIGN_DUR);
          const cur = signs[idx];

          let frame = sampleClip(cur.frames, normT);
          const transWin = 0.20;
          if (SIGN_DUR - localT < transWin) {
            const nxt = signs[(idx + 1) % signs.length];
            const alpha = smoothstep(1 - (SIGN_DUR - localT) / transWin) * 0.5;
            frame = blendFrames(frame, sampleClip(nxt.frames, 0), alpha);
          } else if (localT < transWin) {
            const prv = signs[(idx - 1 + signs.length) % signs.length];
            const alpha = smoothstep(localT / transWin) * 0.5 + 0.5;
            frame = blendFrames(sampleClip(prv.frames, 1), frame, alpha);
          }

          drawAvatar(frame, nowSec);

          const label = cur.label || cur.word;
          if (label !== lastLabel) {
            lastLabel = label;
            wordEl.classList.remove("visible");
            clearTimeout(swapTimer);
            swapTimer = setTimeout(() => {
              wordEl.textContent = label;
              wordEl.classList.add("visible");
            }, 60);
          }

          rafId = requestAnimationFrame(tick);
        }

        wordEl.classList.add("visible");
        rafId = requestAnimationFrame(tick);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(swapTimer);
    };
  }, []);

  return (
    <div className="hero-asl">
      <canvas ref={canvasRef} id="heroAslCanvas" width="600" height="780"></canvas>
      <div ref={wordRef} id="heroAslWord" className="hero-asl-word">
        MAKING
      </div>
    </div>
  );
}
