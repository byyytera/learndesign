import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import { SubRouteTarget } from './Header';

interface FooterProps {
  lang: Lang;
  onNavigate: (target: SubRouteTarget) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const isAr = lang === 'ar';
  return (
    <footer className="border-t border-slate-200 bg-[#EEF2F9] pt-14 pb-10 transition-colors dark:border-slate-800/80 dark:bg-[#020512]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Monumental Closing Callout Band */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-10 dark:border-slate-800/80 md:flex-row md:items-center">
          <div>
            <p className="mb-1.5 text-xs font-semibold text-amber-700 dark:text-yellow-400">
              {isAr ? '04 — ابدأ التطبيق العملي' : '04 — Enter The Studio'}
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50 sm:text-3xl">
              {isAr
                ? 'صمّم بوعي بصري واختبر مهاراتك في التحديات'
                : 'Turn Design Theory Into Daily Visual Fluency'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ route: 'learn', tab: 'academy' })}
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-2.5 text-xs font-bold text-[#030717] hover:bg-yellow-300"
            >
              <span>{tBi(UI_COPY.hero.primaryCta, lang)}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ route: 'challenges' })}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 hover:border-blue-500 dark:border-slate-700 dark:bg-[#09152E] dark:text-slate-100 dark:hover:border-sky-400/60"
            >
              <span>{tBi(UI_COPY.nav.challenges, lang)}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <button
              type="button"
              onClick={() => onNavigate({ route: 'home' })}
              className="mb-4 flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-yellow-400 text-[#050D1E]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="8" height="8" rx="1.5" fill="currentColor" />
                  <circle cx="17" cy="7" r="4" fill="currentColor" />
                  <polygon points="3,21 11,13 19,21" fill="currentColor" />
                </svg>
              </span>
              <div>
                <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                  LEARN DESIGN
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {tBi(UI_COPY.tagline, lang)}
                </div>
              </div>
            </button>
            <p className="mb-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {tBi(UI_COPY.footer.desc, lang)}
            </p>
            <p className="text-xs font-medium text-blue-700 dark:text-sky-400">
              {tBi(UI_COPY.footer.attribution, lang)}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {tBi(UI_COPY.footer.destinations, lang)}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'home' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.nav.home, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'learn', tab: 'academy' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.academy, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'learn', tab: 'dictionary' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.dictionary, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'challenges' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.nav.challenges, lang)}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {tBi(UI_COPY.footer.tools, lang)}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'labs', tab: 'color' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.colorLab, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'labs', tab: 'typography' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.typographyLab, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'create', tab: 'poster' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.posterLab, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'create', tab: 'playground' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.playground, lang)}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {tBi(UI_COPY.footer.community, lang)}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'explore', tab: 'inspiration' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.inspiration, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ route: 'explore', tab: 'critique' })} className="hover:text-slate-950 dark:hover:text-white">
                  {tBi(UI_COPY.subnav.critique, lang)}
                </button>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/neuronclub.dz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-600 dark:text-sky-400 dark:hover:text-sky-300"
                >
                  <span>Instagram — NEURON Club</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://neuron-ai-club.vercel.app/ar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-600 dark:text-sky-400 dark:hover:text-sky-300"
                >
                  <span>Website — NEURON AI Club</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400 sm:flex-row">
          <span>{tBi(UI_COPY.footer.copyright, lang)}</span>
          <span>
            {lang === 'ar'
              ? 'تم الإنشاء والإدارة بواسطة نوفي.'
              : 'Created and managed by Nofi.'}
          </span>
        </div>
      </div>
    </footer>
  );
};
