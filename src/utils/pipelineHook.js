import { useEffect, useState } from 'react';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Shared sequential pipeline animation hook (stage dwell -> pulse travel -> next stage).
 */
export function useSequentialPipeline(stageCount, sectionRef, stageMs = 2000) {
  const [inView, setInView] = useState(false);
  const [manualStage, setManualStage] = useState(null);
  const [timeline, setTimeline] = useState({ stage: 0, traveling: false, progress: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    if (manualStage !== null) return undefined;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !inView || stageCount <= 0) return undefined;

    const TRAVEL_START = 0.45;
    const TOTAL_MS = stageCount * stageMs;
    const start = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsed = (now - start) % TOTAL_MS;
      const stage = Math.floor(elapsed / stageMs);
      const local = (elapsed % stageMs) / stageMs;
      const traveling = stage < stageCount - 1 && local >= TRAVEL_START;
      const progress = traveling
        ? easeInOutCubic((local - TRAVEL_START) / (1 - TRAVEL_START))
        : 0;

      setTimeline((prev) =>
        prev.stage === stage &&
        prev.traveling === traveling &&
        Math.abs(prev.progress - progress) < 0.02
          ? prev
          : { stage, traveling, progress }
      );
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [stageCount, stageMs, inView, manualStage]);

  const effectiveTimeline =
    manualStage !== null
      ? { stage: manualStage, traveling: false, progress: 0 }
      : timeline;

  return {
    ...effectiveTimeline,
    setManualStage,
  };
}
