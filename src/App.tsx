import React, { useState, useEffect, useRef } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Header, MainRoute, SubRouteTarget } from './components/Header';
import { Footer } from './components/Footer';
import { DesignMentorChat } from './components/DesignMentorChat';
import { StudioPreloader } from './components/StudioPreloader';
import { PageTransitionOverlay } from './components/PageTransitionOverlay';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { LabsPage } from './pages/LabsPage';
import { CreatePage } from './pages/CreatePage';
import { ChallengesPage } from './pages/ChallengesPage';
import { ExplorePage } from './pages/ExplorePage';
import { ProfileAdminPage } from './pages/ProfileAdminPage';
import { Lang } from './data/i18n';
import {
  DEFAULT_PROGRESS,
  LearnerProgress,
  awardChallengeCompletion,
  awardLessonCompletion,
  calculateLevel,
} from './lib/progress';
import { playStudioTone } from './utils/sound';
import {
  THEME_STORAGE_KEY,
  ThemeMode,
  resolveInitialTheme,
  toggleThemeMode,
} from './lib/theme';
import {
  RouteTransitionDirection,
  computeRouteDirection,
  shouldShowPreloaderOnEntry,
} from './lib/motionTransitions';

const PROGRESS_STORAGE_KEY = 'learn_design_progress_v1';
const LANG_STORAGE_KEY = 'learn_design_lang_v1';

export default function App() {
  const [route, setRoute] = useState<MainRoute>('home');
  const [subTab, setSubTab] = useState<string | undefined>(undefined);
  const [selectedLessonId, setSelectedLessonId] = useState<string | undefined>(undefined);

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return resolveInitialTheme(saved, false);
  });

  const [progress, setProgress] = useState<LearnerProgress>(() => {
    if (typeof window === 'undefined') return DEFAULT_PROGRESS;
    try {
      const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      return { ...DEFAULT_PROGRESS, ...JSON.parse(raw), soundEnabled: true };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return shouldShowPreloaderOnEntry(window.location.search, reduced);
  });

  const [transitionState, setTransitionState] = useState<{
    id: number;
    visible: boolean;
    dir: RouteTransitionDirection;
  }>({
    id: 0,
    visible: false,
    dir: { axis: 'forward', offsetY: 12, offsetX: 0, label: 'Studio Overview' },
  });
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#030717' : '#F6F7FB');
    }
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleNavigate = (target: SubRouteTarget) => {
    playStudioTone(progress.soundEnabled, 'tab');
    const dir = computeRouteDirection(route, target.route, lang);
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);

    setTransitionState((prev) => ({
      id: prev.id + 1,
      visible: target.route !== route || target.tab !== subTab,
      dir,
    }));

    setRoute(target.route);
    setSubTab(target.tab);
    setSelectedLessonId(target.lessonId);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    transitionTimerRef.current = setTimeout(() => {
      setTransitionState((prev) => ({ ...prev, visible: false }));
    }, 340);
  };

  const handleToggleLang = (next: Lang) => {
    playStudioTone(progress.soundEnabled, 'click');
    setLang(next);
  };

  const handleToggleTheme = (next?: ThemeMode) => {
    playStudioTone(progress.soundEnabled, 'click');
    setTheme((prev) => next ?? toggleThemeMode(prev));
  };

  const handleCompleteLesson = (lessonId: string, xpReward: number) => {
    setProgress((prev) => {
      const updated = awardLessonCompletion(prev, lessonId, xpReward);
      if (updated !== prev) {
        showToast(
          lang === 'ar' ? `+${xpReward} نقطة خبرة مكتسبة!` : `+${xpReward} XP earned!`
        );
      }
      return updated;
    });
  };

  const handleCompleteChallenge = (
    challengeId: string,
    isCorrect: boolean,
    xpReward: number
  ) => {
    setProgress((prev) => {
      const updated = awardChallengeCompletion(prev, challengeId, isCorrect, xpReward);
      if (updated !== prev) {
        showToast(
          lang === 'ar'
            ? `إجابة صحيحة! +${xpReward} نقطة خبرة`
            : `Challenge solved! +${xpReward} XP`
        );
      }
      return updated;
    });
  };

  const handleToggleBookmark = (id: string) => {
    playStudioTone(progress.soundEnabled, 'click');
    setProgress((prev) => {
      const exists = prev.bookmarkedWorks.includes(id);
      const next = exists
        ? prev.bookmarkedWorks.filter((b) => b !== id)
        : [...prev.bookmarkedWorks, id];
      return { ...prev, bookmarkedWorks: next };
    });
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    showToast(lang === 'ar' ? 'تمت إعادة ضبط التقدم.' : 'Local progress reset.');
  };

  const lvl = calculateLevel(progress.xp);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-preloader-active={showPreloader ? 'true' : 'false'}
        className="flex min-h-screen flex-col bg-[#F6F7FB] text-slate-900 transition-colors duration-200 dark:bg-[#030717] dark:text-slate-50"
      >
        {showPreloader && (
          <StudioPreloader
            lang={lang}
            theme={theme}
            onComplete={() => setShowPreloader(false)}
          />
        )}

        <PageTransitionOverlay
          transitionId={transitionState.id}
          activeLabel={transitionState.dir.label}
          theme={theme}
          visible={transitionState.visible}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-yellow-400 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#050D1E]"
        >
          {lang === 'ar' ? 'تجاوز إلى المحتوى الرئيسي' : 'Skip to main content'}
        </a>

        <Header
          activeRoute={route}
          lang={lang}
          theme={theme}
          level={lvl.level}
          xp={progress.xp}
          onNavigate={handleNavigate}
          onToggleLang={handleToggleLang}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content" className="flex-1">
          <motion.div
            key={`${route}-${subTab || ''}`}
            initial={{
              opacity: 0,
              x: transitionState.dir.offsetX,
              y: transitionState.dir.offsetY,
            }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
              {route === 'home' && (
                <HomePage
                  lang={lang}
                  theme={theme}
                  completedLessonsCount={progress.completedLessons.length}
                  onNavigate={handleNavigate}
                />
              )}
              {route === 'learn' && (
                <LearnPage
                  lang={lang}
                  soundEnabled={progress.soundEnabled}
                  initialTab={subTab}
                  initialLessonId={selectedLessonId}
                  completedLessons={progress.completedLessons}
                  onCompleteLesson={handleCompleteLesson}
                  onNavigate={handleNavigate}
                />
              )}
              {route === 'labs' && <LabsPage lang={lang} initialTab={subTab} />}
              {route === 'create' && <CreatePage lang={lang} initialTab={subTab} />}
              {route === 'challenges' && (
                <ChallengesPage
                  lang={lang}
                  soundEnabled={progress.soundEnabled}
                  completedChallenges={progress.completedChallenges}
                  onCompleteChallenge={handleCompleteChallenge}
                />
              )}
              {route === 'explore' && (
                <ExplorePage
                  lang={lang}
                  initialTab={subTab}
                  bookmarkedWorks={progress.bookmarkedWorks}
                  onToggleBookmark={handleToggleBookmark}
                />
              )}
              {(route === 'progress' || route === 'admin') && (
                <ProfileAdminPage
                  lang={lang}
                  mode={route}
                  theme={theme}
                  progress={progress}
                  onToggleTheme={handleToggleTheme}
                  onResetProgress={handleResetProgress}
                />
              )}
            </motion.div>
        </main>

        <Footer lang={lang} onNavigate={handleNavigate} />

        <DesignMentorChat lang={lang} activeContext={`${route}${subTab ? ` (${subTab})` : ''}`} />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-amber-500/40 bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-xl dark:border-yellow-400/50 dark:bg-[#0B1933] dark:text-yellow-300"
          >
            {toast}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
