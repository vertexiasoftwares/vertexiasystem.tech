import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  FileText,
  Maximize2,
  MessageSquare,
  Play,
  Plug,
  Radio,
  Send,
  Users,
  X,
  Zap,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import {
  CHATMATE_CORE_FEATURES,
  CHATMATE_FAQ_ITEMS,
  CHATMATE_INDUSTRY_CASES,
  CHATMATE_INVOICE_STAGES,
  CHATMATE_LOGIN_URL,
  CHATMATE_PLAN_LIMITS,
  CHATMATE_PRICING,
  CHATMATE_SHOWCASE_ITEMS,
  CHATMATE_WORKFLOW_STEPS,
} from '../constants/chatMateData';
import './ChatMatePage.css';

const CHATMATE_YT_ID = 'eeOKIl9LnVc';

const CHATMATE_DEMO_CHAPTERS = [
  { label: '01', title: 'Shared Inbox', desc: 'Assign chats, reply with templates, and track leads.', time: 0 },
  { label: '02', title: 'Broadcasts', desc: 'Consent-safe campaigns to opted-in WhatsApp lists.', time: 20 },
  { label: '03', title: 'Automations', desc: 'Keyword triggers, greeting rules, and follow-up flows.', time: 45 },
  { label: '04', title: 'AI Assistant', desc: 'Draft instant customer answers using your API key.', time: 70 },
  { label: '05', title: 'POS & Invoices', desc: 'Deliver PDF bills and status updates automatically.', time: 95 },
];

const FEATURE_ICONS = {
  inbox: MessageSquare,
  leads: Users,
  broadcasts: Radio,
  automations: Zap,
  ai: Bot,
  integration: Plug,
};

// Exact percentage coordinates measured directly on each genuine screenshot
const DEMO_SEQUENCES = {
  'showcase-inbox': [
    { x: 6.5, y: 16.5, label: 'Open Shared Inbox' },
    { x: 23.5, y: 28.5, label: 'Select Ayesha Store conversation' },
    { x: 56.0, y: 93.5, label: 'Compose WhatsApp reply' },
    { x: 34.5, y: 93.5, label: 'Send reply' },
  ],
  'showcase-broadcasts': [
    { x: 94.2, y: 13.8, label: 'New Broadcast campaign' },
    { x: 25.0, y: 28.0, label: 'Review campaign audience' },
    { x: 58.2, y: 28.0, label: '120 opted-in recipients' },
    { x: 65.5, y: 28.0, label: 'Track delivery progress' },
  ],
  'showcase-automations': [
    { x: 93.5, y: 13.8, label: 'Create Automation' },
    { x: 23.5, y: 34.0, label: 'Welcome Message template' },
    { x: 28.0, y: 51.0, label: 'Active greeting workflow' },
    { x: 94.0, y: 52.5, label: 'Enable automation rule' },
  ],
  'showcase-ai': [
    { x: 19.2, y: 22.8, label: 'Playground tab' },
    { x: 25.2, y: 22.8, label: 'Setup tab (BYOK)' },
    { x: 30.2, y: 22.8, label: 'Usage tab' },
    { x: 94.5, y: 70.5, label: 'Verify API key' },
  ],
  'showcase-pipelines': [
    { x: 25.0, y: 49.0, label: 'Stage 1: New Inquiry' },
    { x: 46.0, y: 49.0, label: 'Stage 2: Qualified' },
    { x: 67.0, y: 49.0, label: 'Stage 3: Invoice Sent' },
    { x: 88.0, y: 49.0, label: 'Stage 4: Won' },
  ],
};

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Continuous smooth directional SVG connector:
 * progress (0..1) draws the solid purple arrow from left to right and moves a data pulse.
 */
function DirectionalArrow({ state, progress }) {
  // state: 'idle' | 'traveling' | 'completed'
  const lineRatio = state === 'completed' ? 1 : state === 'traveling' ? progress : 0;
  const dashOffset = 42 * (1 - lineRatio);
  const pulseX = 4 + 36 * progress;

  return (
    <div className="cm2-seq-arrow" aria-hidden="true">
      <svg width="56" height="20" viewBox="0 0 56 20" fill="none">
        {/* Base subtle track */}
        <line x1="2" y1="10" x2="48" y2="10" stroke="#e9e5f5" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M44 5L51 10L44 15"
          stroke={state === 'completed' ? '#7c3aed' : '#ddd6fe'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Progressively drawn active purple line */}
        <line
          x1="2"
          y1="10"
          x2="44"
          y2="10"
          stroke="#7c3aed"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="42"
          strokeDashoffset={dashOffset}
        />
        {/* Traveling glowing pulse */}
        {state === 'traveling' ? (
          <circle
            cx={pulseX}
            cy="10"
            r="4"
            fill="#7c3aed"
            style={{ filter: 'drop-shadow(0 0 6px rgba(124,58,237,0.9))' }}
          />
        ) : null}
      </svg>
    </div>
  );
}

function AnimatedCounter({ value, prefix = '', suffix = '', active }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !active) {
      setDisplay(value);
      return;
    }
    let rafId = null;
    const start = performance.now();
    const duration = 1100;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [value, active]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function InteractiveCursorDemo({ id, inView }) {
  const steps = DEMO_SEQUENCES[id];
  const stageRef = useRef(null);
  const [cursorState, setCursorState] = useState(() => ({
    x: steps?.[0]?.x ?? 50,
    y: steps?.[0]?.y ?? 50,
    clicking: false,
    rippleKey: 0,
    stepIdx: 0,
  }));

  useEffect(() => {
    if (!steps || steps.length === 0) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !inView) return;

    const STEP_MS = 2300;
    const TOTAL_MS = steps.length * STEP_MS;
    const startTime = performance.now();
    let rafId = null;
    let lastClickSlot = -1;

    const tick = (now) => {
      const elapsed = (now - startTime) % TOTAL_MS;
      const idx = Math.floor(elapsed / STEP_MS);
      const local = (elapsed % STEP_MS) / STEP_MS;
      const prev = steps[(idx - 1 + steps.length) % steps.length];
      const curr = steps[idx];

      let x = curr.x;
      let y = curr.y;
      if (local < 0.45) {
        const eased = easeInOutCubic(local / 0.45);
        x = prev.x + (curr.x - prev.x) * eased;
        y = prev.y + (curr.y - prev.y) * eased;
      }

      const clicking = local >= 0.56 && local <= 0.72;
      let rippleKey = lastClickSlot;
      if (local >= 0.58 && lastClickSlot !== idx) {
        lastClickSlot = idx;
        rippleKey = idx + Math.floor(now / TOTAL_MS) * 10;
      }

      setCursorState((s) =>
        Math.abs(s.x - x) < 0.05 &&
        Math.abs(s.y - y) < 0.05 &&
        s.clicking === clicking &&
        s.stepIdx === idx &&
        s.rippleKey === rippleKey
          ? s
          : { x, y, clicking, rippleKey, stepIdx: idx }
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [steps, inView]);

  if (!steps) return null;
  const activeStep = steps[cursorState.stepIdx] || steps[0];

  return (
    <div ref={stageRef} className="cm2-demo-overlay">
      <span className="cm2-demo-tag">Illustrative demonstration</span>

      {/* Small precise target ring at the real UI control */}
      <span
        className="cm2-target-outline"
        style={{
          left: `${activeStep.x}%`,
          top: `${activeStep.y}%`,
          opacity: cursorState.clicking ? 1 : 0.45,
        }}
      />

      {/* Click ripple */}
      {cursorState.clicking ? (
        <span
          key={cursorState.rippleKey}
          className="cm2-click-ripple"
          style={{ left: `${activeStep.x}%`, top: `${activeStep.y}%` }}
        />
      ) : null}

      {/* Standard computer mouse pointer */}
      <svg
        className={`cm2-real-cursor ${cursorState.clicking ? 'is-clicking' : ''}`}
        style={{
          left: `${cursorState.x}%`,
          top: `${cursorState.y}%`,
        }}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 3L19 12.5L12.2 14.1L9.5 20.5L5 3Z"
          fill="#18181b"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>

      <div className="cm2-demo-caption">
        <span className="cm2-demo-caption-dot" />
        <span>{activeStep.label}</span>
      </div>
    </div>
  );
}

function ProductScreenshotFrame({ src, alt, overlayId, onPreview }) {
  const frameRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="cm2-shot-frame">
      <div className="cm2-shot-bar">
        <div className="cm2-shot-dots" aria-hidden="true">
          <span className="cm2-shot-dot" />
          <span className="cm2-shot-dot" />
          <span className="cm2-shot-dot" />
        </div>
        <button
          type="button"
          className="cm2-zoom-btn"
          onClick={() => onPreview({ src, alt })}
          aria-label={`View full-size ${alt}`}
        >
          <Maximize2 size={12} />
          <span>Full size</span>
        </button>
      </div>
      <div className="cm2-shot-stage">
        <img src={src} alt={alt} className="cm2-shot-img" />
        {overlayId ? <InteractiveCursorDemo id={overlayId} inView={inView} /> : null}
      </div>
    </div>
  );
}

/**
 * Shared hook for coordinated 4-stage sequential pipeline:
 * Stage dwell -> line draw + pulse travel -> next stage activation -> smooth reset.
 */
function useSequentialPipeline(stageCount, sectionRef) {
  const [inView, setInView] = useState(false);
  const [timeline, setTimeline] = useState({ stage: 0, traveling: false, progress: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !inView) return;

    const STAGE_MS = 1900;
    const TRAVEL_START = 0.45; // 45% dwell, 55% pulse travel to next stage
    const TOTAL_MS = stageCount * STAGE_MS;
    const start = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsed = (now - start) % TOTAL_MS;
      const stage = Math.floor(elapsed / STAGE_MS);
      const local = (elapsed % STAGE_MS) / STAGE_MS;
      const traveling = stage < stageCount - 1 && local >= TRAVEL_START;
      const progress = traveling ? easeInOutCubic((local - TRAVEL_START) / (1 - TRAVEL_START)) : 0;

      setTimeline((prev) =>
        prev.stage === stage && prev.traveling === traveling && Math.abs(prev.progress - progress) < 0.02
          ? prev
          : { stage, traveling, progress }
      );
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [stageCount, inView]);

  return timeline;
}

export default function ChatMatePage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [countersActive, setCountersActive] = useState(false);
  const [hasVideoStarted, setHasVideoStarted] = useState(false);
  const [startAt, setStartAt] = useState(0);
  const [playerKey, setPlayerKey] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [thumbSrc, setThumbSrc] = useState(`https://i.ytimg.com/vi/${CHATMATE_YT_ID}/maxresdefault.jpg`);
  const [previewShot, setPreviewShot] = useState(null);

  const countersRef = useRef(null);
  const workflowRef = useRef(null);
  const invoiceRef = useRef(null);

  const wfTimeline = useSequentialPipeline(CHATMATE_WORKFLOW_STEPS.length, workflowRef);
  const invTimeline = useSequentialPipeline(CHATMATE_INVOICE_STAGES.length, invoiceRef);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll('.cm2-reveal');
    if (reduced) {
      els.forEach((el) => el.classList.add('cm2-in'));
      setCountersActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('cm2-in');
            if (entry.target === countersRef.current) setCountersActive(true);
          } else {
            entry.target.classList.remove('cm2-in');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!previewShot) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewShot(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewShot]);

  const scrollToDemo = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const target = document.querySelector('#demo-request');
    if (target) {
      if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20, duration: 1.1 });
      else target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch('https://formsubmit.co/ajax/support@vertexiaagency.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          _subject: 'ChatMate CRM Demo Request (Internal Testing)',
          product: 'ChatMate CRM by Vertexia',
        }),
      });
    } catch (err) {
      console.warn('Demo request notice:', err);
    } finally {
      setSubmitted(true);
    }
  };

  return (
    <div className="cm2-root home-chatmate-theme">
      <div className="cm2-nav-shell">
        <div className="page-container">
          <Navbar theme="light" />
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <header className="cm2-hero">
        <div className="cm2-wrap">
          <div className="cm2-hero-grid">
            <div>
              <div className="cm2-badge">
                <span className="cm2-badge-dot" aria-hidden="true" />
                <span>ChatMate CRM by Vertexia · Internal Testing</span>
              </div>
              <h1 className="cm2-h1">
                Turn <span>WhatsApp conversations</span> into business growth.
              </h1>
              <p className="cm2-lead">
                Manage customer conversations, automate follow-ups, send invoices and connect your business software — all from one workspace.
              </p>
              <div className="cm2-actions">
                <a href="#demo-request" onClick={scrollToDemo} className="cm2-btn-primary">
                  <span>Request a Demo</span>
                  <ArrowRight size={16} className="cm2-btn-arrow" />
                </a>
                <a
                  href={CHATMATE_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cm2-btn-secondary"
                >
                  <span>Customer Login</span>
                  <ArrowRight size={16} className="cm2-btn-arrow" />
                </a>
              </div>
            </div>

            <ProductScreenshotFrame
              src="/products/chatmate-hero.png"
              alt="ChatMate CRM dashboard screenshot"
              onPreview={setPreviewShot}
            />
          </div>
        </div>
      </header>

      {/* 2. PRODUCT DEMO VIDEO SECTION (Compact 2-Column Player + Interactive Chapters) */}
      <section className="cm2-section cm2-section-soft" id="demo-video">
        <div className="cm2-wrap">
          <div className="cm2-demo-head cm2-reveal">
            <div>
              <div className="cm2-eyebrow">[ 01 / Demo ] · Product Walkthrough</div>
              <h2 className="cm2-h2">See ChatMate in action.</h2>
            </div>
            <p className="cm2-sub" style={{ marginTop: 0, maxWidth: '400px' }}>
              From shared WhatsApp inbox to automated invoices. Press play or jump to a chapter.
            </p>
          </div>

          <div className="cm2-demo-grid">
            <div className="cm2-video-shell cm2-reveal">
              <div className="cm2-video-aspect">
                {hasVideoStarted ? (
                  <iframe
                    key={playerKey}
                    src={`https://www.youtube.com/embed/${CHATMATE_YT_ID}?autoplay=1&start=${startAt}&rel=0`}
                    title="ChatMate CRM by Vertexia — Product Walkthrough"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
                  />
                ) : (
                  <>
                    <img
                      src={thumbSrc}
                      alt="ChatMate CRM Product Walkthrough Thumbnail"
                      loading="lazy"
                      className="cm2-video-poster"
                      onError={() => setThumbSrc(`https://i.ytimg.com/vi/${CHATMATE_YT_ID}/hqdefault.jpg`)}
                    />
                    <div
                      className="cm2-video-overlay"
                      onClick={() => {
                        setHasVideoStarted(true);
                        setStartAt(0);
                        setPlayerKey((k) => k + 1);
                        setActiveChapter(0);
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label="Play ChatMate CRM YouTube walkthrough"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setHasVideoStarted(true);
                          setStartAt(0);
                          setPlayerKey((k) => k + 1);
                          setActiveChapter(0);
                        }
                      }}
                    >
                      <button
                        type="button"
                        className="cm2-play-circle"
                        aria-label="Play YouTube video walkthrough"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHasVideoStarted(true);
                          setStartAt(0);
                          setPlayerKey((k) => k + 1);
                          setActiveChapter(0);
                        }}
                      >
                        <Play size={26} fill="currentColor" />
                      </button>
                      <span className="cm2-play-hint">WATCH YOUTUBE WALKTHROUGH</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Side Text & Interactive Chapters */}
            <div className="cm2-chapters-list cm2-reveal">
              {CHATMATE_DEMO_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.label}
                  type="button"
                  className={`cm2-chapter-btn ${activeChapter === idx ? 'is-active' : ''}`}
                  onClick={() => {
                    setHasVideoStarted(true);
                    setStartAt(ch.time);
                    setPlayerKey((k) => k + 1);
                    setActiveChapter(idx);
                  }}
                >
                  <span className="cm2-ch-num">{ch.label}</span>
                  <span className="cm2-ch-info">
                    <b className="cm2-ch-title">{ch.title}</b>
                    <span className="cm2-ch-desc">{ch.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES */}
      <section className="cm2-section" id="features">
        <div className="cm2-wrap">
          <div className="cm2-reveal">
            <div className="cm2-eyebrow">Core Capabilities</div>
            <h2 className="cm2-h2">Everything your team needs on WhatsApp Business</h2>
            <p className="cm2-sub">
              Built on the official WhatsApp Business Cloud API with isolated business workspaces and encrypted credentials.
            </p>
          </div>

          <div className="cm2-feat-grid">
            {CHATMATE_CORE_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[feat.id] || MessageSquare;
              return (
                <article
                  key={feat.id}
                  className="cm2-feat-card cm2-reveal"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                >
                  <div className="cm2-feat-icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="cm2-feat-title">{feat.title}</h3>
                  <p className="cm2-feat-desc">{feat.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW CHATMATE WORKS (Coordinated sequential pipeline) */}
      <section ref={workflowRef} className="cm2-section cm2-section-soft" id="how-it-works">
        <div className="cm2-wrap">
          <div className="cm2-reveal">
            <div className="cm2-eyebrow">How ChatMate Works</div>
            <h2 className="cm2-h2">From WhatsApp connection to automated growth</h2>
          </div>

          <div className="cm2-seq-row cm2-reveal">
            {CHATMATE_WORKFLOW_STEPS.map((item, idx) => (
              <React.Fragment key={item.step}>
                <div className={`cm2-seq-card ${wfTimeline.stage === idx ? 'is-active' : ''}`}>
                  <div className="cm2-seq-icon">
                    <span style={{ fontSize: '13px', fontWeight: 700 }}>{item.step}</span>
                  </div>
                  <h3 className="cm2-feat-title">{item.title}</h3>
                  <p className="cm2-feat-desc">{item.desc}</p>
                </div>
                {idx < CHATMATE_WORKFLOW_STEPS.length - 1 ? (
                  <DirectionalArrow
                    state={
                      wfTimeline.stage > idx
                        ? 'completed'
                        : wfTimeline.stage === idx && wfTimeline.traveling
                          ? 'traveling'
                          : 'idle'
                    }
                    progress={wfTimeline.stage === idx ? wfTimeline.progress : 0}
                  />
                ) : null}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BUSINESS SOFTWARE INTEGRATION (Sequential AutoFlow CRM -> WhatsApp Invoice) */}
      <section ref={invoiceRef} className="cm2-section" id="integration">
        <div className="cm2-wrap">
          <div className="cm2-reveal">
            <div className="cm2-eyebrow">Business Software Integration · Illustrative Flow</div>
            <h2 className="cm2-h2">Invoice created → ChatMate API → WhatsApp delivery</h2>
            <p className="cm2-sub">
              Demonstrating how an invoice created in AutoFlow CRM or your POS travels through ChatMate to reach a customer&apos;s WhatsApp.
            </p>
          </div>

          <div className="cm2-integration-box cm2-reveal">
            <div className="cm2-seq-row" style={{ marginTop: 0 }}>
              {CHATMATE_INVOICE_STAGES.map((stage, idx) => {
                const icons = [FileText, Plug, Send, CheckCircle2];
                const StageIcon = icons[idx] || FileText;
                return (
                  <React.Fragment key={stage.id}>
                    <div className={`cm2-seq-card ${invTimeline.stage === idx ? 'is-active' : ''}`}>
                      <div className="cm2-seq-icon">
                        <StageIcon size={18} />
                      </div>
                      <h3 className="cm2-feat-title" style={{ fontSize: '15px' }}>{stage.title}</h3>
                      <p className="cm2-feat-desc" style={{ fontSize: '13px' }}>{stage.sub}</p>
                    </div>
                    {idx < CHATMATE_INVOICE_STAGES.length - 1 ? (
                      <DirectionalArrow
                        state={
                          invTimeline.stage > idx
                            ? 'completed'
                            : invTimeline.stage === idx && invTimeline.traveling
                              ? 'traveling'
                              : 'idle'
                        }
                        progress={invTimeline.stage === idx ? invTimeline.progress : 0}
                      />
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="cm2-invoice-preview-grid">
              <div className={`cm2-sample-invoice ${invTimeline.stage <= 1 ? 'is-active' : ''}`}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#7c3aed', marginBottom: '6px' }}>
                  ILLUSTRATIVE AUTOFLOW CRM INVOICE
                </div>
                <div><strong>Invoice #INV-2049 (Sample)</strong> · Status: Paid</div>
                <div style={{ marginTop: '4px', color: '#52525b' }}>
                  Customer: Bilal (Sample) · Total: PKR 4,850 · Trigger: POST /api/v1/messages
                </div>
              </div>

              <div className={`cm2-whatsapp-preview ${invTimeline.stage >= 2 ? 'is-delivered' : ''}`}>
                <div style={{ fontSize: '11px', color: '#a78bfa', fontWeight: 700, marginBottom: '4px' }}>
                  ILLUSTRATIVE WHATSAPP MESSAGE {invTimeline.stage === 3 ? '· DELIVERED ✓' : ''}
                </div>
                Hello Bilal, your Invoice <strong>#INV-2049</strong> (PKR 4,850) from AutoFlow CRM is ready. Your PDF receipt is attached.
              </div>
            </div>

            <div className="cm2-industries">
              {CHATMATE_INDUSTRY_CASES.map((item) => (
                <div key={item.industry} className="cm2-industry-card">
                  <h3 className="cm2-feat-title" style={{ fontSize: '15px' }}>{item.industry}</h3>
                  <p className="cm2-feat-desc" style={{ fontSize: '13px' }}>{item.useCase}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRODUCT SHOWCASE (Large genuine screenshots + calibrated mouse cursor demos) */}
      <section className="cm2-section cm2-section-soft" id="showcase">
        <div className="cm2-wrap">
          <div className="cm2-reveal">
            <div className="cm2-eyebrow">Product Showcase</div>
            <h2 className="cm2-h2">Inside the ChatMate CRM workspace</h2>
          </div>

          <div className="cm2-showcase-list">
            {CHATMATE_SHOWCASE_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                className={`cm2-showcase-row cm2-reveal ${idx % 2 === 1 ? 'is-reversed' : ''}`}
              >
                <div>
                  <div className="cm2-eyebrow">{item.eyebrow}</div>
                  <h3 className="cm2-h2" style={{ fontSize: 'clamp(1.4rem, 2vw, 1.85rem)' }}>
                    {item.title}
                  </h3>
                  <p className="cm2-sub">{item.desc}</p>
                </div>
                <div className="cm2-showcase-media">
                  <ProductScreenshotFrame
                    src={item.image}
                    alt={item.alt}
                    overlayId={item.id}
                    onPreview={setPreviewShot}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BUSINESS PLAN CAPACITY COUNTERS + PRICING */}
      <section className="cm2-section" id="pricing">
        <div className="cm2-wrap">
          <div className="cm2-reveal">
            <div className="cm2-eyebrow">Business Plan Limits</div>
            <h2 className="cm2-h2">Built to scale your WhatsApp operations</h2>
          </div>

          <div ref={countersRef} className="cm2-counters-band cm2-reveal">
            {CHATMATE_PLAN_LIMITS.map((m) => (
              <div key={m.label} className="cm2-counter-card">
                <div className="cm2-counter-val">
                  <AnimatedCounter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    active={countersActive}
                  />
                </div>
                <div className="cm2-counter-label">{m.label} (Business plan)</div>
              </div>
            ))}
          </div>

          <div className="cm2-reveal" style={{ marginTop: '56px' }}>
            <div className="cm2-eyebrow">Pricing</div>
            <h2 className="cm2-h2">Simple monthly plans in PKR</h2>
            <p className="cm2-sub">
              Currently in controlled internal testing. Optional one-time assisted setup is {CHATMATE_PRICING.assistedSetup}.
            </p>
          </div>

          <div className="cm2-pricing-grid">
            {[CHATMATE_PRICING.starter, CHATMATE_PRICING.business].map((plan, idx) => (
              <div
                key={plan.name}
                className={`cm2-price-card cm2-reveal ${idx === 1 ? 'is-featured' : ''}`}
              >
                <div className="cm2-eyebrow" style={{ marginBottom: '6px' }}>
                  {plan.duration}
                </div>
                <h3 className="cm2-feat-title" style={{ fontSize: '22px' }}>{plan.name}</h3>
                <p className="cm2-feat-desc">{plan.tagline}</p>
                <div className="cm2-price-val">
                  {plan.price} <small>{plan.period}</small>
                </div>
                <ul className="cm2-price-list">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <Check size={16} color="#7c3aed" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#demo-request"
                  onClick={scrollToDemo}
                  className={idx === 1 ? 'cm2-btn-primary' : 'cm2-btn-secondary'}
                  style={{ marginTop: 'auto' }}
                >
                  <span>Request a Demo</span>
                  <ArrowRight size={16} className="cm2-btn-arrow" />
                </a>
              </div>
            ))}
          </div>

          <div className="cm2-disclosure cm2-reveal">
            <strong>Separate Usage Charges:</strong> Applicable Meta WhatsApp Cloud API conversation fees and optional AI provider usage charges (when using your own API key on the Business plan) are separate and billed directly by Meta / your AI provider.
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="cm2-section cm2-section-soft" id="faq">
        <div className="cm2-wrap">
          <div className="cm2-reveal">
            <div className="cm2-eyebrow">Frequently Asked Questions</div>
            <h2 className="cm2-h2">Common questions before onboarding</h2>
          </div>

          <div className="cm2-faq-grid">
            {CHATMATE_FAQ_ITEMS.map((item) => (
              <div key={item.q} className="cm2-faq-item cm2-reveal">
                <h3 className="cm2-feat-title" style={{ fontSize: '16px' }}>{item.q}</h3>
                <p className="cm2-feat-desc">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION */}
      <section className="cm2-section" id="demo-request">
        <div className="cm2-wrap">
          <div className="cm2-final-cta cm2-reveal">
            <div className="cm2-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.28)', marginBottom: 0 }}>
              <span>Internal Testing · Demo by Request</span>
            </div>
            <h2 className="cm2-h2" style={{ color: '#ffffff' }}>
              Make every business conversation count.
            </h2>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.85)', maxWidth: '580px', fontSize: '15px', lineHeight: 1.6 }}>
              Request a guided walkthrough of ChatMate CRM by Vertexia, or sign in to an existing provisioned workspace.
            </p>

            {submitted ? (
              <div style={{ padding: '14px 18px', borderRadius: '12px', background: 'rgba(255,255,255,0.16)', fontSize: '14px' }}>
                Demo request received for <strong>{email}</strong>. Our team will reach out shortly.
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="cm2-cta-form">
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="cm2-cta-input"
                />
                <button
                  type="submit"
                  className="cm2-btn-primary"
                  style={{ background: '#ffffff', color: '#4c1d95', boxShadow: 'none' }}
                >
                  <span>Request a Demo</span>
                  <ArrowRight size={16} className="cm2-btn-arrow" />
                </button>
              </form>
            )}

            <div style={{ marginTop: '6px' }}>
              <a
                href={CHATMATE_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cm2-btn-secondary"
                style={{ background: 'transparent', color: '#ffffff', borderColor: 'rgba(255,255,255,0.38)' }}
              >
                <span>Customer Login</span>
                <ArrowRight size={16} className="cm2-btn-arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {previewShot ? (
        <div
          className="cm2-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={previewShot.alt}
          onClick={() => setPreviewShot(null)}
        >
          <div className="cm2-modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '14px' }}>{previewShot.alt}</strong>
              <button
                type="button"
                className="cm2-zoom-btn"
                onClick={() => setPreviewShot(null)}
                aria-label="Close screenshot preview"
              >
                <X size={14} />
                <span>Close</span>
              </button>
            </div>
            <img src={previewShot.src} alt={previewShot.alt} className="cm2-modal-img" />
          </div>
        </div>
      ) : null}

      <Footer theme="light" />
    </div>
  );
}
