import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import CornerBracket from './CornerBracket';
import './Footer.css';

export default function Footer({ theme = 'light' }) {
  const scrollToTop = (e) => {
    e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  const handleNavClick = (e, href) => {
    if (href === '#contact' || href === '/contact') {
      e.preventDefault();
      window.history.pushState({}, '', '/contact');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '#about' || href === '/about') {
      e.preventDefault();
      window.history.pushState({}, '', '/about');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '#pricing' || href === '/pricing') {
      e.preventDefault();
      window.history.pushState({}, '', '/pricing');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '#systems' || href === '/systems' || href === '#services' || href === '/services') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '#pharmacy-pos' || href === '/pharmacy-pos' || href === '/products/pharmacy-pos' || href === '/systems/pharmacy-pos') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems/pharmacy-pos');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '#garage-crm' || href === '/garage-crm' || href === '/products/garage-crm' || href === '/systems/garage-crm') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems/garage-crm');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '#chatmate' || href === '/chatmate' || href === '/products/chatmate' || href === '/systems/chatmate') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems/chatmate');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '#process' || href === '/process' || href === '#work' || href === '/work') {
      e.preventDefault();
      window.history.pushState({}, '', '/process');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (href === '/privacy-policy' || href === '/terms-and-conditions') {
      e.preventDefault();
      window.history.pushState({}, '', href);
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const current = window.location.pathname.toLowerCase();
    if (current !== '/' && href && href.startsWith('#')) {
      e.preventDefault();
      window.history.pushState({}, '', '/' + href);
      window.dispatchEvent(new PopStateEvent('popstate'));
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) {
          if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.3 });
          else el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
      return;
    }

    if (href && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.3 });
        else el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="footer-section" aria-label="Footer">
      <div className="footer-container">
        {/* Top Area: Mail & Links */}
        <div className="footer-top-row">
          {/* Lead Left: Mail & Booking Status */}
          <div className="footer-lead-col">
            <a
              href="/"
              onClick={(e) => {
                if (window.location.pathname === '/') scrollToTop(e);
              }}
              className="footer-brand-lockup"
              aria-label="Vertexia Agency — home"
            >
              <img
                src={theme === 'light' ? '/logo/vertexia-logo-light.png?v=1' : '/logo/vertexia-logo.png?v=3'}
                alt=""
                className="footer-logo-img"
                width="66"
                height="46"
                loading="lazy"
                decoding="async"
              />
              <span className="footer-brand-text">
                <span className="footer-brand-name">VERTEXIA</span>
                <span className="footer-brand-sub">AGENCY</span>
              </span>
            </a>

            <p className="footer-kick">
              <span className="footer-kick-cube" aria-hidden="true"></span>
              <span>HAVE A PRODUCT IN MIND?</span>
            </p>

            <a href="mailto:support@vertexiaagency.com" className="footer-mail-link">
              <span className="mail-text">support@vertexiaagency.com</span>
              <span className="mail-arrow-box" aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={2.4} />
              </span>
            </a>

            {/* WhatsApp Contacts (Individually Clickable) */}
            <div className="footer-whatsapp-row">
              <a 
                href="https://wa.me/923172981931" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-whatsapp-link"
                aria-label="Contact +92 317 2981931 on WhatsApp"
              >
                <span>+92 317 2981931</span>
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </a>
              <span className="whatsapp-sep" aria-hidden="true">|</span>
              <a 
                href="https://wa.me/923113874384" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-whatsapp-link"
                aria-label="Contact +92 311 3874384 on WhatsApp"
              >
                <span>+92 311 3874384</span>
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </a>
            </div>

            <div className="footer-live-strip">
              <span className="booking-status">
                <span className="led-pulse" aria-hidden="true"></span>
                <span>NOW BOOKING NEW BUILDS</span>
              </span>
              <span className="time-status">
                <span>LOCAL TIME · KARACHI, PAKISTAN</span>
              </span>
            </div>
          </div>

          {/* Right: 3 Nav Columns */}
          <nav className="footer-nav-cols" aria-label="Footer navigation">
            {/* Column 1: Systems */}
            <div className="footer-col">
              <h4 className="footer-col-heading">Systems</h4>
              <ul className="footer-links-list">
                <li><a href="/systems" onClick={(e) => handleNavClick(e, '/systems')}>All Systems</a></li>
                <li><a href="/systems/pharmacy-pos" onClick={(e) => handleNavClick(e, '/systems/pharmacy-pos')}>Pharmacy POS</a></li>
                <li><a href="/systems/garage-crm" onClick={(e) => handleNavClick(e, '/systems/garage-crm')}>Garage CRM</a></li>
                <li><a href="/systems/chatmate" onClick={(e) => handleNavClick(e, '/systems/chatmate')}>ChatMate CRM</a></li>
                <li><a href="/systems" onClick={(e) => handleNavClick(e, '/systems')}>Restaurant ERP</a></li>
                <li><a href="/systems" onClick={(e) => handleNavClick(e, '/systems')}>Retail POS</a></li>
                <li><a href="/systems" onClick={(e) => handleNavClick(e, '/systems')}>Custom Software</a></li>
              </ul>
            </div>

            {/* Column 2: Company */}
            <div className="footer-col">
              <h4 className="footer-col-heading">Company</h4>
              <ul className="footer-links-list">
                <li><a href="/process" onClick={(e) => handleNavClick(e, '/process')}>Process</a></li>
                <li><a href="/pricing" onClick={(e) => handleNavClick(e, '/pricing')}>Pricing</a></li>
                <li><a href="/about" onClick={(e) => handleNavClick(e, '/about')}>About</a></li>
                <li><a href="#blog" onClick={(e) => handleNavClick(e, '#blog')}>Blog</a></li>
                <li><a href="/contact" onClick={(e) => handleNavClick(e, '/contact')}>Contact</a></li>
              </ul>
            </div>

            {/* Column 3: Social */}
            <div className="footer-col">
              <h4 className="footer-col-heading">Social</h4>
              <ul className="footer-links-list">
                <li>
                  <a href="https://www.facebook.com/people/Vertexia/61591263672377/" target="_blank" rel="noopener noreferrer">
                    <span>Facebook</span>
                    <span className="ext-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/vertexia_agency/" target="_blank" rel="noopener noreferrer">
                    <span>Instagram</span>
                    <span className="ext-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/company/vertexiaagency/" target="_blank" rel="noopener noreferrer">
                    <span>LinkedIn</span>
                    <span className="ext-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://x.com/vertexia_agency" target="_blank" rel="noopener noreferrer">
                    <span>X (Twitter)</span>
                    <span className="ext-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.pinterest.com/vertexia_agency/" target="_blank" rel="noopener noreferrer">
                    <span>Pinterest</span>
                    <span className="ext-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Middle Divider Row: Address & Back to Top */}
        <div className="footer-mid-row">
          <span className="footer-address">
            KARACHI, PAKISTAN
          </span>

          <CornerBracket offset={3} cornerColor="rgba(255, 255, 255, 0.35)">
            <button 
              type="button" 
              onClick={scrollToTop} 
              className="action-button btn-back-top"
              aria-label="Back to top"
            >
              <span className="btn-title">BACK TO TOP</span>
              <span className="btn-icon-box box-top-arrow">
                <ArrowUpRight size={14} strokeWidth={2.8} />
              </span>
            </button>
          </CornerBracket>
        </div>

        {/* Massive Brand Watermark */}
        <div className="footer-watermark-band" aria-hidden="true">
          <span className="footer-watermark-text">VERTEXIA AGENCY</span>
        </div>

        {/* Bottom Legal Row */}
        <div className="footer-legal-row">
          <div className="legal-left">
            <span>© 2026 VERTEXIA AGENCY</span>
            <a href="/privacy-policy" onClick={(e) => handleNavClick(e, '/privacy-policy')}>
              PRIVACY POLICY
            </a>
            <a href="/terms-and-conditions" onClick={(e) => handleNavClick(e, '/terms-and-conditions')}>
              TERMS &amp; CONDITIONS
            </a>
          </div>

          <div className="legal-right">
            <span>BUILT IN KARACHI, PAKISTAN · SHIPPED WORLDWIDE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
