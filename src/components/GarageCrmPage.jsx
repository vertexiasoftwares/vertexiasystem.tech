import React, { useState, useEffect, useRef } from 'react';
import { Play, Check, Download, Car, ClipboardList, Wrench, Receipt } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import PixelCar from './PixelCar';
import CubeScene from './CubeScene';
import { triggerDownload } from '../constants/downloadUrls';
import { AnimatedCounter, FlowConnectorArrow } from '../utils/homeAnimations';
import { useSequentialPipeline } from '../utils/pipelineHook';
import {
  GARAGE_CRM_PRICING,
  GARAGE_DEMO_CHAPTERS,
  JOB_BOARD_COLUMNS,
  WORKFLOW_STEPS,
  FEATURES_LIST,
  GARAGE_FAQ,
} from '../constants/garageCrmData';
import './GarageCrmPage.css';

const GARAGE_YT_ID = 'RsQPO8FWn4M';

const GARAGE_PIPELINE_NODES = [
  {
    step: '01',
    title: 'Plate Check-In',
    caption: 'Returning car opens with prior service log',
    telemetry: 'PLATE KHI-4821 · CULTUS 2018',
    icon: Car,
  },
  {
    step: '02',
    title: 'Parts & Estimate',
    caption: 'Reserve stock items & send quote before repair',
    telemetry: 'BRAKE PADS + OIL · RS 14,200',
    icon: ClipboardList,
  },
  {
    step: '03',
    title: 'Bay Repair',
    caption: 'Assign mechanic and track live shop status',
    telemetry: 'BAY #02 · MECHANIC: IMRAN',
    icon: Wrench,
  },
  {
    step: '04',
    title: 'Invoice & Reminder',
    caption: 'Close bill and schedule next 5,000 km visit',
    telemetry: 'PAID · NEXT DUE: +5,000 KM',
    icon: Receipt,
  },
];

export default function GarageCrmPage() {
  // Demo video player & active chapter
  const bayPipelineRef = useRef(null);
  const bayTimeline = useSequentialPipeline(GARAGE_PIPELINE_NODES.length, bayPipelineRef, 2000);
  const [hasStarted, setHasStarted] = useState(false);
  const [startAt, setStartAt] = useState(0);
  const [playerKey, setPlayerKey] = useState(0);
  const [thumbSrc, setThumbSrc] = useState(`https://i.ytimg.com/vi/${GARAGE_YT_ID}/maxresdefault.jpg`);
  const [activeChapter, setActiveChapter] = useState(0);

  // FAQ Terminal Typing Effect
  const [activeFaq, setActiveFaq] = useState(0);
  const [typedAnswer, setTypedAnswer] = useState(GARAGE_FAQ[0].a);
  const typingTimerRef = useRef(null);

  // Closing CTA form state
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Download feedback toast state
  const [downloadToast, setDownloadToast] = useState(null);

  const handleDownloadGarage = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    triggerDownload('garageCrm');
    setDownloadToast('Downloading Vertexia-Garage-CRM-Suite-2.0.2-Setup.exe (v2.0.2)...');
    setTimeout(() => setDownloadToast(null), 4500);
  };

  useEffect(() => {
    // Scroll to top on mount
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // IntersectionObserver for scroll-reveal on below-the-fold elements
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isReducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('crm-in-view');
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      const elements = document.querySelectorAll('.crm-reveal, .crm-reveal-card');
      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }
  }, []);

  // FAQ terminal typing effect with reduced motion support
  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fullText = GARAGE_FAQ[activeFaq].a;

    if (isReducedMotion) {
      setTypedAnswer(fullText);
      return;
    }

    setTypedAnswer('');
    let n = 0;
    clearInterval(typingTimerRef.current);
    typingTimerRef.current = setInterval(() => {
      n += 2;
      setTypedAnswer(fullText.slice(0, n));
      if (n >= fullText.length) {
        clearInterval(typingTimerRef.current);
      }
    }, 18);

    return () => clearInterval(typingTimerRef.current);
  }, [activeFaq]);

  // Chapter seek & YouTube playback handlers
  const handleSeekChapter = (seekTime, idx) => {
    setHasStarted(true);
    setStartAt(seekTime);
    setPlayerKey((k) => k + 1);
    setActiveChapter(idx);
  };

  const handleStartPlayback = (e) => {
    if (e) {
      e.preventDefault?.();
      e.stopPropagation?.();
    }
    setHasStarted(true);
    setStartAt(0);
    setPlayerKey((k) => k + 1);
    setActiveChapter(0);
  };

  // Navigate to contact page
  const handleContactClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, '', '/contact');
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Navigate to pricing page
  const handlePricingClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, '', '/pricing');
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Scroll to section helper
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -20, duration: 1.3 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Form submit handler
  const handleCtaSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch('https://formsubmit.co/ajax/support@vertexiaagency.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          _subject: 'Garage CRM Suite Quote Request',
          product: 'Garage CRM & POS',
        }),
      });
    } catch (err) {
      console.warn('Submission notice:', err);
    } finally {
      setSubmitted(true);
    }
  };

  return (
    <div className="crm-page-root home-chatmate-theme">
      {/* Real Site Navbar */}
      <div className="page-container" style={{ paddingTop: '16px' }}>
        <Navbar theme="light" />
      </div>

      {/* =========================================================================
          SECTION 1: HERO (Dark #070708 + Pixel Car + 3 Stats)
          ========================================================================= */}
      <header className="crm-hero-sec" id="top">
        <div className="crm-wrap">
          <div className="crm-hero-grid">
            <div className="crm-hero-copy">
              <div className="crm-eb">[ Systems / Garage CRM &amp; POS ]</div>
              <h1 className="crm-h1">
                Garage CRM that keeps jobs <em>moving.</em>
              </h1>
              <p className="crm-lead">
                Vehicles, job cards, parts and invoices in one Windows app.
              </p>
              <div className="crm-cta-row">
                <a
                  href="/system/download/garage-crm"
                  onClick={handleDownloadGarage}
                  className="crm-btn crm-btn-br"
                  title="Try Garage CRM free for 1 month"
                >
                  <span>Try Free For 1 Month</span>
                  <i aria-hidden="true">↗</i>
                </a>
                <a
                  href="/contact"
                  onClick={handleContactClick}
                  className="crm-btn crm-btn-outline"
                >
                  <span>Request a Walkthrough</span>
                  <i aria-hidden="true">↗</i>
                </a>
              </div>
            </div>

            {/* Right: 62x19 Data-driven Pixel Sports Car */}
            <div className="crm-hero-visual">
              <PixelCar />
            </div>
          </div>

          {/* 3 Stats Bar */}
          <div className="crm-stats-row">
            <div className="crm-stat-box">
              <b className="crm-stat-val"><AnimatedCounter value={GARAGE_CRM_PRICING.oneTime} prefix="$" /></b>
              <span className="crm-stat-label">One-time license</span>
            </div>
            <div className="crm-stat-box">
              <b className="crm-stat-val"><AnimatedCounter value={GARAGE_CRM_PRICING.monthly} prefix="$" /></b>
              <span className="crm-stat-label">Per month, cloud</span>
            </div>
            <div className="crm-stat-box">
              <b className="crm-stat-val"><AnimatedCounter value={0} /></b>
              <span className="crm-stat-label">Surprise fees</span>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          SECTION 2: DEMO VIDEO SECTION (Workshop Day in 2 Minutes)
          ========================================================================= */}
      <section className="crm-sec crm-sec-light" id="demo">
        <div className="crm-wrap">
          <div className="crm-sec-head crm-reveal">
            <div>
              <div className="crm-eb">[ 01 / Demo ]</div>
              <h2 className="crm-h2">
                A workshop day in <em>two minutes.</em>
              </h2>
            </div>
            <p className="crm-head-p">
              From vehicle check-in to closing the daily ledger. Jump to a chapter or preview the workflow.
            </p>
          </div>

          <div className="crm-demo-grid">
            {/* Left: Lightweight Click-to-Load YouTube Player */}
            <div className="crm-player-box crm-reveal">
              <div className="crm-video-inner-container">
                {hasStarted ? (
                  <iframe
                    key={playerKey}
                    src={`https://www.youtube.com/embed/${GARAGE_YT_ID}?autoplay=1&start=${startAt}&rel=0`}
                    title="Vertexia Garage CRM Suite Demo Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="crm-yt-iframe"
                  />
                ) : (
                  <>
                    <img
                      src={thumbSrc}
                      alt="Vertexia Garage CRM Suite Software Demo"
                      loading="lazy"
                      className="crm-yt-thumb"
                      onError={() => setThumbSrc(`https://i.ytimg.com/vi/${GARAGE_YT_ID}/hqdefault.jpg`)}
                    />
                    <div className="crm-play-overlay" onClick={handleStartPlayback}>
                      <button
                        type="button"
                        className="crm-play-circle"
                        aria-label="Play YouTube workshop video demo"
                        onClick={handleStartPlayback}
                      >
                        <Play size={28} fill="currentColor" />
                      </button>
                      <span className="crm-play-hint">WATCH YOUTUBE WORKSHOP DEMO</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Chapter Seeking List */}
            <div className="crm-chapters-list crm-reveal">
              {GARAGE_DEMO_CHAPTERS.map((ch, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`crm-chapter-btn ${activeChapter === idx ? 'active' : ''}`}
                  onClick={() => handleSeekChapter(ch.time, idx)}
                >
                  <span className="ch-num">{ch.label}</span>
                  <span className="ch-info">
                    <b className="ch-title">{ch.title}</b>
                    <span className="ch-desc">{ch.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: JOB BOARD (Live Bay Pipeline + 4-Column Board)
          ========================================================================= */}
      <section className="crm-sec crm-sec-dark" id="board" ref={bayPipelineRef}>
        <div className="crm-wrap">
          <div className="crm-sec-head crm-reveal">
            <div>
              <div className="crm-eb">[ 02 / Job board ]</div>
              <h2 className="crm-h2">
                Every car in the shop, <em>at a glance.</em>
              </h2>
            </div>
            <p className="crm-head-p">
              Move a job from check-in to delivery and see what is waiting, in repair or ready for pickup.
            </p>
          </div>

          <div className="sys-flow-panel crm-reveal" style={{ marginBottom: '28px', marginTop: 0 }} aria-label="Live workshop job card lifecycle">
            <div className="sys-flow-header">
              <span className="sys-flow-badge">
                <span className="sys-live-dot" aria-hidden="true" />
                <span>LIVE WORKSHOP LIFECYCLE · SAMPLE VEHICLE TRACKER</span>
              </span>
              <span className="sys-flow-meta">
                Stage {bayTimeline.stage + 1}/4: {GARAGE_PIPELINE_NODES[bayTimeline.stage]?.title}
              </span>
            </div>

            <div className="sys-flow-row">
              {GARAGE_PIPELINE_NODES.map((node, idx) => {
                const IconComp = node.icon;
                const isActive = bayTimeline.stage === idx;
                return (
                  <React.Fragment key={node.step}>
                    <button
                      type="button"
                      className={`sys-flow-node ${isActive ? 'is-active' : ''}`}
                      onClick={() => bayTimeline.setManualStage(idx)}
                      onMouseLeave={() => bayTimeline.setManualStage(null)}
                    >
                      <div className="sys-node-top">
                        <span className="sys-node-icon" aria-hidden="true">
                          <IconComp size={16} />
                        </span>
                        <span className="sys-node-step">STAGE {node.step}</span>
                      </div>
                      <h3 className="sys-node-title">{node.title}</h3>
                      <p className="sys-node-caption">{node.caption}</p>
                      <div className="sys-node-telemetry">{node.telemetry}</div>
                    </button>
                    {idx < GARAGE_PIPELINE_NODES.length - 1 ? (
                      <FlowConnectorArrow
                        state={
                          bayTimeline.stage > idx
                            ? 'completed'
                            : bayTimeline.stage === idx && bayTimeline.traveling
                              ? 'traveling'
                              : 'idle'
                        }
                        progress={bayTimeline.stage === idx ? bayTimeline.progress : 0}
                      />
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Kanban Job Board */}
          <div
            className="crm-kanban-board crm-card-br crm-reveal"
            role="img"
            aria-label="Sample job board with four columns: Checked in, In repair, Ready, Delivered"
          >
            {JOB_BOARD_COLUMNS.map((col, colIdx) => (
              <div key={col.id} className="crm-kanban-col">
                <h4 className="crm-kanban-col-head">
                  <span>{col.title}</span>
                  <b>{col.count}</b>
                </h4>
                <div className="crm-kanban-cards">
                  {col.cards.map((card, idx) => (
                    <div
                      key={idx}
                      className={`crm-job-card ${
                        (card.isHot || (bayTimeline.stage === colIdx && idx === 0)) ? 'crm-card-hot' : ''
                      }`}
                    >
                      <span className="crm-card-plate">{card.plate}</span>
                      <strong className="crm-card-car">{card.car}</strong>
                      <span className="crm-card-details">{card.details}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="crm-board-footnote crm-reveal">
            Sample data shown for illustration.
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: WORKFLOW (Cream #E9E5DA - 4 Steps)
          ========================================================================= */}
      <section className="crm-sec crm-sec-light" id="workflow">
        <div className="crm-wrap">
          <div className="crm-sec-head crm-reveal">
            <div>
              <div className="crm-eb">[ 03 / Workflow ]</div>
              <h2 className="crm-h2">
                From check-in to delivery in <em>four steps.</em>
              </h2>
            </div>
            <p className="crm-head-p">
              It follows how a workshop already runs, so your team doesn’t need weeks of training.
            </p>
          </div>

          <div className="crm-flow-grid">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="crm-flow-step crm-reveal-card"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <i className="crm-flow-corner" aria-hidden="true" />
                <span className="crm-flow-num">{step.num}</span>
                <h3 className="crm-flow-title">{step.title}</h3>
                <p className="crm-flow-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: FEATURES (Dark #070708 - 8 Workshop Cards)
          ========================================================================= */}
      <section className="crm-sec crm-sec-dark" id="features">
        <div className="crm-wrap">
          <div className="crm-sec-head crm-reveal">
            <div>
              <div className="crm-eb">[ 04 / Features ]</div>
              <h2 className="crm-h2">
                Built for the <em>workshop.</em>
              </h2>
            </div>
            <p className="crm-head-p">
              Practical tools for garages, not a generic CRM with a car icon.
            </p>
          </div>

          <div className="crm-feat-grid">
            {FEATURES_LIST.map((feat, idx) => (
              <div
                key={idx}
                className={`crm-card crm-card-br crm-reveal-card ${
                  feat.isSpan2 ? 'crm-card-dark crm-card-span2' : 'crm-card-light'
                }`}
                style={{ transitionDelay: `${(idx % 3) * 0.1}s` }}
              >
                <span className="crm-card-tag">{feat.tag}</span>
                <h3 className="crm-feat-title">{feat.title}</h3>
                <p className="crm-feat-desc">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: VEHICLE HISTORY (Cream #E9E5DA - Split Terminal Panel)
          ========================================================================= */}
      <section className="crm-sec crm-sec-light" id="history">
        <div className="crm-wrap crm-split-grid">
          <div className="crm-split-copy crm-reveal">
            <div className="crm-eb">[ Vehicle history ]</div>
            <h2 className="crm-h2">
              Every car <em>remembers.</em>
            </h2>
            <ul className="crm-tick-list">
              <li>Full service history, found by plate number</li>
              <li>See what parts were used and what was charged</li>
              <li>Know when the next service is due</li>
              <li>Quote repeat jobs faster from past work</li>
            </ul>
          </div>

          {/* Right: Vehicle History Terminal Panel */}
          <div className="crm-terminal-box crm-card-br crm-reveal">
            <div className="crm-terminal-bar">
              <div className="term-dots">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>
              <span className="term-title">garage — history</span>
            </div>
            <div className="crm-terminal-body">
              <div>
                <span className="term-muted">$</span> garage history --plate KHI-4821
              </div>
              <div className="term-muted">&gt; Suzuki Cultus 2018 · 3 visits</div>
              <div>&gt; Jan · Oil and filter change</div>
              <div>&gt; Jun · Front brake pads</div>
              <div className="term-green">
                &gt; Nov · AC service · next due in May ✓<span className="term-cursor" />
              </div>
              <div className="term-sample-tag">sample data</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: PRICING (Dark #070708 - One-Time & Monthly Cards)
          ========================================================================= */}
      <section className="crm-sec crm-sec-dark" id="pricing">
        <div className="crm-wrap">
          <div className="crm-sec-head crm-reveal">
            <div>
              <div className="crm-eb">[ 05 / Pricing ]</div>
              <h2 className="crm-h2">
                Clear prices, <em>no surprises.</em>
              </h2>
            </div>
            <p className="crm-head-p">
              Own the software for life, or pay monthly for cloud access. Prices in USD.
            </p>
          </div>

          <div className="crm-pricing-grid">
            {/* Card 1: One-time license (Light Card) */}
            <div className="crm-price-card crm-price-light crm-card-br crm-reveal-card">
              <span className="crm-price-tag">01 · One-time license</span>
              <h3 className="crm-price-title">Garage CRM &amp; POS</h3>
              <p className="crm-price-sub">
                Complete software with lifetime ownership and zero recurring fees.
              </p>
              <div className="crm-price-amount">
                ${GARAGE_CRM_PRICING.oneTime}
                <small>Fixed price</small>
              </div>

              <ul className="crm-price-bullets">
                <li>Offline-first local database and workshop sync</li>
                <li>Job cards, vehicle history and automated invoicing</li>
                <li>Unlimited customers, vehicles, mechanics and parts</li>
                <li>Lifetime license, pay once, keep forever</li>
                <li>30 days of launch setup and onboarding support</li>
              </ul>

              <a href="/pricing" onClick={handlePricingClick} className="crm-btn crm-btn-br">
                <span>Get one-time license</span>
                <i aria-hidden="true">↗</i>
              </a>
            </div>

            {/* Card 2: Monthly access (Dark Card) */}
            <div
              className="crm-price-card crm-price-dark crm-card-br crm-reveal-card"
              style={{ transitionDelay: '0.15s' }}
            >
              <span className="crm-price-tag">02 · Monthly access</span>
              <h3 className="crm-price-title">Garage CRM Cloud</h3>
              <p className="crm-price-sub">
                Low upfront cost with automated cloud sync, hosting and updates.
              </p>
              <div className="crm-price-amount">
                ${GARAGE_CRM_PRICING.monthly}
                <small>Per month</small>
              </div>

              <ul className="crm-price-bullets">
                <li>Full cloud access to Garage CRM Suite</li>
                <li>Real-time multi-branch and workshop synchronization</li>
                <li>Automated daily offsite cloud backups and recovery</li>
                <li>Continuous feature updates and patches</li>
                <li>Priority WhatsApp, phone and remote desktop support</li>
              </ul>

              <a href="/pricing" onClick={handlePricingClick} className="crm-btn crm-btn-br">
                <span>Start monthly plan</span>
                <i aria-hidden="true">↗</i>
              </a>
            </div>
          </div>

          <div className="crm-pricing-footnote crm-reveal">
            Fixed prices · No lock-in · Cancel with 30 days notice
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: FAQ (Cream #E9E5DA - Terminal Simulator)
          ========================================================================= */}
      <section className="crm-sec crm-sec-light" id="faq">
        <div className="crm-wrap">
          <div className="crm-sec-head crm-reveal">
            <div>
              <div className="crm-eb">[ 06 / FAQ ]</div>
              <h2 className="crm-h2">
                Questions, <em>answered.</em>
              </h2>
            </div>
            <p className="crm-head-p">
              Pick a question. The answer runs in the terminal, like everything else we ship.
            </p>
          </div>

          <div className="crm-faq-grid">
            {/* Left: Questions List */}
            <div className="crm-faq-questions crm-reveal">
              {GARAGE_FAQ.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`crm-faq-btn ${activeFaq === idx ? 'active' : ''}`}
                  onClick={() => setActiveFaq(idx)}
                >
                  <span className="faq-num">0{idx + 1}</span>
                  <span className="faq-q-text">{item.q}</span>
                </button>
              ))}
            </div>

            {/* Right: Terminal Simulator */}
            <div className="crm-terminal-box crm-card-br crm-reveal">
              <div className="crm-terminal-bar">
                <div className="term-dots">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>
                <span className="term-title">vertexia — zsh</span>
              </div>
              <div className="crm-terminal-body">
                <div>
                  <span className="term-muted">$</span> vertexia faq -q 0{activeFaq + 1}
                </div>
                <div className="term-muted">&gt; {GARAGE_FAQ[activeFaq].q}</div>
                <div className="term-ans">
                  {typedAnswer}
                  <span className="term-cursor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: CLOSING CTA (Put Garage CRM in your workshop with 3D Cube)
          ========================================================================= */}
      <section className="crm-closing-cta-sec">
        <div className="crm-wrap crm-cta-grid">
          <div className="crm-cta-copy crm-reveal">
            <div className="crm-eb">[ Get started ]</div>
            <h2 className="crm-h2">
              Put Garage CRM <em>in your workshop.</em>
            </h2>
            <p className="crm-cta-desc">
              Tell us about your garage. You get a reply within one business day and help moving your existing customer and vehicle records in.
            </p>

            {submitted ? (
              <div className="crm-cta-success">
                <Check size={18} />
                <span>Thank you! We will reply within 1 business day.</span>
              </div>
            ) : (
              <form className="crm-cta-form" onSubmit={handleCtaSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter your email..."
                  aria-label="Email address"
                  className="crm-email-input"
                />
                <button type="submit" className="crm-btn crm-btn-br">
                  <span>Get a quote</span>
                  <i aria-hidden="true">↗</i>
                </button>
              </form>
            )}
          </div>

          {/* Right: 3D Interactive Three.js Cube */}
          <div className="crm-cta-cube-col crm-reveal">
            <CubeScene variant="light" />
          </div>
        </div>
      </section>

      {/* Floating Download Toast */}
      {downloadToast && (
        <div className="crm-download-toast" role="status" aria-live="polite">
          <Download size={16} className="crm-toast-icon" />
          <span>{downloadToast}</span>
        </div>
      )}

      {/* Real Site Footer */}
      <Footer theme="light" />
    </div>
  );
}
