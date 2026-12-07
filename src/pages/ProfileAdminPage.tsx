import React from 'react';
import { Award, CheckCircle2, Moon, RotateCcw, Sun } from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import { ACADEMY_LESSONS } from '../data/academyData';
import { CHALLENGES } from '../data/exploreData';
import { DICTIONARY_TERMS } from '../data/dictionaryData';
import { LearnerProgress, calculateLevel } from '../lib/progress';
import { ThemeMode } from '../lib/theme';

interface ProfileAdminPageProps {
  lang: Lang;
  mode: 'progress' | 'admin';
  progress: LearnerProgress;
  theme: ThemeMode;
  onToggleTheme: (next?: ThemeMode) => void;
  onResetProgress: () => void;
}

export const ProfileAdminPage: React.FC<ProfileAdminPageProps> = ({
  lang,
  mode,
  progress,
  theme,
  onToggleTheme,
  onResetProgress,
}) => {
  const lvl = calculateLevel(progress.xp);
  const solvedCount = Object.values(progress.completedChallenges).filter(Boolean).length;
  const isAr = lang === 'ar';

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="mb-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-sky-400">
          {tBi(UI_COPY.nav.profile, lang)}
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
          {mode === 'progress'
            ? tBi(UI_COPY.nav.progress, lang)
            : tBi(UI_COPY.nav.admin, lang)}
        </h1>
      </div>

      {mode === 'progress' ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/75 dark:shadow-none lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-400 font-mono-tabular text-lg font-bold text-[#050D1E]">
                  L{lvl.level}
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                    {isAr ? 'مسار المصمم المتعلّم' : 'Studio Learner'}
                  </div>
                  <div className="font-mono-tabular text-xs text-blue-700 dark:text-sky-400">
                    {progress.xp} / {lvl.nextLevelXp} XP
                  </div>
                </div>
              </div>
              <Award className="h-6 w-6 text-amber-600 dark:text-yellow-400" />
            </div>

            <div className="mb-6 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-[#050D1E]">
              <div
                className="h-full bg-yellow-400 transition-all duration-300"
                style={{ width: `${lvl.progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-slate-200 pt-5 text-center dark:border-slate-800">
              <div>
                <div className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-white">
                  {progress.completedLessons.length}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'دروس' : 'Lessons'}
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-white">
                  {solvedCount}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'تحديات' : 'Challenges'}
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-white">
                  {progress.bookmarkedWorks.length}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'محفوظات' : 'Saved'}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/65 dark:shadow-none lg:col-span-7">
            <h2 className="mb-4 text-base font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'تقدم الدروس المرئية' : 'Visual Lesson Checklist'}
            </h2>
            <div className="flex flex-col gap-2.5">
              {ACADEMY_LESSONS.map((lesson) => {
                const done = progress.completedLessons.includes(lesson.id);
                return (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-[#050D1E]"
                  >
                    <span className={done ? 'font-medium text-slate-900 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}>
                      {lesson.orderLabel} · {tBi(lesson.title, lang)}
                    </span>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-yellow-400 shrink-0" />
                    ) : (
                      <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-500">
                        +{lesson.xpReward} XP
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/75 dark:shadow-none">
            <h2 className="mb-4 text-base font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'إحصائيات المنهج' : 'Curriculum Inventory'}
            </h2>
            <div className="flex flex-col gap-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="flex justify-between border-b border-slate-200 pb-2 dark:border-slate-800">
                <span>{isAr ? 'الدروس المرئية المشروحة' : 'Visual Specimen Lessons'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{ACADEMY_LESSONS.length}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2 dark:border-slate-800">
                <span>{isAr ? 'مصطلحات القاموس البصري' : 'Dictionary Terms'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{DICTIONARY_TERMS.length}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2 dark:border-slate-800">
                <span>{isAr ? 'التحديات التشخيصية' : 'Diagnosis Challenges'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{CHALLENGES.length}</span>
              </div>
              <div className="flex justify-between">
                <span>{isAr ? 'إدارة المنصة' : 'Studio Manager'}</span>
                <span className="font-semibold text-amber-700 dark:text-yellow-400">Nofi · NEURON</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/75 dark:shadow-none">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'تفضيلات الجلسة' : 'Studio Preferences'}
            </h2>

            <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#050D1E]">
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {isAr ? 'مظهر الواجهة' : 'Studio Theme'}
              </span>
              <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-[#09152E]">
                <button
                  type="button"
                  onClick={() => onToggleTheme('light')}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                    theme === 'light'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  <span>{isAr ? 'فاتح' : 'Light'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                    theme === 'dark'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>{isAr ? 'داكن' : 'Dark'}</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onResetProgress}
              className="flex items-center justify-between rounded-lg border border-rose-500/35 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 hover:bg-rose-100 dark:bg-rose-950/20 dark:text-rose-200 dark:hover:bg-rose-950/40"
            >
              <span>{isAr ? 'إعادة ضبط التقدم المحلي' : 'Reset Local Learner Progress'}</span>
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
