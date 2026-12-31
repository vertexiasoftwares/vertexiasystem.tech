import React, { useState, useRef } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import CornerBracket from './CornerBracket';
import './Navbar.css';

export default function Navbar({ theme = 'light' }) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const handleDropdownEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsOpen(true);
  };

  const handleDropdownLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 220);
  };

  const navLinks = [
    { num: '01', label: 'SYSTEMS', href: '/systems', hasDropdown: true },
    { num: '02', label: 'PROCESS', href: '/process' },
    { num: '03', label: 'PRICING', href: '/pricing' },
    { num: '04', label: 'ABOUT', href: '/about' },
    { num: '05', label: 'BLOG', href: '#blog' },
  ];

  const productsList = [
    {
      title: 'PHARMACY POS',
      desc: 'Medicine inventory, expiry tracking, barcode billing & offline counter sync',
      href: '/systems/pharmacy-pos',
    },
    {
      title: 'RESTAURANT ERP',
      desc: 'KOT management, table ordering, recipe inventory & live analytics',
      href: '/systems',
      badge: 'COMING SOON',
    },
    {
      title: 'GARAGE CRM',
      desc: 'Job cards, customer vehicle history, parts stock & automated invoicing',
      href: '/systems/garage-crm',
    },
    {
      title: 'CHATMATE CRM',
      desc: 'Shared WhatsApp Business inbox, broadcasts, AI chatbot & POS receipts',
      href: '/systems/chatmate',
      badge: 'INTERNAL TESTING',
    },
    {
      title: 'RETAIL POS',
      desc: 'Fast multi-branch retail checkout, thermal receipt printing & ledgers',
      href: '/systems',
      badge: 'COMING SOON',
    },
  ];

  const handleStartProject = () => {
    window.history.pushState({}, '', '/contact');
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleGoHome = (e) => {
    e.preventDefault();
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavLinkClick = (e, href) => {
    if (href === '/about') {
      e.preventDefault();
      window.history.pushState({}, '', '/about');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (href === '/pricing') {
      e.preventDefault();
      window.history.pushState({}, '', '/pricing');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (href === '/systems' || href === '/services') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (href === '/systems/pharmacy-pos' || href === '/products/pharmacy-pos' || href === '/pharmacy-pos') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems/pharmacy-pos');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (href === '/systems/garage-crm' || href === '/products/garage-crm' || href === '/garage-crm') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems/garage-crm');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (href === '/systems/chatmate' || href === '/products/chatmate' || href === '/chatmate') {
      e.preventDefault();
      window.history.pushState({}, '', '/systems/chatmate');
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (href === '/process' || href === '/work') {
      e.preventDefault();
      window.history.pushState({}, '', '/process');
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
    <header className="navbar-header">
      {/* Brand Logo */}
      <a href="/" onClick={handleGoHome} className="brand-logo" aria-label="Vertexia Agency — home">
        <img
          src={theme === 'light' ? '/logo/vertexia-logo-light.png?v=1' : '/logo/vertexia-logo.png?v=3'}
          alt=""
          className="brand-logo-img"
          width="57"
          height="40"
          decoding="async"
        />
        <span className="brand-text">
          <span className="brand-name">VERTEXIA</span>
          <span className="brand-sub">AGENCY</span>
        </span>
      </a>

      {/* Desktop Navigation Links */}
      <nav className="nav-menu">
        {navLinks.map((item) => (
          <div
            key={item.num}
            className={`nav-item ${item.hasDropdown ? 'has-dropdown' : ''}`}
            onMouseEnter={() => item.hasDropdown && handleDropdownEnter()}
            onMouseLeave={() => item.hasDropdown && handleDropdownLeave()}
          >
            {item.hasDropdown ? (
              <a
                href={item.href}
                className="nav-link dropdown-trigger"
                onClick={(e) => {
                  setProductsOpen(false);
                  handleNavLinkClick(e, item.href);
                }}
                aria-expanded={productsOpen}
              >
                <span className="nav-num">{item.num}</span>
                <span className="nav-label">{item.label}</span>
                <ChevronDown size={13} className={`chevron-icon ${productsOpen ? 'rotate' : ''}`} />
              </a>
            ) : (
              <a 
                href={item.href} 
                className="nav-link"
                onClick={(e) => handleNavLinkClick(e, item.href)}
              >
                <span className="nav-num">{item.num}</span>
                <span className="nav-label">{item.label}</span>
              </a>
            )}

            {/* Products / Services Mega-Dropdown */}
            {item.hasDropdown && productsOpen && (
              <div
                className="dropdown-panel mega-dropdown-panel"
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="mega-dropdown-grid">
                  {productsList.map((product, idx) => (
                    <a 
                      key={idx} 
                      href={product.href} 
                      className="mega-product-card"
                      onClick={(e) => {
                        setProductsOpen(false);
                        handleNavLinkClick(e, product.href);
                      }}
                    >
                      <div className="mega-product-header">
                        <span className="mega-product-title">{product.title}</span>
                        {product.badge ? (
                          <span className="mega-product-badge">{product.badge}</span>
                        ) : (
                          <ArrowUpRight size={13} className="mega-product-arrow" />
                        )}
                      </div>
                      <p className="mega-product-desc">{product.desc}</p>
                    </a>
                  ))}
                </div>
                <div className="mega-dropdown-footer">
                  <a
                    href="/systems"
                    className="mega-footer-label"
                    style={{ textDecoration: 'none' }}
                    onClick={(e) => {
                      setProductsOpen(false);
                      handleNavLinkClick(e, '/systems');
                    }}
                  >
                    VIEW ALL SYSTEMS ↗
                  </a>
                  <a
                    href="/contact"
                    className="mega-footer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      setProductsOpen(false);
                      handleStartProject();
                    }}
                  >
                    <span>START A PROJECT</span>
                    <ArrowUpRight size={13} strokeWidth={2.4} />
                  </a>
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Right Action Button */}
      <div className="navbar-actions">
        <CornerBracket offset={4}>
          <button className="cta-header-btn" onClick={handleStartProject}>
            <span className="cta-btn-text">START A PROJECT</span>
            <span className="cta-icon-box">
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </span>
          </button>
        </CornerBracket>

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-hamburger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          {navLinks.map((item) => (
            <React.Fragment key={item.num}>
              <a
                href={item.href || '/systems'}
                className="mobile-nav-link"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleNavLinkClick(e, item.href || '/systems');
                }}
              >
                <span className="nav-num">{item.num}</span>
                <span className="nav-label">{item.label}</span>
              </a>
              {item.hasDropdown && (
                <div className="mobile-systems-sublist">
                  <a
                    href="/systems"
                    className="mobile-sub-link"
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleNavLinkClick(e, '/systems');
                    }}
                  >
                    <span>All Systems</span>
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href="/systems/pharmacy-pos"
                    className="mobile-sub-link"
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleNavLinkClick(e, '/systems/pharmacy-pos');
                    }}
                  >
                    <span>MedKit Pharmacy POS</span>
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href="/systems/garage-crm"
                    className="mobile-sub-link"
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleNavLinkClick(e, '/systems/garage-crm');
                    }}
                  >
                    <span>Garage CRM Suite</span>
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href="/systems/chatmate"
                    className="mobile-sub-link"
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleNavLinkClick(e, '/systems/chatmate');
                    }}
                  >
                    <span>ChatMate CRM</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              )}
            </React.Fragment>
          ))}
          <div className="mobile-cta-wrap">
            <CornerBracket offset={4}>
              <button className="cta-header-btn full-width" onClick={() => {
                setMobileMenuOpen(false);
                handleStartProject();
              }}>
                <span className="cta-btn-text">START A PROJECT</span>
                <span className="cta-icon-box">
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                </span>
              </button>
            </CornerBracket>
          </div>
        </div>
      )}
    </header>
  );
}