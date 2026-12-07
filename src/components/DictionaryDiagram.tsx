import React from 'react';
import { DiagramType } from '../data/dictionaryData';

interface DictionaryDiagramProps {
  type: DiagramType;
}

export const DictionaryDiagram: React.FC<DictionaryDiagramProps> = ({ type }) => {
  switch (type) {
    case 'hierarchy-scale':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <text x="16" y="34" fill="#F8FAFC" fontSize="22" fontWeight="700" fontFamily="Playfair Display, serif">1. Primary</text>
          <text x="16" y="56" fill="#38BDF8" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">2. Secondary Subtitle</text>
          <text x="16" y="76" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">3. Supporting metadata · 12px</text>
          <circle cx="194" cy="28" r="6" fill="#FACC15" />
        </svg>
      );
    case 'kerning-pair':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <text x="24" y="64" fill="#F8FAFC" fontSize="42" fontWeight="700" fontFamily="Playfair Display, serif">AV</text>
          <path d="M53 20 V74 M60 20 V74" stroke="#FACC15" strokeWidth="1" strokeDasharray="3 2" />
          <text x="115" y="42" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">Optical gap</text>
          <text x="115" y="58" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace">-0.04em pair</text>
        </svg>
      );
    case 'leading-gauge':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <line x1="16" y1="30" x2="150" y2="30" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
          <line x1="16" y1="54" x2="150" y2="54" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
          <line x1="16" y1="78" x2="150" y2="78" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
          <text x="18" y="28" fill="#F8FAFC" fontSize="12" fontFamily="Manrope, sans-serif">Line 1 Baseline</text>
          <text x="18" y="52" fill="#F8FAFC" fontSize="12" fontFamily="Manrope, sans-serif">Line 2 Baseline</text>
          <text x="18" y="76" fill="#CBD5E1" fontSize="12" fontFamily="Manrope, sans-serif">Line 3 Baseline</text>
          <path d="M166 30 V54" stroke="#FACC15" strokeWidth="1.5" />
          <text x="174" y="45" fill="#FACC15" fontSize="10" fontFamily="JetBrains Mono, monospace">1.6×</text>
        </svg>
      );
    case 'tracking-spread':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <text x="18" y="38" fill="#CBD5E1" fontSize="13" letterSpacing="0" fontFamily="Manrope, sans-serif">DESIGN (0em)</text>
          <text x="18" y="70" fill="#38BDF8" fontSize="13" letterSpacing="4" fontFamily="Manrope, sans-serif">DESIGN (+0.2em)</text>
          <path d="M18 76 H172" stroke="#FACC15" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );
    case 'baseline-anatomy':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <line x1="16" y1="26" x2="204" y2="26" stroke="rgba(250,204,21,0.4)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="16" y1="44" x2="204" y2="44" stroke="rgba(56,189,248,0.5)" strokeWidth="1" />
          <line x1="16" y1="70" x2="204" y2="70" stroke="#F8FAFC" strokeOpacity="0.6" strokeWidth="1" />
          <text x="20" y="70" fill="#F8FAFC" fontSize="42" fontFamily="Playfair Display, serif">Agx</text>
          <text x="122" y="24" fill="#FACC15" fontSize="9" fontFamily="JetBrains Mono, monospace">Cap Height</text>
          <text x="122" y="42" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">x-Height</text>
          <text x="122" y="82" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Baseline</text>
        </svg>
      );
    case 'serif-vs-sans':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <text x="24" y="62" fill="#F8FAFC" fontSize="44" fontFamily="Playfair Display, serif">Aa</text>
          <text x="24" y="82" fill="#FACC15" fontSize="9" fontFamily="JetBrains Mono, monospace">SERIF</text>
          <line x1="110" y1="16" x2="110" y2="82" stroke="rgba(148,163,184,0.2)" />
          <text x="130" y="62" fill="#38BDF8" fontSize="42" fontWeight="700" fontFamily="Manrope, sans-serif">Aa</text>
          <text x="130" y="82" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">SANS</text>
        </svg>
      );
    case 'measure-line':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="24" y="20" width="128" height="44" rx="4" fill="#0F2142" stroke="#38BDF8" strokeOpacity="0.45" />
          <line x1="32" y1="34" x2="142" y2="34" stroke="#F8FAFC" strokeWidth="2.5" />
          <line x1="32" y1="44" x2="136" y2="44" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="32" y1="54" x2="112" y2="54" stroke="#94A3B8" strokeWidth="2.5" />
          <path d="M24 76 H152" stroke="#FACC15" strokeWidth="1.5" />
          <text x="58" y="88" fill="#FACC15" fontSize="9" fontFamily="JetBrains Mono, monospace">45–75ch ideal</text>
        </svg>
      );
    case 'color-603010':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="16" y="22" width="112" height="36" rx="4" fill="#0B1933" stroke="rgba(148,163,184,0.35)" />
          <rect x="132" y="22" width="54" height="36" rx="4" fill="#2563EB" />
          <rect x="190" y="22" width="16" height="36" rx="4" fill="#FACC15" />
          <text x="56" y="76" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">60%</text>
          <text x="148" y="76" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace">30%</text>
          <text x="187" y="76" fill="#FACC15" fontSize="10" fontFamily="JetBrains Mono, monospace">10%</text>
        </svg>
      );
    case 'complementary-arc':
    case 'analogous-arc':
    case 'triadic-arc': {
      const pts =
        type === 'complementary-arc'
          ? [
              { x: 64, y: 48, c: '#2563EB' },
              { x: 156, y: 48, c: '#FACC15' },
            ]
          : type === 'analogous-arc'
          ? [
              { x: 84, y: 24, c: '#0EA5E9' },
              { x: 110, y: 16, c: '#2563EB' },
              { x: 136, y: 24, c: '#6366F1' },
            ]
          : [
              { x: 110, y: 16, c: '#2563EB' },
              { x: 138, y: 66, c: '#FACC15' },
              { x: 82, y: 66, c: '#EC4899' },
            ];
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <circle cx="110" cy="48" r="32" stroke="rgba(148,163,184,0.28)" strokeWidth="6" fill="none" />
          {pts.length >= 2 && (
            <polygon
              points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
              stroke="#38BDF8"
              strokeWidth="1.2"
              fill="rgba(56,189,248,0.08)"
            />
          )}
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="7" fill={p.c} stroke="#050D1E" strokeWidth="2" />
          ))}
        </svg>
      );
    }
    case 'wcag-contrast':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="16" y="18" width="88" height="60" rx="6" fill="#0B1933" stroke="#38BDF8" strokeOpacity="0.4" />
          <text x="34" y="52" fill="#F8FAFC" fontSize="18" fontWeight="700" fontFamily="Manrope, sans-serif">Aa</text>
          <text x="26" y="68" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">14.2:1 AAA</text>
          <rect x="116" y="18" width="88" height="60" rx="6" fill="#1E3A8A" />
          <text x="134" y="52" fill="#60A5FA" fontSize="18" fontWeight="700" fontFamily="Manrope, sans-serif">Aa</text>
          <text x="126" y="68" fill="#FCA5A5" fontSize="9" fontFamily="JetBrains Mono, monospace">2.8:1 FAIL</text>
        </svg>
      );
    case 'value-tint-shade':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          {['#DBEAFE', '#93C5FD', '#3B82F6', '#1D4ED8', '#1E3A8A'].map((c, idx) => (
            <rect key={c} x={18 + idx * 38} y="22" width="32" height="44" rx="4" fill={c} />
          ))}
          <text x="18" y="82" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Tint ← Pure Hue → Shade</text>
        </svg>
      );
    case 'saturation-mute':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="20" y="22" width="84" height="42" rx="6" fill="#0F172A" stroke="rgba(148,163,184,0.3)" />
          <text x="34" y="47" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">Calm 12% Sat</text>
          <rect x="116" y="22" width="84" height="42" rx="6" fill="#2563EB" />
          <text x="130" y="47" fill="#F8FAFC" fontSize="10" fontFamily="JetBrains Mono, monospace">Focal 85% Sat</text>
          <text x="48" y="82" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Neutral base + accent pop</text>
        </svg>
      );
    case 'rgb-vs-cmyk':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <circle cx="52" cy="44" r="16" fill="#EF4444" fillOpacity="0.65" />
          <circle cx="72" cy="44" r="16" fill="#22C55E" fillOpacity="0.65" />
          <circle cx="62" cy="58" r="16" fill="#3B82F6" fillOpacity="0.65" />
          <text x="44" y="86" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">RGB Screen</text>
          <circle cx="144" cy="44" r="14" fill="#06B6D4" fillOpacity="0.7" />
          <circle cx="164" cy="44" r="14" fill="#EC4899" fillOpacity="0.7" />
          <circle cx="154" cy="58" r="14" fill="#FACC15" fillOpacity="0.7" />
          <text x="134" y="86" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">CMYK Print</text>
        </svg>
      );
    case 'swiss-grid':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          {[0, 1, 2, 3].map((col) => (
            <rect
              key={col}
              x={18 + col * 48}
              y="14"
              width="38"
              height="68"
              rx="2"
              fill="rgba(37,99,235,0.14)"
              stroke="rgba(56,189,248,0.35)"
            />
          ))}
          <rect x="18" y="14" width="134" height="22" rx="2" fill="rgba(250,204,21,0.22)" stroke="#FACC15" />
        </svg>
      );
    case 'rule-of-thirds':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="20" y="14" width="180" height="68" rx="4" stroke="rgba(148,163,184,0.3)" fill="#0B1933" />
          <line x1="80" y1="14" x2="80" y2="82" stroke="rgba(56,189,248,0.35)" />
          <line x1="140" y1="14" x2="140" y2="82" stroke="rgba(56,189,248,0.35)" />
          <line x1="20" y1="37" x2="200" y2="37" stroke="rgba(56,189,248,0.35)" />
          <line x1="20" y1="59" x2="200" y2="59" stroke="rgba(56,189,248,0.35)" />
          <circle cx="140" cy="37" r="6" fill="#FACC15" />
        </svg>
      );
    case 'golden-ratio':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="44" y="14" width="132" height="68" stroke="rgba(56,189,248,0.45)" fill="none" />
          <line x1="126" y1="14" x2="126" y2="82" stroke="rgba(56,189,248,0.35)" />
          <line x1="126" y1="48" x2="176" y2="48" stroke="rgba(56,189,248,0.35)" />
          <path d="M44 82 A 82 68 0 0 1 126 14 A 50 34 0 0 1 176 48 A 34 34 0 0 1 142 82" stroke="#FACC15" strokeWidth="1.8" fill="none" />
        </svg>
      );
    case 'negative-space':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="20" y="14" width="180" height="68" rx="4" fill="#0B1933" stroke="rgba(148,163,184,0.2)" />
          <circle cx="110" cy="48" r="14" fill="#FACC15" />
          <text x="64" y="76" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Breathing margin</text>
        </svg>
      );
    case 'alignment-axis':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <line x1="36" y1="14" x2="36" y2="82" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="36" y="20" width="120" height="12" rx="2" fill="#F8FAFC" />
          <rect x="36" y="40" width="90" height="10" rx="2" fill="#38BDF8" />
          <rect x="36" y="58" width="60" height="16" rx="3" fill="#2563EB" />
        </svg>
      );
    case 'proximity-group':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="20" y="20" width="76" height="56" rx="6" fill="#0F2142" stroke="rgba(56,189,248,0.35)" />
          <circle cx="42" cy="38" r="7" fill="#38BDF8" />
          <circle cx="62" cy="38" r="7" fill="#38BDF8" />
          <circle cx="42" cy="58" r="7" fill="#38BDF8" />
          <rect x="124" y="20" width="76" height="56" rx="6" fill="#0F2142" stroke="rgba(250,204,21,0.35)" />
          <circle cx="150" cy="38" r="7" fill="#FACC15" />
          <circle cx="170" cy="38" r="7" fill="#FACC15" />
        </svg>
      );
    case 'visual-balance':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="24" y="20" width="64" height="52" rx="4" fill="#2563EB" />
          <rect x="112" y="22" width="84" height="10" rx="2" fill="#F8FAFC" />
          <rect x="112" y="38" width="72" height="8" rx="2" fill="#94A3B8" />
          <rect x="112" y="52" width="46" height="16" rx="3" fill="#FACC15" />
          <line x1="20" y1="82" x2="200" y2="82" stroke="rgba(148,163,184,0.3)" />
        </svg>
      );
    case 'whitespace-margin':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="22" y="12" width="176" height="72" rx="10" fill="#0B1933" stroke="rgba(56,189,248,0.4)" />
          <rect x="38" y="26" width="144" height="44" rx="4" fill="#0F2142" stroke="rgba(250,204,21,0.45)" strokeDasharray="3 2" />
          <text x="64" y="52" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">Outer ≥ Inner</text>
        </svg>
      );
    case 'z-pattern':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <path d="M30 24 H188 L32 72 H188" stroke="#38BDF8" strokeWidth="2" fill="none" />
          <circle cx="30" cy="24" r="5" fill="#F8FAFC" />
          <circle cx="188" cy="24" r="5" fill="#38BDF8" />
          <circle cx="32" cy="72" r="5" fill="#38BDF8" />
          <circle cx="188" cy="72" r="6" fill="#FACC15" />
        </svg>
      );
    case 'f-pattern':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <path d="M36 22 H184 M36 22 V78 M36 48 H134" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <line x1="36" y1="66" x2="104" y2="66" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );
    case 'brand-clearspace':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="50" y="16" width="120" height="64" stroke="rgba(250,204,21,0.55)" strokeDasharray="4 3" fill="none" />
          <rect x="76" y="32" width="68" height="32" rx="4" fill="#2563EB" />
          <text x="90" y="52" fill="#F8FAFC" fontSize="12" fontWeight="700" fontFamily="Manrope, sans-serif">LOGO</text>
          <text x="54" y="28" fill="#FACC15" fontSize="9" fontFamily="JetBrains Mono, monospace">1× X</text>
        </svg>
      );
    case 'logomark-vs-wordmark':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <circle cx="48" cy="44" r="16" fill="#FACC15" />
          <polygon points="48,34 58,52 38,52" fill="#050D1E" />
          <text x="24" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Logomark</text>
          <text x="114" y="49" fill="#F8FAFC" fontSize="17" fontWeight="700" fontFamily="Playfair Display, serif">NEURON</text>
          <text x="122" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Wordmark</text>
        </svg>
      );
    case 'monogram-lockup':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="76" y="18" width="68" height="60" rx="8" fill="#0B1933" stroke="#38BDF8" strokeOpacity="0.4" />
          <path d="M94 60 L108 32 L122 60 M100 50 H116" stroke="#FACC15" strokeWidth="2.5" fill="none" />
          <circle cx="122" cy="48" r="12" stroke="#38BDF8" strokeWidth="2.5" fill="none" />
        </svg>
      );
    case 'brand-consistency':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="18" y="20" width="54" height="54" rx="4" fill="#0F2142" stroke="#38BDF8" strokeOpacity="0.4" />
          <rect x="83" y="20" width="54" height="54" rx="4" fill="#0F2142" stroke="#38BDF8" strokeOpacity="0.4" />
          <rect x="148" y="20" width="54" height="54" rx="4" fill="#0F2142" stroke="#38BDF8" strokeOpacity="0.4" />
          <circle cx="45" cy="42" r="8" fill="#FACC15" />
          <circle cx="110" cy="42" r="8" fill="#FACC15" />
          <circle cx="175" cy="42" r="8" fill="#FACC15" />
        </svg>
      );
    case 'packaging-dieline':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="44" y="24" width="42" height="48" stroke="#38BDF8" fill="none" />
          <rect x="86" y="24" width="48" height="48" stroke="#FACC15" strokeDasharray="3 2" fill="rgba(37,99,235,0.16)" />
          <rect x="134" y="24" width="42" height="48" stroke="#38BDF8" fill="none" />
          <rect x="86" y="10" width="48" height="14" stroke="#94A3B8" strokeDasharray="2 2" fill="none" />
        </svg>
      );
    case 'bezier-handles':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <path d="M36 70 C 70 16, 150 16, 184 70" stroke="#38BDF8" strokeWidth="2.5" fill="none" />
          <line x1="36" y1="70" x2="72" y2="20" stroke="#FACC15" strokeWidth="1.2" />
          <line x1="184" y1="70" x2="148" y2="20" stroke="#FACC15" strokeWidth="1.2" />
          <rect x="32" y="66" width="8" height="8" fill="#FACC15" />
          <rect x="180" y="66" width="8" height="8" fill="#FACC15" />
          <circle cx="72" cy="20" r="4" fill="#050D1E" stroke="#FACC15" strokeWidth="1.5" />
          <circle cx="148" cy="20" r="4" fill="#050D1E" stroke="#FACC15" strokeWidth="1.5" />
        </svg>
      );
    case 'vector-vs-raster':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <circle cx="56" cy="44" r="22" stroke="#38BDF8" strokeWidth="2.5" fill="none" />
          <text x="34" y="84" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">SVG Crisp</text>
          <g fill="#FACC15">
            <rect x="140" y="26" width="10" height="10" />
            <rect x="150" y="26" width="10" height="10" opacity="0.6" />
            <rect x="130" y="36" width="10" height="10" opacity="0.7" />
            <rect x="160" y="36" width="10" height="10" />
            <rect x="140" y="46" width="10" height="10" opacity="0.5" />
            <rect x="150" y="46" width="10" height="10" />
          </g>
          <text x="128" y="84" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Pixel Grid</text>
        </svg>
      );
    case 'bleed-trim':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <rect x="26" y="14" width="168" height="68" stroke="#EF4444" strokeDasharray="3 2" fill="none" />
          <rect x="34" y="20" width="152" height="56" stroke="#F8FAFC" fill="#0F2142" />
          <rect x="44" y="28" width="132" height="40" stroke="#38BDF8" strokeDasharray="3 2" fill="none" />
          <text x="72" y="51" fill="#FACC15" fontSize="9" fontFamily="JetBrains Mono, monospace">Safe · Trim · Bleed</text>
        </svg>
      );
    case 'dpi-resolution':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <text x="26" y="46" fill="#38BDF8" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono, monospace">72 PPI</text>
          <text x="28" y="66" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Screens</text>
          <line x1="110" y1="18" x2="110" y2="78" stroke="rgba(148,163,184,0.25)" />
          <text x="128" y="46" fill="#FACC15" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono, monospace">300 DPI</text>
          <text x="132" y="66" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Print Sharp</text>
        </svg>
      );
    case 'gestalt-closure':
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <circle cx="82" cy="48" r="18" fill="#2563EB" />
          <circle cx="138" cy="48" r="18" fill="#2563EB" />
          <circle cx="110" cy="24" r="18" fill="#2563EB" />
          <polygon points="110,32 126,58 94,58" fill="#071226" />
          <text x="64" y="84" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Implied Triangle</text>
        </svg>
      );
    case 'focal-anchor':
    default:
      return (
        <svg viewBox="0 0 220 96" className="h-24 w-full" aria-hidden="true">
          <rect width="220" height="96" rx="8" fill="#071226" />
          <circle cx="72" cy="48" r="18" fill="#FACC15" />
          <rect x="108" y="34" width="84" height="8" rx="2" fill="#F8FAFC" />
          <rect x="108" y="48" width="64" height="6" rx="2" fill="#94A3B8" />
          <rect x="108" y="62" width="42" height="10" rx="2" fill="#2563EB" />
        </svg>
      );
  }
};
