<div align="center">
  <img src="./public/assets/ishara-icon.svg" alt="Ishara Icon" width="64" height="64" />
  <h1>Ishara<span style="color:#B91C1C;">.</span></h1>
  <p><strong>Making every lecture, video, and meeting accessible in sign language.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Framework-Next.js%2016%20(App%20Router)-1C1917?style=flat-square" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/AI%20Engine-Gemini%203.8%20Live-B91C1C?style=flat-square" alt="Gemini 3.8 Live" />
    <img src="https://img.shields.io/badge/Rig-60%20fps%20%C2%B7%2021--pt%20Hands-57534E?style=flat-square" alt="60 fps 21-pt Hands" />
    <img src="https://img.shields.io/badge/UN%20SDG-Target%204.5%20(4.5.1)-14532D?style=flat-square" alt="UN SDG 4.5" />
  </p>
</div>

---

## 1. Overview

**Ishara** (*ইশারা*, meaning *gesture* or *sign*) is a Deaf-assistive EdTech and accessibility platform that translates spoken audio from lectures, YouTube videos, live meetings, and uploaded media into **synchronized American Sign Language (ASL)**—with expressive facial grammar (Non-Manual Markers) and a 60 fps articulated interpreter avatar.

500 hours of video are uploaded to YouTube every minute, yet almost none of it is signed. Meanwhile, **70M+ deaf people** worldwide rely on more than 300 sign languages as their first language, and certified ASL interpreters are scarce (`~50:1` ASL users per certified interpreter, costing `$75–$120/hr` with 2-hour minimums). Ishara turns sign language into a built-in layer of every video player—as instant as captions, with Deaf signers in charge of quality.

---

## 2. Why Not Transcription?

> **“Just turn on captions” assumes English is their language. For many deaf people, it’s a second one.**

Speech-to-text captions solve hearing loss for late-deafened readers—not sign-first Deaf learners. Treating text transcription as equal access leaves out grammar, tone, and comprehension:

| Barrier | Reality | Impact on Deaf Learners |
| :--- | :--- | :--- |
| **`≠` Different Language & Grammar** | ASL is an independent language with its own syntax and spatial word order—not signed English. | Fluency in sign language does not guarantee effortless reading of rapid, scrolling English transcripts. |
| **`4th gr` Written Reading Gap** | US national data long reported a 4th-grade median English reading level for deaf high-school graduates *(IES / NCSER · Qi & Mitchell)*. | Dense, fast-paced STEM lecture transcripts create constant cognitive overload. |
| **`0` Facial Grammar & STEM Loss** | Signers use eyebrow raises, head tilts, and amplitude to mark questions, negation, and emphasis. | Captions strip all prosody, and auto-ASR routinely mangles technical STEM terms (*eigenvalue*, *Bernoulli*, *mitochondria*). |

---

## 3. Finger Tracking → Avatar Motion Pipeline

Instead of chaining slow `ASR → Text → Machine Translation` (1,500–3,500 ms+ latency), Ishara streams **16 kHz PCM audio** directly into **Gemini 3.8 Live** (`v1beta BidiGenerateContent`) for structured **ASL Gloss + Non-Manual Marker (NMM)** JSON output, driving a 21-point hand-skeleton rig resolved from a 3-tier motion cache.

<div align="center">
  <img src="./docs/physics-tracking-demo.gif" alt="Human ASL Clip with 21-Point MediaPipe Hand Tracking driving the Ishara 2D Avatar for PHYSICS" width="820" />
  <br />
  <sub><strong>Live Vector Transfer (WLASL "PHYSICS"):</strong> 21-point MediaPipe hand &amp; upper-body pose landmarks extracted from human signing footage, normalized, temporally smoothed, and streamed at 60 fps to the browser avatar.</sub>
</div>

### End-to-End Architecture & Latency Budget

```text
16 kHz PCM Audio (+1s YouTube Lookahead)
   │
   ▼
Gemini 3.8 Live (Audio-In → Gloss + NMM NDJSON-Out)     [~280 ms]
   │
   ▼
3-Tier Motion Resolver
  ├── Tier 1: Browser RAM / IndexedDB (~2,500 core signs) [<0.05 ms]
  ├── Tier 2: Redis Delta Cache (domain / STEM tail)      [~12 ms]
  └── Tier 3: Procedural Fingerspelling (A–Z, 0–9)        [<1 ms]
   │
   ▼
60 fps Browser Rig (Smoothstep + Co-articulation Blend)   [~8 ms]
─────────────────────────────────────────────────────────────────
True Live p95 Latency: ~331 ms | YouTube Lookahead: ~0 ms perceived
```

---

## 4. Product Surfaces

| Route | Product | Description |
| :--- | :--- | :--- |
| **`/`** | **Overview** | Editorial landing page with live signing hero avatar, *Why Not Transcription?*, product showcases, pricing, **UN SDG Target 4.5** impact, **Meet the Team**, and FAQ. |
| **`/systems`** | **Systems Design** | Interactive engineering README with SVG information-flow & latency-budget graphs, NDJSON wire schema, scaling topology, and live `"PHYSICS"` 21-pt hand-tracking lab. |
| **`/youtube`** | **Ishara Live (YouTube)** | Paste any educational YouTube URL to watch with a frame-locked ASL interpreter and top-right live gloss indicator (`0.75×` Veritasium demo). |
| **`/zoom`** | **Live Video Calls (Zoom)** | Simulated live meeting room with a dedicated ASL interpreter panel, active gloss overlay, *Sound off/on* toggle, and *End meeting* reset. |
| **`/studio`** | **Ishara Studio (Custom Video)** | Upload a video via an Ubuntu-styled file picker, position the ASL overlay in any of 4 corners, scale size live (`15%–50%`), and export a composited WebM/MP4. |

<div align="center">
  <img src="./public/assets/ss-youtube.png" alt="Ishara YouTube Live" width="32%" />
  <img src="./public/assets/ss-zoom.png" alt="Ishara Zoom Demo" width="32%" />
  <img src="./public/assets/ss-studio.png" alt="Ishara Custom Video Studio" width="32%" />
</div>

---

## 5. UN SDG Target 4.5 Alignment

Ishara directly targets **UN SDG 4.5** (*Eliminate disparities in education and ensure equal access to all levels of education and vocational training for persons with disabilities*) under **Official UN Indicator 4.5.1** (*Parity indices for education indicators*):

- **$0 for Deaf Learners:** `Ishara Live` provides 60 free signed minutes per day with no credit card required.
- **Deaf-Reviewed Institutional Scale:** Universities and course teams sign entire lecture archives in `Ishara Studio`, with paid Deaf reviewers approving certified minutes (`≥80%` comprehension gate) in `≤5 min` per video minute.
- **Year-3 Targets:** `1M min/yr` of educational video signed · `50,000` monthly deaf learners · `120` universities, publishers & broadcasters · `≥80%` Deaf-rated comprehension gate.

---

## 6. Project Structure

```text
.
├── app/
│   ├── globals.css          # Global editorial design tokens, navbar, SDG, team & mobile styles
│   ├── layout.jsx           # Root layout ("Ishara - Signed", favicon, Navbar, Footer)
│   ├── page.jsx             # Overview homepage (/)
│   ├── systems/page.jsx     # Systems Design & live Physics tracking lab (/systems)
│   ├── youtube/             # Ishara Live YouTube demo (/youtube)
│   ├── zoom/                # Zoom meeting demo (/zoom)
│   └── studio/              # Custom Video overlay editor & exporter (/studio)
├── components/
│   ├── HeroAslCanvas.jsx    # 60 fps 2D ASL hero avatar canvas
│   ├── Navbar.jsx           # Responsive navbar with beating demo CTAs
│   └── Footer.jsx           # Editorial dark coal footer
├── docs/
│   └── physics-tracking-demo.gif
├── public/assets/           # Motion JSONs, demo MP4s, team portraits, icon & screenshots
└── package.json             # Next.js 16 + React 19
```

---

## 7. Local Development & Vercel Deployment

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Deploy to Vercel

1. Import `zunayedmahmood/ishara-video-signed-language` in [Vercel](https://vercel.com).
2. Keep **Framework Preset:** `Next.js`, **Root Directory:** `./`, and **Build Command:** `npm run build`.
3. Click **Deploy**. All 7 routes are pre-rendered cleanly with zero environment variables required for the frontend demo.

---

## 8. Team

| Member | Affiliation |
| :--- | :--- |
| **Rudrojit Sarker** | Department of CSE, University of Dhaka |
| **Purnendo Banik** | Department of CSE, University of Dhaka |
| **Mahdi Mahmud** | Department of EEE, Islamic University of Technology |
| **Zunayed Mahmood Tahsin** | Department of CSE, University of Dhaka |
