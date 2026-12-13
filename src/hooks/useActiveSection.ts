import { useEffect, useRef, useState } from 'react';

/**
 * Tracks which section id is currently in the viewport using a single
 * IntersectionObserver (no scroll listener, no per-frame work). Keeps a
 * running map of each section's visible ratio and highlights the most
 * visible one; falls back to the first section when above all content.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? '');
  const ratios = useRef<Record<string, number>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          ratios.current[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0;
        });
        let best = '';
        let bestRatio = 0;
        for (const id of ids) {
          const r = ratios.current[id] ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        }
        if (best) {
          setActive(best);
        } else if (window.scrollY < window.innerHeight * 0.5) {
          setActive(ids[0] ?? '');
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids.join(',')]); // eslint-disable-line react-hooks/exhaustive-deps

  return active;
}
