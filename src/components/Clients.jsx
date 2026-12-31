import React from 'react';
import {
  Cross,
  Wrench,
  MessageSquareMore,
  ShoppingBag,
  Code2,
  UtensilsCrossed,
  Layers,
  Sparkles,
} from 'lucide-react';
import './Clients.css';

export default function Clients() {
  const solutions = [
    {
      id: '01',
      name: 'PHARMACY POS',
      subtitle: 'Billing, Inventory & Expiry Tracking',
      href: '/products/pharmacy-pos',
      Icon: Cross,
      isComingSoon: false,
    },
    {
      id: '02',
      name: 'GARAGE CRM & POS',
      subtitle: 'Work Orders & Vehicle Management',
      href: '/products/garage-crm',
      Icon: Wrench,
      isComingSoon: false,
    },
    {
      id: '03',
      name: 'CHATMATE CRM',
      subtitle: 'WhatsApp Business Inbox & AI Flows',
      href: '/products/chatmate',
      Icon: MessageSquareMore,
      isComingSoon: false,
    },
    {
      id: '04',
      name: 'MINI MART CRM',
      subtitle: 'Coming Soon',
      href: '#services',
      Icon: ShoppingBag,
      isComingSoon: true,
    },
    {
      id: '05',
      name: 'CUSTOM SOFTWARE',
      subtitle: 'Tailored Business Solutions',
      href: '/contact',
      Icon: Code2,
      isComingSoon: false,
    },
    {
      id: '06',
      name: 'RESTAURANT ERP',
      subtitle: 'Coming Soon',
      href: '#services',
      Icon: UtensilsCrossed,
      isComingSoon: true,
    },
    {
      id: '07',
      name: 'NEW SYSTEM',
      subtitle: 'Coming Soon',
      href: '#services',
      Icon: Layers,
      isComingSoon: true,
    },
    {
      id: '08',
      name: 'NEW SYSTEM',
      subtitle: 'Coming Soon',
      href: '#services',
      Icon: Sparkles,
      isComingSoon: true,
    },
  ];

  const handleCardClick = (item) => {
    if (!item.href) return;
    if (item.href.startsWith('/')) {
      window.history.pushState({}, '', item.href);
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const el = document.querySelector(item.href);
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.2 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="clients-section home-reveal" id="solutions" aria-label="Built for businesses that want to work smarter">
      <div className="clients-container">
        {/* Section Header */}
        <div className="clients-head">
          <div className="clients-title-group">
            <div className="clients-pill">
              <span className="pill-cube" aria-hidden="true"></span>
              <span className="pill-bracket">[</span>
              <span className="pill-label">SOLUTIONS</span>
              <span className="pill-bracket">]</span>
            </div>

            <h2 className="clients-headline">
              BUILT FOR BUSINESSES
              <br />
              THAT WANT TO <span className="headline-accent">WORK SMARTER</span>
            </h2>
          </div>

          <p className="clients-description">
            Practical software systems, POS suites, and custom management solutions designed to streamline daily operations for growing businesses.
          </p>
        </div>

        {/* 8-Grid Solution Cards */}
        <div className="clients-grid" role="list">
          {solutions.map((item, idx) => {
            const CardIcon = item.Icon;
            return (
              <div
                key={item.id}
                className={`client-cell home-reveal ${item.isComingSoon ? 'cell-coming-soon' : ''}`}
                style={{ '--reveal-delay': `${idx * 45}ms` }}
                role="listitem"
                tabIndex={0}
                onClick={() => handleCardClick(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(item);
                  }
                }}
              >
                <span className="cell-index">{item.id}</span>
                <span className={`cell-live-dot ${item.isComingSoon ? 'is-soon' : ''}`} aria-hidden="true" />

                {/* Default Face (Icon + Heading) */}
                <div className="cell-content">
                  <span className="cell-icon-pill" aria-hidden="true">
                    <CardIcon size={18} strokeWidth={2.2} />
                  </span>
                  <span className="solution-title">
                    {item.name}
                  </span>
                </div>

                {/* Hover Result Slide-up */}
                <div className="cell-hover-overlay" aria-hidden="true">
                  <b className="hover-name">{item.name}</b>
                  <span className="hover-metric">{item.subtitle}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
