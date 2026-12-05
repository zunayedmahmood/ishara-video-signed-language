"use client";

import { useEffect, useRef, useState } from "react";
import "./zoom.css";

const ZOOM_SEGMENTS = [
  [1.5, 8.8, ["hello", "name", "date", "february", "this", "engineering", "key", "review"]],
  [8.8, 14.9, ["now", "i", "have", "number", "four", "agenda"]],
  [14.9, 21.0, ["proposal", "break", "this", "meeting", "four", "key", "review", "now", "this"]],
  [21.0, 26.3, ["development", "quality", "security", "ux"]],
  [26.3, 31.0, ["support", "do", "key", "review", "past"]],
  [31.0, 36.3, ["reason", "why", "increase", "show", "can", "go", "deep"]],
  [36.3, 41.0, ["increase", "important", "i", "team", "group"]],
  [41.0, 45.4, ["give", "i", "more", "time", "focus", "new", "place", "allow", "change", "ask", "question"]],
  [45.4, 50.8, ["create", "paper", "answer", "question", "inside", "meeting"]],
  [50.8, 56.6, ["stop", "add", "three", "new", "meeting", "date", "proposal", "two", "month", "change"]],
  [56.6, 60.0, ["month", "one", "quality", "month", "two"]],
];

const zoomSchedule = [];
for (const [s, e, words] of ZOOM_SEGMENTS) {
  const d = (e - s) / words.length;
  words.forEach((w, i) => zoomSchedule.push({ word: w.toUpperCase(), start: s + i * d, end: s + (i + 1) * d }));
}

export default function ZoomPage() {
  const [joined, setJoined] = useState(false);
  const [muted, setMuted] = useState(false);
  const [glossWord, setGlossWord] = useState("");
  const [glossVisible, setGlossVisible] = useState(false);

  const zoomVideoRef = useRef(null);
  const aslVideoRef = useRef(null);
  const lastWordRef = useRef("");
  const swapTimerRef = useRef(null);

  function updateGlossLabel(t) {
    const item = zoomSchedule.find((g) => t >= g.start && t < g.end);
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

  function handleJoin() {
    setJoined(true);
    const zv = zoomVideoRef.current;
    const av = aslVideoRef.current;
    if (zv && av) {
      zv.currentTime = 0;
      av.currentTime = 0;
      zv.play();
      av.play();
    }
  }

  function handleToggleMute() {
    const zv = zoomVideoRef.current;
    if (!zv) return;
    zv.muted = !zv.muted;
    setMuted(zv.muted);
  }

  function handleEnd() {
    const zv = zoomVideoRef.current;
    const av = aslVideoRef.current;
    if (zv && av) {
      zv.pause();
      av.pause();
      zv.currentTime = 0;
      av.currentTime = 0;
      zv.muted = false;
    }
    setMuted(false);
    lastWordRef.current = "";
    clearTimeout(swapTimerRef.current);
    setGlossVisible(false);
    setJoined(false);
  }

  useEffect(() => {
    const zv = zoomVideoRef.current;
    const av = aslVideoRef.current;
    if (!zv || !av) return;

    const onTimeUpdate = () => {
      if (Math.abs(av.currentTime - zv.currentTime) > 0.12) {
        av.currentTime = zv.currentTime;
      }
      updateGlossLabel(zv.currentTime);
    };
    const onEnded = () => setGlossVisible(false);

    zv.addEventListener("timeupdate", onTimeUpdate);
    zv.addEventListener("ended", onEnded);

    return () => {
      clearTimeout(swapTimerRef.current);
      zv.removeEventListener("timeupdate", onTimeUpdate);
      zv.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <div className="zoom-page-wrap">
      <main className="zoom-shell">
        <div className="zoom-layout">
          <div className="zoom-left">
            <div className="zoom-stage">
              <div className={`join-overlay${joined ? " hidden" : ""}`}>
                <div className="join-title">Engineering Key Review — Ready to connect</div>
                <div className="coach-anchor">
                  <button onClick={handleJoin} className="zoom-pill-btn">
                    Join meeting
                  </button>
                  <div className="click-coach" style={{ right: "-68px", top: "32px" }}>
                    <span className="coach-ring"></span>
                    <svg className="coach-cursor" viewBox="0 0 24 24" fill="#1C1917" stroke="#FAF8F5" strokeWidth="1.6">
                      <path d="M5 3l14 9-6.5 1.8L9.5 20z" />
                    </svg>
                    <span className="coach-tag">Click to join</span>
                  </div>
                </div>
              </div>
              <video ref={zoomVideoRef} src="/assets/zoom-meeting.mp4" playsInline preload="auto"></video>
            </div>

            <div className={`zoom-bar${joined ? " visible" : ""}`}>
              <button onClick={handleToggleMute} className={`ctrl-btn${muted ? " muted" : ""}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
                <span>{muted ? "Sound on" : "Sound off"}</span>
              </button>
              <button onClick={handleEnd} className="end-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
                </svg>
                <span>End meeting</span>
              </button>
            </div>
          </div>

          <aside className="asl-panel">
            <div className="asl-panel-body">
              <video ref={aslVideoRef} src="/assets/ishara-zoom-asl.mp4" muted playsInline preload="auto"></video>
              <div className={`gloss-overlay${glossVisible ? " visible" : ""}`}>{glossWord}</div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
