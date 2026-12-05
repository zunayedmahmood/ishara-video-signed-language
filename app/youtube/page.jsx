"use client";

import { useEffect, useRef, useState } from "react";
import "./youtube.css";

const DUMMY_YT_URL = "https://www.youtube.com/watch?v=wHn7IhxZLnF";

const YT_SEGMENTS = [
  [0.0,  1.2,  ["in", "year"]],
  [1.2,  2.8,  ["think", "experiment"]],
  [2.8,  4.6,  ["show", "physics", "break", "one"]],
  [4.6,  7.0,  ["most", "important", "principle", "physics"]],
  [7.0,  10.2, ["nothing", "can", "go", "fast", "speed", "light"]],
  [10.2, 12.2, ["science", "think", "wrong"]],
  [12.2, 15.2, ["they", "think", "old", "man"]],
  [15.2, 17.0, ["old", "time"]],
  [17.0, 20.2, ["stop", "accept", "physics"]],
  [20.2, 22.2, ["because", "wrong"]],
  [22.2, 24.4, ["year", "long"]],
  [24.4, 27.2, ["one", "man", "paper"]],
  [27.2, 30.4, ["something", "test"]],
  [30.4, 34.0, ["science", "experiment", "surprise"]],
  [34.0, 36.0, ["physics", "true", "break"]],
  [36.0, 37.5, ["speed", "stop"]],
  [37.5, 40.2, ["must", "something", "go", "fast"]],
  [40.2, 43.0, ["light", "one", "place", "move"]],
  [43.0, 46.2, ["about", "one", "surprise"]],
  [46.2, 50.0, ["most", "experiment", "physics"]],
  [50.0, 53.2, ["show", "true"]],
  [53.2, 57.0, ["many", "place"]],
  [57.0, 60.0, ["light", "disappear"]],
  [60.0, 62.2, ["long", "show"]],
  [62.2, 64.6, ["go", "move"]],
];

const ytSchedule = [];
for (const [s, e, words] of YT_SEGMENTS) {
  const s0 = s / 0.75, e0 = e / 0.75;
  const d = (e0 - s0) / words.length;
  words.forEach((w, i) => ytSchedule.push({ word: w.toUpperCase(), start: s0 + i * d, end: s0 + (i + 1) * d }));
}

export default function YouTubePage() {
  const [urlValue, setUrlValue] = useState("");
  const [coachHidden, setCoachHidden] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loaderStep, setLoaderStep] = useState("Connecting to Gemini 3.8 Live audio stream…");
  const [workspaceVisible, setWorkspaceVisible] = useState(false);
  const [glossWord, setGlossWord] = useState("");
  const [glossVisible, setGlossVisible] = useState(false);

  const ytVideoRef = useRef(null);
  const aslVideoRef = useRef(null);
  const lastWordRef = useRef("");
  const swapTimerRef = useRef(null);

  function updateGlossLabel(t) {
    const item = ytSchedule.find((g) => t >= g.start && t < g.end);
    const word = item ? item.word : "";
    if (word !== lastWordRef.current) {
      lastWordRef.current = word;
      clearTimeout(swapTimerRef.current);
      setGlossVisible(false);
      if (word) {
        swapTimerRef.current = setTimeout(() => {
          setGlossWord(word);
          setGlossVisible(true);
        }, 120);
      }
    }
  }

  function loadExperience() {
    setCoachHidden(true);
    if (!urlValue.trim()) setUrlValue(DUMMY_YT_URL);
    setWorkspaceVisible(false);
    setLoading(true);
    setLoaderStep("Connecting to Gemini 3.8 Live audio stream…");

    setTimeout(() => setLoaderStep("Buffering 16 kHz PCM & generating ASL Gloss timeline…"), 450);
    setTimeout(() => setLoaderStep("Loading Tier-1 ASL Motion Pack…"), 900);
    setTimeout(() => {
      setLoading(false);
      setWorkspaceVisible(true);
      if (ytVideoRef.current) ytVideoRef.current.currentTime = 0;
      if (aslVideoRef.current) aslVideoRef.current.currentTime = 0;
    }, 1350);
  }

  useEffect(() => {
    const yt = ytVideoRef.current;
    const asl = aslVideoRef.current;
    if (!yt || !asl) return;

    const onPlay = () => {
      asl.currentTime = yt.currentTime;
      asl.play();
    };
    const onPause = () => {
      asl.pause();
      asl.currentTime = yt.currentTime;
    };
    const onSeeking = () => {
      asl.currentTime = yt.currentTime;
    };
    const onSeeked = () => {
      asl.currentTime = yt.currentTime;
      if (!yt.paused) asl.play();
    };
    const onTimeUpdate = () => {
      if (Math.abs(asl.currentTime - yt.currentTime) > 0.12) {
        asl.currentTime = yt.currentTime;
      }
      updateGlossLabel(yt.currentTime);
    };
    const onEnded = () => {
      asl.pause();
      setGlossVisible(false);
    };

    yt.addEventListener("play", onPlay);
    yt.addEventListener("pause", onPause);
    yt.addEventListener("seeking", onSeeking);
    yt.addEventListener("seeked", onSeeked);
    yt.addEventListener("timeupdate", onTimeUpdate);
    yt.addEventListener("ended", onEnded);

    return () => {
      clearTimeout(swapTimerRef.current);
      yt.removeEventListener("play", onPlay);
      yt.removeEventListener("pause", onPause);
      yt.removeEventListener("seeking", onSeeking);
      yt.removeEventListener("seeked", onSeeked);
      yt.removeEventListener("timeupdate", onTimeUpdate);
      yt.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <main className="yt-shell">
      <div className="paste-card">
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
          <span className="section-label" style={{ marginBottom: 0 }}>
            YouTube Live Transcription
          </span>
          <span style={{ fontSize: "13px", color: "var(--grey)" }}>Paste any educational YouTube link</span>
        </div>
        <div className="paste-row">
          <div className="coach-anchor" style={{ flex: 1 }}>
            <input
              id="ytInput"
              className="paste-input"
              type="text"
              placeholder="Paste a YouTube video URL here..."
              autoComplete="off"
              value={urlValue}
              onChange={(e) => setUrlValue(e.target.value)}
              onClick={() => {
                setCoachHidden(true);
                if (!urlValue.trim()) setUrlValue(DUMMY_YT_URL);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") loadExperience();
              }}
            />
            <div className={`click-coach${coachHidden ? " hidden" : ""}`} style={{ left: "140px", top: "22px" }}>
              <span className="coach-ring"></span>
              <svg className="coach-cursor" viewBox="0 0 24 24" fill="#1C1917" stroke="#FAF8F5" strokeWidth="1.6">
                <path d="M5 3l14 9-6.5 1.8L9.5 20z" />
              </svg>
              <span className="coach-tag">Click to auto-fill</span>
            </div>
          </div>
          <button onClick={loadExperience} className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "13px" }}>
            Interpret Video
          </button>
        </div>
        <p className="hint">
          Click the input box to auto-fill the sample lecture URL, then press <strong>Interpret Video</strong>.
        </p>
      </div>

      <div className={`loader-box${loading ? " visible" : ""}`}>
        <div className="spinner"></div>
        <div className="loader-step">{loaderStep}</div>
      </div>

      <section className={`workspace${workspaceVisible ? " visible" : ""}`}>
        <div className="media-card yt-col">
          <div className="video-box">
            <video ref={ytVideoRef} src="/assets/veritasium-1min-0.75x.mp4" controls playsInline preload="auto"></video>
          </div>
          <div className="yt-meta">
            <div className="yt-title">Parallel Worlds Probably Exist. Here’s Why (1935 Einstein Thought Experiment)</div>
            <div className="channel-row">
              <div className="channel-info">
                <div className="channel-logo">Ve</div>
                <div>
                  <div className="channel-name">Veritasium</div>
                  <div className="channel-sub">16.8M subscribers • STEM Education</div>
                </div>
              </div>
              <span className="sync-badge">YouTube ID: wHn7IhxZLnF</span>
            </div>
          </div>
        </div>

        <div className="media-card asl-col">
          <div className="asl-box">
            <video ref={aslVideoRef} src="/assets/ishara-veritasium-asl-0.75x.mp4" muted playsInline preload="auto"></video>
            <div className={`gloss-overlay${glossVisible ? " visible" : ""}`}>{glossWord}</div>
          </div>
          <div className="yt-meta">
            <div style={{ fontSize: "13px", color: "var(--grey)" }}>
              Scrub, pause, or rewind the lecture on the left—the ASL interpreter stays frame-locked to the playhead.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
