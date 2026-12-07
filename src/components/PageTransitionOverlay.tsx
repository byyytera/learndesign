import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeMode } from '../lib/theme';

interface PageTransitionOverlayProps {
  transitionId: number;
  activeLabel: string;
  theme: ThemeMode;
  visible: boolean;
}

export const PageTransitionOverlay: React.FC<PageTransitionOverlayProps> = ({
  transitionId,
  activeLabel,
  theme,
  visible,
}) => {
  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={transitionId}
          data-testid="page-transition-overlay"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top hairline studio progress bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="h-[3px] w-full origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-yellow-400 rtl:origin-right"
          />

          {/* Editorial directional veil sweep */}
          <motion.div
            initial={{ opacity: 0.42, y: 0 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 ${
              isDark ? 'bg-[#030717]/75' : 'bg-[#F6F7FB]/80'
            } backdrop-blur-[2px]`}
          />

          {/* Compact Destination Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-16 left-1/2 -translate-x-1/2"
          >
            <div
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold shadow-lg ${
                isDark
                  ? 'border-sky-400/30 bg-[#0B1933]/95 text-slate-100'
                  : 'border-blue-600/25 bg-white/95 text-slate-900'
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-amber-500 dark:text-yellow-400 shrink-0" aria-hidden="true">
                <rect x="3" y="3" width="8" height="8" rx="1.5" fill="currentColor" />
                <circle cx="17" cy="7" r="4" fill="currentColor" />
                <polygon points="3,21 11,13 19,21" fill="currentColor" />
              </svg>
              <span className="whitespace-nowrap">{activeLabel}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
