import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileDown, ArrowUpRight } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';
import Terminal from './Terminal';

const scrollToWork = () => {
  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
};

interface Metric {
  value: number;
  display: (v: number) => string;
  label: string;
}

const metrics: Metric[] = [
  { value: 20, display: (v) => `${Math.round(v)}K`, label: 'cases/day resolved by the agent' },
  { value: 83, display: (v) => `${Math.round(v)}%`, label: 'lower p95 API latency' },
  { value: 25, display: (v) => `${Math.round(v)}+`, label: 'products served by one RAG system' },
];

const MetricItem: React.FC<{ metric: Metric }> = ({ metric }) => {
  const { ref, value } = useCountUp(metric.value);
  return (
    <div ref={ref}>
      <div className="font-mono text-2xl md:text-3xl text-white tabular-nums">
        {metric.display(value)}
      </div>
      <div className="mt-1 text-xs text-neutral-500 leading-snug">{metric.label}</div>
    </div>
  );
};

const Hero: React.FC = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const pos = useRef({ x: 0, y: 0 });

  // Cursor spotlight: only updates a translate3d (compositor-only) inside a
  // single rAF tick while the pointer moves. No idle loop, no repaint.
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    const apply = () => {
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      frame.current = 0;
    };

    const onMove = (e: PointerEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      el.classList.add('is-active');
      if (!frame.current) frame.current = requestAnimationFrame(apply);
    };
    const onLeave = () => el.classList.remove('is-active');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <section className="relative min-h-dvh flex items-center overflow-hidden">
      <div className="hero-bg" aria-hidden="true" />
      <div ref={spotlightRef} className="hero-spotlight" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left: intro */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-neutral-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_1px_rgba(52,211,153,0.6)]" />
              Software Engineer at A.P. Moller-Maersk
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-7 font-mono text-accent text-xs md:text-sm tracking-[0.25em] uppercase"
            >
              Applied AI · Backend Engineering
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.18 }}
              className="mt-4 font-serif text-5xl md:text-6xl font-light text-white leading-[1.04] tracking-tight text-balance"
            >
              Tharika Vikas<br className="hidden sm:block" /> Srinivasa
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-6 text-lg text-neutral-300 font-light max-w-xl text-balance"
            >
              I build reliable agentic and backend AI systems, turning messy, real-world
              problems into software people can genuinely depend on.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-2 px-7 py-3 rounded-full bg-accent text-ink text-sm font-semibold hover:bg-accent-soft transition-colors cursor-pointer"
              >
                View my work
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
              <a
                href="Tharika_Vikas_Srinivasa_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white/10 hover:border-white/30 transition-colors cursor-pointer"
              >
                <FileDown size={16} />
                Resume
              </a>
            </motion.div>
          </div>

          {/* Right: live terminal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            <p className="mb-3 font-mono text-xs text-neutral-500">
              try <span className="text-neutral-300">help</span>,{' '}
              <span className="text-neutral-300">whoami</span>,{' '}
              <span className="text-neutral-300">sudo hire</span>, or press{' '}
              <kbd className="kbd">/</kbd>
            </p>
            <Terminal />
          </motion.div>
        </div>

        {/* Impact strip — full width under both columns */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl border-t border-white/10 pt-8"
        >
          {metrics.map((m) => (
            <MetricItem key={m.label} metric={m} />
          ))}
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={scrollToWork}
        aria-label="Scroll to work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-neutral-500 hover:text-accent transition-colors cursor-pointer"
      >
        <ArrowDown className="animate-bounce" size={20} />
      </motion.button>
    </section>
  );
};

export default Hero;
