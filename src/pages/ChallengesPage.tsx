import React, { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  Award,
  Wrench,
  Crosshair,
  ListOrdered,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import { CHALLENGES, ChallengeItem } from '../data/exploreData';
import { getNextChallengeIndex, getPrevChallengeIndex } from '../lib/progressionNav';
import { playStudioTone } from '../utils/sound';

interface ChallengesPageProps {
  lang: Lang;
  soundEnabled: boolean;
  completedChallenges: Record<string, boolean>;
  onCompleteChallenge: (challengeId: string, isCorrect: boolean, xpReward: number) => void;
}

const ChallengeVisualCue: React.FC<{ kind: NonNullable<ChallengeItem['scenarioVisual']> }> = ({
  kind,
}) => {
  switch (kind) {
    case 'hierarchy-clash':
      return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-slate-700 bg-[#050D1E] p-6 text-center">
          <div className="text-lg font-semibold text-slate-100">Design Club Meetup</div>
          <div className="text-base font-medium text-slate-200">November 24 · 14:00</div>
          <div className="text-base font-medium text-slate-300">Main Amphitheater</div>
          <span className="mt-3 font-mono-tabular text-[11px] text-rose-300">
            26px · 24px · 22px (Flat Scale)
          </span>
        </div>
      );
    case 'contrast-fail':
      return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-slate-700 bg-[#1E3A8A] p-6 text-center">
          <div className="text-base font-semibold text-[#60A5FA]">
            Body paragraph at 2.9:1 contrast ratio
          </div>
          <span className="mt-3 font-mono-tabular text-[11px] text-rose-200">
            WCAG AA Requires ≥ 4.5:1
          </span>
        </div>
      );
    case 'font-clash':
      return (
        <div className="flex flex-col gap-1.5 rounded-lg border border-slate-700 bg-[#050D1E] p-5 text-center">
          <div className="specimen-playfair text-xl text-white">Headline Serif</div>
          <div className="specimen-script text-lg text-yellow-300">Script Subhead</div>
          <div className="specimen-syne text-sm text-sky-300">Geometric Label</div>
          <div className="font-mono-tabular text-xs text-slate-400">Body Mono</div>
        </div>
      );
    case 'margin-cramp':
      return (
        <div className="rounded-lg border border-rose-400/40 bg-[#050D1E] p-2">
          <div className="rounded bg-blue-600/20 p-1 text-xs text-slate-200">
            <div className="mb-6 bg-slate-800 px-2 py-1 font-bold">Title (8px outer edge)</div>
            <div className="bg-slate-800 px-2 py-2 text-[11px]">24px inner gap &gt; 8px pad</div>
          </div>
        </div>
      );
    case 'cta-competition':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#050D1E] p-6">
          <span className="rounded bg-yellow-400 px-3 py-1.5 text-xs font-bold text-[#050D1E]">
            Explore
          </span>
          <span className="rounded bg-yellow-400 px-3 py-1.5 text-xs font-bold text-[#050D1E]">
            Academy
          </span>
          <span className="rounded bg-yellow-400 px-3 py-1.5 text-xs font-bold text-[#050D1E]">
            About
          </span>
        </div>
      );
    case 'grid-drift':
    default:
      return (
        <div className="grid grid-cols-3 gap-2 rounded-lg border border-slate-700 bg-[#050D1E] p-4 text-[10px]">
          <div className="rounded bg-[#0B1933] p-2">
            <div className="mb-2 text-slate-200">Short</div>
            <div className="rounded bg-blue-600 py-1 text-center text-white">Go</div>
          </div>
          <div className="rounded bg-[#0B1933] p-2">
            <div className="mb-8 text-slate-200">Three line wrapping card title</div>
            <div className="rounded bg-blue-600 py-1 text-center text-white">Go</div>
          </div>
          <div className="rounded bg-[#0B1933] p-2">
            <div className="mb-4 text-slate-200">Medium title</div>
            <div className="rounded bg-blue-600 py-1 text-center text-white">Go</div>
          </div>
        </div>
      );
  }
};

export const ChallengesPage: React.FC<ChallengesPageProps> = ({
  lang,
  soundEnabled,
  completedChallenges,
  onCompleteChallenge,
}) => {
  const isAr = lang === 'ar';
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [autoAdvanceSec, setAutoAdvanceSec] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Mode: Diagnosis
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Mode: Repair (map challengeId -> Set/Record of toggled fix IDs)
  const [repairStates, setRepairStates] = useState<Record<string, Record<string, boolean>>>({});

  // Mode: Hotspot (map challengeId -> array of clicked zone IDs + last feedback)
  const [hotspotClicks, setHotspotClicks] = useState<Record<string, string[]>>({});
  const [hotspotLastFeedback, setHotspotLastFeedback] = useState<Record<string, { isFlaw: boolean; text: string }>>({});

  // Mode: Order (map challengeId -> ordered array of selected item IDs)
  const [orderSelections, setOrderSelections] = useState<Record<string, string[]>>({});

  const active = CHALLENGES[selectedIdx];
  const solvedCount = Object.values(completedChallenges).filter(Boolean).length;
  const prevIdx = getPrevChallengeIndex(CHALLENGES.length, selectedIdx);
  const nextIdx = getNextChallengeIndex(CHALLENGES.length, selectedIdx);
  const nextChallenge = nextIdx !== null ? CHALLENGES[nextIdx] : null;

  const handleSelectChallenge = (idx: number, scrollStage = false) => {
    setSelectedIdx(idx);
    setAutoAdvanceSec(null);
    if (scrollStage) {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (autoAdvanceSec === null) return;
    if (autoAdvanceSec <= 0) {
      if (nextIdx !== null) {
        playStudioTone(soundEnabled, 'tab');
        handleSelectChallenge(nextIdx, true);
      } else {
        setAutoAdvanceSec(null);
      }
      return;
    }
    const timer = window.setTimeout(() => {
      setAutoAdvanceSec((s) => (s !== null ? s - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [autoAdvanceSec, nextIdx, soundEnabled]);

  const triggerChallengeWin = (challengeId: string, xpReward: number, tone: 'success' | 'complete' = 'complete') => {
    playStudioTone(soundEnabled, tone);
    onCompleteChallenge(challengeId, true, xpReward);
    if (autoAdvance && nextIdx !== null) {
      setAutoAdvanceSec(3);
    }
  };

  // Helpers for active Repair state
  const activeRepairs = repairStates[active.id] || {};
  const repairTotal = active.repairFixes?.length || 4;
  const repairCount = active.repairFixes
    ? active.repairFixes.filter((f) => activeRepairs[f.id]).length
    : 0;
  const isRepairSolved = active.mode === 'repair' && repairCount === repairTotal;

  const handleToggleRepair = (fixId: string) => {
    setRepairStates((prev) => {
      const cur = prev[active.id] || {};
      const nextVal = !cur[fixId];
      const nextMap = { ...cur, [fixId]: nextVal };
      const count = (active.repairFixes || []).filter((f) => nextMap[f.id]).length;
      if (count === repairTotal) {
        queueMicrotask(() => triggerChallengeWin(active.id, active.xpReward, 'complete'));
      } else {
        queueMicrotask(() => playStudioTone(soundEnabled, 'click'));
      }
      return { ...prev, [active.id]: nextMap };
    });
  };

  // Helpers for active Hotspot state
  const clickedZoneIds = hotspotClicks[active.id] || [];
  const totalFlaws = active.hotspotZones?.filter((z) => z.isFlaw).length || 0;
  const foundFlaws = active.hotspotZones
    ? active.hotspotZones.filter((z) => z.isFlaw && clickedZoneIds.includes(z.id)).length
    : 0;
  const isHotspotSolved = active.mode === 'hotspot' && totalFlaws > 0 && foundFlaws === totalFlaws;

  const handleHotspotClick = (zoneId: string) => {
    const zone = active.hotspotZones?.find((z) => z.id === zoneId);
    if (!zone) return;
    setHotspotLastFeedback((prev) => ({
      ...prev,
      [active.id]: { isFlaw: zone.isFlaw, text: tBi(zone.feedback, lang) },
    }));
    setHotspotClicks((prev) => {
      const cur = prev[active.id] || [];
      const nextClicked = cur.includes(zoneId) ? cur : [...cur, zoneId];
      const nextFound = (active.hotspotZones || []).filter(
        (z) => z.isFlaw && nextClicked.includes(z.id)
      ).length;
      if (!zone.isFlaw) {
        queueMicrotask(() => playStudioTone(soundEnabled, 'error'));
      } else if (nextFound === totalFlaws) {
        queueMicrotask(() => triggerChallengeWin(active.id, active.xpReward, 'complete'));
      } else {
        queueMicrotask(() => playStudioTone(soundEnabled, 'success'));
      }
      return { ...prev, [active.id]: nextClicked };
    });
  };

  // Helpers for active Order state
  const currentOrder = orderSelections[active.id] || [];
  const isOrderComplete =
    active.mode === 'order' &&
    active.correctOrderIds &&
    currentOrder.length === active.correctOrderIds.length;
  const isOrderCorrect =
    Boolean(isOrderComplete) &&
    active.correctOrderIds!.every((id, idx) => currentOrder[idx] === id);

  const handleOrderPick = (itemId: string) => {
    setOrderSelections((prev) => {
      const cur = prev[active.id] || [];
      if (cur.includes(itemId)) return prev;
      const nextOrder = [...cur, itemId];
      if (active.correctOrderIds && nextOrder.length === active.correctOrderIds.length) {
        const ok = active.correctOrderIds.every((id, idx) => nextOrder[idx] === id);
        if (ok) {
          queueMicrotask(() => triggerChallengeWin(active.id, active.xpReward, 'complete'));
        } else {
          queueMicrotask(() => {
            setAutoAdvanceSec(null);
            playStudioTone(soundEnabled, 'error');
            onCompleteChallenge(active.id, false, active.xpReward);
          });
        }
      } else {
        queueMicrotask(() => playStudioTone(soundEnabled, 'click'));
      }
      return { ...prev, [active.id]: nextOrder };
    });
  };

  const handleResetOrder = () => {
    playStudioTone(soundEnabled, 'click');
    setAutoAdvanceSec(null);
    setOrderSelections((prev) => ({ ...prev, [active.id]: [] }));
  };

  const modeBadgeLabel = (mode: ChallengeItem['mode']) => {
    if (mode === 'repair') return isAr ? 'إصلاح مباشر' : 'Live Repair';
    if (mode === 'hotspot') return isAr ? 'تدقيق الأخطاء' : 'Hotspot Audit';
    if (mode === 'order') return isAr ? 'ترتيب الأولوية' : 'Priority Order';
    return isAr ? 'تشخيص سريع' : 'Diagnosis';
  };

  const chosenOption = answers[active.id];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-sky-400">
            {tBi(UI_COPY.nav.challenges, lang)}
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            {isAr ? 'التحديات والتطبيقات التفاعلية' : 'Interactive Design Challenges'}
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-yellow-400">
          <Award className="h-4 w-4" />
          <span className="font-mono-tabular">
            {solvedCount}/{CHALLENGES.length} {isAr ? 'مكتمل' : 'Solved'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Challenge Selector Rail */}
        <aside className="flex flex-col gap-2 lg:col-span-4">
          {CHALLENGES.map((item, idx) => {
            const isSolved = Boolean(completedChallenges[item.id]);
            const isCurrent = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectChallenge(idx)}
                className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-xs font-semibold transition-colors rtl:text-right ${
                  isCurrent
                    ? 'border-blue-600 bg-blue-50 text-blue-950 dark:border-sky-400 dark:bg-blue-600/20 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1933]/70 dark:text-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="mb-0.5 flex items-center gap-2 text-[11px] text-blue-700 dark:text-sky-400">
                    <span className="font-mono-tabular">{String(idx + 1).padStart(2, '0')}.</span>
                    <span>{modeBadgeLabel(item.mode)}</span>
                  </div>
                  <div>{tBi(item.scenarioTitle, lang)}</div>
                </div>
                {isSolved ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-yellow-400 shrink-0" />
                ) : (
                  <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                    +{item.xpReward}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Interactive Challenge Stage */}
        <div
          ref={stageRef}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/65 dark:shadow-none sm:p-8 lg:col-span-8"
        >
          <div className="mb-6 border-b border-slate-200 pb-5 dark:border-slate-800">
            <div className="mb-1 text-xs font-semibold text-blue-700 dark:text-sky-400">
              {tBi(active.category, lang)} · +{active.xpReward} XP
            </div>
            <h2 className="font-display mb-2 text-2xl font-bold text-slate-900 dark:text-slate-50">
              {tBi(active.scenarioTitle, lang)}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {tBi(active.prompt, lang)}
            </p>
          </div>

          {/* MODE A: DIAGNOSIS MULTIPLE CHOICE */}
          {active.mode === 'diagnosis' && (
            <>
              {active.scenarioVisual && (
                <div className="mb-6 max-w-md">
                  <ChallengeVisualCue kind={active.scenarioVisual} />
                </div>
              )}

              <div className="flex flex-col gap-3">
                {(active.options || []).map((opt, idx) => {
                  const isSelected = chosenOption === idx;
                  const isCorrect = idx === active.correctIndex;
                  let styleClass =
                    'border-slate-300 bg-slate-50 text-slate-800 hover:border-blue-500 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-200 dark:hover:border-sky-400/50';
                  if (chosenOption !== undefined) {
                    if (isCorrect) {
                      styleClass =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/30 dark:text-emerald-100';
                    } else if (isSelected) {
                      styleClass =
                        'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/30 dark:text-rose-100';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [active.id]: idx }));
                        if (isCorrect) {
                          triggerChallengeWin(active.id, active.xpReward, 'success');
                        } else {
                          setAutoAdvanceSec(null);
                          playStudioTone(soundEnabled, 'error');
                          onCompleteChallenge(active.id, false, active.xpReward);
                        }
                      }}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left text-sm transition-colors rtl:text-right ${styleClass}`}
                    >
                      <span>{tBi(opt, lang)}</span>
                      {chosenOption !== undefined && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                      {chosenOption !== undefined && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {chosenOption !== undefined && (
                <div className="mt-5 rounded-lg border border-blue-500/25 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-sky-400/30 dark:bg-[#071226] dark:text-slate-200">
                  <strong className="text-blue-700 dark:text-yellow-400">
                    {chosenOption === active.correctIndex
                      ? isAr
                        ? 'تحليل صحيح: '
                        : 'Correct Diagnosis: '
                      : isAr
                      ? 'إيضاح الاستوديو: '
                      : 'Studio Note: '}
                  </strong>
                  {tBi(active.explanation, lang)}
                </div>
              )}
            </>
          )}

          {/* MODE B: LIVE BROKEN DESIGN REPAIR */}
          {active.mode === 'repair' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-6">
                {active.repairVariant === 'workshop-flyer' ? (
                  <div
                    className={`rounded-xl border transition-all duration-300 ${
                      activeRepairs.margin ? 'p-7' : 'p-2'
                    } ${activeRepairs.align ? 'text-left rtl:text-right' : 'text-center'} ${
                      activeRepairs.contrast
                        ? 'border-sky-400/50 bg-[#07132A]'
                        : 'border-rose-500/40 bg-[#172554]'
                    }`}
                  >
                    <div
                      className={`font-mono-tabular text-[10px] font-bold uppercase ${
                        activeRepairs.contrast ? 'text-yellow-400' : 'text-blue-400'
                      }`}
                    >
                      NEURON WORKSHOP 2026
                    </div>
                    <h3
                      className={`font-display mt-2 font-bold transition-all duration-300 ${
                        activeRepairs.scale ? 'text-3xl leading-tight' : 'text-base'
                      } ${activeRepairs.contrast ? 'text-slate-50' : 'text-blue-300/60'}`}
                    >
                      {isAr ? 'مبادئ التصميم الجرافيكي' : 'Visual Clarity & Grid Craft'}
                    </h3>
                    <p
                      className={`mt-2 text-xs transition-colors ${
                        activeRepairs.contrast ? 'text-slate-300' : 'text-blue-400/60'
                      }`}
                    >
                      {isAr ? 'السبت 14:00 · القاعة الرئيسية' : 'Saturday 14:00 · Campus Studio'}
                    </p>
                    <div className="mt-4">
                      <span
                        className={`inline-block rounded-md px-3.5 py-2 text-xs font-bold ${
                          activeRepairs.contrast
                            ? 'bg-yellow-400 text-[#050D1E]'
                            : 'bg-blue-700 text-blue-300'
                        }`}
                      >
                        {isAr ? 'سجّل الآن' : 'Reserve Seat'}
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Packaging Label Repair Live Preview */
                  <div
                    className={`rounded-xl border transition-all duration-300 ${
                      activeRepairs.safePad ? 'p-7' : 'p-2'
                    } ${
                      activeRepairs.palette
                        ? 'border-yellow-400/40 bg-[#07132A] text-slate-50'
                        : 'border-rose-500/50 bg-gradient-to-tr from-fuchsia-700 via-cyan-600 to-emerald-500 text-slate-900'
                    }`}
                  >
                    <div className="font-mono-tabular text-[10px] tracking-widest text-yellow-400">
                      AURORA ROASTERS
                    </div>
                    <div
                      className="mt-2 text-2xl font-bold"
                      dir="rtl"
                      style={{
                        letterSpacing: activeRepairs.arabicFix ? '0em' : '0.18em',
                      }}
                    >
                      قهوة مختصة محمصة
                    </div>
                    <div
                      className={`mt-4 flex ${
                        activeRepairs.proximity
                          ? 'flex-col gap-1 border-t border-slate-700 pt-3'
                          : 'justify-between gap-6 pt-8'
                      } text-xs`}
                    >
                      <span>{isAr ? 'المنشأ: إثيوبيا' : 'Origin: Ethiopia Single'}</span>
                      <span className="font-mono-tabular text-sky-300">250g · Whole Bean</span>
                    </div>
                  </div>
                )}

                <div className="mt-3 font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                  {repairCount}/{repairTotal}{' '}
                  {isAr ? 'إصلاحات مطبّقة' : 'repairs applied'}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 md:col-span-6">
                <div className="mb-1 flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-yellow-400">
                  <Wrench className="h-4 w-4" />
                  <span>{isAr ? 'أدوات الإصلاح الفوري' : 'Live Repair Switches'}</span>
                </div>
                {(active.repairFixes || []).map((fix) => {
                  const enabled = Boolean(activeRepairs[fix.id]);
                  return (
                    <button
                      key={fix.id}
                      type="button"
                      onClick={() => handleToggleRepair(fix.id)}
                      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-left transition-colors rtl:text-right ${
                        enabled
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/30 dark:text-emerald-100'
                          : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-blue-500 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-200 dark:hover:border-sky-400'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          enabled ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-600'
                        }`}
                      />
                      <div>
                        <div className="text-xs font-bold">{tBi(fix.label, lang)}</div>
                        <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                          {tBi(fix.detail, lang)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {isRepairSolved && (
                <div className="rounded-lg border border-emerald-500/35 bg-emerald-50 p-4 text-sm text-emerald-950 dark:border-emerald-400/40 dark:bg-emerald-950/25 dark:text-emerald-100 md:col-span-12">
                  <strong className="text-emerald-700 dark:text-yellow-400">
                    {isAr ? 'تم الإصلاح بالكامل! ' : 'Layout Restored! '}
                  </strong>
                  {tBi(active.explanation, lang)}
                </div>
              )}
            </div>
          )}

          {/* MODE C: INTERACTIVE HOTSPOT AUDIT */}
          {active.mode === 'hotspot' && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-blue-700 dark:text-sky-400">
                  <Crosshair className="h-4 w-4" />
                  {isAr ? 'انقر على العناصر التي بها أخطاء:' : 'Click the flawed blocks below:'}
                </span>
                <span className="font-mono-tabular font-bold text-amber-700 dark:text-yellow-400">
                  {foundFlaws}/{totalFlaws} {isAr ? 'أخطاء مكتشفة' : 'flaws spotted'}
                </span>
              </div>

              {/* Realistic Clickable Mockup Canvas */}
              <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-100 p-5 dark:border-slate-700 dark:bg-[#050D1E]">
                {(active.hotspotZones || []).map((zone) => {
                  const picked = clickedZoneIds.includes(zone.id);
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => handleHotspotClick(zone.id)}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left text-xs font-semibold transition-all rtl:text-right ${
                        picked
                          ? zone.isFlaw
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/30 dark:text-emerald-100'
                            : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-950/30 dark:text-amber-100'
                          : 'border-slate-300 bg-white text-slate-800 hover:border-blue-500 dark:border-slate-700/80 dark:bg-[#0B1933] dark:text-slate-200 dark:hover:border-yellow-400'
                      }`}
                    >
                      <span>{tBi(zone.label, lang)}</span>
                      {picked && (
                        <span className="font-mono-tabular text-[11px]">
                          {zone.isFlaw
                            ? isAr
                              ? '✓ خطأ مكتشف'
                              : '✓ Flaw Caught'
                            : isAr
                            ? 'عنصر سليم'
                            : 'Clean Element'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hotspotLastFeedback[active.id] && (
                <div
                  className={`rounded-lg border p-3.5 text-xs font-medium ${
                    hotspotLastFeedback[active.id].isFlaw
                      ? 'border-emerald-500/35 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-950/25 dark:text-emerald-200'
                      : 'border-amber-500/35 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-950/25 dark:text-amber-200'
                  }`}
                >
                  {hotspotLastFeedback[active.id].text}
                </div>
              )}

              {isHotspotSolved && (
                <div className="rounded-lg border border-blue-500/30 bg-slate-50 p-4 text-sm text-slate-700 dark:border-sky-400/40 dark:bg-[#071226] dark:text-slate-200">
                  <strong className="text-blue-700 dark:text-yellow-400">
                    {isAr ? 'ممتاز — تم تدقيق النموذج! ' : 'Audit Complete! '}
                  </strong>
                  {tBi(active.explanation, lang)}
                </div>
              )}
            </div>
          )}

          {/* MODE D: PRIORITY ORDERING */}
          {active.mode === 'order' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-blue-700 dark:text-sky-400">
                  <ListOrdered className="h-4 w-4" />
                  {isAr ? 'انقر بالترتيب من (1) إلى (4)' : 'Click items sequentially from (1) to (4)'}
                </span>
                <button
                  type="button"
                  onClick={handleResetOrder}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{isAr ? 'إعادة الترتيب' : 'Reset'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(active.orderItems || []).map((item) => {
                  const rankIndex = currentOrder.indexOf(item.id);
                  const isPicked = rankIndex !== -1;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleOrderPick(item.id)}
                      className={`flex items-center justify-between gap-3 rounded-lg border p-4 text-left transition-colors rtl:text-right ${
                        isPicked
                          ? 'border-blue-600 bg-blue-50 text-blue-950 dark:border-sky-400 dark:bg-blue-600/20 dark:text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-blue-500 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-200 dark:hover:border-yellow-400'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold">{tBi(item.label, lang)}</div>
                        <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {tBi(item.roleHint, lang)}
                        </div>
                      </div>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full font-mono-tabular text-xs font-bold shrink-0 ${
                          isPicked
                            ? 'bg-yellow-400 text-[#050D1E]'
                            : 'border border-slate-300 text-slate-500 dark:border-slate-700'
                        }`}
                      >
                        {isPicked ? rankIndex + 1 : '—'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {isOrderComplete && (
                <div
                  className={`rounded-lg border p-4 text-sm ${
                    isOrderCorrect
                      ? 'border-emerald-500/40 bg-emerald-50 text-emerald-950 dark:border-emerald-400/50 dark:bg-emerald-950/30 dark:text-emerald-100'
                      : 'border-rose-500/40 bg-rose-50 text-rose-950 dark:border-rose-400/50 dark:bg-rose-950/30 dark:text-rose-100'
                  }`}
                >
                  <strong className={isOrderCorrect ? 'text-emerald-700 dark:text-yellow-400' : 'text-rose-700 dark:text-yellow-400'}>
                    {isOrderCorrect
                      ? isAr
                        ? 'ترتيب مثالي! '
                        : 'Exact Visual Flow! '
                      : isAr
                      ? 'حاول مرة أخرى: '
                      : 'Re-check the sequence: '}
                  </strong>
                  {isOrderCorrect
                    ? tBi(active.explanation, lang)
                    : isAr
                    ? 'اضغط "إعادة الترتيب" وابدأ دائماً بالبنية الأساسية أو العنصر الأقوى جذباً للعين.'
                    : 'Click Reset and always start from structural foundation or dominant visual entry.'}
                </div>
              )}
            </div>
          )}
          {/* Automatic Next-Challenge Transition Banner */}
          {autoAdvanceSec !== null && nextChallenge && nextIdx !== null && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-blue-500/35 bg-blue-50 px-4 py-3 text-xs dark:border-sky-400/40 dark:bg-blue-950/40"
            >
              <div className="flex items-center gap-2 text-slate-800 dark:text-sky-100">
                <Sparkles className="h-4 w-4 text-amber-600 dark:text-yellow-400 shrink-0" />
                <span>
                  {isAr
                    ? `الانتقال تلقائياً إلى التحدي التالي خلال ${autoAdvanceSec} ث: `
                    : `Moving to next challenge in ${autoAdvanceSec}s: `}
                  <strong className="text-blue-700 dark:text-yellow-300">
                    {tBi(nextChallenge.scenarioTitle, lang)}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoAdvanceSec(null)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-500 dark:border-slate-600 dark:bg-transparent dark:text-slate-200 dark:hover:border-slate-400"
                >
                  {isAr ? 'البقاء هنا' : 'Stay'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playStudioTone(soundEnabled, 'tab');
                    handleSelectChallenge(nextIdx, true);
                  }}
                  className="inline-flex items-center gap-1 rounded-md bg-yellow-400 px-3 py-1.5 text-xs font-bold text-[#050D1E] hover:bg-yellow-300"
                >
                  <span>{isAr ? 'التحدي الآن' : 'Next Now'}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* Challenge Stage Footer Navigation & Auto-Advance Toggle */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={prevIdx === null}
                onClick={() => prevIdx !== null && handleSelectChallenge(prevIdx, true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 disabled:opacity-40 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-200 dark:hover:border-sky-400"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                <span>{isAr ? 'التحدي السابق' : 'Previous Challenge'}</span>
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
                {isAr
                  ? `الانتقال التلقائي: ${autoAdvance ? 'مفعّل' : 'متوقف'}`
                  : `Auto-Advance: ${autoAdvance ? 'ON' : 'OFF'}`}
              </button>
            </div>

            {nextIdx !== null ? (
              <button
                type="button"
                onClick={() => handleSelectChallenge(nextIdx, true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-500"
              >
                <span>{isAr ? 'التحدي التالي' : 'Next Challenge'}</span>
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            ) : (
              <div className="rounded-lg border border-amber-500/40 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 dark:border-yellow-400/40 dark:bg-yellow-400/10 dark:text-yellow-300">
                {isAr ? 'أحسنت — هذا آخر تحدٍ في القائمة!' : 'Great work — final challenge reached!'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
