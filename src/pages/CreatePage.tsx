import React, { useState, useEffect, useMemo } from 'react';
import { Grid, Sparkles, CheckCircle2, AlertTriangle, Compass } from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import { evaluatePosterRubric } from '../lib/posterRubric';

interface CreatePageProps {
  lang: Lang;
  initialTab?: string;
}

type PosterTheme = 'midnight-gold' | 'swiss-ivory' | 'cobalt-bold';

interface PosterBrief {
  id: string;
  label: { en: string; ar: string };
  title: string;
  subtitle: string;
  date: string;
  headlineScale: number;
  subtitleScale: number;
  outerMargin: number;
  focalAnchorSize: number;
  alignment: 'left' | 'center';
  theme: PosterTheme;
}

const POSTER_BRIEFS: PosterBrief[] = [
  {
    id: 'brief-summit',
    label: { en: 'Tech Summit', ar: 'قمة التقنية' },
    title: 'NEURON DESIGN SUMMIT',
    subtitle: 'Visual Systems, Typography & Creative Code',
    date: 'NOVEMBER 24 · ALGIERS STUDIO',
    headlineScale: 44,
    subtitleScale: 14,
    outerMargin: 32,
    focalAnchorSize: 96,
    alignment: 'left',
    theme: 'midnight-gold',
  },
  {
    id: 'brief-swiss',
    label: { en: 'Swiss Exhibition', ar: 'معرض سويسري' },
    title: 'FORM & STRUCTURE',
    subtitle: 'International Typographic Grid Archive',
    date: 'DEC 04 · HALL 02 · GALLERY',
    headlineScale: 48,
    subtitleScale: 14,
    outerMargin: 34,
    focalAnchorSize: 88,
    alignment: 'left',
    theme: 'swiss-ivory',
  },
  {
    id: 'brief-repair',
    label: { en: 'Fix Broken Draft!', ar: 'أصلح مسودة معيبة!' },
    title: 'Campus Event Flyer',
    subtitle: 'Join us for lectures workshops and design talks in building B',
    date: 'FRIDAY 15:00 · ROOM 102',
    headlineScale: 24,
    subtitleScale: 16,
    outerMargin: 14,
    focalAnchorSize: 48,
    alignment: 'center',
    theme: 'cobalt-bold',
  },
  {
    id: 'brief-night',
    label: { en: 'AI Colloquium', ar: 'أمسية الذكاء' },
    title: 'CHROMATIC AI NIGHT',
    subtitle: 'Generative Systems Meet Editorial Typography',
    date: 'JAN 18 · AUDITORIUM A',
    headlineScale: 46,
    subtitleScale: 15,
    outerMargin: 32,
    focalAnchorSize: 92,
    alignment: 'left',
    theme: 'cobalt-bold',
  },
  {
    id: 'brief-hackathon',
    label: { en: 'Hackathon Brief', ar: 'بوستر هاكاثون' },
    title: 'NEURON BUILDATHON',
    subtitle: '48 Hours of Interface Craft & Rapid Prototyping',
    date: 'FEB 12–14 · INNOVATION HUB',
    headlineScale: 46,
    subtitleScale: 14,
    outerMargin: 32,
    focalAnchorSize: 100,
    alignment: 'left',
    theme: 'midnight-gold',
  },
];

export const CreatePage: React.FC<CreatePageProps> = ({ lang, initialTab }) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<'poster' | 'playground'>(
    initialTab === 'playground' ? 'playground' : 'poster'
  );

  // Poster Studio State
  const [activeBriefId, setActiveBriefId] = useState<string>(POSTER_BRIEFS[0].id);
  const [posterTitle, setPosterTitle] = useState(POSTER_BRIEFS[0].title);
  const [posterSubtitle, setPosterSubtitle] = useState(POSTER_BRIEFS[0].subtitle);
  const [posterDate, setPosterDate] = useState(POSTER_BRIEFS[0].date);
  const [headlineScale, setHeadlineScale] = useState(POSTER_BRIEFS[0].headlineScale);
  const [subtitleScale, setSubtitleScale] = useState(POSTER_BRIEFS[0].subtitleScale);
  const [outerMargin, setOuterMargin] = useState(POSTER_BRIEFS[0].outerMargin);
  const [showGridOverlay, setShowGridOverlay] = useState(true);
  const [alignment, setAlignment] = useState<'left' | 'center'>(POSTER_BRIEFS[0].alignment);
  const [posterTheme, setPosterTheme] = useState<PosterTheme>(POSTER_BRIEFS[0].theme);
  const [focalAnchorSize, setFocalAnchorSize] = useState(POSTER_BRIEFS[0].focalAnchorSize);
  const [rubricOpen, setRubricOpen] = useState(true);

  // Layout Playground State
  const [columns, setColumns] = useState<1 | 2 | 3>(3);
  const [outerPad, setOuterPad] = useState(32);
  const [innerGap, setInnerGap] = useState(16);

  useEffect(() => {
    if (initialTab === 'playground' || initialTab === 'poster') {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const loadBrief = (brief: PosterBrief) => {
    setActiveBriefId(brief.id);
    setPosterTitle(brief.title);
    setPosterSubtitle(brief.subtitle);
    setPosterDate(brief.date);
    setHeadlineScale(brief.headlineScale);
    setSubtitleScale(brief.subtitleScale);
    setOuterMargin(brief.outerMargin);
    setFocalAnchorSize(brief.focalAnchorSize);
    setAlignment(brief.alignment);
    setPosterTheme(brief.theme);
  };

  const themeMap: Record<
    PosterTheme,
    { bg: string; ink: string; sub: string; accent: string; secondary: string }
  > = {
    'midnight-gold': {
      bg: '#07132A',
      ink: '#F8FAFC',
      sub: '#CBD5E1',
      accent: '#FACC15',
      secondary: '#2563EB',
    },
    'swiss-ivory': {
      bg: '#ECE9E1',
      ink: '#0B1324',
      sub: '#334155',
      accent: '#1D4ED8',
      secondary: '#EAB308',
    },
    'cobalt-bold': {
      bg: '#1E3A8A',
      ink: '#F8FAFC',
      sub: '#DBEAFE',
      accent: '#FACC15',
      secondary: '#050D1E',
    },
  };

  const activeTheme = themeMap[posterTheme];
  const proximityHealthy = outerPad >= innerGap;

  const rubric = useMemo(
    () =>
      evaluatePosterRubric({
        headlineScale,
        subtitleScale,
        outerPaddingPx: outerMargin,
        alignment,
        bgHex: activeTheme.bg,
        inkHex: activeTheme.ink,
        accentHex: activeTheme.accent,
        focalAnchorSize,
      }),
    [headlineScale, subtitleScale, outerMargin, alignment, activeTheme, focalAnchorSize]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-sky-400">
            {tBi(UI_COPY.nav.create, lang)}
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            {activeTab === 'poster'
              ? tBi(UI_COPY.subnav.posterLab, lang)
              : tBi(UI_COPY.subnav.playground, lang)}
          </h1>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#0B1933] dark:shadow-none">
          <button
            type="button"
            onClick={() => setActiveTab('poster')}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'poster'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {tBi(UI_COPY.subnav.posterLab, lang)}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('playground')}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'playground'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {tBi(UI_COPY.subnav.playground, lang)}
          </button>
        </div>
      </div>

      {activeTab === 'poster' ? (
        <div className="flex flex-col gap-6">
          {/* Guided Studio Briefs Strip */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-[#0B1933]/75 dark:shadow-none">
            <span className="mr-2 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400">
              <Compass className="h-4 w-4" />
              {isAr ? 'موجزات الاستوديو:' : 'Studio Briefs:'}
            </span>
            {POSTER_BRIEFS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => loadBrief(b)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeBriefId === b.id
                    ? 'bg-yellow-400 text-[#050D1E]'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-transparent dark:bg-[#050D1E] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tBi(b.label, lang)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Interactive Poster Stage (7 cols) */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-200/70 p-6 dark:border-slate-800 dark:bg-[#071226] sm:p-10 lg:col-span-7">
              <div
                className="relative flex aspect-[3/4] w-full max-w-[430px] flex-col justify-between overflow-hidden rounded-lg shadow-2xl transition-all duration-200"
                style={{
                  backgroundColor: activeTheme.bg,
                  color: activeTheme.ink,
                  textAlign: alignment,
                  padding: `${outerMargin}px`,
                }}
              >
                {/* Toggleable Swiss 3x4 Grid Overlay */}
                {showGridOverlay && (
                  <div
                    className="pointer-events-none absolute inset-4 grid grid-cols-3 grid-rows-4 gap-3 opacity-35"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="border border-dashed"
                        style={{ borderColor: activeTheme.accent }}
                      />
                    ))}
                  </div>
                )}

                {/* Header Zone */}
                <div className="relative z-10">
                  <div
                    className="mb-3 font-mono-tabular text-[11px] font-bold tracking-widest uppercase"
                    style={{ color: activeTheme.accent }}
                  >
                    NEURON · LEARN DESIGN
                  </div>
                  <h2
                    className="font-display font-bold tracking-tight"
                    style={{
                      fontSize: `${headlineScale}px`,
                      lineHeight: 1.04,
                      textWrap: 'balance',
                    }}
                  >
                    {posterTitle}
                  </h2>
                </div>

                {/* Central Geometric Focal Anchor */}
                <div
                  className={`relative z-10 my-4 flex items-center ${
                    alignment === 'center' ? 'justify-center' : 'justify-between'
                  }`}
                >
                  <div
                    className="rounded-full transition-all duration-200"
                    style={{
                      width: `${focalAnchorSize}px`,
                      height: `${focalAnchorSize}px`,
                      backgroundColor: activeTheme.accent,
                    }}
                  />
                  {alignment === 'left' && (
                    <div
                      className="h-24 w-28 rounded-sm opacity-90"
                      style={{ backgroundColor: activeTheme.secondary }}
                    />
                  )}
                </div>

                {/* Footer Details Zone */}
                <div className="relative z-10 border-t pt-4" style={{ borderColor: `${activeTheme.ink}25` }}>
                  <p
                    className="mb-2 font-medium"
                    style={{ color: activeTheme.sub, fontSize: `${subtitleScale}px` }}
                  >
                    {posterSubtitle}
                  </p>
                  <p className="font-mono-tabular text-[11px] font-semibold tracking-wider opacity-80">
                    {posterDate}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Studio Control Deck + Live Composition Rubric (5 cols) */}
            <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/80 dark:shadow-none lg:col-span-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                  {isAr ? 'عناصر تكوين البوستر' : 'Poster Composition Controls'}
                </h2>
                <button
                  type="button"
                  onClick={() => setRubricOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-yellow-400 px-3 py-1.5 font-mono-tabular text-xs font-bold text-[#050D1E] hover:bg-yellow-300"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {isAr ? `التقييم: ${rubric.total}/100` : `Evaluate: ${rubric.total}/100`}
                  </span>
                </button>
              </div>

              {/* Live Rubric Breakdown Panel */}
              {rubricOpen && (
                <div className="rounded-lg border border-blue-500/25 bg-slate-50 p-4 dark:border-sky-400/30 dark:bg-[#050D1E]">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-700 dark:text-sky-400">
                      {isAr ? 'تقييم التكوين المباشر' : 'Composition Rubric'}
                    </span>
                    <span className="font-mono-tabular text-sm font-bold text-amber-700 dark:text-yellow-400">
                      {rubric.total} / 100
                    </span>
                  </div>

                  <div className="mb-3 grid grid-cols-5 gap-1.5 text-center font-mono-tabular text-[10px]">
                    {[
                      { k: isAr ? 'التسلسل' : 'Hier', v: rubric.criteria.hierarchy, m: 25 },
                      { k: isAr ? 'الهوامش' : 'Marg', v: rubric.criteria.margins, m: 20 },
                      { k: isAr ? 'المحاذاة' : 'Align', v: rubric.criteria.alignment, m: 20 },
                      { k: isAr ? 'التباين' : 'Cont', v: rubric.criteria.contrast, m: 20 },
                      { k: isAr ? 'التوازن' : 'Bal', v: rubric.criteria.balance, m: 15 },
                    ].map((row) => (
                      <div key={row.k} className="rounded border border-slate-200 bg-white p-1.5 dark:border-transparent dark:bg-[#0B1933]">
                        <div className="text-slate-500 dark:text-slate-400">{row.k}</div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          {row.v}/{row.m}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs">
                    {(isAr ? rubric.positivesAr : rubric.positivesEn).slice(0, 2).map((p, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{p}</span>
                      </div>
                    ))}
                    {(isAr ? rubric.improvementsAr : rubric.improvementsEn).map((imp, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 font-medium text-amber-700 dark:text-amber-300">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{imp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="poster-title-input" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'العنوان الرئيسي' : 'Display Headline'}
                </label>
                <input
                  id="poster-title-input"
                  type="text"
                  value={posterTitle}
                  onChange={(e) => setPosterTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="poster-sub-input" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'الوصف الداعم' : 'Supporting Subtitle'}
                </label>
                <input
                  id="poster-sub-input"
                  type="text"
                  value={posterSubtitle}
                  onChange={(e) => setPosterSubtitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="poster-date-input" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'التاريخ والمكان' : 'Logistics Metadata'}
                </label>
                <input
                  id="poster-date-input"
                  type="text"
                  value={posterDate}
                  onChange={(e) => setPosterDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="headline-scale-slider"
                    className="mb-1 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <span>{isAr ? 'حجم العنوان' : 'Headline'}</span>
                    <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{headlineScale}px</span>
                  </label>
                  <input
                    id="headline-scale-slider"
                    type="range"
                    min={20}
                    max={58}
                    value={headlineScale}
                    onChange={(e) => setHeadlineScale(Number(e.target.value))}
                    className="w-full accent-blue-600 dark:accent-yellow-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="outer-margin-slider"
                    className="mb-1 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <span>{isAr ? 'الهامش الخارجي' : 'Margin Pad'}</span>
                    <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{outerMargin}px</span>
                  </label>
                  <input
                    id="outer-margin-slider"
                    type="range"
                    min={12}
                    max={44}
                    value={outerMargin}
                    onChange={(e) => setOuterMargin(Number(e.target.value))}
                    className="w-full accent-blue-600 dark:accent-yellow-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="focal-size-slider"
                  className="mb-1.5 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  <span>{isAr ? 'حجم العنصر البؤري' : 'Focal Geometric Anchor'}</span>
                  <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{focalAnchorSize}px</span>
                </label>
                <input
                  id="focal-size-slider"
                  type="range"
                  min={40}
                  max={140}
                  value={focalAnchorSize}
                  onChange={(e) => setFocalAnchorSize(Number(e.target.value))}
                  className="w-full accent-blue-600 dark:accent-yellow-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {isAr ? 'المحاذاة' : 'Alignment Axis'}
                  </span>
                  <div className="flex rounded-lg border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-[#050D1E]">
                    <button
                      type="button"
                      onClick={() => setAlignment('left')}
                      className={`flex-1 rounded py-1.5 text-xs font-semibold ${
                        alignment === 'left'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {isAr ? 'بداية السطر' : 'Left Axis'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAlignment('center')}
                      className={`flex-1 rounded py-1.5 text-xs font-semibold ${
                        alignment === 'center'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {isAr ? 'وسط' : 'Center'}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {isAr ? 'دليل الشبكة' : 'Swiss Grid'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowGridOverlay((g) => !g)}
                    className={`flex w-full items-center justify-center gap-2 rounded-lg border py-2 text-xs font-semibold ${
                      showGridOverlay
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-sky-400 dark:bg-blue-600/20 dark:text-sky-300'
                        : 'border-slate-300 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-400'
                    }`}
                  >
                    <Grid className="h-3.5 w-3.5" />
                    <span>{showGridOverlay ? 'ON' : 'OFF'}</span>
                  </button>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'لوحة الألوان' : 'Poster Color System'}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'midnight-gold', label: 'Midnight' },
                      { id: 'swiss-ivory', label: 'Swiss Ivory' },
                      { id: 'cobalt-bold', label: 'Cobalt' },
                    ] as Array<{ id: PosterTheme; label: string }>
                  ).map((th) => (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => setPosterTheme(th.id)}
                      className={`rounded-lg border px-2 py-2 text-xs font-semibold ${
                        posterTheme === th.id
                          ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-yellow-400 dark:bg-yellow-400/15 dark:text-yellow-300'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-[#050D1E] dark:text-slate-300'
                      }`}
                    >
                      {th.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* LAYOUT PLAYGROUND */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-slate-200/60 p-6 dark:border-slate-800 dark:bg-[#071226] lg:col-span-8">
            <div
              className="rounded-xl border border-dashed border-blue-500/50 bg-white transition-all duration-200 dark:border-sky-400/50 dark:bg-[#0B1933]"
              style={{ padding: `${outerPad}px` }}
            >
              <div
                className="grid transition-all duration-200"
                style={{
                  gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                  gap: `${innerGap}px`,
                }}
              >
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/80 dark:bg-[#050D1E]"
                  >
                    <div>
                      <span className="font-mono-tabular text-xs font-bold text-blue-700 dark:text-sky-400">
                        0{item}
                      </span>
                      <h3 className="mt-1 mb-2 text-base font-bold text-slate-900 dark:text-slate-100">
                        {isAr ? `وحدة الشبكة ${item}` : `Grid Module 0${item}`}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {isAr
                          ? 'لاحظ كيف تمنح المسافة الخارجية الأكبر احتواءً مريحاً للمجموعة.'
                          : 'Notice how generous outer container padding visually anchors siblings together.'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/80 dark:shadow-none lg:col-span-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'ضبط هندسة التخطيط' : 'Spatial Rhythm Controls'}
            </h2>

            <div>
              <span className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isAr ? 'عدد الأعمدة' : 'Column Structure'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {([1, 2, 3] as Array<1 | 2 | 3>).map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setColumns(col)}
                    className={`rounded-lg border py-2 font-mono-tabular text-xs font-bold ${
                      columns === col
                        ? 'border-blue-600 bg-blue-600 text-white dark:border-sky-400'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-[#050D1E] dark:text-slate-300'
                    }`}
                  >
                    {col} Col
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="outer-pad-slider"
                className="mb-1.5 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span>{isAr ? 'الحشو الخارجي' : 'Outer Container Padding'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{outerPad}px</span>
              </label>
              <input
                id="outer-pad-slider"
                type="range"
                min={8}
                max={56}
                step={4}
                value={outerPad}
                onChange={(e) => setOuterPad(Number(e.target.value))}
                className="w-full accent-blue-600 dark:accent-yellow-400"
              />
            </div>

            <div>
              <label
                htmlFor="inner-gap-slider"
                className="mb-1.5 flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span>{isAr ? 'الفاصل الداخلي' : 'Inner Grid Gutter'}</span>
                <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{innerGap}px</span>
              </label>
              <input
                id="inner-gap-slider"
                type="range"
                min={8}
                max={48}
                step={4}
                value={innerGap}
                onChange={(e) => setInnerGap(Number(e.target.value))}
                className="w-full accent-blue-600 dark:accent-yellow-400"
              />
            </div>

            <div
              className={`rounded-lg border p-4 text-xs font-medium leading-relaxed ${
                proximityHealthy
                  ? 'border-emerald-500/35 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/25 dark:text-emerald-300'
                  : 'border-rose-500/35 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/25 dark:text-rose-300'
              }`}
            >
              {proximityHealthy
                ? isAr
                  ? 'تناسب مكاني سليم: الحشو الخارجي أكبر أو يساوي الفاصل الداخلي، مما يحفظ تماسك البطاقات.'
                  : 'Healthy spatial math: Outer padding >= inner gutter keeps modules visibly grouped.'
                : isAr
                ? 'خلل في قانون التقارب: الفاصل الداخلي أكبر من الحشو الخارجي فتبدو البطاقات منفصلة عن إطارها.'
                : 'Proximity violation: Inner gutter exceeds outer padding, making cards feel disconnected from their frame.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
