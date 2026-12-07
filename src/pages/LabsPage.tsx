import React, { useState, useEffect } from 'react';
import { Copy, Check, Eye } from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import {
  HarmonyMode,
  contrastRatio,
  generateHarmonySwatches,
  wcagGrade,
} from '../lib/colorMath';
import {
  SCALE_RATIOS,
  ScaleRatioKey,
  computeModularScale,
  evaluateMeasureCharacters,
} from '../lib/typeScale';

interface LabsPageProps {
  lang: Lang;
  initialTab?: string;
}

const PAIRINGS = [
  {
    id: 'editorial-serif',
    label: { en: 'Playfair Display + Manrope', ar: 'Playfair Display + Manrope' },
    displayClass: 'specimen-playfair',
    bodyClass: 'specimen-manrope',
    headlineEn: 'Clarity Begins With Intentional Contrast',
    headlineAr: 'الوضوح يبدأ من التباين المدروس',
    bodyEn:
      'Good typography stays invisible until you appreciate how effortlessly the eye glides from headline to body paragraph across balanced line lengths.',
    bodyAr:
      'الطباعة الجيدة تجعل القارئ ينساب من العنوان إلى الفقرة بسلاسة دون أن يشعر بأي عائق بصري.',
  },
  {
    id: 'arabic-modern',
    label: { en: 'Tajawal + IBM Plex Sans Arabic', ar: 'Tajawal + IBM Plex Sans Arabic' },
    displayClass: 'specimen-tajawal',
    bodyClass: 'specimen-ibm-ar',
    headlineEn: 'Bilingual Architecture & Visual Calm',
    headlineAr: 'هندسة ثنائية اللغة وهدوء بصري متقن',
    bodyEn:
      'Pairing geometric Arabic display weights with clean neo-grotesque body copy ensures Arabic and Latin captions sit cleanly on shared grids.',
    bodyAr:
      'تنسيق عناوين تجول العريضة مع متن IBM Plex العربي يمنح الصفحات ثنائية اللغة إيقاعاً متوازناً.',
  },
  {
    id: 'bold-studio',
    label: { en: 'Syne + Manrope', ar: 'Syne + Manrope' },
    displayClass: 'specimen-syne',
    bodyClass: 'specimen-manrope',
    headlineEn: 'Swiss Grid Precision in Digital Media',
    headlineAr: 'دقة الشبكة السويسرية في الوسائط الرقمية',
    bodyEn:
      'Wide architectural display forms command immediate poster attention while sturdy sans-serif copy anchors event logistics below.',
    bodyAr:
      'الحروف الهندسية الواسعة تمنح البوستر حضوراً قوياً بينما يثبت المتن البسيط تفاصيل الحدث.',
  },
  {
    id: 'luxury-serif',
    label: { en: 'Cormorant Garamond + Cairo', ar: 'Cormorant Garamond + Cairo' },
    displayClass: 'specimen-cormorant',
    bodyClass: 'specimen-cairo',
    headlineEn: 'Timeless Editorial Proportions',
    headlineAr: 'نسب تحريرية كلاسيكية متجددة',
    bodyEn:
      'Delicate high-contrast display serifs flourish above 36px where fine hairlines sharpen luxury packaging and exhibition titles.',
    bodyAr:
      'تتألق الخطوط الكلاسيكية الرفيعة في العناوين الكبيرة لتضفي طابعاً فنياً راقياً على المطبوعات.',
  },
];

export const LabsPage: React.FC<LabsPageProps> = ({ lang, initialTab }) => {
  const [activeTab, setActiveTab] = useState<'color' | 'typography'>(
    initialTab === 'typography' ? 'typography' : 'color'
  );

  // Color Lab state
  const [baseHex, setBaseHex] = useState('#2563EB');
  const [harmony, setHarmony] = useState<HarmonyMode>('complementary');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Typography Lab state
  const [pairingId, setPairingId] = useState(PAIRINGS[0].id);
  const [basePx, setBasePx] = useState(16);
  const [ratioKey, setRatioKey] = useState<ScaleRatioKey>('major-third');
  const [lineHeight, setLineHeight] = useState(1.62);
  const [measureCh, setMeasureCh] = useState(60);

  useEffect(() => {
    if (initialTab === 'typography' || initialTab === 'color') {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const swatches = generateHarmonySwatches(baseHex, harmony);
  const dominant = swatches[0].hex;
  const surface = swatches[1].hex;
  const primary = swatches[2].hex;
  const accent = swatches[3].hex;
  const ink = swatches[4].hex;

  const inkVsDominant = contrastRatio(ink, dominant);
  const accentVsDominant = contrastRatio(accent, dominant);
  const inkVsSurface = contrastRatio(ink, surface);

  const scaleSteps = computeModularScale(basePx, ratioKey);
  const activePairing = PAIRINGS.find((p) => p.id === pairingId) || PAIRINGS[0];
  const measureFeedback = evaluateMeasureCharacters(measureCh);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1400);
    } catch {
      // Clipboard blocked in sandbox fallback
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-sky-400">
            {tBi(UI_COPY.nav.labs, lang)}
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            {activeTab === 'color'
              ? tBi(UI_COPY.subnav.colorLab, lang)
              : tBi(UI_COPY.subnav.typographyLab, lang)}
          </h1>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#0B1933] dark:shadow-none">
          <button
            type="button"
            onClick={() => setActiveTab('color')}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'color'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {tBi(UI_COPY.subnav.colorLab, lang)}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('typography')}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'typography'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {tBi(UI_COPY.subnav.typographyLab, lang)}
          </button>
        </div>
      </div>

      {activeTab === 'color' ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Interactive Stage: Live 60-30-10 Application Mockup (7 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div
              className="rounded-xl border border-slate-700/80 p-7 transition-colors duration-200 sm:p-9"
              style={{ backgroundColor: dominant, color: ink }}
            >
              <div className="mb-6 flex items-center justify-between text-xs opacity-80">
                <span className="font-mono-tabular">60-30-10 LIVE SPECIMEN</span>
                <span className="font-mono-tabular">
                  {inkVsDominant}:1 · {wcagGrade(inkVsDominant)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-7">
                  <p
                    className="mb-2 text-xs font-bold tracking-wider uppercase"
                    style={{ color: accent }}
                  >
                    {lang === 'ar' ? 'نموذج تطبيقي حي' : 'Editorial Exhibition'}
                  </p>
                  <h2 className="font-display mb-3 text-3xl font-bold leading-tight">
                    {lang === 'ar'
                      ? 'توازن الألوان يصنع هدوء القراءة'
                      : 'Balanced Color Guides Attention Calmly'}
                  </h2>
                  <p className="mb-6 text-sm leading-relaxed opacity-85">
                    {lang === 'ar'
                      ? '60% خلفية هادئة، 30% سطوح مساندة، و10% لون إبراز واضح لزر الإجراء.'
                      : '60% dominant backdrop holds calm space, 30% structural cards organize content, and 10% accent drives clear action.'}
                  </p>
                  <button
                    type="button"
                    className="rounded-lg px-5 py-2.5 text-xs font-bold transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: accent,
                      color: contrastRatio(accent, '#050D1E') >= 4.5 ? '#050D1E' : '#FFFFFF',
                    }}
                  >
                    {lang === 'ar' ? 'زر الإجراء الرئيسي (10%)' : 'Primary Accent CTA (10%)'}
                  </button>
                </div>

                <div
                  className="rounded-lg p-5 md:col-span-5"
                  style={{ backgroundColor: surface }}
                >
                  <div
                    className="mb-3 h-2 w-12 rounded-full"
                    style={{ backgroundColor: primary }}
                  />
                  <div className="mb-1 text-sm font-bold">
                    {lang === 'ar' ? 'بطاقة البنية (30%)' : 'Surface Card (30%)'}
                  </div>
                  <p className="mb-3 text-xs leading-relaxed opacity-80">
                    {lang === 'ar'
                      ? 'تباين النص على هذا السطح:'
                      : 'Surface text contrast:'}
                  </p>
                  <div className="font-mono-tabular text-xs font-bold" style={{ color: accent }}>
                    {inkVsSurface}:1 · {wcagGrade(inkVsSurface)}
                  </div>
                </div>
              </div>
            </div>

            {/* Swatch Bar */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {swatches.map((sw) => (
                <button
                  key={sw.role}
                  type="button"
                  onClick={() => handleCopy(sw.hex)}
                  className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-xs transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-[#0B1933] dark:shadow-none dark:hover:border-sky-400/50"
                >
                  <div className="h-14 w-full" style={{ backgroundColor: sw.hex }} />
                  <div className="flex w-full items-center justify-between p-2.5">
                    <div>
                      <div className="text-[11px] font-semibold capitalize text-slate-600 dark:text-slate-300">
                        {sw.role}
                      </div>
                      <div className="font-mono-tabular text-xs font-bold text-slate-900 dark:text-slate-100">
                        {sw.hex}
                      </div>
                    </div>
                    {copiedHex === sw.hex ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-slate-400" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Control & Concept Deck (5 cols) */}
          <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/80 dark:shadow-none lg:col-span-5">
            <div>
              <h2 className="mb-1 text-base font-bold text-slate-900 dark:text-slate-50">
                {lang === 'ar' ? 'أدوات توليد التوافق اللوني' : 'Harmony & Contrast Controls'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {lang === 'ar'
                  ? 'اختر لوناً أساسياً ونمط التوافق لمراقبة التباين الفوري.'
                  : 'Adjust base hue and wheel geometry to verify WCAG readability.'}
              </p>
            </div>

            <div>
              <label
                htmlFor="base-color-picker"
                className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span>{lang === 'ar' ? 'اللون الأساسي' : 'Base Brand Hue'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{baseHex.toUpperCase()}</span>
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="base-color-picker"
                  type="color"
                  value={baseHex}
                  onChange={(e) => setBaseHex(e.target.value)}
                  className="h-10 w-16 cursor-pointer rounded border border-slate-300 bg-transparent dark:border-slate-700"
                />
                <div className="flex flex-wrap gap-1.5">
                  {['#2563EB', '#0EA5E9', '#D97706', '#059669', '#E11D48'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBaseHex(preset)}
                      aria-label={`Select preset ${preset}`}
                      className="h-7 w-7 rounded-md border border-slate-300 transition-transform hover:scale-110 dark:border-white/20"
                      style={{ backgroundColor: preset }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="mb-2 block text-xs font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'ar' ? 'نظام التوافق اللوني' : 'Color Wheel Harmony'}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    'complementary',
                    'analogous',
                    'triadic',
                    'split-complementary',
                    'monochromatic',
                  ] as HarmonyMode[]
                ).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setHarmony(mode)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs font-medium capitalize transition-colors ${
                      harmony === mode
                        ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900 dark:border-sky-400 dark:bg-blue-600/20 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#050D1E] dark:text-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {mode.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#050D1E]">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Eye className="h-4 w-4 text-blue-700 dark:text-sky-400" />
                <span>{lang === 'ar' ? 'تقرير التباين الفوري' : 'WCAG Contrast Telemetry'}</span>
              </div>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Ink on Dominant (60%)</span>
                  <span className="font-mono-tabular font-bold text-emerald-700 dark:text-emerald-400">
                    {inkVsDominant}:1 · {wcagGrade(inkVsDominant)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Ink on Surface (30%)</span>
                  <span className="font-mono-tabular font-bold text-blue-700 dark:text-sky-400">
                    {inkVsSurface}:1 · {wcagGrade(inkVsSurface)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Accent on Dominant (10%)</span>
                  <span
                    className={`font-mono-tabular font-bold ${
                      accentVsDominant >= 3
                        ? 'text-amber-700 dark:text-yellow-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {accentVsDominant}:1 · {wcagGrade(accentVsDominant)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TYPOGRAPHY LAB */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Editorial Live Specimen Stage (7 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/75 dark:shadow-none sm:p-10">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>{tBi(activePairing.label, lang)}</span>
                <span className="font-mono-tabular font-semibold text-blue-700 dark:text-sky-400">
                  {basePx}px · {SCALE_RATIOS[ratioKey].ratio}× · {measureCh}ch
                </span>
              </div>

              <div style={{ maxWidth: `${measureCh}ch` }}>
                <p
                  className="mb-2 font-mono-tabular text-blue-700 uppercase dark:text-sky-400"
                  style={{ fontSize: `${scaleSteps[0].px}px`, letterSpacing: '0.08em' }}
                >
                  {lang === 'ar' ? 'نموذج استوديو الطباعة' : 'Typography Specimen'}
                </p>

                <h2
                  className={`mb-4 font-bold text-slate-900 dark:text-slate-50 ${activePairing.displayClass}`}
                  style={{
                    fontSize: `${scaleSteps[4].px}px`,
                    lineHeight: scaleSteps[4].lineHeight,
                    textWrap: 'balance',
                  }}
                >
                  {lang === 'ar' ? activePairing.headlineAr : activePairing.headlineEn}
                </h2>

                <h3
                  className={`mb-4 font-semibold text-blue-700 dark:text-sky-300 ${activePairing.bodyClass}`}
                  style={{
                    fontSize: `${scaleSteps[2].px}px`,
                    lineHeight: scaleSteps[2].lineHeight,
                  }}
                >
                  {lang === 'ar'
                    ? 'العنوان الفرعي يربط الفكرة بالفقرة دون تزاحم'
                    : 'Subheadings bridge display voice to relaxed reading rhythm'}
                </h3>

                <p
                  className={`text-slate-600 dark:text-slate-300 ${activePairing.bodyClass}`}
                  style={{
                    fontSize: `${scaleSteps[1].px}px`,
                    lineHeight,
                  }}
                >
                  {lang === 'ar' ? activePairing.bodyAr : activePairing.bodyEn}
                </p>
              </div>
            </div>

            {/* Modular Scale Table */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/60 dark:shadow-none">
              <h3 className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                {lang === 'ar' ? 'سلم القياسات المحسوب' : 'Computed Modular Type Scale'}
              </h3>
              <div className="grid grid-cols-5 gap-3 text-xs">
                {scaleSteps.map((step) => (
                  <div key={step.token} className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#050D1E]">
                    <div className="mb-1 capitalize text-slate-600 dark:text-slate-400">{step.token}</div>
                    <div className="font-mono-tabular text-sm font-bold text-amber-700 dark:text-yellow-400">
                      {step.px}px
                    </div>
                    <div className="font-mono-tabular text-[11px] text-slate-500">
                      {step.rem}rem
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Typography Controls (5 cols) */}
          <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/80 dark:shadow-none lg:col-span-5">
            <div>
              <h2 className="mb-1 text-base font-bold text-slate-900 dark:text-slate-50">
                {lang === 'ar' ? 'ضوابط التنسيق والمقروئية' : 'Pairing & Scale Controls'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {lang === 'ar'
                  ? 'اختبر توازن الحجم وتباعد الأسطر وطول السطر.'
                  : 'Tune font pairing, ratio steps, line-height, and column measure.'}
              </p>
            </div>

            <div>
              <span className="mb-2 block text-xs font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'ar' ? 'تنسيق الخطوط' : 'Font Pairing'}
              </span>
              <div className="flex flex-col gap-2">
                {PAIRINGS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPairingId(p.id)}
                    className={`rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-colors rtl:text-right ${
                      pairingId === p.id
                        ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900 dark:border-sky-400 dark:bg-blue-600/20 dark:text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#050D1E] dark:text-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {tBi(p.label, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="type-ratio-select"
                className="mb-2 block text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                {lang === 'ar' ? 'نسبة السلم الطباعي' : 'Modular Scale Ratio'}
              </label>
              <select
                id="type-ratio-select"
                value={ratioKey}
                onChange={(e) => setRatioKey(e.target.value as ScaleRatioKey)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100"
              >
                {(Object.keys(SCALE_RATIOS) as ScaleRatioKey[]).map((key) => (
                  <option key={key} value={key}>
                    {SCALE_RATIOS[key].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="base-size-range"
                className="mb-1.5 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span>{lang === 'ar' ? 'حجم المتن الأساسي' : 'Base Body Size'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{basePx}px</span>
              </label>
              <input
                id="base-size-range"
                type="range"
                min={14}
                max={20}
                step={1}
                value={basePx}
                onChange={(e) => setBasePx(Number(e.target.value))}
                className="w-full accent-blue-600 dark:accent-yellow-400"
              />
            </div>

            <div>
              <label
                htmlFor="line-height-range"
                className="mb-1.5 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span>{lang === 'ar' ? 'تباعد الأسطر (Leading)' : 'Body Line-Height'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{lineHeight.toFixed(2)}</span>
              </label>
              <input
                id="line-height-range"
                type="range"
                min={1.15}
                max={2.0}
                step={0.05}
                value={lineHeight}
                onChange={(e) => setLineHeight(Number(e.target.value))}
                className="w-full accent-blue-600 dark:accent-yellow-400"
              />
            </div>

            <div>
              <label
                htmlFor="measure-range"
                className="mb-1.5 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span>{lang === 'ar' ? 'طول السطر (Measure)' : 'Line Measure (Characters)'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{measureCh}ch</span>
              </label>
              <input
                id="measure-range"
                type="range"
                min={32}
                max={92}
                step={2}
                value={measureCh}
                onChange={(e) => setMeasureCh(Number(e.target.value))}
                className="w-full accent-blue-600 dark:accent-yellow-400"
              />
              <p
                className={`mt-2 rounded-md border px-3 py-2 text-xs font-medium ${
                  measureFeedback.status === 'optimal'
                    ? 'border-emerald-500/35 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/25 dark:text-emerald-300'
                    : 'border-amber-500/35 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/25 dark:text-amber-300'
                }`}
              >
                {lang === 'ar' ? measureFeedback.hintAr : measureFeedback.hintEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
