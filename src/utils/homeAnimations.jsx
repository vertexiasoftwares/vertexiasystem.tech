import React, { useEffect, useRef, useState } from 'react';

/**
 * Animated numeric counter that rolls up smoothly when scrolled into view.
 * Respects `prefers-reduced-motion: reduce`.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1150,
  active,
}) {
  const elRef = useRef(null);
  const [inView, setInView] = useState(Boolean(active));
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (typeof active === 'boolean') return undefined;
    const el = elRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [active]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !inView) return undefined;

    let rafId = null;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [value, decimals, duration, inView]);

  const formatted =
    decimals > 0
      ? Number(display).toFixed(decimals)
      : Number(display).toLocaleString();

  return (
    <span ref={elRef}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Progressive violet SVG connector with glowing data pulse dot.
 */
export function FlowConnectorArrow({ state, progress = 0, accent = '#7c3aed', width = 52 }) {
  const lineEnd = width - 8;
  const lineLen = lineEnd - 2;
  const ratio = state === 'completed' ? 1 : state === 'traveling' ? progress : 0;
  const dashOffset = lineLen * (1 - ratio);
  const pulseX = 4 + (lineLen - 4) * progress;

  return (
    <div className="hm-seq-arrow" aria-hidden="true">
      <svg width={width} height="20" viewBox={`0 0 ${width} 20`} fill="none">
        <line
          x1="2"
          y1="10"
          x2={lineEnd}
          y2="10"
          stroke="#e9e5f5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d={`M${width - 12} 5L${width - 5} 10L${width - 12} 15`}
          stroke={state === 'completed' ? accent : '#ddd6fe'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="2"
          y1="10"
          x2={width - 12}
          y2="10"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={lineLen}
          strokeDashoffset={dashOffset}
        />
        {state === 'traveling' ? (
          <circle
            cx={pulseX}
            cy="10"
            r="4"
            fill={accent}
            style={{ filter: `drop-shadow(0 0 6px ${accent})` }}
          />
        ) : null}
      </svg>
    </div>
  );
}
