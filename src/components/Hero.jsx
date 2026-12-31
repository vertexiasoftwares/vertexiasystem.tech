import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import CornerBracket from './CornerBracket';
import { AnimatedCounter } from '../utils/homeAnimations';
import './Hero.css';

export default function Hero() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 2;
    const y = (clientY / innerHeight - 0.5) * 2;
    setMouseOffset({ x, y });
  };

  return (
    <section className="hero-container" onMouseMove={handleMouseMove}>
      {/* Ambient layered violet glow */}
      <div className="hero-center-glow" aria-hidden="true" />

      {/* Subtle architectural orbital backdrop behind hero whitespace */}
      <div
        className="hero-bg-architecture"
        style={{
          transform: `translate(${mouseOffset.x * -10}px, ${mouseOffset.y * -10}px)`,
        }}
        aria-hidden="true"
      >
        <div className="hero-orbit-ring ring-outer" />
        <div className="hero-orbit-ring ring-inner" />
        <div className="hero-orbit-beacon">
          <span className="orbit-beacon-dot" />
        </div>
        <div className="hero-float-chip chip-top">API · 12ms</div>
        <div className="hero-float-chip chip-mid">99.98% UPTIME</div>
        <div className="hero-float-chip chip-low">CI/CD · ACTIVE</div>
      </div>

      {/* Floating purple glowing dot accent */}
      <div
        className="hero-floating-dot"
        style={{
          transform: `translate(${mouseOffset.x * -16}px, ${mouseOffset.y * -16}px)`,
        }}
        aria-hidden="true"
      >
        <span className="dot-core"></span>
      </div>

      {/* Main Massive Editorial Headline */}
      <h1 className="hero-typography-container" aria-label="Software that ships.">
        {/* Line 1: SOFTWARE (left-aligned) */}
        <span className="title-row software-row">
          <span className="hero-text software-text">SOFTWARE</span>
        </span>{' '}

        {/* Line 2: THAT (white) + SHIPS. (purple #b692ff) (right-aligned) */}
        <span className="title-row that-ships-row">
          <span className="that-ships-wrapper">
            {/* Tag badge floating directly above SHIPS */}
            <span className="shipped-badge-box">
              <CornerBracket as="span" offset={3} cornerColor="rgba(255, 255, 255, 0.4)">
                <span className="shipped-tag">
                  <span className="shipped-dot"></span>
                  <span className="shipped-label">SHIPPED TO PRODUCTION</span>
                </span>
              </CornerBracket>
            </span>{' '}

            {/* The single headline line: THAT SHIPS. */}
            <span className="that-ships-line">
              <span className="hero-text that-text">THAT</span>{' '}
              <span className="hero-text ships-text">
                SHIPS<span className="period">.</span>
              </span>
            </span>
          </span>
        </span>
      </h1>

      {/* Hero Bottom Section: Left (Bio & Actions) | Right (Clean Stats) */}
      <div className="hero-bottom-section">
        {/* Left Column: Bio & Buttons */}
        <div className="hero-left-column">
          <p className="hero-bio">
            Vertexia Agency is a software development studio. We design, build and ship software, mobile apps and AI features for startups and growing companies, one working release every two weeks.
          </p>

          <div className="hero-buttons-row">
            {/* Button 1: Logo Cyan-Blue-Violet Gradient */}
            <CornerBracket offset={4} cornerColor="rgba(56, 189, 248, 0.85)">
              <a href="#contact" className="action-button btn-primary-accent">
                <span className="btn-title">START A PROJECT</span>
                <span className="btn-icon-box box-black">
                  <ArrowUpRight size={14} strokeWidth={2.8} />
                </span>
              </a>
            </CornerBracket>

            {/* Button 2: Dark Outlined */}
            <CornerBracket offset={4} cornerColor="rgba(255, 255, 255, 0.35)">
              <a
                href="/systems"
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState({}, '', '/systems');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
                  else window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                className="action-button btn-secondary-dark"
              >
                <span className="btn-title">EXPLORE SYSTEMS</span>
                <span className="btn-icon-box box-white">
                  <ArrowUpRight size={14} strokeWidth={2.8} />
                </span>
              </a>
            </CornerBracket>
          </div>
        </div>

        {/* Right Column: Clean stats strip */}
        <div className="hero-stats-row">
          <div className="stat-cell">
            <div className="stat-number">
              <AnimatedCounter value={10} suffix="+" active />
            </div>
            <div className="stat-caption">PROJECTS SHIPPED</div>
          </div>

          <div className="stat-cell">
            <div className="stat-number">
              <AnimatedCounter value={2} suffix=" wk" active />
            </div>
            <div className="stat-caption">TO THE FIRST RELEASE</div>
          </div>

          <div className="stat-cell">
            <div className="stat-rating-header">
              <span className="stat-number">
                <AnimatedCounter value={4.9} decimals={1} suffix="/5" active />
              </span>
              <div className="vertexia-mini-badge">
                <span className="mini-cube"></span>
                <span className="mini-text">Get Vertexia</span>
              </div>
            </div>
            <div className="stat-caption">CLIENT RATING</div>
          </div>
        </div>
      </div>
    </section>
  );
}
