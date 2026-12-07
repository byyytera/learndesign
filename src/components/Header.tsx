import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Award, Sliders, Sun, Moon } from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import { ThemeMode } from '../lib/theme';

export type MainRoute =
  | 'home'
  | 'learn'
  | 'create'
  | 'labs'
  | 'challenges'
  | 'explore'
  | 'progress'
  | 'admin';

export interface SubRouteTarget {
  route: MainRoute;
  tab?: string;
  lessonId?: string;
}

interface HeaderProps {
  activeRoute: MainRoute;
  lang: Lang;
  theme: ThemeMode;
  level: number;
  xp: number;
  onNavigate: (target: SubRouteTarget) => void;
  onToggleLang: (next: Lang) => void;
  onToggleTheme: (next?: ThemeMode) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  lang,
  theme,
  level,
  xp,
  onNavigate,
  onToggleLang,
  onToggleTheme,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navItems: Array<{ route: MainRoute; label: string }> = [
    { route: 'home', label: tBi(UI_COPY.nav.home, lang) },
    { route: 'learn', label: tBi(UI_COPY.nav.learn, lang) },
    { route: 'create', label: tBi(UI_COPY.nav.create, lang) },
    { route: 'labs', label: tBi(UI_COPY.nav.labs, lang) },
    { route: 'challenges', label: tBi(UI_COPY.nav.challenges, lang) },
    { route: 'explore', label: tBi(UI_COPY.nav.explore, lang) },
  ];

  const handleNavClick = (target: SubRouteTarget) => {
    onNavigate(target);
    setDrawerOpen(false);
    setProfileOpen(false);
  };

  const isDark = theme === 'dark';
  const themeToggleLabel = isDark
    ? lang === 'ar'
      ? 'تبديل إلى الوضع النهاري'
      : 'Switch to light mode'
    : lang === 'ar'
    ? 'تبديل إلى الوضع الداكن'
    : 'Switch to dark mode';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-[#030717]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick({ route: 'home' })}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-sky-400"
            aria-label="LEARN DESIGN Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-yellow-400 text-[#050D1E] shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="8" height="8" rx="1.5" fill="currentColor" />
                <circle cx="17" cy="7" r="4" fill="currentColor" />
                <polygon points="3,21 11,13 19,21" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              LEARN DESIGN
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Typography Nav */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick({ route: item.route })}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 dark:focus-visible:outline-sky-400 ${
                    isActive
                      ? 'font-semibold text-blue-700 dark:text-yellow-400'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-blue-600 dark:bg-yellow-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language + Theme + Profile Action + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleTheme()}
              aria-label={themeToggleLabel}
              aria-pressed={!isDark}
              title={themeToggleLabel}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700/80 dark:bg-[#0B1933] dark:text-yellow-400 dark:hover:border-sky-400/60 shrink-0"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <div
              className="flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700/80 dark:bg-[#0B1933]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ar')}
                aria-pressed={lang === 'ar'}
                className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'ar'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                AR
              </button>
            </div>

            <div className="relative hidden sm:block" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((p) => !p)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:border-blue-500 dark:border-slate-700/80 dark:bg-[#0B1933] dark:text-slate-100 dark:hover:border-sky-400/50 whitespace-nowrap shrink-0"
              >
                <span className="font-mono-tabular text-blue-700 dark:text-yellow-400">
                  L{level}
                </span>
                <span className="text-slate-400 dark:text-slate-500">·</span>
                <span className="font-mono-tabular">{xp} XP</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-52 rounded-lg border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700/90 dark:bg-[#0B1933] rtl:right-auto rtl:left-0"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNavClick({ route: 'progress' })}
                    className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80 rtl:text-right"
                  >
                    <Award className="h-4 w-4 text-amber-600 dark:text-yellow-400 shrink-0" />
                    <span>{tBi(UI_COPY.nav.progress, lang)}</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNavClick({ route: 'admin' })}
                    className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80 rtl:text-right"
                  >
                    <Sliders className="h-4 w-4 text-blue-600 dark:text-sky-400 shrink-0" />
                    <span>{tBi(UI_COPY.nav.admin, lang)}</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500 dark:border-slate-700/80 dark:bg-[#0B1933] dark:text-slate-200 dark:hover:border-sky-400/50 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs dark:bg-black/70"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            aria-label="Mobile Navigation"
            className="fixed inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col gap-5 overflow-y-auto border-l border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#071226] rtl:right-auto rtl:left-0 rtl:border-r rtl:border-l-0"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                LEARN DESIGN
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick({ route: item.route })}
                  className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors ${
                    activeRoute === item.route
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-600/20 dark:text-yellow-400'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onToggleTheme()}
                className="mb-4 flex min-h-11 w-full items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-[#0B1933] dark:text-slate-200"
              >
                <span>
                  {lang === 'ar'
                    ? isDark
                      ? 'الوضع: داكن'
                      : 'الوضع: نهاري'
                    : isDark
                    ? 'Theme: Dark Mode'
                    : 'Theme: Light Mode'}
                </span>
                {isDark ? (
                  <Sun className="h-4 w-4 text-yellow-400" />
                ) : (
                  <Moon className="h-4 w-4 text-blue-700" />
                )}
              </button>

              <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {tBi(UI_COPY.nav.profile, lang)} · L{level} · {xp} XP
              </p>
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => handleNavClick({ route: 'progress' })}
                  className="flex min-h-11 items-center rounded-md px-3 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
                >
                  {tBi(UI_COPY.nav.progress, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick({ route: 'admin' })}
                  className="flex min-h-11 items-center rounded-md px-3 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
                >
                  {tBi(UI_COPY.nav.admin, lang)}
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
