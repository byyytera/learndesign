import React, { useState } from 'react';
import { Sliders, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Lang } from '../data/i18n';
import { contrastRatio, wcagGrade } from '../lib/colorMath';

export type LessonLabType =
  | 'hierarchy-tuner'
  | 'balance-fulcrum'
  | 'proximity-spacer'
  | 'gestalt-closure'
  | 'kerning-leading'
  | 'arabic-spacing'
  | 'contrast-603010'
  | 'grid-swiss'
  | 'bleed-print'
  | 'social-safezone'
  | 'brand-scalability';

interface LessonInteractiveLabProps {
  type: LessonLabType;
  lang: Lang;
}

export const LessonInteractiveLab: React.FC<LessonInteractiveLabProps> = ({ type, lang }) => {
  const isAr = lang === 'ar';

  // Shared interactive states scoped per lab type
  const [headlinePx, setHeadlinePx] = useState(20);
  const [alignLeft, setAlignLeft] = useState(false);

  const [asymWeight, setAsymWeight] = useState(65);
  const [innerGap, setInnerGap] = useState(24);
  const [outerPad, setOuterPad] = useState(12);
  const [closureGap, setClosureGap] = useState(14);

  const [kernOffset, setKernOffset] = useState(2);
  const [lineHeight, setLineHeight] = useState(1.15);
  const [arabicBrokenSpacing, setArabicBrokenSpacing] = useState(false);

  const [palettePreset, setPalettePreset] = useState<'broken' | 'balanced'>('broken');
  const [showSwissGrid, setShowSwissGrid] = useState(false);
  const [bleedOn, setBleedOn] = useState(false);
  const [safeMarginOn, setSafeMarginOn] = useState(false);
  const [logoPx, setLogoPx] = useState(24);

  return (
    <div className="mt-6 rounded-xl border border-blue-600/25 bg-[#F8FAFC] p-5 dark:border-sky-400/30 dark:bg-[#050D1E]">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-blue-700 uppercase dark:text-sky-400">
          <Sliders className="h-4 w-4" />
          <span>{isAr ? 'تطبيق عملي تفاعلي داخل الدرس' : 'Interactive Studio Micro-Lab'}</span>
        </div>
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {isAr ? 'جرّب التعديل المباشر' : 'Live Hands-On Control'}
        </span>
      </div>

      {type === 'hierarchy-tuner' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div
            className={`rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[#0B1933] md:col-span-7 ${
              alignLeft ? 'text-left rtl:text-right' : 'text-center'
            }`}
          >
            <div className="font-mono-tabular text-[10px] font-bold text-amber-700 dark:text-yellow-400">NEURON STUDIO</div>
            <div
              className="font-display mt-1 font-bold text-slate-900 transition-all duration-150 dark:text-white"
              style={{ fontSize: `${headlinePx}px`, lineHeight: 1.12 }}
            >
              {isAr ? 'ندوة التصميم الحديث' : 'Modern Design Summit'}
            </div>
            <div className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              {isAr ? '24 نوفمبر · القاعة الرئيسية' : 'Nov 24 · Main Campus Hall'}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:col-span-5">
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'حجم العنوان' : 'Headline Size'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{headlinePx}px</span>
            </label>
            <input
              type="range"
              min={16}
              max={42}
              value={headlinePx}
              onChange={(e) => setHeadlinePx(Number(e.target.value))}
              aria-label="Headline Size"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
            <button
              type="button"
              onClick={() => setAlignLeft((a) => !a)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:border-blue-500 dark:border-slate-700 dark:bg-[#0B1933] dark:text-slate-200 dark:hover:border-sky-400"
            >
              {alignLeft
                ? isAr
                  ? 'المحاذاة: بداية السطر ✓'
                  : 'Axis: Left Aligned ✓'
                : isAr
                ? 'تبديل لمحاذاة بداية السطر'
                : 'Switch to Left Alignment'}
            </button>
            <div className="flex items-center gap-1.5 text-xs">
              {headlinePx >= 32 && alignLeft ? (
                <span className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  {isAr ? 'تسلسل واضح (نسبة 2.6×+)' : 'Clear 2.6×+ scale hierarchy!'}
                </span>
              ) : (
                <span className="flex items-center gap-1.5 font-medium text-amber-700 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4" />
                  {isAr ? 'ارفع العنوان فوق 32px وثبّت المحاذاة.' : 'Push headline ≥ 32px & align axis.'}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {type === 'balance-fulcrum' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-[#0B1933] md:col-span-7">
            <div className="w-28 rounded bg-blue-700/90 p-3 dark:bg-blue-700/60">
              <div className="h-2.5 w-20 rounded bg-white" />
              <div className="mt-2 h-2 w-16 rounded bg-slate-200 dark:bg-slate-300" />
              <div className="mt-2 h-2 w-12 rounded bg-slate-300 dark:bg-slate-400" />
            </div>
            <div
              className="rounded-full bg-yellow-400 transition-all duration-150"
              style={{ width: `${asymWeight}px`, height: `${asymWeight}px` }}
            />
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'حجم الكتلة الصفراء المقابلة' : 'Counterweight Anchor Size'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{asymWeight}px</span>
            </label>
            <input
              type="range"
              min={18}
              max={92}
              value={asymWeight}
              onChange={(e) => setAsymWeight(Number(e.target.value))}
              aria-label="Counterweight Anchor Size"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {asymWeight >= 48 && asymWeight <= 76
                ? isAr
                  ? '✓ اتزان غير متناظر مثالي مع كتلة النص اليسرى.'
                  : '✓ Ideal asymmetrical equilibrium against the text block.'
                : isAr
                ? 'حرّك المؤشر بين 48px و76px لتحقيق التعادل.'
                : 'Tune between 48px–76px to balance the opposite text mass.'}
            </p>
          </div>
        </div>
      )}

      {type === 'proximity-spacer' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div
            className="rounded-lg border border-dashed border-blue-500/50 bg-white transition-all duration-150 dark:border-sky-400/50 dark:bg-[#0B1933] md:col-span-7"
            style={{ padding: `${outerPad}px` }}
          >
            <div className="grid grid-cols-2" style={{ gap: `${innerGap}px` }}>
              <div className="rounded bg-slate-100 p-3 text-xs font-medium text-slate-800 dark:bg-[#071226] dark:text-slate-200">
                {isAr ? 'عنوان المجموعة 1' : 'Group 1 Card'}
              </div>
              <div className="rounded bg-slate-100 p-3 text-xs font-medium text-slate-800 dark:bg-[#071226] dark:text-slate-200">
                {isAr ? 'عنوان المجموعة 2' : 'Group 2 Card'}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'الحشو الخارجي' : 'Outer Padding'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{outerPad}px</span>
            </label>
            <input
              type="range"
              min={6}
              max={36}
              value={outerPad}
              onChange={(e) => setOuterPad(Number(e.target.value))}
              aria-label="Outer Padding"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'الفاصل الداخلي' : 'Inner Gap'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{innerGap}px</span>
            </label>
            <input
              type="range"
              min={8}
              max={32}
              value={innerGap}
              onChange={(e) => setInnerGap(Number(e.target.value))}
              aria-label="Inner Gap"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
            <p className={`text-xs font-medium ${outerPad >= innerGap ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
              {outerPad >= innerGap
                ? isAr
                  ? '✓ الحشو الخارجي ≥ الداخلي (تجميع سليم).'
                  : '✓ Outer ≥ Inner: cards stay visibly grouped.'
                : isAr
                ? '✗ الفاصل الداخلي أكبر فتتشتت البطاقتان.'
                : '✗ Inner gap exceeds outer padding!'}
            </p>
          </div>
        </div>
      )}

      {type === 'gestalt-closure' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="flex justify-center rounded-lg border border-slate-200 bg-slate-900 p-5 dark:border-slate-700 dark:bg-[#0B1933] md:col-span-7">
            <svg viewBox="0 0 180 110" className="h-28 w-44">
              <circle
                cx="90"
                cy="55"
                r="36"
                fill="none"
                stroke="#FACC15"
                strokeWidth="8"
                strokeDasharray={`${Math.max(10, 56 - closureGap)} ${closureGap}`}
              />
            </svg>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'فجوات الإغلاق' : 'Stroke Break Gap'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{closureGap}px</span>
            </label>
            <input
              type="range"
              min={4}
              max={42}
              value={closureGap}
              onChange={(e) => setClosureGap(Number(e.target.value))}
              aria-label="Stroke Break Gap"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {closureGap <= 20
                ? isAr
                  ? '✓ يغلق الدماغ الفجوات ويدرك الدائرة كاملة فوراً.'
                  : '✓ Brain perceives an intact circle via Gestalt Closure.'
                : isAr
                ? 'الفجوات واسعة جداً فتبدأ الأجزاء بالانفصال.'
                : 'Wide gaps weaken automatic closure into isolated arcs.'}
            </p>
          </div>
        </div>
      )}

      {type === 'kerning-leading' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[#0B1933] md:col-span-7">
            <div className="font-display text-4xl font-bold text-slate-900 dark:text-white" dir="ltr">
              <span>A</span>
              <span style={{ marginLeft: `${kernOffset}px` }}>V</span>
              <span className="ml-2 text-lg text-blue-700 dark:text-sky-400">ENUE</span>
            </div>
            <p className="mt-3 text-xs text-slate-600 dark:text-slate-300" style={{ lineHeight }}>
              {isAr
                ? 'ارتفاع السطر المريح (1.55–1.65) يمنح عين القارئ مساراً سلساً بين الأسطر المتتالية دون تصادم.'
                : 'Comfortable leading (1.55–1.65) guides your eye smoothly from line end back to the next start.'}
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'تقنين A–V' : 'A–V Kerning'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{kernOffset}px</span>
            </label>
            <input
              type="range"
              min={-6}
              max={10}
              value={kernOffset}
              onChange={(e) => setKernOffset(Number(e.target.value))}
              aria-label="Kerning Offset"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'تباعد الأسطر' : 'Line-Height'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{lineHeight.toFixed(2)}</span>
            </label>
            <input
              type="range"
              min={1.05}
              max={1.85}
              step={0.05}
              value={lineHeight}
              onChange={(e) => setLineHeight(Number(e.target.value))}
              aria-label="Line Height"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
          </div>
        </div>
      )}

      {type === 'arabic-spacing' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-[#0B1933] md:col-span-7">
            <div
              className="text-2xl font-bold text-slate-900 dark:text-white"
              dir="rtl"
              style={{ letterSpacing: arabicBrokenSpacing ? '0.18em' : '0em' }}
            >
              التصميم الجرافيكي العربي
            </div>
            <div className="mt-2 font-mono-tabular text-xs text-blue-700 dark:text-sky-400">
              letter-spacing: {arabicBrokenSpacing ? '0.18em (Broken)' : '0em (Connected)'}
            </div>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <button
              type="button"
              onClick={() => setArabicBrokenSpacing((b) => !b)}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
            >
              {arabicBrokenSpacing
                ? isAr
                  ? 'إصلاح الاتصال (letter-spacing: 0)'
                  : 'Restore Connected Script (0em)'
                : isAr
                ? 'اختبر خطأ التباعد (+0.18em)'
                : 'Simulate Positive Tracking Error'}
            </button>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {arabicBrokenSpacing
                ? isAr
                  ? '✗ تباعد الأحرف يمزّق اتصال الحروف العربية!'
                  : '✗ Positive tracking disconnects Arabic ligatures.'
                : isAr
                ? '✓ الحروف متصلة بانسيابية طبيعية.'
                : '✓ Connected Arabic script reads naturally at 0em.'}
            </p>
          </div>
        </div>
      )}

      {type === 'contrast-603010' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div
            className="rounded-lg border p-5 transition-colors md:col-span-7"
            style={{
              backgroundColor: palettePreset === 'balanced' ? '#07132A' : '#1E3A8A',
              borderColor: palettePreset === 'balanced' ? '#38BDF8' : '#FACC15',
            }}
          >
            <div
              className="text-base font-bold"
              style={{ color: palettePreset === 'balanced' ? '#F8FAFC' : '#60A5FA' }}
            >
              {isAr ? 'مقروئية النص على الخلفية' : 'Readable Text Over Surface'}
            </div>
            <div className="mt-2 font-mono-tabular text-xs text-slate-200">
              {(() => {
                const r =
                  palettePreset === 'balanced'
                    ? contrastRatio('#F8FAFC', '#07132A')
                    : contrastRatio('#60A5FA', '#1E3A8A');
                return `${r}:1 · ${wcagGrade(r)}`;
              })()}
            </div>
          </div>
          <div className="flex flex-col gap-2.5 md:col-span-5">
            <button
              type="button"
              onClick={() =>
                setPalettePreset((p) => (p === 'broken' ? 'balanced' : 'broken'))
              }
              className="rounded-lg bg-yellow-400 px-4 py-2.5 text-xs font-bold text-[#050D1E] hover:bg-yellow-300"
            >
              {palettePreset === 'broken'
                ? isAr
                  ? 'تطبيق نظام 60-30-10 المتوازن'
                  : 'Apply Balanced 60-30-10 Contrast'
                : isAr
                ? 'إظهار التباين الضعيف'
                : 'Show Low-Contrast Mistake'}
            </button>
          </div>
        </div>
      )}

      {type === 'grid-swiss' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="relative grid grid-cols-4 gap-2 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-[#0B1933] md:col-span-7">
            {showSwissGrid &&
              [0, 1, 2, 3].map((c) => (
                <div
                  key={c}
                  className="h-24 rounded border border-dashed border-blue-500/50 bg-blue-500/10 dark:border-sky-400/50 dark:bg-blue-600/10"
                />
              ))}
            {!showSwissGrid && (
              <div className="col-span-4 flex h-24 items-center justify-around text-xs font-medium text-slate-700 dark:text-slate-300">
                <span className="translate-y-2">Block A</span>
                <span className="-translate-y-3">Block B</span>
                <span>Block C</span>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <button
              type="button"
              onClick={() => setShowSwissGrid((s) => !s)}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
            >
              {showSwissGrid
                ? isAr
                  ? 'إخفاء شبكة 4 أعمدة'
                  : 'Hide 4-Column Swiss Grid'
                : isAr
                ? 'تفعيل شبكة 4 أعمدة السويسرية'
                : 'Snap to 4-Column Swiss Grid'}
            </button>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {showSwissGrid
                ? isAr
                  ? '✓ تصطف الكتل بانتظام على أعمدة متساوية.'
                  : '✓ Columns & gutters lock every block cleanly.'
                : isAr
                ? 'بدون شبكة تبدو الكتل متناثرة.'
                : 'Without grid tracks, elements drift visually.'}
            </p>
          </div>
        </div>
      )}

      {type === 'bleed-print' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="flex justify-center rounded-lg border border-slate-700 bg-white p-4 md:col-span-7">
            <div
              className="flex h-28 w-52 items-center justify-center border-2 border-dashed border-rose-500 text-xs font-bold text-white transition-all"
              style={{
                backgroundColor: '#0B1933',
                boxShadow: bleedOn ? '0 0 0 8px #0B1933' : '0 0 0 8px #FFFFFF',
              }}
            >
              {bleedOn
                ? isAr
                  ? 'قص نظيف مع Bleed 3mm ✓'
                  : 'Clean Edge Cut (3mm Bleed) ✓'
                : isAr
                ? '✗ حافة بيضاء عند القص!'
                : '✗ White Paper Sliver Risk!'}
            </div>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <button
              type="button"
              onClick={() => setBleedOn((b) => !b)}
              className="rounded-lg bg-yellow-400 px-4 py-2.5 text-xs font-bold text-[#050D1E] hover:bg-yellow-300"
            >
              {bleedOn
                ? isAr
                  ? 'إيقاف الزيادة الطباعية'
                  : 'Disable 3mm Bleed'
                : isAr
                ? 'تمديد الخلفية (3mm Bleed)'
                : 'Extend Background (+3mm Bleed)'}
            </button>
          </div>
        </div>
      )}

      {type === 'social-safezone' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-lg border border-slate-700 bg-[#0B1933] p-4 md:col-span-7">
            <div className="rounded bg-rose-500/20 px-2 py-1 text-[10px] text-rose-200">
              Instagram Profile Header Overlay
            </div>
            <div
              className={`text-sm font-bold text-white transition-all ${
                safeMarginOn ? 'my-auto' : '-mt-7'
              }`}
            >
              {isAr ? 'ورشة التصميم اليوم' : 'Design Workshop Live'}
            </div>
            <div className="rounded bg-rose-500/20 px-2 py-1 text-[10px] text-rose-200">
              Reply Input Bar Overlay
            </div>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <button
              type="button"
              onClick={() => setSafeMarginOn((s) => !s)}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
            >
              {safeMarginOn
                ? isAr
                  ? 'إظهار تصادم الحافة'
                  : 'Show Unsafe Edge Collision'
                : isAr
                ? 'نقل العنوان لمنطقة الأمان ✓'
                : 'Move Title to Safe Center ✓'}
            </button>
          </div>
        </div>
      )}

      {type === 'brand-scalability' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <div className="flex h-32 items-center justify-center rounded-lg border border-slate-200 bg-slate-900 dark:border-slate-700 dark:bg-[#0B1933] md:col-span-7">
            <div
              className="flex items-center justify-center rounded-md bg-yellow-400 font-display font-bold text-[#050D1E] transition-all"
              style={{
                width: `${logoPx}px`,
                height: `${logoPx}px`,
                fontSize: `${Math.max(9, Math.round(logoPx * 0.42))}px`,
              }}
            >
              N
            </div>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <label className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span>{isAr ? 'مقياس اختبار الشعار' : 'Logo Stress-Test Size'}</span>
              <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{logoPx}px</span>
            </label>
            <input
              type="range"
              min={16}
              max={96}
              value={logoPx}
              onChange={(e) => setLogoPx(Number(e.target.value))}
              aria-label="Logo Size"
              className="w-full accent-blue-600 dark:accent-yellow-400"
            />
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isAr
                ? 'اختبر وضوح الشعار عند 16px (أيقونة متصفح) و96px.'
                : 'Verify silhouette crispness from 16px favicon up to 96px.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
