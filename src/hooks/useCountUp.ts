import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Counts from 0 up to `target` exactly once, the first time the element
 * scrolls into view. Uses a single short requestAnimationFrame pass that
 * stops as soon as it reaches the target — no continuous/idle loop.
 */
export function useCountUp(target: number, durationMs = 1100) {
  const [value, setValue] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.4, triggerOnce: true });
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / durationMs, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, durationMs]);

  return { ref, value };
}
