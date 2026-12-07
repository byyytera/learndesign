import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  BookOpen,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lightbulb,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import { ACADEMY_TRACKS, ACADEMY_LESSONS } from '../data/academyData';
import { DICTIONARY_TERMS, DictionaryCategory } from '../data/dictionaryData';
import { DictionaryDiagram } from '../components/DictionaryDiagram';
import { AcademyInfographic } from '../components/AcademyInfographic';
import { LessonInteractiveLab } from '../components/LessonInteractiveLab';
import { SubRouteTarget } from '../components/Header';
import { getNextLessonId, getPrevLessonId } from '../lib/progressionNav';
import { playStudioTone } from '../utils/sound';

interface LearnPageProps {
  lang: Lang;
  soundEnabled: boolean;
  initialTab?: string;
  initialLessonId?: string;
  completedLessons: string[];
  onCompleteLesson: (lessonId: string, xpReward: number) => void;
  onNavigate?: (target: SubRouteTarget) => void;
}

export const LearnPage: React.FC<LearnPageProps> = ({
  lang,
  soundEnabled,
  initialTab,
  initialLessonId,
  completedLessons,
  onCompleteLesson,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'academy' | 'dictionary'>(
    initialTab === 'dictionary' ? 'dictionary' : 'academy'
  );

  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId || ACADEMY_LESSONS[0].id
  );
  const [selectedHotspot, setSelectedHotspot] = useState<number>(1);
  const [comparisonOpen, setComparisonOpen] = useState<boolean>(true);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);
  const [autoAdvanceSec, setAutoAdvanceSec] = useState<number | null>(null);
  const lessonStageRef = useRef<HTMLElement | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [dictCategory, setDictCategory] = useState<'All' | DictionaryCategory>('All');

  useEffect(() => {
    if (initialTab === 'dictionary' || initialTab === 'academy') {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (initialLessonId && ACADEMY_LESSONS.some((l) => l.id === initialLessonId)) {
      setSelectedLessonId(initialLessonId);
      setActiveTab('academy');
      setSelectedHotspot(1);
      setSelectedQuizOption(null);
      setAutoAdvanceSec(null);
    }
  }, [initialLessonId]);

  const activeLesson = useMemo(
    () => ACADEMY_LESSONS.find((l) => l.id === selectedLessonId) || ACADEMY_LESSONS[0],
    [selectedLessonId]
  );

  const prevLessonId = useMemo(
    () => getPrevLessonId(ACADEMY_LESSONS, activeLesson.id),
    [activeLesson.id]
  );
  const nextLessonId = useMemo(
    () => getNextLessonId(ACADEMY_LESSONS, activeLesson.id),
    [activeLesson.id]
  );
  const nextLesson = useMemo(
    () => (nextLessonId ? ACADEMY_LESSONS.find((l) => l.id === nextLessonId) || null : null),
    [nextLessonId]
  );

  const activeAnnotation =
    activeLesson.annotations.find((a) => a.id === selectedHotspot) ||
    activeLesson.annotations[0];

  const isLessonDone = completedLessons.includes(activeLesson.id);

  const handleSelectLesson = (lessonId: string, scrollStage = false) => {
    setSelectedLessonId(lessonId);
    setSelectedHotspot(1);
    setSelectedQuizOption(null);
    setAutoAdvanceSec(null);
    if (scrollStage) {
      lessonStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (autoAdvanceSec === null) return;
    if (autoAdvanceSec <= 0) {
      if (nextLessonId) {
        playStudioTone(soundEnabled, 'tab');
        handleSelectLesson(nextLessonId, true);
      } else {
        setAutoAdvanceSec(null);
      }
      return;
    }
    const timer = window.setTimeout(() => {
      setAutoAdvanceSec((s) => (s !== null ? s - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [autoAdvanceSec, nextLessonId, soundEnabled]);

  const triggerLessonComplete = (tone: 'success' | 'complete') => {
    playStudioTone(soundEnabled, tone);
    onCompleteLesson(activeLesson.id, activeLesson.xpReward);
    if (autoAdvance && nextLessonId) {
      setAutoAdvanceSec(3);
    }
  };

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DICTIONARY_TERMS.filter((term) => {
      const catMatch = dictCategory === 'All' || term.category === dictCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        term.term.en.toLowerCase().includes(q) ||
        term.term.ar.includes(q) ||
        term.definition.en.toLowerCase().includes(q) ||
        term.definition.ar.includes(q)
      );
    });
  }, [searchQuery, dictCategory]);

  const categories: Array<'All' | DictionaryCategory> = [
    'All',
    'Typography',
    'Color',
    'Layout',
    'Branding',
    'Print & Digital',
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Calm Header & Segmented Sub-navigation */}
      <div className="mb-8 flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-sky-400">
            {tBi(UI_COPY.nav.learn, lang)}
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            {activeTab === 'academy'
              ? tBi(UI_COPY.subnav.academy, lang)
              : tBi(UI_COPY.subnav.dictionary, lang)}
          </h1>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#0B1933] dark:shadow-none">
          <button
            type="button"
            onClick={() => setActiveTab('academy')}
            className={`relative rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'academy'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {tBi(UI_COPY.subnav.academy, lang)}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dictionary')}
            className={`relative rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'dictionary'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {tBi(UI_COPY.subnav.dictionary, lang)} ({DICTIONARY_TERMS.length})
          </button>
        </div>
      </div>

      {activeTab === 'academy' ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Track & Lesson Rail (4 cols) */}
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/75 dark:shadow-none">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'ar' ? 'مسارات الأكاديمية' : 'Curriculum Tracks'}
                </span>
                <span className="font-mono-tabular font-bold text-amber-700 dark:text-yellow-400">
                  {completedLessons.length}/{ACADEMY_LESSONS.length}
                </span>
              </div>

              <div className="flex flex-col gap-4">
                {ACADEMY_TRACKS.map((track) => {
                  const trackLessons = ACADEMY_LESSONS.filter(
                    (l) => l.trackId === track.id
                  );
                  return (
                    <div key={track.id} className="border-t border-slate-200 pt-3 first:border-t-0 first:pt-0 dark:border-slate-800/80">
                      <div className="mb-2 flex items-baseline gap-2">
                        <span className="font-mono-tabular text-xs font-bold text-blue-700 dark:text-sky-400">
                          {track.number}.
                        </span>
                        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {tBi(track.title, lang)}
                        </h2>
                      </div>

                      {trackLessons.length > 0 ? (
                        <div className="flex flex-col gap-1.5">
                          {trackLessons.map((lesson) => {
                            const active = lesson.id === activeLesson.id;
                            const done = completedLessons.includes(lesson.id);
                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => handleSelectLesson(lesson.id)}
                                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors rtl:text-right ${
                                  active
                                    ? 'bg-blue-50 font-semibold text-blue-900 ring-1 ring-blue-600/40 dark:bg-blue-600/20 dark:text-white dark:ring-sky-400/50'
                                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                                }`}
                              >
                                <span className="line-clamp-1">{tBi(lesson.title, lang)}</span>
                                {done ? (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-yellow-400 shrink-0" />
                                ) : (
                                  <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                                    {lesson.durationMin}m
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500">
                          {tBi(track.subtitle, lang)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Calm Visual Lesson Stage (8 cols) */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            <motion.article
              ref={lessonStageRef}
              key={activeLesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/60 dark:shadow-none sm:p-8"
            >
              {/* Lesson Header */}
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
                <div>
                  <div className="mb-1.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-tabular font-semibold text-blue-700 dark:text-sky-400">
                      {activeLesson.orderLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeLesson.durationMin} {lang === 'ar' ? 'دقائق' : 'min study'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular font-semibold text-amber-700 dark:text-yellow-400">
                      +{activeLesson.xpReward} XP
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50 sm:text-3xl">
                    {tBi(activeLesson.title, lang)}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => triggerLessonComplete('complete')}
                  disabled={isLessonDone}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    isLessonDone
                      ? 'border border-amber-500/40 bg-amber-50 text-amber-800 dark:border-yellow-400/40 dark:bg-yellow-400/10 dark:text-yellow-300'
                      : 'bg-yellow-400 text-[#050D1E] hover:bg-yellow-300'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {isLessonDone
                      ? lang === 'ar'
                        ? 'تم إكمال الدرس'
                        : 'Lesson Completed'
                      : lang === 'ar'
                      ? 'إكمال الدرس'
                      : 'Complete Lesson'}
                  </span>
                </button>
              </div>

              {/* Horizontal 2-Column Visual Specimen/Infographic + Annotated Breakdown */}
              <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
                <div className="md:col-span-6">
                  {activeLesson.image ? (
                    <>
                      <div
                        className={`relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-700/80 dark:bg-[#050D1E] ${
                          activeLesson.aspectClass || 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={activeLesson.image}
                          alt={
                            activeLesson.imageAlt
                              ? tBi(activeLesson.imageAlt, lang)
                              : tBi(activeLesson.title, lang)
                          }
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />

                        {/* Interactive Teaching Hotspot Pins */}
                        {activeLesson.annotations.map((pin) => {
                          const isSelected = pin.id === selectedHotspot;
                          return (
                            <button
                              key={pin.id}
                              type="button"
                              onClick={() => setSelectedHotspot(pin.id)}
                              aria-label={tBi(pin.title, lang)}
                              style={{
                                left: `${pin.xPercent}%`,
                                top: `${pin.yPercent}%`,
                              }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full font-mono-tabular text-xs font-bold shadow-lg transition-transform duration-150 hover:scale-110 ${
                                isSelected
                                  ? 'bg-yellow-400 text-[#050D1E] ring-4 ring-yellow-400/30'
                                  : 'bg-blue-600 text-white ring-2 ring-white/80'
                              }`}
                            >
                              {pin.id}
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                        {lang === 'ar'
                          ? 'انقر على الأرقام فوق النموذج لفحص كل قاعدة تصميمية.'
                          : 'Click numbered pins on the specimen to inspect each design decision.'}
                      </p>
                    </>
                  ) : (
                    <>
                      <AcademyInfographic
                        type={activeLesson.infographicType || 'hierarchy-pyramid'}
                        lang={lang}
                      />
                      <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                        {lang === 'ar'
                          ? 'إنفوجرافيك تعليمي تفاعلي — اختر رقم القاعدة (#1، #2...) في اللوحة المقابلة.'
                          : 'Educational design infographic — use #1, #2... callouts on the right to inspect details.'}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-col gap-5 md:col-span-6">
                  {/* Active Hotspot Callout Box */}
                  <div className="rounded-lg border border-blue-500/25 bg-[#F1F5F9] p-4 dark:border-sky-400/30 dark:bg-[#071226]">
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {activeLesson.annotations.map((pin) => (
                        <button
                          key={pin.id}
                          type="button"
                          onClick={() => setSelectedHotspot(pin.id)}
                          className={`rounded px-2.5 py-1 font-mono-tabular text-xs font-bold transition-colors ${
                            pin.id === selectedHotspot
                              ? 'bg-yellow-400 text-[#050D1E]'
                              : 'border border-slate-300 bg-white text-slate-700 hover:text-slate-950 dark:border-transparent dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white'
                          }`}
                        >
                          #{pin.id}
                        </button>
                      ))}
                    </div>
                    <h3 className="mb-1 text-sm font-bold text-blue-800 dark:text-yellow-300">
                      {tBi(activeAnnotation.title, lang)}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {tBi(activeAnnotation.detail, lang)}
                    </p>
                  </div>

                  {/* Core Principle */}
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                      <BookOpen className="h-4 w-4 text-blue-700 dark:text-sky-400" />
                      <span>{lang === 'ar' ? 'المبدأ الأساسي' : 'Core Principle'}</span>
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {tBi(activeLesson.corePrinciple, lang)}
                    </p>
                  </div>

                  {/* What To Notice */}
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {lang === 'ar' ? 'ماذا تلاحظ في هذا النموذج؟' : 'What to Notice'}
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
                      {activeLesson.whatToNotice.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-sky-400 shrink-0" />
                          <span>{tBi(point, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Hands-On Interactive Micro-Lab Inside Lesson */}
              <div className="mt-6">
                <p className="mb-1 text-xs font-medium text-blue-700 dark:text-sky-300">
                  {tBi(activeLesson.interactiveLabPrompt, lang)}
                </p>
                <LessonInteractiveLab
                  key={activeLesson.id}
                  type={activeLesson.interactiveLabType}
                  lang={lang}
                />
              </div>

              {/* Accordion: Good vs Flawed + Canva Workflow Tip */}
              <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setComparisonOpen((o) => !o)}
                  aria-expanded={comparisonOpen}
                  className="flex w-full items-center justify-between text-left text-sm font-bold text-slate-900 dark:text-slate-100"
                >
                  <span>
                    {lang === 'ar'
                      ? 'مقارنة الممارسة الجيدة والخطأ الشائع + نصيحة Canva'
                      : 'Good vs. Flawed Comparison & Canva Studio Workflow'}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
                      comparisonOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {comparisonOpen && (
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-lg border border-rose-500/30 bg-rose-50 p-4 dark:border-rose-500/25 dark:bg-rose-950/20">
                      <h4 className="mb-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
                        {tBi(activeLesson.goodVsBad.flawedTitle, lang)}
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {tBi(activeLesson.goodVsBad.flawedNote, lang)}
                      </p>
                    </div>

                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-50 p-4 dark:border-emerald-500/25 dark:bg-emerald-950/20">
                      <h4 className="mb-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        {tBi(activeLesson.goodVsBad.refinedTitle, lang)}
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {tBi(activeLesson.goodVsBad.refinedNote, lang)}
                      </p>
                    </div>

                    <div className="rounded-lg border border-blue-500/25 bg-[#F1F5F9] p-4 dark:border-sky-400/25 dark:bg-[#071226]">
                      <h4 className="mb-1.5 text-xs font-bold text-blue-700 dark:text-sky-300">
                        {tBi(activeLesson.canvaTip.title, lang)}
                      </h4>
                      <p className="mb-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {tBi(activeLesson.canvaTip.description, lang)}
                      </p>
                      <a
                        href={activeLesson.canvaTip.canvaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 hover:text-amber-600 dark:text-yellow-400 dark:hover:text-yellow-300"
                      >
                        <span>{activeLesson.canvaTip.templateCategory}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Lesson Comprehension Check */}
              <div className="mt-8 rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-[#071226]">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-yellow-400">
                  <Lightbulb className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'تحقق من فهمك' : 'Quick Concept Check'}</span>
                </div>
                <p className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {tBi(activeLesson.quiz.question, lang)}
                </p>
                <div className="flex flex-col gap-2.5">
                  {activeLesson.quiz.options.map((opt, idx) => {
                    const chosen = selectedQuizOption === idx;
                    const isRight = idx === activeLesson.quiz.correctIndex;
                    let borderClass =
                      'border-slate-300 bg-white hover:border-blue-500 dark:border-slate-700 dark:bg-transparent dark:hover:border-sky-400/50';
                    if (selectedQuizOption !== null) {
                      if (isRight) borderClass = 'border-emerald-500 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-950/30';
                      else if (chosen) borderClass = 'border-rose-500 bg-rose-50 dark:border-rose-400 dark:bg-rose-950/30';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedQuizOption(idx);
                          if (idx === activeLesson.quiz.correctIndex) {
                            triggerLessonComplete('success');
                          } else {
                            setAutoAdvanceSec(null);
                            playStudioTone(soundEnabled, 'error');
                          }
                        }}
                        className={`rounded-lg border px-4 py-3 text-left text-xs leading-relaxed text-slate-800 transition-colors rtl:text-right dark:text-slate-200 ${borderClass}`}
                      >
                        {tBi(opt, lang)}
                      </button>
                    );
                  })}
                </div>
                {selectedQuizOption !== null && (
                  <p
                    className={`mt-3 text-xs font-medium leading-relaxed ${
                      selectedQuizOption === activeLesson.quiz.correctIndex
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {selectedQuizOption === activeLesson.quiz.correctIndex
                      ? lang === 'ar'
                        ? 'إجابة صحيحة! '
                        : 'Correct! '
                      : lang === 'ar'
                      ? 'ليس تماماً: '
                      : 'Not quite: '}
                    {tBi(activeLesson.quiz.explanation, lang)}
                  </p>
                )}
              </div>

              {/* Automatic Next-Lesson Transition Banner */}
              {autoAdvanceSec !== null && nextLesson && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-blue-500/35 bg-blue-50 px-4 py-3 text-xs dark:border-sky-400/40 dark:bg-blue-950/40"
                >
                  <div className="flex items-center gap-2 text-slate-800 dark:text-sky-100">
                    <Sparkles className="h-4 w-4 text-amber-600 dark:text-yellow-400 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `الانتقال تلقائياً إلى الدرس التالي خلال ${autoAdvanceSec} ث: `
                        : `Advancing to next lesson in ${autoAdvanceSec}s: `}
                      <strong className="text-blue-700 dark:text-yellow-300">{tBi(nextLesson.title, lang)}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAutoAdvanceSec(null)}
                      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-500 dark:border-slate-600 dark:bg-transparent dark:text-slate-200 dark:hover:border-slate-400"
                    >
                      {lang === 'ar' ? 'البقاء هنا' : 'Stay'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playStudioTone(soundEnabled, 'tab');
                        handleSelectLesson(nextLesson.id, true);
                      }}
                      className="inline-flex items-center gap-1 rounded-md bg-yellow-400 px-3 py-1.5 text-xs font-bold text-[#050D1E] hover:bg-yellow-300"
                    >
                      <span>{lang === 'ar' ? 'الانتقال الآن' : 'Next Now'}</span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              )}

              {/* Lesson Footer Navigation & Auto-Advance Toggle */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevLessonId}
                    onClick={() => prevLessonId && handleSelectLesson(prevLessonId, true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 disabled:opacity-40 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-200 dark:hover:border-sky-400"
                  >
                    <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                    <span>{lang === 'ar' ? 'الدرس السابق' : 'Previous Lesson'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = !autoAdvance;
                      setAutoAdvance(nextVal);
                      if (!nextVal) setAutoAdvanceSec(null);
                    }}
                    aria-pressed={autoAdvance}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      autoAdvance
                        ? 'border-blue-500/40 bg-blue-50 text-blue-800 dark:border-sky-400/50 dark:bg-blue-600/20 dark:text-sky-200'
                        : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-400'
                    }`}
                  >
                    {lang === 'ar'
                      ? `الانتقال التلقائي: ${autoAdvance ? 'مفعّل' : 'متوقف'}`
                      : `Auto-Advance: ${autoAdvance ? 'ON' : 'OFF'}`}
                  </button>
                </div>

                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => handleSelectLesson(nextLesson.id, true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>{lang === 'ar' ? 'الدرس التالي' : 'Next Lesson'}</span>
                    <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                ) : (
                  onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate({ route: 'challenges' })}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-yellow-400 px-4 py-2 text-xs font-bold text-[#050D1E] transition-colors hover:bg-yellow-300"
                    >
                      <span>
                        {lang === 'ar' ? 'أنهيت كل الدروس — انتقل للتحديات' : 'All Lessons Complete — Go to Challenges'}
                      </span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </button>
                  )
                )}
              </div>
            </motion.article>
          </div>
        </div>
      ) : (
        /* DESIGN DICTIONARY (36 TERMS WITH GENUINE EDUCATIONAL DIAGRAMS) */
        <div>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث عن مصطلح (مثال: Kerning، التباين، الشبكة)...'
                    : 'Search 36 design terms (e.g. Kerning, Contrast, Grid)...'
                }
                aria-label={lang === 'ar' ? 'بحث في قاموس التصميم' : 'Search design dictionary'}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B1933] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 rtl:pr-10 rtl:pl-4"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDictCategory(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    dictCategory === cat
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0B1933] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredTerms.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0B1933]/60 dark:text-slate-400">
              {lang === 'ar'
                ? 'لم يتم العثور على مصطلحات مطابقة لبحثك.'
                : 'No design dictionary terms matched your search.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTerms.map((term) => (
                <article
                  key={term.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/65 dark:shadow-none"
                >
                  <div className="mb-3 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800/80">
                    <DictionaryDiagram type={term.diagramType} />
                  </div>
                  <div className="mb-1.5 text-xs font-semibold text-blue-700 dark:text-sky-400">
                    {term.category}
                  </div>
                  <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-slate-50">
                    {tBi(term.term, lang)}
                  </h2>
                  <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {tBi(term.definition, lang)}
                  </p>
                  <p className="mt-auto border-t border-slate-200 pt-3 text-xs leading-relaxed font-medium text-amber-800 dark:border-slate-800/80 dark:text-yellow-300/90">
                    {tBi(term.ruleOfThumb, lang)}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
