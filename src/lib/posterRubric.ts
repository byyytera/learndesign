import { contrastRatio } from './colorMath';

export interface PosterRubricInput {
  headlineScale: number;
  subtitleScale: number;
  outerPaddingPx: number;
  alignment: 'left' | 'center';
  bgHex: string;
  inkHex: string;
  accentHex: string;
  focalAnchorSize: number;
}

export interface PosterRubricResult {
  total: number;
  criteria: {
    hierarchy: number;
    margins: number;
    alignment: number;
    contrast: number;
    balance: number;
  };
  positivesEn: string[];
  positivesAr: string[];
  improvementsEn: string[];
  improvementsAr: string[];
}

export function evaluatePosterRubric(input: PosterRubricInput): PosterRubricResult {
  const positivesEn: string[] = [];
  const positivesAr: string[] = [];
  const improvementsEn: string[] = [];
  const improvementsAr: string[] = [];

  // 1. Visual Hierarchy (0-25)
  const scaleRatio = input.headlineScale / Math.max(12, input.subtitleScale);
  let hierarchy = 10;
  if (scaleRatio >= 2.6) {
    hierarchy = 25;
    positivesEn.push(`Strong ${scaleRatio.toFixed(1)}× display-to-subtitle scale jump anchors reading order.`);
    positivesAr.push(`فارق حجم قوي (${scaleRatio.toFixed(1)}×) يفرض تسلسل قراءة واضحاً فوراً.`);
  } else if (scaleRatio >= 1.9) {
    hierarchy = 18;
    improvementsEn.push('Push headline scale slightly higher for dramatic 2.6×+ poster presence.');
    improvementsAr.push('كبّر العنوان الرئيسي قليلاً لتحقيق فارق 2.6× فأكثر على البوستر.');
  } else {
    hierarchy = 10;
    improvementsEn.push('Headline is too close in size to supporting copy—increase scale separation.');
    improvementsAr.push('حجم العنوان قريب جداً من النص الداعم — وسّع الفارق الحجمي.');
  }

  // 2. Margins & Breathing Room (0-20)
  let margins = 10;
  if (input.outerPaddingPx >= 28) {
    margins = 20;
    positivesEn.push(`Generous ${input.outerPaddingPx}px perimeter padding frames the artwork calmly.`);
    positivesAr.push(`هوامش خارجية رحبة (${input.outerPaddingPx}px) تمنح التكوين راحة واتزاناً.`);
  } else if (input.outerPaddingPx >= 20) {
    margins = 14;
    improvementsEn.push('Increase outer padding to 28px+ so typography breathes away from edges.');
    improvementsAr.push('ارفع الحشو الخارجي إلى 28px فأكثر لتتنفس النصوص بعيداً عن الحواف.');
  } else {
    margins = 7;
    improvementsEn.push('Outer margins are cramped (<20px)—text feels trapped against poster edges.');
    improvementsAr.push('الهوامش ضيقة جداً (<20px) مما يخنق عناصر البوستر.');
  }

  // 3. Alignment Discipline (0-20)
  const alignment = input.alignment === 'left' ? 20 : 15;
  if (input.alignment === 'left') {
    positivesEn.push('Shared start-edge alignment locks header, focal zone, and footer onto one clean rail.');
    positivesAr.push('المحاذاة المشتركة لبداية السطر توحد العنوان والبيانات على محور نظيف.');
  } else {
    improvementsEn.push('Left/start-edge alignment usually reads faster than centered multi-line poster blocks.');
    improvementsAr.push('محاذاة بداية السطر تقرأ عادة أسرع من توسيط الأسطر المتعددة.');
  }

  // 4. Contrast & Readability (0-20)
  const textContrast = contrastRatio(input.inkHex, input.bgHex);
  const accentContrast = contrastRatio(input.accentHex, input.bgHex);
  let contrast = 8;
  if (textContrast >= 7 && accentContrast >= 3.5) {
    contrast = 20;
    positivesEn.push(`Crisp ${textContrast}:1 text contrast (AAA) with high-clarity accent.`);
    positivesAr.push(`تباين نص ممتاز (${textContrast}:1 · AAA) مع لون إبراز شديد الوضوح.`);
  } else if (textContrast >= 4.5) {
    contrast = 15;
    improvementsEn.push('Increase contrast on the focal accent against the canvas background.');
    improvementsAr.push('عزّز تباين العنصر البؤري أمام خلفية البوستر.');
  } else {
    improvementsEn.push('Text contrast is below WCAG AA (4.5:1)—choose higher lightness separation.');
    improvementsAr.push('تباين النص أقل من 4.5:1 — اختر فارق سطوع أوضح.');
  }

  // 5. Geometric Balance (0-15)
  let balance = 8;
  if (input.focalAnchorSize >= 64 && input.focalAnchorSize <= 120) {
    balance = 15;
    positivesEn.push('Focal anchor proportions balance typographic weight without crowding.');
    positivesAr.push('حجم العنصر البؤري يوازن ثقل العنوان دون ازدحام.');
  } else {
    balance = 10;
    improvementsEn.push('Tune focal geometric anchor between 64px and 120px for balanced weight.');
    improvementsAr.push('اضبط حجم العنصر البؤري بين 64px و120px لتوازن بصري أفضل.');
  }

  const total = hierarchy + margins + alignment + contrast + balance;

  return {
    total,
    criteria: { hierarchy, margins, alignment, contrast, balance },
    positivesEn,
    positivesAr,
    improvementsEn,
    improvementsAr,
  };
}
