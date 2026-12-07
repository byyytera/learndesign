export type HarmonyMode =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'split-complementary'
  | 'monochromatic';

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface PaletteSwatch {
  role: 'dominant' | 'secondary' | 'accent' | 'surface' | 'ink';
  hex: string;
  sharePercent: number;
}

export function normalizeHex(hex: string): string {
  const cleaned = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return '#2563EB';
}

export function hexToRgb(hex: string): RGB {
  const norm = normalizeHex(hex).slice(1);
  return {
    r: parseInt(norm.slice(0, 2), 16),
    g: parseInt(norm.slice(2, 4), 16),
    b: parseInt(norm.slice(4, 6), 16),
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const toHex = (n: number) => clamp(n).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l: Math.round(l * 100) };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  if (max === rn) {
    h = (gn - bn) / d + (gn < bn ? 6 : 0);
  } else if (max === gn) {
    h = (bn - rn) / d + 2;
  } else {
    h = (rn - gn) / d + 4;
  }

  return {
    h: Math.round((h / 6) * 360) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hn = ((h % 360) + 360) % 360 / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  if (sn === 0) {
    const val = Math.round(ln * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const brighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((brighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function wcagGrade(ratio: number): 'AAA' | 'AA' | 'AA Large' | 'Fail' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}

export function pickReadableInk(backgroundHex: string): string {
  const onDark = contrastRatio(backgroundHex, '#F8FAFC');
  const onLight = contrastRatio(backgroundHex, '#050D1E');
  return onDark >= onLight ? '#F8FAFC' : '#050D1E';
}

export function generateHarmonySwatches(
  baseHex: string,
  mode: HarmonyMode
): PaletteSwatch[] {
  const baseHsl = rgbToHsl(hexToRgb(baseHex));

  let secondaryHsl: HSL;
  let accentHsl: HSL;

  switch (mode) {
    case 'complementary':
      secondaryHsl = { h: baseHsl.h, s: Math.max(18, baseHsl.s - 25), l: 16 };
      accentHsl = { h: (baseHsl.h + 180) % 360, s: Math.min(92, Math.max(70, baseHsl.s)), l: 56 };
      break;
    case 'analogous':
      secondaryHsl = { h: (baseHsl.h + 28) % 360, s: Math.max(30, baseHsl.s - 10), l: 38 };
      accentHsl = { h: (baseHsl.h + 332) % 360, s: Math.min(90, Math.max(65, baseHsl.s)), l: 58 };
      break;
    case 'triadic':
      secondaryHsl = { h: (baseHsl.h + 120) % 360, s: Math.max(35, baseHsl.s - 12), l: 36 };
      accentHsl = { h: (baseHsl.h + 240) % 360, s: Math.min(92, Math.max(68, baseHsl.s)), l: 58 };
      break;
    case 'split-complementary':
      secondaryHsl = { h: (baseHsl.h + 150) % 360, s: Math.max(40, baseHsl.s - 10), l: 42 };
      accentHsl = { h: (baseHsl.h + 210) % 360, s: Math.min(92, Math.max(68, baseHsl.s)), l: 56 };
      break;
    case 'monochromatic':
    default:
      secondaryHsl = { h: baseHsl.h, s: Math.max(15, baseHsl.s - 15), l: 24 };
      accentHsl = { h: baseHsl.h, s: Math.min(95, baseHsl.s + 10), l: 64 };
      break;
  }

  const dominantHex = hslToHex({ h: baseHsl.h, s: Math.min(35, baseHsl.s), l: 10 });
  const surfaceHex = hslToHex(secondaryHsl);
  const accentHex = hslToHex(accentHsl);
  const primaryHex = normalizeHex(baseHex);
  const inkHex = pickReadableInk(dominantHex);

  return [
    { role: 'dominant', hex: dominantHex, sharePercent: 60 },
    { role: 'surface', hex: surfaceHex, sharePercent: 20 },
    { role: 'secondary', hex: primaryHex, sharePercent: 10 },
    { role: 'accent', hex: accentHex, sharePercent: 10 },
    { role: 'ink', hex: inkHex, sharePercent: 0 },
  ];
}
