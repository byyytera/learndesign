export type ScaleRatioKey =
  | 'minor-second'
  | 'major-second'
  | 'minor-third'
  | 'major-third'
  | 'perfect-fourth'
  | 'golden-ratio';

export const SCALE_RATIOS: Record<ScaleRatioKey, { label: string; ratio: number }> = {
  'minor-second': { label: 'Minor Second (1.067)', ratio: 1.067 },
  'major-second': { label: 'Major Second (1.125)', ratio: 1.125 },
  'minor-third': { label: 'Minor Third (1.200)', ratio: 1.2 },
  'major-third': { label: 'Major Third (1.250)', ratio: 1.25 },
  'perfect-fourth': { label: 'Perfect Fourth (1.333)', ratio: 1.333 },
  'golden-ratio': { label: 'Golden Ratio (1.618)', ratio: 1.618 },
};

export interface TypeStep {
  token: 'caption' | 'body' | 'subhead' | 'title' | 'display';
  px: number;
  rem: number;
  lineHeight: number;
}

export function computeModularScale(
  basePx: number,
  ratioKey: ScaleRatioKey
): TypeStep[] {
  const safeBase = Math.max(12, Math.min(24, basePx));
  const r = SCALE_RATIOS[ratioKey].ratio;

  const steps: Array<{ token: TypeStep['token']; power: number; lh: number }> = [
    { token: 'caption', power: -1, lh: 1.45 },
    { token: 'body', power: 0, lh: 1.62 },
    { token: 'subhead', power: 1, lh: 1.38 },
    { token: 'title', power: 2, lh: 1.22 },
    { token: 'display', power: 3, lh: 1.08 },
  ];

  return steps.map(({ token, power, lh }) => {
    const px = Number((safeBase * Math.pow(r, power)).toFixed(1));
    return {
      token,
      px,
      rem: Number((px / 16).toFixed(3)),
      lineHeight: lh,
    };
  });
}

export function evaluateMeasureCharacters(ch: number): {
  status: 'too-narrow' | 'optimal' | 'too-wide';
  hintEn: string;
  hintAr: string;
} {
  if (ch < 45) {
    return {
      status: 'too-narrow',
      hintEn: 'Narrow measure increases eye fatigue from excessive line breaks.',
      hintAr: 'طول السطر قصير جداً مما يزيد من إجهاد العين لكثرة الانتقال بين الأسطر.',
    };
  }
  if (ch > 78) {
    return {
      status: 'too-wide',
      hintEn: 'Wide lines make it harder for the eye to track back to the next line.',
      hintAr: 'السطور العريضة تصعّب على العين تتبع بداية السطر التالي.',
    };
  }
  return {
    status: 'optimal',
    hintEn: 'Ideal editorial reading comfort (45–75 characters per line).',
    hintAr: 'طول سطر مثالي ومريح للقراءة التحريرية (45–75 حرفاً في السطر).',
  };
}
