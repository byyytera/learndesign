import React from 'react';

interface SectionDividerProps {
  label?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ label }) => {
  return (
    <div className="relative mx-auto my-2 flex max-w-6xl items-center gap-4 px-4 sm:px-6" aria-hidden="true">
      <div className="relative h-px flex-1 overflow-hidden bg-slate-200 dark:bg-slate-800/80">
        <div className="divider-beam-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-blue-500/60 to-transparent dark:via-sky-400/70" />
      </div>
      <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="hero-art-orbit">
          <path d="M10 2V18M2 10H18" stroke="rgba(37,99,235,0.55)" strokeWidth="1.2" />
          <circle cx="10" cy="10" r="3" fill="var(--bg-midnight)" stroke="#EAB308" strokeWidth="1.4" />
        </svg>
        {label ? (
          <span className="font-mono-tabular text-[11px] tracking-widest text-slate-500 dark:text-slate-400 uppercase">
            {label}
          </span>
        ) : null}
      </div>
      <div className="relative h-px flex-1 overflow-hidden bg-slate-200 dark:bg-slate-800/80">
        <div
          className="divider-beam-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent dark:via-yellow-400/60"
          style={{ animationDelay: '-2.75s' }}
        />
      </div>
    </div>
  );
};
