import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Lang } from '../data/i18n';
import { ThemeMode } from '../lib/theme';
import { getPreloaderDurationMs } from '../lib/motionTransitions';

interface StudioPreloaderProps {
  lang: Lang;
  theme: ThemeMode;
  onComplete: () => void;
}

export const StudioPreloader: React.FC<StudioPreloaderProps> = ({
  lang,
  theme,
  onComplete,
}) => {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = getPreloaderDurationMs(prefersReduced);
    const start = performance.now();
    let rafId = 0;
    let finishTimer: ReturnType<typeof setTimeout> | null = null;

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out curve for the numeric calibration gauge
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      setPercent(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setExiting(true);
        finishTimer = setTimeout(() => {
          onComplete();
        }, 420);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    setPercent(100);
    setExiting(true);
    setTimeout(() => onComplete(), 280);
  };

  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  return (
    <motion.div
      data-testid="studio-preloader"
      data-theme={theme}
      initial={{ opacity: 1 }}
      animate={
        exiting
          ? { opacity: 0, y: -24, scale: 0.99 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 ${
        isDark ? 'bg-[#030717] text-slate-50' : 'bg-[#F6F7FB] text-slate-900'
      }`}
      role="status"
      aria-live="polite"
      aria-label={isAr ? 'جاري تحميل استوديو LEARN DESIGN' : 'Loading LEARN DESIGN Studio'}
    >
      {/* Technical Drafting Grid + Corner Registration Marks */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="preloader-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M 72 0 L 0 0 0 72"
              stroke={isDark ? 'rgba(148,163,184,0.065)' : 'rgba(15,23,42,0.055)'}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#preloader-grid)" />

        {/* Animated Architectural Framing Guides (clear of central lockup) */}
        <motion.line
          x1="0"
          y1="900"
          x2="1440"
          y2="0"
          stroke={isDark ? 'rgba(56,189,248,0.10)' : 'rgba(37,99,235,0.10)'}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="720"
          y1="0"
          x2="720"
          y2="240"
          stroke={isDark ? 'rgba(250,204,21,0.16)' : 'rgba(217,119,6,0.16)'}
          strokeWidth="1"
          strokeDasharray="6 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="720"
          y1="660"
          x2="720"
          y2="900"
          stroke={isDark ? 'rgba(250,204,21,0.16)' : 'rgba(217,119,6,0.16)'}
          strokeWidth="1"
          strokeDasharray="6 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Four Corner Precision Registration Crosshairs aligned to 72px grid */}
        <g stroke={isDark ? 'rgba(250,204,21,0.45)' : 'rgba(37,99,235,0.4)'} strokeWidth="1.2">
          <path d="M62 72 h20 M72 62 v20" />
          <path d="M1358 72 h20 M1368 62 v20" />
          <path d="M62 828 h20 M72 818 v20" />
          <path d="M1358 828 h20 M1368 818 v20" />
        </g>
      </svg>

      {/* Top Skip Action */}
      <div className="absolute top-5 right-5 z-20 rtl:right-auto rtl:left-5">
        <button
          type="button"
          onClick={handleSkip}
          className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
            isDark
              ? 'border-slate-700/80 bg-[#0B1933]/80 text-slate-300 hover:border-sky-400/60 hover:text-white'
              : 'border-slate-300 bg-white/90 text-slate-700 hover:border-blue-600 hover:text-slate-950'
          }`}
        >
          {isAr ? 'تخطي' : 'Skip'}
        </button>
      </div>

      {/* Center Emblem + Animated Geometric Logo + Brand Lockup */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <div className="relative mb-7 flex h-36 w-36 items-center justify-center">
          {/* Outer Rotating & Drawing Orbital Reticle */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 144 144"
            fill="none"
            aria-hidden="true"
          >
            <motion.circle
              cx="72"
              cy="72"
              r="66"
              stroke={isDark ? 'rgba(56,189,248,0.28)' : 'rgba(37,99,235,0.25)'}
              strokeWidth="1"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, rotate: -90 }}
              animate={{ pathLength: 1, rotate: 0 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '72px 72px' }}
            />
            <motion.circle
              cx="72"
              cy="72"
              r="54"
              stroke={isDark ? 'rgba(250,204,21,0.42)' : 'rgba(217,119,6,0.35)'}
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M 10 72 H 26 M 118 72 H 134 M 72 10 V 26 M 72 118 V 134"
              stroke={isDark ? '#38BDF8' : '#2563EB'}
              strokeWidth="1.2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            />
          </svg>

          {/* Animated Brand Mark (Square + Circle + Triangle) */}
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-yellow-400 text-[#050D1E] shadow-xl shadow-yellow-400/20"
          >
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <motion.rect
                x="3"
                y="3"
                width="8"
                height="8"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="currentColor"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
              />
              <motion.circle
                cx="17"
                cy="7"
                r="4"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="currentColor"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
              />
              <motion.polygon
                points="3,21 11,13 19,21"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="currentColor"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{ duration: 0.48, delay: 0.32, ease: 'easeOut' }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Kinetic Brand Typography Lockup */}
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`font-brand-geometric whitespace-nowrap text-2xl font-extrabold tracking-[0.08em] sm:text-4xl ${
              isDark ? 'text-white' : 'text-slate-950'
            }`}
          >
            LEARN DESIGN
          </motion.div>
        </div>

        {/* Animated Architectural Accent Underline */}
        <div className="my-3.5 h-[2px] w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-yellow-400 rtl:origin-right"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.14 }}
          className={`text-xs font-semibold tracking-wider uppercase ${
            isDark ? 'text-sky-300' : 'text-blue-700'
          }`}
        >
          {isAr
            ? 'منصّة NEURON للتعلّم البصري والتصميم'
            : 'NEURON Creative Design Studio'}
        </motion.p>

        {/* Precision Calibration Progress Meter */}
        <div className="mt-7 w-full max-w-xs">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium">
            <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>
              {percent >= 96
                ? isAr
                  ? 'الاستوديو جاهز'
                  : 'Studio Ready'
                : isAr
                ? 'تهيئة شبكة التصميم...'
                : 'Calibrating design grid...'}
            </span>
            <span
              className={`font-mono-tabular font-bold ${
                isDark ? 'text-yellow-400' : 'text-blue-700'
              }`}
            >
              {percent}%
            </span>
          </div>

          <div
            className={`h-1 w-full overflow-hidden rounded-full ${
              isDark ? 'bg-slate-800/90' : 'bg-slate-200'
            }`}
          >
            <div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-75 ease-out rtl:origin-right"
              style={{ transform: `scaleX(${percent / 100})` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
