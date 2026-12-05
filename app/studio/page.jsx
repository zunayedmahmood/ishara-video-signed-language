"use client";

import { useEffect, useRef, useState } from "react";
import "./studio.css";

export default function StudioPage() {
  const [stage, setStage] = useState("upload"); // "upload" | "processing" | "editor"
  const [procStep, setProcStep] = useState("Extracting 16 kHz audio stream…");
  const [fileModalOpen, setFileModalOpen] = useState(false);
  const [fileSelected, setFileSelected] = useState(false);

  const [currentPos, setCurrentPos] = useState("pos-tl");
  const [aslHeightPct, setAslHeightPct] = useState(40);

  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [exportStatus, setExportStatus] = useState("Compositing video and ASL overlay…");
  const [exportProgress, setExportProgress] = useState(0);
  const [saveHref, setSaveHref] = useState("");

  const srcVideoRef = useRef(null);
  const aslVideoRef = useRef(null);
  const exportRecorderRef = useRef(null);
  const exportCancelledRef = useRef(false);
  const blobUrlRef = useRef(null);

  function startProcessing() {
    setFileModalOpen(false);
    setStage("processing");
    setProcStep("Extracting 16 kHz audio stream…");

    setTimeout(() => setProcStep("Generating ASL Gloss timeline via Gemini 3.8 Live…"), 500);
    setTimeout(() => setProcStep("Preparing ASL avatar overlay…"), 1050);
    setTimeout(() => {
      setStage("editor");
      const sv = srcVideoRef.current;
      const av = aslVideoRef.current;
      if (sv && av) {
        sv.currentTime = 0;
        av.currentTime = 0;
        sv.play().catch(() => {});
        av.play().catch(() => {});
      }
    }, 1550);
  }

  useEffect(() => {
    const sv = srcVideoRef.current;
    const av = aslVideoRef.current;
    if (!sv || !av) return;

    const onPlay = () => {
      av.currentTime = sv.currentTime;
      av.play();
    };
    const onPause = () => {
      av.pause();
      av.currentTime = sv.currentTime;
    };
    const onSeeking = () => {
      av.currentTime = sv.currentTime;
    };
    const onSeeked = () => {
      av.currentTime = sv.currentTime;
      if (!sv.paused) av.play();
    };
    const onTimeUpdate = () => {
      if (Math.abs(av.currentTime - sv.currentTime) > 0.12) {
        av.currentTime = sv.currentTime;
      }
    };
    const onEnded = () => av.pause();

    sv.addEventListener("play", onPlay);
    sv.addEventListener("pause", onPause);
    sv.addEventListener("seeking", onSeeking);
    sv.addEventListener("seeked", onSeeked);
    sv.addEventListener("timeupdate", onTimeUpdate);
    sv.addEventListener("ended", onEnded);

    return () => {
      sv.removeEventListener("play", onPlay);
      sv.removeEventListener("pause", onPause);
      sv.removeEventListener("seeking", onSeeking);
      sv.removeEventListener("seeked", onSeeked);
      sv.removeEventListener("timeupdate", onTimeUpdate);
      sv.removeEventListener("ended", onEnded);
    };
  }, []);

  async function handleDownload() {
    const sv = srcVideoRef.current;
    const av = aslVideoRef.current;
    if (sv) sv.pause();
    if (av) av.pause();

    exportCancelledRef.current = false;
    setSaveHref("");
    setExportProgress(0);
    setExportStatus("Compositing video with ASL overlay…");
    setDownloadModalOpen(true);

    const expSrc = document.createElement("video");
    const expAsl = document.createElement("video");
    expSrc.src = "/assets/tedtalk-1min.mp4";
    expAsl.src = "/assets/ishara-tedtalk-asl.mp4";
    expAsl.muted = true;
    expSrc.crossOrigin = "anonymous";
    expAsl.crossOrigin = "anonymous";

    await Promise.all([
      new Promise((r) => (expSrc.onloadedmetadata = r)),
      new Promise((r) => (expAsl.onloadedmetadata = r)),
    ]);
    if (exportCancelledRef.current) return;

    const cw = 640;
    const ch = 360;
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");

    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const srcNode = audioCtx.createMediaElementSource(expSrc);
    const destNode = audioCtx.createMediaStreamDestination();
    srcNode.connect(destNode);

    const stream = canvas.captureStream(24);
    destNode.stream.getAudioTracks().forEach((t) => stream.addTrack(t));

    const chunks = [];
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")
      ? "video/webm;codecs=vp9,opus"
      : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 1800000 });
    exportRecorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      audioCtx.close();
      if (exportCancelledRef.current) return;
      const blob = new Blob(chunks, { type: "video/webm" });
      if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
      const url = URL.createObjectURL(blob);
      blobUrlRef.current = url;
      setSaveHref(url);
      setExportProgress(100);
      setExportStatus("Ready! Click Save to Device to download your video.");
    };

    recorder.start(250);
    expSrc.play();
    expAsl.play();

    const aslH = Math.round(ch * (aslHeightPct / 100));
    const aslW = aslH;
    const pad = 12;
    let ax = cw - aslW - pad;
    let ay = ch - aslH - pad;
    if (currentPos === "pos-tl") {
      ax = pad;
      ay = pad;
    } else if (currentPos === "pos-tr") {
      ax = cw - aslW - pad;
      ay = pad;
    } else if (currentPos === "pos-bl") {
      ax = pad;
      ay = ch - aslH - pad;
    }

    function drawLoop() {
      if (exportCancelledRef.current || expSrc.ended) {
        if (recorder && recorder.state === "recording") recorder.stop();
        return;
      }
      ctx.drawImage(expSrc, 0, 0, cw, ch);
      ctx.drawImage(expAsl, ax, ay, aslW, aslH);
      ctx.strokeStyle = "rgba(28, 25, 23, 0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(ax, ay, aslW, aslH);

      const pct = Math.min(99, (expSrc.currentTime / (expSrc.duration || 58.9)) * 100);
      setExportProgress(pct);
      requestAnimationFrame(drawLoop);
    }
    drawLoop();
  }

  function resetWorkspace() {
    exportCancelledRef.current = true;
    if (exportRecorderRef.current && exportRecorderRef.current.state === "recording") {
      exportRecorderRef.current.stop();
    }
    setDownloadModalOpen(false);
    setStage("upload");
    if (srcVideoRef.current) {
      srcVideoRef.current.pause();
      srcVideoRef.current.currentTime = 0;
    }
    if (aslVideoRef.current) {
      aslVideoRef.current.pause();
      aslVideoRef.current.currentTime = 0;
    }
    setAslHeightPct(40);
    setCurrentPos("pos-tl");
  }

  return (
    <>
      <main className="studio-shell">
        {stage === "upload" && (
          <section className="upload-card">
            <div className="eyebrow">Ishara Studio</div>
            <h1>Custom Video</h1>
            <p>Upload a lecture, broadcast, or safety video to place a synchronized ASL interpreter directly onto your footage.</p>
            <div className="upload-actions">
              <div className="coach-anchor">
                <button
                  onClick={() => {
                    setFileSelected(true);
                    setFileModalOpen(true);
                  }}
                  className="btn btn-primary"
                >
                  Upload Video
                </button>
                <div className="click-coach" style={{ right: "-76px", top: "28px" }}>
                  <span className="coach-ring"></span>
                  <svg className="coach-cursor" viewBox="0 0 24 24" fill="#1C1917" stroke="#FAF8F5" strokeWidth="1.6">
                    <path d="M5 3l14 9-6.5 1.8L9.5 20z" />
                  </svg>
                  <span className="coach-tag">Click to browse</span>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className={`proc-card${stage === "processing" ? " visible" : ""}`}>
          <div className="spinner"></div>
          <h2 style={{ fontSize: "18px", marginBottom: "6px" }}>Processing Video</h2>
          <p style={{ fontSize: "14px", color: "var(--grey)" }}>{procStep}</p>
        </section>

        <section className={`editor${stage === "editor" ? " visible" : ""}`}>
          <div className="player-wrap">
            <video ref={srcVideoRef} src="/assets/tedtalk-1min.mp4" controls playsInline preload="auto"></video>
            <div className={`asl-overlay ${currentPos}`} style={{ height: `${aslHeightPct}%` }}>
              <video ref={aslVideoRef} src="/assets/ishara-tedtalk-asl.mp4" muted playsInline preload="auto"></video>
            </div>
          </div>

          <aside className="sidebar">
            <div className="side-group">
              <h3>ASL Position</h3>
              <div className="pos-grid">
                {[
                  ["pos-tl", "↖ Top Left"],
                  ["pos-tr", "↗ Top Right"],
                  ["pos-bl", "↙ Bottom Left"],
                  ["pos-br", "↘ Bottom Right"],
                ].map(([posKey, label]) => (
                  <button
                    key={posKey}
                    className={`pos-btn${currentPos === posKey ? " active" : ""}`}
                    onClick={() => setCurrentPos(posKey)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="side-group">
              <h3>ASL Avatar Size</h3>
              <div className="size-row">
                <button className="btn" style={{ flex: 1 }} onClick={() => setAslHeightPct((v) => Math.max(15, v - 5))}>
                  − Smaller
                </button>
                <span className="size-val">{aslHeightPct}%</span>
                <button className="btn" style={{ flex: 1 }} onClick={() => setAslHeightPct((v) => Math.min(50, v + 5))}>
                  + Larger
                </button>
              </div>
            </div>

            <div className="side-group" style={{ marginTop: "8px" }}>
              <button onClick={handleDownload} className="btn btn-red" style={{ width: "100%" }}>
                Download Video with ASL
              </button>
            </div>
          </aside>
        </section>
      </main>

      <div className={`modal-backdrop${fileModalOpen ? " open" : ""}`}>
        <div className="nautilus-modal">
          <div className="nautilus-side">
            <div className="nautilus-side-top">
              <span>🔍</span>
              <span>Files</span>
              <span>☰</span>
            </div>
            <div className="nautilus-nav-item"><span>🏠</span><span>Home</span></div>
            <div className="nautilus-nav-item"><span>🕒</span><span>Recent</span></div>
            <div className="nautilus-nav-item"><span>☆</span><span>Starred</span></div>
            <div className="nautilus-nav-item"><span>🌐</span><span>Network</span></div>
            <div className="nautilus-nav-item"><span>🗑</span><span>Trash</span></div>
            <div className="nautilus-div"></div>
            <div className="nautilus-nav-item"><span>📁</span><span>Documents</span></div>
            <div className="nautilus-nav-item"><span>📁</span><span>Projects</span></div>
            <div className="nautilus-nav-item"><span>🖼</span><span>Pictures</span></div>
            <div className="nautilus-nav-item active"><span>🎞</span><span>Videos</span></div>
            <div className="nautilus-nav-item"><span>⬇</span><span>Downloads</span></div>
          </div>

          <div className="nautilus-main">
            <div className="nautilus-header">
              <div className="nautilus-arrows">
                <span>‹</span>
                <span>›</span>
              </div>
              <div className="nautilus-path">
                <span>🏠 Home</span>
                <span style={{ color: "#999" }}>/</span>
                <strong>Videos</strong>
              </div>
              <div className="nautilus-win-btns">
                <button className="nautilus-win-btn" onClick={() => setFileModalOpen(false)} title="Close">
                  ✕
                </button>
              </div>
            </div>

            <div className="nautilus-cols">
              <span>Name ⌃</span>
              <span>Size</span>
              <span>Modified</span>
              <span></span>
            </div>

            <div className="nautilus-files">
              <div
                className={`nautilus-row${fileSelected ? " selected" : ""}`}
                onClick={() => setFileSelected(true)}
                onDoubleClick={startProcessing}
              >
                <div className="nautilus-fname">
                  <span>🎞</span>
                  <span>tedtalk-1min.mp4</span>
                </div>
                <span className="nautilus-muted">4.3 MB</span>
                <span className="nautilus-muted">Just now</span>
                <span className="nautilus-muted">☆</span>
              </div>
            </div>

            <div className="nautilus-foot">
              <button onClick={() => setFileModalOpen(false)} className="nautilus-btn">
                Cancel
              </button>
              <button onClick={startProcessing} className="nautilus-btn open" disabled={!fileSelected}>
                Open
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`modal-backdrop${downloadModalOpen ? " open" : ""}`}>
        <div className="modal">
          <div className="modal-head">
            <span>Export Video with ASL</span>
            <button onClick={resetWorkspace} className="btn" style={{ padding: "4px 10px", fontSize: "12px" }}>
              ✕
            </button>
          </div>
          <div className="modal-body">
            <p style={{ fontSize: "14px", color: "var(--grey)" }}>{exportStatus}</p>
            <div className="progress-track">
              <div className="progress-bar" style={{ width: `${exportProgress.toFixed(1)}%` }}></div>
            </div>
          </div>
          <div className="modal-foot">
            <button onClick={resetWorkspace} className="btn">
              Close
            </button>
            {saveHref && (
              <a
                href={saveHref}
                className="btn btn-red"
                download="ishara-tedtalk-with-asl.webm"
                onClick={() => setTimeout(resetWorkspace, 600)}
              >
                Save to Device
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
