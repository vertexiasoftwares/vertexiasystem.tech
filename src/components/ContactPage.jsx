import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import CornerBracket from './CornerBracket';
import { useSequentialPipeline } from '../utils/pipelineHook';
import './ContactPage.css';

const STEPS = [
  {
    title: 'We reply within one business day',
    desc: 'A senior engineer reads your message and responds with clear next steps.',
  },
  {
    title: 'A free 30-minute scoping call',
    desc: 'We discuss what you need, demo our POS/CRM systems, or scope your custom build.',
  },
  {
    title: 'Clear pricing & fast delivery',
    desc: 'Transparent quote in writing — or instant setup for ready-to-deploy POS software.',
  },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const stepsRef = useRef(null);
  const contactTimeline = useSequentialPipeline(STEPS.length, stepsRef, 2000);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  // Live Karachi clock (24h, never shows "24:05")
  useEffect(() => {
    const tick = () => {
      setLocalTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || !email || !projectDesc || isSubmitting) return;
    setIsSubmitting(true);

    try {
      await fetch('https://formsubmit.co/ajax/support@vertexiaagency.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          need: projectDesc,
          _subject: `New Inquiry from ${name} — Vertexia Agency`,
          _template: 'table',
        }),
      });
    } catch (err) {
      console.warn('Submission notice:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="vxc-root home-chatmate-theme">
      <div
        className="page-container vxc-navbar-container"
        style={{ paddingTop: '20px', position: 'relative', zIndex: 1000 }}
      >
        <Navbar theme="light" />
      </div>

      <main className="vxc-main">
        {/* Header */}
        <header className="vxc-header">
          <div className="vxc-eyebrow">
            <span className="vxc-eyebrow-dot" aria-hidden="true" />
            <span className="vxc-eyebrow-bracket">[</span>
            <span>CONTACT</span>
            <span className="vxc-eyebrow-bracket">]</span>
          </div>

          <h1 className="vxc-title">
            START A <span className="vxc-title-accent">PROJECT</span>
          </h1>

          <p className="vxc-subtitle">
            Share your name, contact details, and what you need. We read every inquiry and reply
            within one business day.
          </p>
        </header>

        <div className="vxc-layout">
          {/* Left: simple, focused contact form */}
          <div>
            {submitted ? (
              <div className="vxc-success" role="status">
                <CheckCircle2 size={20} />
                <span>
                  Thank you, {name}! We received your message and will contact you within 1 business
                  day.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="vxc-form">
                <div className="vxc-row">
                  <label className="vxc-field">
                    <span className="vxc-label">YOUR NAME *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="vxc-input"
                    />
                  </label>

                  <label className="vxc-field">
                    <span className="vxc-label">CONTACT / WHATSAPP *</span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="vxc-input"
                    />
                  </label>
                </div>

                <label className="vxc-field">
                  <span className="vxc-label">EMAIL ADDRESS *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="vxc-input"
                  />
                </label>

                <label className="vxc-field">
                  <span className="vxc-label">YOUR REQUIREMENTS / NEED *</span>
                  <textarea
                    rows={5}
                    required
                    value={projectDesc}
                    onChange={(e) => setProjectDesc(e.target.value)}
                    placeholder="Tell us what you need (e.g. Pharmacy POS, Garage CRM, Web App, Mobile App, or Custom Software)..."
                    className="vxc-textarea"
                  />
                </label>

                <div className="vxc-submit-wrap">
                  <CornerBracket offset={3} cornerColor="#38bdf8">
                    <button type="submit" disabled={isSubmitting} className="vxc-submit">
                      <span>{isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}</span>
                      <span className="vxc-submit-icon">
                        <ArrowUpRight size={14} strokeWidth={2.8} />
                      </span>
                    </button>
                  </CornerBracket>
                </div>
              </form>
            )}
          </div>

          {/* Right: direct contact + next steps */}
          <aside className="vxc-info">
            <h2 className="vxc-kicker">WRITE DIRECTLY</h2>
            <a href="mailto:support@vertexiaagency.com" className="vxc-mail">
              support@vertexiaagency.com
            </a>

            <div className="vxc-divider" aria-hidden="true" />

            <div className="vxc-meta">
              <div className="vxc-meta-item">
                <span className="vxc-label">CALL / WHATSAPP</span>
                <a
                  href="https://wa.me/923172981931"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vxc-meta-val"
                >
                  +92 317 2981931
                </a>
              </div>

              <div className="vxc-meta-item">
                <span className="vxc-label">LOCAL TIME</span>
                <span className="vxc-clock">{localTime || '--:--'}</span>
                <span className="vxc-clock-sub">KARACHI, PAKISTAN</span>
              </div>

              <div className="vxc-meta-item">
                <span className="vxc-label">VISIT</span>
                <span className="vxc-meta-val">Karachi, Pakistan</span>
              </div>

              <div className="vxc-meta-item">
                <span className="vxc-label">HOURS</span>
                <span className="vxc-meta-val">Mon-Fri 09:00–18:00 PKT</span>
              </div>
            </div>

            <div className="vxc-divider" aria-hidden="true" />

            <div className="vxc-steps" ref={stepsRef}>
              <div className="sys-flow-header" style={{ marginBottom: '4px' }}>
                <h3 className="vxc-kicker">WHAT HAPPENS NEXT</h3>
                <span className="sys-flow-badge">
                  <span className="sys-live-dot" aria-hidden="true" />
                  <span>LIVE INQUIRY SLA</span>
                </span>
              </div>
              {STEPS.map((step, i) => (
                <div
                  className={`vxc-step ${contactTimeline.stage === i ? 'is-active-step' : ''}`}
                  key={step.title}
                  onMouseEnter={() => contactTimeline.setManualStage(i)}
                  onMouseLeave={() => contactTimeline.setManualStage(null)}
                >
                  <span className="vxc-step-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4 className="vxc-step-title">{step.title}</h4>
                    <p className="vxc-step-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </main>

      <Footer theme="light" />
    </div>
  );
}
