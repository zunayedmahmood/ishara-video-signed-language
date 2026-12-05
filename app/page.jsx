import Link from "next/link";
import HeroAslCanvas from "../components/HeroAslCanvas";

export default function HomePage() {
  return (
    <main>
      {/* Hero (Edge-to-Edge with Torso Cut) */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>Making every lecture, video, and meeting accessible in sign language.</h1>
              <p>
                Paste a YouTube link or upload a video, and a sign language interpreter appears in sync. Signing should be a feature of every video player—as instant as captions, with Deaf signers in charge of quality.
              </p>
              <div className="hero-actions">
                <Link href="/youtube" className="btn btn-primary">
                  Try YT Live Transcription
                </Link>
                <Link href="/zoom" className="btn btn-red">
                  Launch Zoom Meeting Demo
                </Link>
              </div>
              <div className="hero-actions" style={{ marginTop: "10px" }}>
                <Link href="/studio" className="btn" style={{ background: "#44403C", color: "#FAF8F5", borderColor: "#44403C" }}>
                  Try Custom Video
                </Link>
                <Link href="/systems" className="btn">
                  Read Systems Design
                </Link>
              </div>
            </div>

            <HeroAslCanvas />
          </div>
        </div>
      </section>

      {/* Editorial Story & Stats (Sheet Rising Over Hero) */}
      <section className="section sheet-top">
        <div className="container">
          <div className="editorial-split">
            <div>
              <div className="section-label">Why Ishara Exists</div>
              <h2>
                500 hours uploaded every minute. <span className="accent">Almost none of it signed.</span>
              </h2>
            </div>
            <div className="editorial-prose">
              <p>
                The internet’s main classroom, newsroom, and help desk is video. Yet for millions of deaf people whose first language is sign language, auto-captions drop grammar, tone, and technical STEM terms—while human interpreters remain too scarce to scale to recorded media.
              </p>
              <p>
                Ishara translates spoken audio directly into synchronized American Sign Language with expressive facial grammar, putting Deaf signers in control of quality.
              </p>
              <div className="editorial-stats">
                <div>
                  <div className="editorial-stat-val">
                    70M<span>+</span>
                  </div>
                  <div className="editorial-stat-lbl">Deaf people worldwide across 300+ sign languages</div>
                </div>
                <div>
                  <div className="editorial-stat-val">
                    ~50<span>:1</span>
                  </div>
                  <div className="editorial-stat-lbl">ASL users per certified interpreter</div>
                </div>
                <div>
                  <div className="editorial-stat-val">0</div>
                  <div className="editorial-stat-lbl">Facial grammar markers preserved in text captions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Not Transcription? */}
      <section id="why-not-transcription" className="section" style={{ paddingTop: "12px", paddingBottom: "40px" }}>
        <div className="container">
          <div className="not-trans-card">
            <div className="not-trans-head">
              <div>
                <div className="section-label">Why Not Transcription?</div>
                <h2>
                  “Just turn on captions” assumes English is their first language.{" "}
                  <span className="accent">For many deaf people, it’s a second one.</span>
                </h2>
              </div>
              <p className="not-trans-sub">
                Speech-to-text captions solve hearing loss for late-deafened readers—not sign-first Deaf learners. Treating text transcription as equal access leaves out grammar, tone, and comprehension.
              </p>
            </div>

            <div className="not-trans-grid">
              <div className="not-trans-item">
                <div className="not-trans-stat">≠</div>
                <h3>Different Language &amp; Grammar</h3>
                <p>
                  ASL is an independent language with its own syntax and spatial word order—not English on the hands. Fluency in sign language does not guarantee effortless reading of rapid English text.
                </p>
                <span className="not-trans-src">ASL ≠ Signed English</span>
              </div>

              <div className="not-trans-item">
                <div className="not-trans-stat red">4th grade</div>
                <h3>The Written Reading Gap</h3>
                <p>
                  US national education data long reported a 4th-grade median English reading level among deaf high-school graduates—making dense, fast-paced lecture transcripts a constant cognitive barrier.
                </p>
                <span className="not-trans-src">IES / NCSER · Qi &amp; Mitchell</span>
              </div>

              <div className="not-trans-item">
                <div className="not-trans-stat">0</div>
                <h3>Facial Grammar &amp; STEM Loss</h3>
                <p>
                  Signers use eyebrow raises, head tilts, and amplitude to mark questions, negation, and emphasis. Captions drop all prosody—and auto-ASR routinely mangles STEM terms like <em>eigenvalue</em> or <em>Bernoulli</em>.
                </p>
                <span className="not-trans-src">0 Non-Manual Markers in Text</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where Ishara Works */}
      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="container">
          <div className="standard-box">
            <div className="standard-head">
              <div className="section-label">Built for Everyday Access</div>
              <h2>One sign engine, built for every screen where people learn and meet.</h2>
              <p>
                From university STEM lectures to live workplace calls and creator exports—starting with ASL and expanding to BSL and national sign languages.
              </p>
            </div>
            <div className="usecase-grid">
              <div className="usecase-card">
                <div className="usecase-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <div>
                  <h3>Open STEM &amp; University Lectures</h3>
                  <p>Make recorded courses, physics explainers, and tutorials immediately accessible in sign language without waiting weeks for manual captioning.</p>
                </div>
              </div>
              <div className="usecase-card">
                <div className="usecase-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14v-4z" />
                    <rect x="3" y="6" width="12" height="12" rx="2" />
                  </svg>
                </div>
                <div>
                  <h3>Live Video Meetings</h3>
                  <p>Join team standups, remote classes, and town halls with a dedicated ASL interpreter panel synced to active speakers.</p>
                </div>
              </div>
              <div className="usecase-card">
                <div className="usecase-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M9 8l6 4-6 4V8z" />
                  </svg>
                </div>
                <div>
                  <h3>Creator &amp; Studio Exports</h3>
                  <p>Upload any MP4, position and resize the ASL interpreter over any corner, and download a ready-to-publish signed video.</p>
                </div>
              </div>
              <div className="usecase-card">
                <div className="usecase-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div>
                  <h3>Healthcare &amp; Public Notices</h3>
                  <p>Deliver patient guidance, civic updates, and emergency briefings in clear sign language rather than dense text.</p>
                </div>
              </div>
              <div className="usecase-card">
                <div className="usecase-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <h3>Workplace Onboarding &amp; Safety</h3>
                  <p>Scale training modules, HR briefings, and compliance walkthroughs across distributed teams with consistent sign quality.</p>
                </div>
              </div>
              <div className="usecase-card">
                <div className="usecase-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <h3>Deaf-Reviewed Sign Quality</h3>
                  <p>Eyebrow markers, head tilt, and ASL word order are preserved—with interactive gloss review so Deaf signers set the bar.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Product Showcases */}
      <section className="section">
        <div className="container">
          <div className="showcase-header">
            <div className="section-label">Live Interactive Demos</div>
            <h2>Three working workflows—ready to try right now.</h2>
            <p>No mockups or static slides. Every product below runs live in your browser with frame-locked ASL playback.</p>
          </div>

          <div className="showcase-list">
            <div className="showcase-row">
              <div className="showcase-copy">
                <div className="showcase-pill">Ishara Live • Free for Learners</div>
                <h3>Paste any YouTube lecture, watch in ASL.</h3>
                <p>
                  Drop in a YouTube URL and watch with a synchronized sign language interpreter beside the player—staying locked to the playhead even when you pause, scrub, or rewind.
                </p>
                <ul className="showcase-bullets">
                  <li>Frame-locked synchronization across scrubs and speed changes</li>
                  <li>Built for technical STEM lectures and explainers</li>
                  <li>Zero browser extensions or installs required</li>
                </ul>
                <Link href="/youtube" className="btn btn-primary">
                  Try YT Live Transcription →
                </Link>
              </div>
              <div className="showcase-media">
                <img src="/assets/ss-youtube.png" alt="Ishara YouTube Live ASL interpreter interface showing Veritasium lecture" />
              </div>
            </div>

            <div className="showcase-row reverse">
              <div className="showcase-copy">
                <div className="showcase-pill">Live Calls • Workplaces &amp; Classrooms</div>
                <h3>Real-time ASL inside your live video calls.</h3>
                <p>
                  Join a live meeting with a dedicated, distraction-free ASL interpreter tile beside the speaker grid—keeping conversations flowing without caption lag.
                </p>
                <ul className="showcase-bullets">
                  <li>Dedicated interpreter panel alongside active speakers</li>
                  <li>One-click audio mute/unmute and clean meeting controls</li>
                  <li>Engineered for low-latency conversational turn-taking</li>
                </ul>
                <Link href="/zoom" className="btn btn-red">
                  Launch Zoom Meeting Demo →
                </Link>
              </div>
              <div className="showcase-media">
                <img src="/assets/ss-zoom.png" alt="Ishara Zoom live meeting demo with synchronized ASL interpreter panel" />
              </div>
            </div>

            <div className="showcase-row">
              <div className="showcase-copy">
                <div className="showcase-pill">Ishara Studio • Creators &amp; Teams</div>
                <h3>Upload a video, place the signer, export MP4.</h3>
                <p>
                  Bring your own MP4, MOV, or WebM talk, choose which corner the ASL avatar sits in, scale the overlay size live, and download a single composited video.
                </p>
                <ul className="showcase-bullets">
                  <li>4-corner overlay placement &amp; live percentage sizing</li>
                  <li>Instant preview over your uploaded footage</li>
                  <li>One-click composited MP4 download ready to publish</li>
                </ul>
                <Link href="/studio" className="btn" style={{ background: "#44403C", color: "#FAF8F5", borderColor: "#44403C" }}>
                  Try Custom Video Studio →
                </Link>
              </div>
              <div className="showcase-media">
                <img src="/assets/ss-studio.png" alt="Ishara Studio custom video editor with 40% Top-Left ASL overlay over TEDx talk" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section">
        <div className="container">
          <div className="section-label">Plans</div>
          <h2 className="section-title">Free for deaf viewers. Built for teams.</h2>
          <p className="section-sub">
            Ishara Live gives every deaf learner 60 free minutes per day. Creators, universities, and organizations subscribe to Ishara Studio.
          </p>

          <div className="live-free-banner">
            <div>
              <strong>Ishara Live — $0 forever for learners</strong>
              <div style={{ fontSize: "13px", color: "var(--grey)" }}>
                60 minutes/day of YouTube &amp; lecture interpretation, no credit card required.
              </div>
            </div>
            <Link href="/youtube" className="btn">
              Open YT Live
            </Link>
          </div>

          <div className="grid-3">
            <div className="pricing-card">
              <div>
                <h3>Creator</h3>
                <div className="price-tag">
                  $19 <span>/ month</span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--grey)" }}>For educators, YouTubers, and independent creators.</p>
                <ul className="feature-list">
                  <li>60 Studio minutes per month</li>
                  <li>AI draft in ASL</li>
                  <li>3 export layouts (Corner, Side-by-Side, Signer-only)</li>
                </ul>
              </div>
              <Link href="/studio" className="btn">
                Try Custom Video
              </Link>
            </div>

            <div className="pricing-card featured">
              <div className="pricing-badge">Most Popular</div>
              <div>
                <h3>Pro</h3>
                <div className="price-tag">
                  $79 <span>/ month</span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--grey)" }}>For course teams, startups, and accessibility leads.</p>
                <ul className="feature-list">
                  <li>300 Studio minutes per month</li>
                  <li>Interactive gloss review editor</li>
                  <li>Custom branding &amp; 1080p export</li>
                  <li>Live Zoom interpreter overlay</li>
                </ul>
              </div>
              <Link href="/zoom" className="btn btn-primary">
                Try Zoom Demo
              </Link>
            </div>

            <div className="pricing-card">
              <div>
                <h3>Organization</h3>
                <div className="price-tag">
                  $12k <span>/ year, from</span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--grey)" }}>For universities, broadcasters, transit &amp; government.</p>
                <ul className="feature-list">
                  <li>Team seats &amp; SSO</li>
                  <li>Deaf-certified minutes</li>
                  <li>Dedicated API &amp; LMS integration</li>
                </ul>
              </div>
              <Link href="/systems" className="btn">
                View Systems Design
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* UN SDG Target 4.5 */}
      <section id="sdg-4-5" className="section" style={{ padding: "72px 0" }}>
        <div className="container">
          <div className="sdg-card">
            <div className="sdg-top">
              <div>
                <div className="sdg-badge-row">
                  <span className="sdg-num">SDG 4.5</span>
                  <span className="sdg-ind">UN Indicator 4.5.1 · Education Parity</span>
                </div>
                <h2>Eliminating the disability gap in recorded video education.</h2>
              </div>
              <p className="sdg-lead">
                UN SDG Target 4.5 calls for equal access to all levels of education and vocational training for persons with disabilities. Recorded lectures and online courses are where deaf learners are left behind most—Ishara turns sign language into a built-in layer of every video player.
              </p>
            </div>

            <div className="sdg-pillars">
              <div className="sdg-pillar">
                <div className="sdg-pillar-kicker">01 · Barrier Removed</div>
                <h3>Beyond Second-Language Captions</h3>
                <p>
                  Auto-captions strip out facial grammar and mangle STEM terminology. Ishara translates audio directly to ASL gloss and non-manual markers so deaf learners study in their primary language.
                </p>
              </div>
              <div className="sdg-pillar">
                <div className="sdg-pillar-kicker">02 · Free Learner Access</div>
                <h3>$0 for Deaf Students</h3>
                <p>
                  With ~50 ASL users per certified interpreter ($75–$120/hr), live booking can’t cover recorded playlists. Ishara Live gives every deaf learner 60 free signed minutes per day.
                </p>
              </div>
              <div className="sdg-pillar">
                <div className="sdg-pillar-kicker">03 · Institutional Scale</div>
                <h3>Deaf-Reviewed Course Libraries</h3>
                <p>
                  Universities and e-learning teams sign entire lecture archives in Ishara Studio, with Deaf reviewers approving certified minutes (≥80% comprehension gate) in ≤5 min per video minute.
                </p>
              </div>
            </div>

            <div className="sdg-metrics">
              <div className="sdg-metric">
                <div className="sdg-metric-val">
                  1M<span> min/yr</span>
                </div>
                <div className="sdg-metric-lbl">Educational video signed by Year 3 (up from 50K in Year 1)</div>
              </div>
              <div className="sdg-metric">
                <div className="sdg-metric-val">50,000</div>
                <div className="sdg-metric-lbl">Deaf learners using Ishara monthly by Year 3</div>
              </div>
              <div className="sdg-metric">
                <div className="sdg-metric-val">120</div>
                <div className="sdg-metric-lbl">Universities, publishers &amp; broadcasters publishing signed video</div>
              </div>
              <div className="sdg-metric">
                <div className="sdg-metric-val">≥80%</div>
                <div className="sdg-metric-lbl">Deaf-rated comprehension gate before every release</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section id="team" className="section" style={{ padding: "24px 0 88px" }}>
        <div className="container">
          <div className="team-header">
            <div className="section-label">Meet the Team</div>
            <h2 className="section-title">The engineers behind Ishara.</h2>
            <p className="section-sub">Committed to building accessible, Deaf-centered video technology—not just captions.</p>
          </div>

          <div className="team-grid">
            <article className="team-card">
              <div className="team-photo">
                <img src="/assets/team-rudro.png" alt="Rudrojit Sarker" />
              </div>
              <h3>Rudrojit Sarker</h3>
              <p>Department of CSE, University of Dhaka</p>
            </article>

            <article className="team-card">
              <div className="team-photo">
                <img src="/assets/team-banik.png" alt="Purnendo Banik" />
              </div>
              <h3>Purnendo Banik</h3>
              <p>Department of CSE, University of Dhaka</p>
            </article>

            <article className="team-card">
              <div className="team-photo">
                <img src="/assets/team-mahdi.png" alt="Mahdi Mahmud" />
              </div>
              <h3>Mahdi Mahmud</h3>
              <p>Department of EEE, Islamic University of Technology</p>
            </article>

            <article className="team-card">
              <div className="team-photo">
                <img src="/assets/team-zunayed.png" alt="Zunayed Mahmood Tahsin" />
              </div>
              <h3>Zunayed Mahmood Tahsin</h3>
              <p>Department of CSE, University of Dhaka</p>
            </article>
          </div>
        </div>
      </section>

      {/* Dark Coal FAQ Accordion */}
      <section className="faq-band">
        <div className="container">
          <div className="faq-grid">
            <div className="faq-intro">
              <div className="section-label">Questions &amp; Answers</div>
              <h2>How Ishara works in practice.</h2>
              <p>
                Want to inspect the 4-stage pipeline, latency budget, and scaling architecture? Read our full{" "}
                <Link href="/systems" style={{ color: "#FCA5A5", textDecoration: "underline" }}>
                  Systems Design
                </Link>{" "}
                breakdown.
              </p>
            </div>

            <div className="faq-list">
              <details className="faq-item" open>
                <summary>Why aren’t auto-captions enough for Deaf viewers?</summary>
                <p>
                  Sign languages like ASL have their own grammar, word order, and facial markers for questions, negation, and emphasis. Reading fast English captions—especially when auto-captions mangle STEM terminology—forces viewers to translate a second language in real time.
                </p>
              </details>
              <details className="faq-item">
                <summary>How does Ishara keep ASL synchronized when I pause or scrub?</summary>
                <p>
                  Ishara locks the ASL motion stream directly to the source video’s media clock rather than playing a separate unlinked clip, so pausing, seeking, or changing playback speed keeps signing aligned frame-for-frame.
                </p>
              </details>
              <details className="faq-item">
                <summary>Can I customize the interpreter placement on my own videos?</summary>
                <p>
                  Yes. In Custom Video Studio, you can place the interpreter in any of the four corners, adjust overlay scale from 20% to 60%, preview in real time, and export a single composited MP4.
                </p>
              </details>
              <details className="faq-item">
                <summary>Which sign languages does Ishara support?</summary>
                <p>
                  Ishara launches with American Sign Language (ASL), with a modular architecture where adding British Sign Language (BSL) or Bangladeshi Sign Language (BdSL) requires a new sign library and grammar rules rather than rebuilding the product.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
