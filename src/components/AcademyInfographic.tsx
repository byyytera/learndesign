import React from 'react';
import { Lang } from '../data/i18n';

export type InfographicType =
  | 'hierarchy-pyramid'
  | 'balance-symmetry-asymmetry'
  | 'proximity-alignment-grid'
  | 'gestalt-closure-figure'
  | 'type-anatomy-kerning'
  | 'arabic-latin-baseline'
  | 'color-wheel-harmonies'
  | 'color-temperature-wcag'
  | 'swiss-grid-anatomy'
  | 'bauhaus-geometry-poster'
  | 'print-bleed-cmyk'
  | 'social-safe-zones';

interface AcademyInfographicProps {
  type: InfographicType;
  lang: Lang;
}

export const AcademyInfographic: React.FC<AcademyInfographicProps> = ({ type, lang }) => {
  const isAr = lang === 'ar';

  switch (type) {
    case 'hierarchy-pyramid':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'مخطط مستويات التسلسل البصري' : 'VISUAL HIERARCHY TIER ARCHITECTURE'}</span>
            <span>3× SCALE JUMP</span>
          </div>
          <svg viewBox="0 0 460 300" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'إنفوجرافيك يوضح مستويات التسلسل البصري من العنوان إلى التفاصيل' : 'Educational infographic showing 3-tier visual hierarchy scale jumps'}>
            <rect width="460" height="300" rx="10" fill="#071226" />
            {/* Tier 1 */}
            <rect x="24" y="22" width="412" height="78" rx="8" fill="#0B1933" stroke="#FACC15" strokeWidth="1.5" />
            <text x="42" y="54" fill="#FACC15" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">TIER 1 · 48–64px · 0.3s ENTRY</text>
            <text x="42" y="82" fill="#F8FAFC" fontSize="24" fontWeight="700" fontFamily="Playfair Display, serif">
              {isAr ? 'العنوان الرئيسي المهيمن' : 'Dominant Display Headline'}
            </text>
            {/* Tier 2 */}
            <rect x="24" y="114" width="412" height="68" rx="8" fill="#0B1933" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="42" y="138" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">TIER 2 · 20–24px · CONTEXT BRIDGE</text>
            <text x="42" y="164" fill="#E2E8F0" fontSize="15" fontWeight="600" fontFamily="Manrope, sans-serif">
              {isAr ? 'العنوان الفرعي يشرح السياق بوضوح' : 'Supporting subtitle clarifies the core promise'}
            </text>
            {/* Tier 3 */}
            <rect x="24" y="196" width="412" height="82" rx="8" fill="#0B1933" stroke="rgba(148,163,184,0.35)" />
            <text x="42" y="220" fill="#94A3B8" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">TIER 3 · 13–15px · LOGISTICS &amp; METADATA</text>
            <text x="42" y="247" fill="#CBD5E1" fontSize="12" fontFamily="Manrope, sans-serif">
              {isAr ? 'التاريخ والمكان في مجموعات متقاربة' : 'Date, venue & details grouped cleanly'}
            </text>
            <rect x="314" y="226" width="106" height="34" rx="6" fill="#FACC15" />
            <text x="367" y="247" textAnchor="middle" fill="#050D1E" fontSize="11" fontWeight="800" fontFamily="Manrope, sans-serif">
              {isAr ? 'إجراء وحيد' : '1 Primary CTA'}
            </text>
          </svg>
        </div>
      );

    case 'balance-symmetry-asymmetry':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'مقارنة التوازن المتناظر وغير المتناظر' : 'SYMMETRIC VS ASYMMETRIC EQUILIBRIUM'}</span>
            <span>VISUAL WEIGHT</span>
          </div>
          <svg viewBox="0 0 460 280" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'مخطط يقارن التوازن المتناظر وغير المتناظر' : 'Infographic comparing symmetrical balance vs asymmetrical dynamic balance'}>
            <rect width="460" height="280" rx="10" fill="#071226" />
            {/* Left: Symmetrical */}
            <rect x="18" y="20" width="204" height="240" rx="8" fill="#0B1933" stroke="rgba(148,163,184,0.28)" />
            <line x1="120" y1="30" x2="120" y2="230" stroke="#38BDF8" strokeDasharray="4 4" strokeOpacity="0.6" />
            <rect x="60" y="54" width="120" height="14" rx="3" fill="#F8FAFC" />
            <circle cx="80" cy="118" r="22" fill="#2563EB" />
            <circle cx="160" cy="118" r="22" fill="#2563EB" />
            <rect x="70" y="168" width="100" height="10" rx="2" fill="#94A3B8" />
            <text x="48" y="244" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {isAr ? 'متناظر · رسمي وهادئ' : 'SYMMETRIC · FORMAL CALM'}
            </text>

            {/* Right: Asymmetrical */}
            <rect x="238" y="20" width="204" height="240" rx="8" fill="#0B1933" stroke="#FACC15" strokeOpacity="0.5" />
            <rect x="256" y="48" width="94" height="128" rx="6" fill="#1E3A8A" stroke="#38BDF8" strokeOpacity="0.4" />
            <rect x="266" y="64" width="74" height="10" rx="2" fill="#F8FAFC" />
            <rect x="266" y="82" width="56" height="8" rx="2" fill="#94A3B8" />
            <circle cx="394" cy="112" r="28" fill="#FACC15" />
            <line x1="258" y1="205" x2="422" y2="205" stroke="rgba(148,163,184,0.3)" strokeWidth="2" />
            <polygon points="340,205 332,217 348,217" fill="#38BDF8" />
            <text x="260" y="244" fill="#FACC15" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {isAr ? 'غير متناظر · ديناميكي' : 'ASYMMETRIC · DYNAMIC'}
            </text>
          </svg>
        </div>
      );

    case 'proximity-alignment-grid':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'قانون التقارب والمحاذاة على محور واحد' : 'PROXIMITY MATH & SHARED AXIS'}</span>
            <span>OUTER ≥ INNER</span>
          </div>
          <svg viewBox="0 0 460 280" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'رسم تعليمي لقانون التقارب والمحاذاة' : 'Infographic showing weak scattered alignment vs clean proximity and shared vertical axis'}>
            <rect width="460" height="280" rx="10" fill="#071226" />
            {/* Weak */}
            <rect x="18" y="20" width="204" height="240" rx="8" fill="#0B1933" stroke="rgba(244,63,94,0.45)" />
            <text x="34" y="44" fill="#FDA4AF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {isAr ? '✗ تباعد متساوٍ ومبعثر' : '✗ EQUAL GAPS & DRIFT'}
            </text>
            <rect x="44" y="64" width="120" height="12" rx="2" fill="#F8FAFC" />
            <rect x="68" y="102" width="128" height="8" rx="2" fill="#94A3B8" />
            <rect x="34" y="140" width="110" height="12" rx="2" fill="#F8FAFC" />
            <rect x="82" y="178" width="108" height="8" rx="2" fill="#94A3B8" />

            {/* Strong */}
            <rect x="238" y="20" width="204" height="240" rx="8" fill="#0B1933" stroke="rgba(52,211,153,0.5)" />
            <text x="254" y="44" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {isAr ? '✓ محور واحد + تجميع' : '✓ SHARED AXIS + GROUPS'}
            </text>
            <line x1="264" y1="60" x2="264" y2="232" stroke="#FACC15" strokeDasharray="3 3" strokeWidth="1.5" />
            {/* Group 1 */}
            <rect x="264" y="66" width="136" height="12" rx="2" fill="#F8FAFC" />
            <rect x="264" y="84" width="116" height="8" rx="2" fill="#38BDF8" />
            <text x="408" y="84" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">8px</text>
            {/* Group 2 */}
            <rect x="264" y="138" width="136" height="12" rx="2" fill="#F8FAFC" />
            <rect x="264" y="156" width="124" height="8" rx="2" fill="#38BDF8" />
            <path d="M254 96 V134" stroke="#6EE7B7" strokeWidth="1.5" />
            <text x="272" y="118" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono, monospace">32px group gap</text>
          </svg>
        </div>
      );

    case 'gestalt-closure-figure':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'مبادئ جشطالت: الإغلاق والشكل والأرضية' : 'GESTALT: CLOSURE & FIGURE-GROUND'}</span>
            <span>PERCEPTION</span>
          </div>
          <svg viewBox="0 0 460 260" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'مخطط يشرح مبدأ الإغلاق والشكل والأرضية في الشعارات' : 'Gestalt closure triangle and figure-ground contrast diagram'}>
            <rect width="460" height="260" rx="10" fill="#071226" />
            {/* Left: Closure */}
            <rect x="20" y="20" width="200" height="220" rx="8" fill="#0B1933" />
            <circle cx="90" cy="140" r="24" fill="#2563EB" />
            <circle cx="150" cy="140" r="24" fill="#2563EB" />
            <circle cx="120" cy="88" r="24" fill="#2563EB" />
            <polygon points="120,92 152,146 88,146" fill="#0B1933" />
            <text x="42" y="216" fill="#FACC15" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {isAr ? 'الإغلاق: مثلث متخيّل' : 'CLOSURE: IMPLIED TRIANGLE'}
            </text>

            {/* Right: Figure Ground */}
            <rect x="240" y="20" width="200" height="220" rx="8" fill="#0B1933" />
            <rect x="285" y="58" width="110" height="110" rx="12" fill="#FACC15" />
            <path d="M340 76 L372 138 H308 Z" fill="#0B1933" />
            <circle cx="340" cy="122" r="10" fill="#38BDF8" />
            <text x="266" y="216" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {isAr ? 'فصل الشكل عن الأرضية' : 'CRISP FIGURE-GROUND'}
            </text>
          </svg>
        </div>
      );

    case 'type-anatomy-kerning':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'تشريح الحرف وتقنين المسافات (Kerning & Leading)' : 'TYPE ANATOMY · KERNING · LEADING'}</span>
            <span>MICRO-TYPOGRAPHY</span>
          </div>
          <svg viewBox="0 0 460 280" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'إنفوجرافيك تشريح الخطوط والارتفاع الوسطي وتباعد الأزواج' : 'Typography anatomy infographic showing cap height, x-height, baseline, and AV kerning'}>
            <rect width="460" height="280" rx="10" fill="#071226" />
            {/* Guide lines */}
            <line x1="28" y1="74" x2="432" y2="74" stroke="#FACC15" strokeDasharray="4 4" strokeOpacity="0.6" />
            <line x1="28" y1="112" x2="432" y2="112" stroke="#38BDF8" strokeOpacity="0.6" />
            <line x1="28" y1="168" x2="432" y2="168" stroke="#F8FAFC" strokeOpacity="0.7" />
            <line x1="28" y1="200" x2="432" y2="200" stroke="#94A3B8" strokeDasharray="3 3" strokeOpacity="0.5" />

            <text x="40" y="168" fill="#F8FAFC" fontSize="92" fontWeight="700" fontFamily="Playfair Display, serif">Agp</text>

            {/* Labels */}
            <text x="280" y="68" fill="#FACC15" fontSize="10" fontFamily="JetBrains Mono, monospace">Cap Height (Ascender)</text>
            <text x="280" y="106" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace">x-Height (Readability)</text>
            <text x="280" y="162" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">Baseline</text>
            <text x="280" y="216" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">Descender</text>

            {/* Kerning pill */}
            <rect x="28" y="222" width="404" height="42" rx="6" fill="#0B1933" stroke="rgba(56,189,248,0.3)" />
            <text x="44" y="248" fill="#CBD5E1" fontSize="12" fontFamily="Manrope, sans-serif">
              {isAr ? 'تقنين الأزواج (Kerning): تضييق بصري بين A و V لتوازن الكلمة' : 'Optical Kerning: tighten A-V & T-o pairs in large display titles'}
            </text>
          </svg>
        </div>
      );

    case 'arabic-latin-baseline':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'تنسيق الخطوط العربية واللاتينية ثنائي اللغة' : 'BILINGUAL ARABIC + LATIN HARMONY'}</span>
            <span>LETTER-SPACING: 0</span>
          </div>
          <svg viewBox="0 0 460 270" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'مقارنة اتصال الحروف العربية الصحيحة والخطأ الشائع في التباعد' : 'Bilingual Arabic and Latin typography pairing and connected script rules infographic'}>
            <rect width="460" height="270" rx="10" fill="#071226" />
            <rect x="22" y="20" width="416" height="104" rx="8" fill="#0B1933" stroke="rgba(52,211,153,0.5)" />
            <text x="40" y="46" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">✓ TAJAWAL + MANROPE · SHARED WEIGHT & X-HEIGHT</text>
            <text x="40" y="92" fill="#F8FAFC" fontSize="28" fontWeight="700" fontFamily="Tajawal, sans-serif">التصميم الواضح</text>
            <text x="250" y="92" fill="#38BDF8" fontSize="22" fontWeight="700" fontFamily="Manrope, sans-serif">Visual Clarity</text>

            <rect x="22" y="142" width="416" height="104" rx="8" fill="#0B1933" stroke="rgba(244,63,94,0.45)" />
            <text x="40" y="168" fill="#FDA4AF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">✗ NEVER ADD POSITIVE TRACKING TO CONNECTED ARABIC</text>
            <text x="40" y="210" fill="#FDA4AF" fontSize="22" fontFamily="Tajawal, sans-serif">ت ـ ص ـ م ـ ي ـ م  ←  {isAr ? 'انفصال الحروف!' : 'Broken Ligatures!'}</text>
          </svg>
        </div>
      );

    case 'color-wheel-harmonies':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'هندسة عجلة الألوان والتوافقات' : 'COLOR WHEEL GEOMETRY'}</span>
            <span>180° · 30° · 120°</span>
          </div>
          <svg viewBox="0 0 460 260" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'إنفوجرافيك هندسة التوافق اللوني المتكامل والمتجاور والثلاثي' : 'Color wheel harmony geometry showing Complementary 180, Analogous 30, and Triadic 120 degrees'}>
            <rect width="460" height="260" rx="10" fill="#071226" />
            {/* Complementary */}
            <circle cx="88" cy="116" r="56" stroke="rgba(148,163,184,0.28)" strokeWidth="8" fill="none" />
            <line x1="88" y1="60" x2="88" y2="172" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="88" cy="60" r="10" fill="#2563EB" stroke="#050D1E" strokeWidth="2" />
            <circle cx="88" cy="172" r="10" fill="#FACC15" stroke="#050D1E" strokeWidth="2" />
            <text x="38" y="212" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">Complementary</text>
            <text x="64" y="230" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">180° Pop</text>

            {/* Analogous */}
            <circle cx="230" cy="116" r="56" stroke="rgba(148,163,184,0.28)" strokeWidth="8" fill="none" />
            <path d="M188 78 A 56 56 0 0 1 272 78" stroke="#38BDF8" strokeWidth="3" fill="none" />
            <circle cx="192" cy="76" r="9" fill="#0EA5E9" stroke="#050D1E" strokeWidth="2" />
            <circle cx="230" cy="60" r="9" fill="#2563EB" stroke="#050D1E" strokeWidth="2" />
            <circle cx="268" cy="76" r="9" fill="#6366F1" stroke="#050D1E" strokeWidth="2" />
            <text x="196" y="212" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">Analogous</text>
            <text x="198" y="230" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">30° Calm</text>

            {/* Triadic */}
            <circle cx="372" cy="116" r="56" stroke="rgba(148,163,184,0.28)" strokeWidth="8" fill="none" />
            <polygon points="372,60 420,146 324,146" stroke="#FACC15" strokeWidth="1.5" fill="rgba(250,204,21,0.08)" />
            <circle cx="372" cy="60" r="9" fill="#2563EB" stroke="#050D1E" strokeWidth="2" />
            <circle cx="420" cy="146" r="9" fill="#FACC15" stroke="#050D1E" strokeWidth="2" />
            <circle cx="324" cy="146" r="9" fill="#EC4899" stroke="#050D1E" strokeWidth="2" />
            <text x="346" y="212" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">Triadic</text>
            <text x="342" y="230" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">120° Energy</text>
          </svg>
        </div>
      );

    case 'color-temperature-wcag':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'حرارة الألوان ومعايير التباين WCAG' : 'TEMPERATURE DEPTH & WCAG CONTRAST'}</span>
            <span>≥ 4.5:1 AA</span>
          </div>
          <svg viewBox="0 0 460 260" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'إنفوجرافيك يوضح تراجع الألوان الباردة وتقدم الدافئة ونسب WCAG' : 'Warm vs cool depth and WCAG contrast ratio benchmark graphic'}>
            <rect width="460" height="260" rx="10" fill="#071226" />
            <rect x="22" y="22" width="200" height="145" rx="8" fill="#0B1933" stroke="#38BDF8" strokeOpacity="0.4" />
            <text x="38" y="54" fill="#F8FAFC" fontSize="22" fontWeight="700" fontFamily="Manrope, sans-serif">Aa 17.4:1</text>
            <text x="38" y="82" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">PASS AAA · Off-White / Navy</text>
            <rect x="38" y="106" width="144" height="36" rx="6" fill="#FACC15" />
            <text x="58" y="129" fill="#050D1E" fontSize="12" fontWeight="800" fontFamily="Manrope, sans-serif">Warm Accent Pop</text>

            <rect x="238" y="22" width="200" height="145" rx="8" fill="#1E3A8A" />
            <text x="254" y="54" fill="#60A5FA" fontSize="22" fontWeight="700" fontFamily="Manrope, sans-serif">Aa 2.8:1</text>
            <text x="254" y="82" fill="#FDA4AF" fontSize="11" fontFamily="JetBrains Mono, monospace">FAIL · Low Value Gap</text>
            <text x="254" y="124" fill="#93C5FD" fontSize="11" fontFamily="Manrope, sans-serif">
              {isAr ? 'نفس درجة الإضاءة تتعب العين' : 'Similar luminance strains eyes'}
            </text>

            <text x="24" y="206" fill="#CBD5E1" fontSize="12" fontFamily="Manrope, sans-serif">
              {isAr ? 'القاعدة: اختبر القيمة الضوئية بالرمادي — الألوان الباردة تتراجع للخلفية والدافئة تتقدم.' : 'Rule: Cool hues recede into calm backdrops; warm accents advance cleanly.'}
            </text>
          </svg>
        </div>
      );

    case 'swiss-grid-anatomy':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'تشريح الشبكة السويسرية: الأعمدة والفواصل والهوامش' : 'SWISS MODULAR GRID ANATOMY'}</span>
            <span>4-COL · GUTTER</span>
          </div>
          <svg viewBox="0 0 460 260" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'مخطط يشرح الأعمدة والفواصل والهوامش في الشبكة السويسرية' : 'Swiss modular grid diagram labeling outer margins, column tracks, and gutters'}>
            <rect width="460" height="260" rx="10" fill="#071226" />
            <rect x="28" y="24" width="404" height="212" rx="6" fill="none" stroke="rgba(250,204,21,0.4)" strokeDasharray="4 4" />
            {[0, 1, 2, 3].map((c) => (
              <rect key={c} x={48 + c * 94} y="42" width="80" height="176" fill="rgba(37,99,235,0.16)" stroke="rgba(56,189,248,0.4)" />
            ))}
            <rect x="48" y="42" width="268" height="44" fill="#0B1933" stroke="#FACC15" strokeWidth="1.5" />
            <text x="60" y="70" fill="#F8FAFC" fontSize="16" fontWeight="700" fontFamily="Manrope, sans-serif">
              {isAr ? 'عنوان يمتد على 3 أعمدة' : '3-Column Span Headline'}
            </text>
            <text x="128" y="138" fill="#FACC15" fontSize="10" fontFamily="JetBrains Mono, monospace">← Gutter (14px) →</text>
            <text x="34" y="250" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">Outer Margin Buffer (20px)</text>
          </svg>
        </div>
      );

    case 'bauhaus-geometry-poster':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'مقارنة المدارس: الباوهاوس مقابل السويسري مقابل الفخامة' : 'BAUHAUS · SWISS · MODERN LUXURY'}</span>
            <span>MOVEMENTS</span>
          </div>
          <svg viewBox="0 0 460 260" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'مقارنة ثلاث مدارس تصميمية: باوهاوس وسويسري وفخامة حديثة' : 'Comparison of Bauhaus primary geometry, Swiss grid, and Modern Luxury whitespace'}>
            <rect width="460" height="260" rx="10" fill="#071226" />
            {/* Bauhaus */}
            <rect x="20" y="20" width="132" height="220" rx="6" fill="#EAE6DC" />
            <circle cx="96" cy="108" r="34" fill="#EAB308" />
            <polygon points="44,160 88,82 118,160" fill="#1D4ED8" />
            <rect x="34" y="182" width="102" height="12" fill="#0B1324" />
            <text x="34" y="220" fill="#0B1324" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">BAUHAUS 1919</text>

            {/* Swiss */}
            <rect x="164" y="20" width="132" height="220" rx="6" fill="#0B1933" stroke="#38BDF8" strokeOpacity="0.3" />
            <text x="178" y="54" fill="#F8FAFC" fontSize="16" fontWeight="800" fontFamily="Manrope, sans-serif">GRID</text>
            <text x="178" y="74" fill="#38BDF8" fontSize="14" fontWeight="700" fontFamily="Manrope, sans-serif">ORDER</text>
            <line x1="178" y1="88" x2="282" y2="88" stroke="#FACC15" strokeWidth="2" />
            <rect x="178" y="102" width="46" height="90" fill="rgba(37,99,235,0.25)" />
            <rect x="234" y="102" width="46" height="90" fill="rgba(56,189,248,0.18)" />
            <text x="178" y="220" fill="#FACC15" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">SWISS 1950s</text>

            {/* Luxury */}
            <rect x="308" y="20" width="132" height="220" rx="6" fill="#090D16" stroke="#D4AF37" strokeOpacity="0.4" />
            <text x="334" y="124" fill="#F8FAFC" fontSize="17" fontFamily="Playfair Display, serif">Atelier</text>
            <line x1="348" y1="138" x2="400" y2="138" stroke="#D4AF37" strokeWidth="1" />
            <text x="330" y="220" fill="#D4AF37" fontSize="10" fontFamily="JetBrains Mono, monospace">MODERN LUXURY</text>
          </svg>
        </div>
      );

    case 'print-bleed-cmyk':
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'إعداد الطباعة: الزيادة الطباعية والقص و300 DPI' : 'PRINT PREP · 3MM BLEED · TRIM · SAFE MARGIN'}</span>
            <span>CMYK · 300 DPI</span>
          </div>
          <svg viewBox="0 0 460 260" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'مخطط يوضح خطوط الزيادة الطباعية والقص وهامش الأمان' : 'Print production bleed, trim cut edge, and safe margin infographic'}>
            <rect width="460" height="260" rx="10" fill="#071226" />
            {/* Bleed */}
            <rect x="44" y="26" width="372" height="208" fill="#1E3A8A" stroke="#FB7185" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Trim */}
            <rect x="64" y="42" width="332" height="176" fill="#0B1933" stroke="#F8FAFC" strokeWidth="1.5" />
            {/* Safe Margin */}
            <rect x="86" y="60" width="288" height="140" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="114" y="120" fill="#F8FAFC" fontSize="16" fontWeight="700" fontFamily="Manrope, sans-serif">
              {isAr ? 'منطقة النصوص الآمنة' : 'Critical Text Safe Area'}
            </text>
            <text x="114" y="144" fill="#FACC15" fontSize="11" fontFamily="JetBrains Mono, monospace">300 DPI · CMYK · 3mm Bleed</text>
            <text x="52" y="20" fill="#FB7185" fontSize="10" fontFamily="JetBrains Mono, monospace">Bleed (+3mm)</text>
            <text x="200" y="38" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">Trim Cut Line</text>
            <text x="280" y="76" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace">Safe Zone</text>
          </svg>
        </div>
      );

    case 'social-safe-zones':
    default:
      return (
        <div className="rounded-xl border border-slate-700/80 bg-[#050D1E] p-5">
          <div className="mb-3 flex items-center justify-between text-[11px] font-mono-tabular text-sky-400">
            <span>{isAr ? 'مناطق الأمان في قصص ومنشورات التواصل' : 'SOCIAL STORY & CAROUSEL SAFE ZONES'}</span>
            <span>9:16 &amp; 1:1</span>
          </div>
          <svg viewBox="0 0 460 270" className="w-full [direction:ltr]" role="img" aria-label={isAr ? 'رسم يوضح مناطق الأمان العلوية والسفلية في تصميم القصص' : 'Social media vertical story safe zone infographic'}>
            <rect width="460" height="270" rx="10" fill="#071226" />
            {/* Phone Frame */}
            <rect x="140" y="16" width="180" height="238" rx="16" fill="#0B1933" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Top Unsafe UI Zone */}
            <rect x="148" y="24" width="164" height="36" rx="6" fill="rgba(244,63,94,0.22)" stroke="rgba(251,113,133,0.5)" strokeDasharray="3 3" />
            <text x="164" y="46" fill="#FDA4AF" fontSize="9" fontFamily="JetBrains Mono, monospace">Profile &amp; Bar (Unsafe)</text>
            {/* Safe Center */}
            <rect x="148" y="68" width="164" height="128" rx="6" fill="rgba(37,99,235,0.2)" stroke="#FACC15" strokeWidth="1.2" />
            <text x="164" y="114" fill="#F8FAFC" fontSize="15" fontWeight="700" fontFamily="Playfair Display, serif">
              {isAr ? 'منطقة الرسالة الآمنة' : 'Safe Story Zone'}
            </text>
            <rect x="164" y="130" width="90" height="26" rx="4" fill="#FACC15" />
            <text x="178" y="147" fill="#050D1E" fontSize="10" fontWeight="800" fontFamily="Manrope, sans-serif">Clear CTA</text>
            {/* Bottom Unsafe Reply Bar */}
            <rect x="148" y="204" width="164" height="42" rx="6" fill="rgba(244,63,94,0.22)" stroke="rgba(251,113,133,0.5)" strokeDasharray="3 3" />
            <text x="166" y="229" fill="#FDA4AF" fontSize="9" fontFamily="JetBrains Mono, monospace">Reply &amp; Icons (Unsafe)</text>
          </svg>
        </div>
      );
  }
};
