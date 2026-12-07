import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Palette,
  Type,
  LayoutGrid,
  Grid3X3,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import { ACADEMY_LESSONS } from '../data/academyData';
import { HeroBackgroundArt } from '../components/HeroBackgroundArt';
import { SubRouteTarget } from '../components/Header';
import { ThemeMode } from '../lib/theme';

interface HomePageProps {
  lang: Lang;
  theme?: ThemeMode;
  completedLessonsCount: number;
  onNavigate: (target: SubRouteTarget) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  theme = 'dark',
  completedLessonsCount,
  onNavigate,
}) => {
  const isAr = lang === 'ar';
  const [heroSpecimenIdx, setHeroSpecimenIdx] = useState(0);
  const [showGridOverlay, setShowGridOverlay] = useState(false);
  const [critiquePreview, setCritiquePreview] = useState<'refined' | 'flawed'>('refined');

  const heroSpecimens = [
    {
      label: { en: 'Poster Hierarchy', ar: 'تسلسل البوستر' },
      image: '/src/assets/images/poster_bauhaus_hierarchy_1796679510903.jpg',
      alt: {
        en: 'Swiss Bauhaus poster specimen demonstrating scale hierarchy and focal yellow geometry',
        ar: 'نموذج بوستر باوهاوس سويسري يوضح تدرج الأحجام ونقطة التركيز الصفراء',
      },
      caption: {
        en: '3× Display-to-detail scale ratio with one warm yellow focal anchor.',
        ar: 'نسبة 3× بين العنوان والتفاصيل مع نقطة ارتكاز صفراء واحدة.',
      },
      lessonId: 'hierarchy-poster-1',
    },
    {
      label: { en: 'Editorial Grid', ar: 'الشبكة التحريرية' },
      image: '/src/assets/images/editorial_magazine_spread_1796679510858.jpg',
      alt: {
        en: 'Open architecture magazine spread illustrating asymmetric margins and column rhythm',
        ar: 'صفحتا مجلة معمارية مفتوحتان توضحان الهوامش وإيقاع الأعمدة',
      },
      caption: {
        en: 'Asymmetric two-page spacing gives serif display type room to breathe.',
        ar: 'توزيع غير متماثل عبر الصفحتين يمنح العنوان مساحة تنفس مريحة.',
      },
      lessonId: 'layout-editorial-1',
    },
    {
      label: { en: 'Brand System', ar: 'نظام الهوية' },
      image: '/src/assets/images/brand_identity_mockup_1796679511191.jpg',
      alt: {
        en: 'Stationery brand identity suite with midnight navy, cobalt, and gold swatch cards',
        ar: 'مجموعة هوية بصرية مع بطاقات الألوان المعتمدة',
      },
      caption: {
        en: 'Locked monogram clearspace & 60-30-10 color discipline across print.',
        ar: 'مساحة أمان موثقة للشعار وتوزيع ألوان منضبط عبر المطبوعات.',
      },
      lessonId: 'branding-identity-1',
    },
  ];

  const activeSpecimen = heroSpecimens[heroSpecimenIdx];

  const marqueeDisciplines: Array<{
    en: string;
    ar: string;
    target: SubRouteTarget;
  }> = [
    {
      en: 'Visual Hierarchy',
      ar: 'التسلسل البصري',
      target: { route: 'learn', tab: 'academy', lessonId: 'hierarchy-poster-1' },
    },
    {
      en: 'Bilingual Typography',
      ar: 'تنسيق الخطوط الثنائية',
      target: { route: 'labs', tab: 'typography' },
    },
    {
      en: '60-30-10 Color Discipline',
      ar: 'قاعدة الألوان 60-30-10',
      target: { route: 'labs', tab: 'color' },
    },
    {
      en: 'Swiss Modular Grids',
      ar: 'الشبكات السويسرية',
      target: { route: 'learn', tab: 'academy', lessonId: 'layout-swiss-2' },
    },
    {
      en: 'Gestalt Perception',
      ar: 'مبادئ جشطالت',
      target: { route: 'learn', tab: 'academy', lessonId: 'branding-gestalt-2' },
    },
    {
      en: 'WCAG AA/AAA Contrast',
      ar: 'تباين WCAG القابل للقراءة',
      target: { route: 'labs', tab: 'color' },
    },
    {
      en: 'Print Bleed & CMYK',
      ar: 'الهوامش والطباعة CMYK',
      target: { route: 'learn', tab: 'academy', lessonId: 'branding-print-3' },
    },
    {
      en: 'Poster Composition Studio',
      ar: 'استوديو تكوين البوستر',
      target: { route: 'create', tab: 'poster' },
    },
  ];

  const studioDestinations = [
    {
      num: '01',
      icon: BookOpen,
      title: { en: 'Design Academy', ar: 'أكاديمية التصميم' },
      meta: { en: '18 Lessons · 6 Tracks', ar: '18 درساً · 6 مسارات' },
      desc: {
        en: 'Dissect authentic posters, magazine spreads, packaging, and bespoke infographics with interactive labs.',
        ar: 'فكك بوسترات ومجلات حقيقية وإنفوجرافيك تفاعلية عبر مختبرات تطبيقية مدمجة.',
      },
      target: { route: 'learn' as const, tab: 'academy' },
    },
    {
      num: '02',
      icon: Palette,
      title: { en: 'Color & Contrast Lab', ar: 'مختبر الألوان والتباين' },
      meta: { en: '60-30-10 · WCAG Ratio', ar: '60-30-10 · فحص التباين' },
      desc: {
        en: 'Build complementary, analogous, and triadic harmonies with live readability ratio telemetry.',
        ar: 'أنشئ توافقات لونية متزنة مع قياس فوري لنسبة التباين والمقروئية.',
      },
      target: { route: 'labs' as const, tab: 'color' },
    },
    {
      num: '03',
      icon: Type,
      title: { en: 'Typography & Scale Lab', ar: 'مختبر الخطوط والمقياس' },
      meta: { en: 'EN / AR Pairings · Measure', ar: 'تنسيق عربي/لاتيني · طول السطر' },
      desc: {
        en: 'Compare modular type scales, line-height rhythm, and Latin/Arabic pairings in real editorial previews.',
        ar: 'اختبر السلالم الطباعية وتباعد الأسطر وتنسيق الخطوط العربية واللاتينية.',
      },
      target: { route: 'labs' as const, tab: 'typography' },
    },
    {
      num: '04',
      icon: LayoutGrid,
      title: { en: 'Poster & Layout Studio', ar: 'استوديو البوستر والتخطيط' },
      meta: { en: '100-pt Live Rubric', ar: 'تقييم فوري من 100' },
      desc: {
        en: 'Load guided studio briefs and refine scale, alignment, outer padding, and color contrast with instant scoring.',
        ar: 'جرّب مشاريع بوسترات موجهة واضبط الحجم والمحاذاة والهوامش مع تقييم احترافي مباشر.',
      },
      target: { route: 'create' as const, tab: 'poster' },
    },
  ];

  return (
    <div className="flex flex-col" data-motion-paused="false">
      {/* HERO SECTION WITH LIVE INTERACTIVE CANVAS CONSTELLATION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#F6F7FB] py-14 dark:border-slate-800/80 dark:bg-[#030717] sm:py-20 lg:py-24">
        <HeroBackgroundArt paused={false} theme={theme} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Monumental Editorial Narrative (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-blue-700 dark:text-sky-400">
                <span>{tBi(UI_COPY.hero.kicker, lang)}</span>
                <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                <span className="text-slate-600 dark:text-slate-300">
                  {completedLessonsCount > 0
                    ? `${completedLessonsCount} ${isAr ? 'دروس مكتملة' : 'lessons completed'}`
                    : tBi(UI_COPY.tagline, lang)}
                </span>
              </div>

              {/* Dual-voice Monumental Signature Lockup with kinetic typographic reveal */}
              <div className="mb-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 overflow-hidden">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="font-brand-geometric bg-gradient-to-b from-slate-950 via-slate-800 to-blue-800 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-slate-100 dark:to-sky-200 sm:text-3xl"
                  >
                    LEARN DESIGN
                  </motion.span>
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="font-editorial-italic text-2xl font-semibold text-amber-700 dark:text-yellow-400 sm:text-3xl"
                  >
                    {isAr ? 'استوديو نيورون التفاعلي' : 'Creative Studio'}
                  </motion.span>
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-2 h-[2px] w-36 origin-left rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-yellow-400 rtl:origin-right"
                />
              </div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: 26, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.58, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display mb-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  {tBi(UI_COPY.hero.title, lang)}
                </motion.h1>
              </div>

              <motion.p
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
              >
                {tBi(UI_COPY.hero.subtitle, lang)}
              </motion.p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ route: 'learn', tab: 'academy' })}
                  className="inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-6 py-3 text-sm font-bold text-[#030717] shadow-lg shadow-yellow-400/15 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-yellow-300 whitespace-nowrap shrink-0"
                >
                  <span>{tBi(UI_COPY.hero.primaryCta, lang)}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ route: 'create', tab: 'poster' })}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-blue-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#09152E]/85 dark:text-slate-100 dark:hover:border-sky-400/70 dark:hover:bg-[#0E1F42] whitespace-nowrap shrink-0"
                >
                  <span>{tBi(UI_COPY.hero.secondaryCta, lang)}</span>
                </button>
              </div>
            </motion.div>

            {/* Right Editorial Studio Specimen Frame + Interactive Grid Overlay (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-sm dark:border-slate-700/70 dark:bg-[#09152E]/90 dark:shadow-2xl">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-md bg-slate-100 p-1 dark:bg-[#030717]">
                    {heroSpecimens.map((item, idx) => (
                      <button
                        key={item.lessonId}
                        type="button"
                        onClick={() => setHeroSpecimenIdx(idx)}
                        className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          heroSpecimenIdx === idx
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                        }`}
                      >
                        {tBi(item.label, lang)}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowGridOverlay((g) => !g)}
                    aria-pressed={showGridOverlay}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      showGridOverlay
                        ? 'border-amber-600/50 bg-amber-500/15 text-amber-800 dark:border-yellow-400/70 dark:bg-yellow-400/15 dark:text-yellow-300'
                        : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-blue-500 dark:border-slate-700 dark:bg-[#030717] dark:text-slate-300 dark:hover:border-sky-400/50'
                    }`}
                  >
                    <Grid3X3 className="h-3.5 w-3.5" />
                    <span>{isAr ? 'شبكة التصميم' : 'Grid Guides'}</span>
                  </button>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#050D1E]">
                  <img
                    src={activeSpecimen.image}
                    alt={tBi(activeSpecimen.alt, lang)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />

                  {/* Interactive Swiss Grid + Golden Ratio Composition Overlay */}
                  {showGridOverlay && (
                    <svg
                      viewBox="0 0 400 300"
                      className="pointer-events-none absolute inset-0 h-full w-full bg-[#030717]/25"
                      aria-hidden="true"
                    >
                      {/* Outer 24px safe margin box */}
                      <rect
                        x="24"
                        y="24"
                        width="352"
                        height="252"
                        fill="none"
                        stroke="#FACC15"
                        strokeWidth="1.2"
                        strokeDasharray="5 4"
                      />
                      {/* 3-Column Swiss grid */}
                      <line x1="141" y1="24" x2="141" y2="276" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.8" />
                      <line x1="258" y1="24" x2="258" y2="276" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.8" />
                      {/* Rule of Thirds Horizontal */}
                      <line x1="24" y1="108" x2="376" y2="108" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.7" />
                      <line x1="24" y1="192" x2="376" y2="192" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.7" />
                      {/* Focal intersection reticle */}
                      <circle cx="258" cy="108" r="18" fill="none" stroke="#FACC15" strokeWidth="1.5" />
                      <circle cx="258" cy="108" r="3.5" fill="#FACC15" />
                    </svg>
                  )}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {tBi(activeSpecimen.caption, lang)}
                </p>

                <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-slate-200 pt-2.5 dark:border-slate-800/80">
                  <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                    {showGridOverlay
                      ? isAr
                        ? 'معاينة: شبكة 3 أعمدة + هوامش أمان'
                        : 'Active: 3-Col Swiss Grid & Safe Margins'
                      : isAr
                      ? 'نموذج دراسي مشروح'
                      : 'Annotated Curriculum Study'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        route: 'learn',
                        tab: 'academy',
                        lessonId: activeSpecimen.lessonId,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-600 dark:text-yellow-400 dark:hover:text-yellow-300 whitespace-nowrap shrink-0"
                  >
                    <span>{isAr ? 'افتح الدرس' : 'Inspect Lesson'}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Horizontal Metric Strip with Editorial Hairline Dividers */}
          <div className="mt-14 grid grid-cols-2 divide-slate-200 border-t border-slate-200 pt-8 dark:divide-slate-800/80 dark:border-slate-800/80 sm:grid-cols-4 sm:divide-x rtl:sm:divide-x-reverse">
            {UI_COPY.home.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 px-2 py-2 sm:px-6 first:sm:pl-0 rtl:first:sm:pr-0"
              >
                <span className="font-mono-tabular text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
                  {metric.value}
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
                  {tBi(metric.label, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE SEAMLESS DISCIPLINE MARQUEE STRIP */}
      <div
        className="overflow-hidden border-b border-slate-200 bg-[#EEF2F9] py-3.5 dark:border-slate-800/80 dark:bg-[#050C21] [direction:ltr]"
        aria-label={isAr ? 'تخصصات التصميم التفاعلية' : 'Interactive Design Disciplines'}
      >
        <div className="animate-studio-marquee flex w-max items-center gap-4">
          {[...marqueeDisciplines, ...marqueeDisciplines].map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="group flex items-center gap-4 px-3 text-xs font-semibold text-slate-700 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-yellow-300 whitespace-nowrap shrink-0"
            >
              <span>{tBi(item, lang)}</span>
              <span aria-hidden="true" className="text-blue-600/70 group-hover:text-amber-600 dark:text-sky-500/70 dark:group-hover:text-yellow-400">
                ◆
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 01: HORIZONTAL STUDIO ARCHITECTURE OVERVIEW */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-2 text-xs font-semibold text-blue-700 dark:text-sky-400">
                {isAr ? '01 — بيئة الاستوديو' : '01 — Studio Architecture'}
              </p>
              <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
                {tBi(UI_COPY.home.studioOverviewTitle, lang)}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 lg:col-span-5 lg:text-base">
              {tBi(UI_COPY.home.studioOverviewDesc, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {studioDestinations.map((dest, idx) => {
              const Icon = dest.icon;
              return (
                <motion.article
                  key={dest.num}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.32, delay: idx * 0.05 }}
                  className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 dark:border-slate-800 dark:bg-[#09152E]/80 dark:shadow-none dark:hover:border-sky-400/50"
                >
                  <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800/80">
                    <span className="font-mono-tabular text-xs font-bold text-amber-700 dark:text-yellow-400">
                      {dest.num}
                    </span>
                    <Icon className="h-5 w-5 text-blue-700 transition-transform duration-200 group-hover:scale-110 dark:text-sky-400" />
                  </div>
                  <div className="mb-1.5 text-xs text-slate-500 dark:text-slate-400">{tBi(dest.meta, lang)}</div>
                  <h3 className="mb-2.5 text-lg font-bold text-slate-900 dark:text-slate-50">
                    {tBi(dest.title, lang)}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {tBi(dest.desc, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(dest.target)}
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-600 dark:text-yellow-400 dark:hover:text-yellow-300"
                  >
                    <span>{isAr ? 'افتح القسم' : 'Open Workspace'}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 02: REAL DISSECTED DESIGN SPECIMENS */}
      <section className="border-t border-slate-200 bg-[#EEF2F9]/70 py-16 dark:border-slate-800/80 dark:bg-[#040A1C] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-semibold text-amber-700 dark:text-yellow-400">
                {isAr ? '02 — التعلّم بالأمثلة الحقيقية' : '02 — Visual Specimen Lessons'}
              </p>
              <h2 className="font-display mb-3 text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
                {tBi(UI_COPY.home.featuredTitle, lang)}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {tBi(UI_COPY.home.featuredDesc, lang)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ route: 'explore', tab: 'critique' })}
              className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-blue-500 dark:border-slate-700 dark:bg-[#09152E] dark:text-slate-100 dark:hover:border-sky-400/50 whitespace-nowrap shrink-0"
            >
              <span>{isAr ? 'مقارنات قبل وبعد' : 'Before & After Critique'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {ACADEMY_LESSONS.filter((l) => Boolean(l.image))
              .slice(0, 3)
              .map((lesson) => (
                <article
                  key={lesson.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#09152E]/75 dark:shadow-none dark:hover:border-slate-700"
                >
                  <div className="aspect-[4/3] overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#030717]">
                    <img
                      src={lesson.image!}
                      alt={tBi(lesson.imageAlt!, lang)}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono-tabular text-blue-700 dark:text-sky-400">{lesson.orderLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {lesson.annotations.length}{' '}
                        {isAr ? 'نقاط شرح' : 'annotated callouts'}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-slate-50">
                      {tBi(lesson.title, lang)}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {tBi(lesson.summary, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ route: 'learn', tab: 'academy', lessonId: lesson.id })
                      }
                      className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-600 dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      <span>{isAr ? 'استكشف الشرح البصري' : 'Study Visual Breakdown'}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: LIVE BEFORE/AFTER STUDIO CRITIQUE & CANVA WORKFLOW */}
      <section className="border-t border-slate-200 bg-[#F6F7FB] py-16 dark:border-slate-800/80 dark:bg-[#030717] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-sky-400">
                <Sparkles className="h-4 w-4" />
                <span>{isAr ? '03 — النقد التطبيقي المباشر' : '03 — Live Studio Transformation'}</span>
              </div>
              <h2 className="font-display mb-4 text-3xl font-bold text-slate-900 dark:text-slate-50">
                {tBi(UI_COPY.home.workflowTitle, lang)}
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {tBi(UI_COPY.home.workflowDesc, lang)}
              </p>
              <ul className="mb-7 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-amber-600 dark:text-yellow-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'تعلّم كيف تحكم الشبكات والهوامش قوالب Canva قبل تعديل النصوص.'
                      : 'Understand grid rails and margins behind Canva templates before editing copy.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-amber-600 dark:text-yellow-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'قارن التصاميم الضعيفة والمحسّنة مباشرة وجرّب التعديل بيدك في استوديو البوستر.'
                      : 'Switch between flawed and refined compositions live or test rules inside Poster Studio.'}
                  </span>
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ route: 'explore', tab: 'resources' })}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  <span>{isAr ? 'مكتبة الموارد و Canva' : 'Browse Resource Library'}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
                <a
                  href="https://www.canva.com/learn/design/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-600 dark:text-sky-400 dark:hover:text-sky-300"
                >
                  <span>Canva Design School</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Interactive Live Before / After Poster Critique Card */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-800 dark:bg-[#09152E]/85 dark:shadow-xl">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {isAr ? 'معاينة مقارنة حية: الفرق بين التصميم الضعيف والاحترافي' : 'Interactive Critique Preview'}
                  </span>
                  <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#030717]">
                    <button
                      type="button"
                      onClick={() => setCritiquePreview('flawed')}
                      aria-pressed={critiquePreview === 'flawed'}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        critiquePreview === 'flawed'
                          ? 'bg-rose-600 text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>{isAr ? 'قبل (مسودة ضعيفة)' : 'Before (Flawed)'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCritiquePreview('refined')}
                      aria-pressed={critiquePreview === 'refined'}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        critiquePreview === 'refined'
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{isAr ? 'بعد (استوديو احترافي)' : 'After (Refined)'}</span>
                    </button>
                  </div>
                </div>

                {/* Live Rendered Poster Stage */}
                <div
                  className={`rounded-xl border transition-all duration-300 ${
                    critiquePreview === 'refined'
                      ? 'border-sky-400/40 bg-[#050D1E] p-7 text-left rtl:text-right'
                      : 'border-rose-500/40 bg-[#172554] p-2.5 text-center'
                  }`}
                >
                  <div
                    className={`font-mono-tabular text-[11px] font-bold uppercase ${
                      critiquePreview === 'refined' ? 'text-yellow-400' : 'text-blue-400'
                    }`}
                  >
                    NEURON STUDIO SUMMIT 2026
                  </div>
                  <h3
                    className={`font-display mt-2 font-bold transition-all duration-300 ${
                      critiquePreview === 'refined'
                        ? 'text-3xl leading-tight text-slate-50'
                        : 'text-base text-blue-300/60'
                    }`}
                  >
                    {isAr ? 'هندسة الوضوح البصري' : 'Visual Clarity Craft'}
                  </h3>
                  <p
                    className={`mt-2 text-xs transition-colors ${
                      critiquePreview === 'refined' ? 'text-slate-300' : 'text-blue-300/60'
                    }`}
                  >
                    {isAr
                      ? 'السبت 14:00 · القاعة المركزية · مقاعد مفتوحة'
                      : 'Saturday 14:00 · Main Amphitheater · Open Studio'}
                  </p>
                  <div
                    className={`mt-5 flex flex-wrap items-center gap-3 ${
                      critiquePreview === 'refined' ? 'justify-between' : 'justify-center'
                    }`}
                  >
                    <span
                      className={`inline-block rounded-md px-4 py-2 text-xs font-bold ${
                        critiquePreview === 'refined'
                          ? 'bg-yellow-400 text-[#030717]'
                          : 'bg-blue-700 text-blue-300'
                      }`}
                    >
                      {isAr ? 'احجز مقعدك' : 'Reserve Seat'}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-slate-400">
                      {critiquePreview === 'refined'
                        ? 'Rubric: 100/100 · AAA Contrast'
                        : 'Rubric: 44/100 · Cramped Margin'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
