import React, { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Cross,
  Wrench,
  MessageSquareMore,
  UtensilsCrossed,
  ShoppingBag,
  Code2,
  Download,
  Layers,
  ShieldCheck,
  Zap,
  CloudUpload,
} from 'lucide-react';
import Navbar from './Navbar';
import PixelDigits from './PixelDigits';
import ContactCTA from './ContactCTA';
import Footer from './Footer';
import CornerBracket from './CornerBracket';
import { AnimatedCounter, FlowConnectorArrow } from '../utils/homeAnimations';
import { useSequentialPipeline } from '../utils/pipelineHook';
import { CHATMATE_LOGIN_URL } from '../constants/chatMateData';
import './SystemsPage.css';

const ECOSYSTEM_NODES = [
  {
    step: '01',
    title: 'Counter & Operations',
    caption: 'Pharmacy billing, workshop job cards & WhatsApp inbox',
    telemetry: 'OFFLINE-FIRST + REALTIME',
    icon: Layers,
  },
  {
    step: '02',
    title: 'Local Speed & Zero Downtime',
    caption: 'SQLite local engine keeps billing active without internet',
    telemetry: '< 10MS RECEIPT SAVE',
    icon: Zap,
  },
  {
    step: '03',
    title: 'Cloud & Mobile Sync',
    caption: 'Automated encrypted backups and WhatsApp invoice delivery',
    telemetry: 'MULTI-BRANCH READY',
    icon: CloudUpload,
  },
  {
    step: '04',
    title: 'Lifetime or Cloud Plans',
    caption: 'Fixed $199 desktop licenses or $20/mo cloud subscriptions',
    telemetry: 'ZERO SURPRISE FEES',
    icon: ShieldCheck,
  },
];

const SYSTEMS_CATALOG = [
  {
    id: '01',
    name: 'MedKit POS (Pharmacy POS)',
    category: 'HEALTHCARE & PHARMACY',
    status: 'LIVE RELEASE · v1.2.2',
    statusTone: 'live',
    desc: 'Offline-first pharmacy billing, FEFO batch and expiry alerts, barcode checkout, thermal printing, and cloud backups for Windows counters.',
    price: '$199 once · $20/mo cloud',
    image: '/products/pharmacy-pos.png',
    imageAlt: 'MedKit Pharmacy POS software dashboard preview',
    href: '/systems/pharmacy-pos',
    ctaLabel: 'Open Pharmacy POS',
    downloadHref: '/system/download/pharmacy-pos',
    downloadLabel: 'Try Free For 1 Month',
    Icon: Cross,
  },
  {
    id: '02',
    name: 'Garage CRM & POS Suite',
    category: 'AUTOMOTIVE WORKSHOPS',
    status: 'LIVE RELEASE · v2.0.2',
    statusTone: 'live',
    desc: 'Vehicle check-in by plate number, mechanic job cards, spare parts inventory, estimates, thermal invoices, and service reminders.',
    price: '$199 once · $20/mo cloud',
    image: '/products/garage-crm.png',
    imageAlt: 'Vertexia Garage CRM Suite job board preview',
    href: '/systems/garage-crm',
    ctaLabel: 'Open Garage CRM',
    downloadHref: '/system/download/garage-crm',
    downloadLabel: 'Try Free For 1 Month',
    Icon: Wrench,
  },
  {
    id: '03',
    name: 'ChatMate CRM',
    category: 'WHATSAPP BUSINESS CRM',
    status: 'INTERNAL TESTING',
    statusTone: 'testing',
    desc: 'Official WhatsApp Cloud API shared inbox, broadcast campaigns, keyword flows, BYOK AI assistant, and automated POS invoice delivery.',
    price: 'From PKR 4,999 / month',
    image: '/products/chatmate-hero.png',
    imageAlt: 'ChatMate CRM WhatsApp workspace preview',
    href: '/systems/chatmate',
    ctaLabel: 'Explore ChatMate CRM',
    externalHref: CHATMATE_LOGIN_URL,
    externalLabel: 'Customer Login',
    Icon: MessageSquareMore,
  },
  {
    id: '04',
    name: 'Restaurant ERP & KOT',
    category: 'HOSPITALITY & DINING',
    status: 'COMING SOON',
    statusTone: 'soon',
    desc: 'Kitchen order ticket (KOT) routing, table management, recipe stock deductions, takeaway dispatch, and daily profit analytics.',
    price: 'Custom early access',
    image: '/products/restaurant-erp.png',
    imageAlt: 'Vertexia Restaurant ERP preview',
    href: '/contact',
    ctaLabel: 'Request Early Access',
    Icon: UtensilsCrossed,
  },
  {
    id: '05',
    name: 'Retail & Mini Mart POS',
    category: 'RETAIL & SUPERSTORES',
    status: 'COMING SOON',
    statusTone: 'soon',
    desc: 'High-speed barcode checkout, multi-branch ledger sync, supplier payables, thermal receipts, and low-stock reorder warnings.',
    price: 'Custom early access',
    image: '/products/retail-pos.jpeg',
    imageAlt: 'Vertexia Retail POS software preview',
    href: '/contact',
    ctaLabel: 'Request Early Access',
    Icon: ShoppingBag,
  },
  {
    id: '06',
    name: 'Custom Software & AI Systems',
    category: 'BESPOKE ENGINEERING',
    status: 'NOW BOOKING',
    statusTone: 'live',
    desc: 'Full-stack web applications, mobile companion apps, ERP integrations, and AI automation shipped in 2-week production sprints.',
    price: 'Fixed quote · Scoped call',
    image: '/team/studio-floor.jpg',
    imageAlt: 'Vertexia engineering studio workstation',
    href: '/contact',
    ctaLabel: 'Start Custom Project',
    Icon: Code2,
  },
];

export default function SystemsPage() {
  const ecoRef = useRef(null);
  const ecoTimeline = useSequentialPipeline(ECOSYSTEM_NODES.length, ecoRef, 2000);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const handleNavigate = (e, path) => {
    if (!path || path.startsWith('http')) return;
    e.preventDefault();
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="sys-page-root home-chatmate-theme">
      <div className="page-container" style={{ paddingTop: '16px' }}>
        <Navbar theme="light" />
      </div>

      {/* SECTION 1: HERO */}
      <section className="sys-hero-sec" aria-label="Vertexia Systems Catalog">
        <div className="sys-wrap">
          <div className="sys-hero-grid">
            <div className="sys-hero-left">
              <div className="sys-breadcrumb">
                <a href="/" onClick={(e) => handleNavigate(e, '/')}>
                  HOME
                </a>
                <span>/</span>
                <span>SYSTEMS</span>
              </div>

              <div className="sys-eyebrow">
                <span className="sys-eyebrow-dot" aria-hidden="true" />
                <span>[ 01 / SYSTEMS ]</span>
              </div>

              <h1 className="sys-hero-title">
                BUSINESS SYSTEMS THAT <em>SHIP.</em>
              </h1>

              <p className="sys-hero-sub">
                Offline-first desktop POS software, WhatsApp business CRM, and bespoke web &amp; mobile systems built by Vertexia Agency for real-world counters, workshops, and scaling teams.
              </p>

              <div className="sys-stats-strip">
                <div className="sys-stat-col">
                  <span className="sys-stat-label">SHIPPED PRODUCTS</span>
                  <span className="sys-stat-num sys-stat-accent">
                    <AnimatedCounter value={6} />
                  </span>
                </div>
                <div className="sys-stat-divider" aria-hidden="true" />
                <div className="sys-stat-col">
                  <span className="sys-stat-label">ONE-TIME DESKTOP</span>
                  <span className="sys-stat-num">
                    <AnimatedCounter value={199} prefix="$" />
                  </span>
                </div>
                <div className="sys-stat-divider" aria-hidden="true" />
                <div className="sys-stat-col">
                  <span className="sys-stat-label">CLOUD FROM</span>
                  <span className="sys-stat-num">
                    <AnimatedCounter value={20} prefix="$" suffix="/mo" />
                  </span>
                </div>
              </div>
            </div>

            <div className="sys-hero-right">
              <PixelDigits value="01" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ECOSYSTEM ARCHITECTURE + PRODUCTS CATALOG */}
      <section className="sys-catalog-sec" ref={ecoRef} aria-label="All Vertexia Systems">
        <div className="sys-wrap">
          <div className="sys-sec-head home-reveal">
            <div>
              <div className="sys-eyebrow">
                <span className="sys-eyebrow-dot" aria-hidden="true" />
                <span>[ 02 / PRODUCT CATALOG ]</span>
              </div>
              <h2 className="sys-h2">
                EVERY SYSTEM WE <em>BUILD.</em>
              </h2>
            </div>
            <p className="sys-head-p">
              Pick a ready-to-deploy POS or CRM suite with a 1-month free trial, or commission a custom build tailored to your workflow.
            </p>
          </div>

          {/* Interactive Architecture Flow */}
          <div className="sys-flow-panel home-reveal" style={{ marginBottom: '48px', marginTop: 0 }}>
            <div className="sys-flow-header">
              <span className="sys-flow-badge">
                <span className="sys-live-dot" aria-hidden="true" />
                <span>VERTEXIA SYSTEMS ARCHITECTURE</span>
              </span>
              <span className="sys-flow-meta">
                Layer {ecoTimeline.stage + 1}/4: {ECOSYSTEM_NODES[ecoTimeline.stage]?.title}
              </span>
            </div>

            <div className="sys-flow-row">
              {ECOSYSTEM_NODES.map((node, idx) => {
                const IconComp = node.icon;
                const isActive = ecoTimeline.stage === idx;
                return (
                  <React.Fragment key={node.step}>
                    <button
                      type="button"
                      className={`sys-flow-node ${isActive ? 'is-active' : ''}`}
                      onClick={() => ecoTimeline.setManualStage(idx)}
                      onMouseLeave={() => ecoTimeline.setManualStage(null)}
                    >
                      <div className="sys-node-top">
                        <span className="sys-node-icon" aria-hidden="true">
                          <IconComp size={16} />
                        </span>
                        <span className="sys-node-step">LAYER {node.step}</span>
                      </div>
                      <h3 className="sys-node-title">{node.title}</h3>
                      <p className="sys-node-caption">{node.caption}</p>
                      <div className="sys-node-telemetry">{node.telemetry}</div>
                    </button>
                    {idx < ECOSYSTEM_NODES.length - 1 ? (
                      <FlowConnectorArrow
                        state={
                          ecoTimeline.stage > idx
                            ? 'completed'
                            : ecoTimeline.stage === idx && ecoTimeline.traveling
                              ? 'traveling'
                              : 'idle'
                        }
                        progress={ecoTimeline.stage === idx ? ecoTimeline.progress : 0}
                      />
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* 6 Systems Product Grid */}
          <div className="sys-cards-grid">
            {SYSTEMS_CATALOG.map((item, idx) => {
              const CardIcon = item.Icon;
              return (
                <article
                  key={item.id}
                  className="sys-product-card home-reveal"
                  style={{ '--reveal-delay': `${(idx % 3) * 65}ms` }}
                >
                  <div className="sys-card-media">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="sys-card-img"
                    />
                    <span className={`sys-status-pill tone-${item.statusTone}`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="sys-card-body">
                    <div className="sys-card-meta">
                      <span className="sys-card-cat">
                        {item.id} · {item.category}
                      </span>
                      <span className="sys-card-icon" aria-hidden="true">
                        <CardIcon size={16} />
                      </span>
                    </div>

                    <h3 className="sys-card-title">{item.name}</h3>
                    <p className="sys-card-desc">{item.desc}</p>

                    <div className="sys-card-price">{item.price}</div>

                    <div className="sys-card-actions">
                      <CornerBracket offset={3}>
                        <a
                          href={item.href}
                          onClick={(e) => handleNavigate(e, item.href)}
                          className="sys-btn-primary"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowUpRight size={14} strokeWidth={2.6} />
                        </a>
                      </CornerBracket>

                      {item.downloadHref ? (
                        <a
                          href={item.downloadHref}
                          onClick={(e) => handleNavigate(e, item.downloadHref)}
                          className="sys-btn-secondary"
                        >
                          <Download size={14} />
                          <span>{item.downloadLabel}</span>
                        </a>
                      ) : null}

                      {item.externalHref ? (
                        <a
                          href={item.externalHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sys-btn-secondary"
                        >
                          <span>{item.externalLabel}</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA cubeVariant="light" />
      <Footer theme="light" />
    </div>
  );
}
