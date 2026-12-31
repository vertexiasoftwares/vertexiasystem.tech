import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import CornerBracket from './CornerBracket';
import { LEGAL_DOCUMENTS } from '../constants/legalContent';
import './LegalPage.css';

export default function LegalPage({ docKey = 'privacy' }) {
  const doc = LEGAL_DOCUMENTS[docKey] || LEGAL_DOCUMENTS.privacy;

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [docKey]);

  const handleNavigate = (e, path) => {
    e.preventDefault();
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleJump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -28, duration: 1.0 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="legal-page-root home-chatmate-theme">
      {/* Top Navbar */}
      <div className="page-container" style={{ paddingTop: '16px' }}>
        <Navbar theme="light" />
      </div>

      {/* SECTION 1: HERO (Dark #070708 + Cyan/Blue/Violet Glow) */}
      <header className="lg-hero-sec">
        <div className="lg-hero-glow-layer" aria-hidden="true">
          <div className="lg-hero-glow" />
        </div>

        <div className="lg-wrap">
          <div className="lg-breadcrumb">
            <a href="/" onClick={(e) => handleNavigate(e, '/')}>
              HOME
            </a>
            <span className="lg-bc-sep">/</span>
            <span>LEGAL</span>
            <span className="lg-bc-sep">/</span>
            <span>{doc.breadcrumb}</span>
          </div>

          <div className="lg-eyebrow">
            <span className="lg-eyebrow-dot" aria-hidden="true" />
            <span>[ {doc.eyebrow} ]</span>
          </div>

          <h1 className="lg-hero-title">
            {doc.titleLead} <span className="lg-hero-accent">{doc.titleAccent}</span>
          </h1>

          <p className="lg-hero-sub">{doc.subtitle}</p>

          <div className="lg-meta-strip">
            <div className="lg-meta-item">
              <span className="lg-meta-label">EFFECTIVE DATE</span>
              <span className="lg-meta-value">{doc.effectiveDate}</span>
            </div>
            <div className="lg-meta-item">
              <span className="lg-meta-label">LAST UPDATED</span>
              <span className="lg-meta-value">{doc.lastUpdated}</span>
            </div>
            <div className="lg-meta-item">
              <span className="lg-meta-label">GOVERNING STUDIO</span>
              <span className="lg-meta-value">{doc.jurisdiction}</span>
            </div>
            <div className="lg-meta-item">
              <span className="lg-meta-label">DIRECT CONTACT</span>
              <a href="mailto:support@vertexiaagency.com" className="lg-meta-value lg-meta-link">
                support@vertexiaagency.com
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* SECTION 2: LEGAL DOCUMENT BODY (Bone #ECE7DD Canvas) */}
      <main className="lg-body-sec">
        <div className="lg-wrap">
          <div className="lg-layout-grid">
            {/* Left Sidebar: Quick Index & Legal Switcher */}
            <aside className="lg-sidebar" aria-label="Document index and legal pages">
              <div className="lg-toc-card">
                <div className="lg-toc-heading">[ CLAUSES ]</div>
                <nav className="lg-toc-list">
                  {doc.sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => handleJump(e, sec.id)}
                      className="lg-toc-link"
                    >
                      <span className="lg-toc-num">{sec.num}</span>
                      <span>{sec.heading}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="lg-switcher-card">
                <div className="lg-toc-heading">[ LEGAL DOCUMENTS ]</div>
                <div className="lg-switcher-links">
                  <a
                    href="/privacy-policy"
                    onClick={(e) => handleNavigate(e, '/privacy-policy')}
                    className={`lg-switch-link ${docKey === 'privacy' ? 'is-active' : ''}`}
                  >
                    <span>Privacy Policy</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href="/terms-and-conditions"
                    onClick={(e) => handleNavigate(e, '/terms-and-conditions')}
                    className={`lg-switch-link ${docKey === 'terms' ? 'is-active' : ''}`}
                  >
                    <span>Terms &amp; Conditions</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Main Clauses */}
            <div className="lg-clauses-col">
              {doc.sections.map((sec, sIdx) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="lg-clause-card home-reveal"
                  style={{ '--reveal-delay': `${(sIdx % 4) * 55}ms` }}
                >
                  <div className="lg-clause-top">
                    <span className="lg-clause-num">{sec.num}</span>
                    <h2 className="lg-clause-heading">{sec.heading}</h2>
                  </div>
                  <div className="lg-clause-body">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}

              {/* Bottom Assistance Callout */}
              <div className="lg-help-box">
                <div>
                  <span className="lg-help-eyebrow">[ QUESTIONS ABOUT THESE TERMS? ]</span>
                  <h3 className="lg-help-title">Talk directly to our engineering team.</h3>
                  <p className="lg-help-desc">
                    Need custom SLA terms, enterprise privacy documentation, or billing clarification? Reach us directly and we will respond within one business day.
                  </p>
                </div>
                <CornerBracket offset={4} cornerColor="rgba(56, 189, 248, 0.7)">
                  <a
                    href="/contact"
                    onClick={(e) => handleNavigate(e, '/contact')}
                    className="lg-help-btn"
                  >
                    <span>CONTACT SUPPORT</span>
                    <span className="lg-help-arrow">
                      <ArrowUpRight size={14} strokeWidth={2.6} />
                    </span>
                  </a>
                </CornerBracket>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Real Site Footer */}
      <Footer theme="light" />
    </div>
  );
}
