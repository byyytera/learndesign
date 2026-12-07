import { BiText } from './i18n';

export type DictionaryCategory =
  | 'Typography'
  | 'Color'
  | 'Layout'
  | 'Branding'
  | 'Print & Digital';

export type DiagramType =
  | 'hierarchy-scale'
  | 'kerning-pair'
  | 'leading-gauge'
  | 'tracking-spread'
  | 'baseline-anatomy'
  | 'serif-vs-sans'
  | 'measure-line'
  | 'color-603010'
  | 'complementary-arc'
  | 'analogous-arc'
  | 'triadic-arc'
  | 'wcag-contrast'
  | 'value-tint-shade'
  | 'saturation-mute'
  | 'rgb-vs-cmyk'
  | 'swiss-grid'
  | 'rule-of-thirds'
  | 'golden-ratio'
  | 'negative-space'
  | 'alignment-axis'
  | 'proximity-group'
  | 'visual-balance'
  | 'whitespace-margin'
  | 'z-pattern'
  | 'f-pattern'
  | 'brand-clearspace'
  | 'logomark-vs-wordmark'
  | 'monogram-lockup'
  | 'brand-consistency'
  | 'packaging-dieline'
  | 'bezier-handles'
  | 'vector-vs-raster'
  | 'bleed-trim'
  | 'dpi-resolution'
  | 'gestalt-closure'
  | 'focal-anchor';

export interface DictionaryTerm {
  id: string;
  category: DictionaryCategory;
  term: BiText;
  definition: BiText;
  ruleOfThumb: BiText;
  diagramType: DiagramType;
}

export const DICTIONARY_TERMS: DictionaryTerm[] = [
  {
    id: 'visual-hierarchy',
    category: 'Layout',
    term: { en: 'Visual Hierarchy', ar: 'التسلسل البصري' },
    definition: {
      en: 'Arranging size, contrast, color, and position so the viewer reads Primary, Secondary, and Supporting elements in exact intended order.',
      ar: 'ترتيب الحجم والتباين واللون والموقع بحيث تقرأ العين العناصر الأساسية ثم الثانوية بالترتيب المقصود.',
    },
    ruleOfThumb: {
      en: 'Squint at your canvas: the single focal headline should still stand out clearly.',
      ar: 'انظر بتصميمك بنصف عين: يجب أن يظل العنصر الأهم واضحاً فوراً.',
    },
    diagramType: 'hierarchy-scale',
  },
  {
    id: 'kerning',
    category: 'Typography',
    term: { en: 'Kerning', ar: 'تقنين المسافات بين الحروف' },
    definition: {
      en: 'Optical adjustment of space between two specific adjacent characters (such as A and V) so letterforms feel evenly balanced.',
      ar: 'ضبط بصري للمسافة بين حرفين متجاورين تحديداً ليبدو التباعد متوازناً للعين.',
    },
    ruleOfThumb: {
      en: 'Always check optical kerning on large display headlines and logotypes.',
      ar: 'راجع المسافات البصرية دائماً في العناوين الكبيرة والشعارات.',
    },
    diagramType: 'kerning-pair',
  },
  {
    id: 'leading',
    category: 'Typography',
    term: { en: 'Leading (Line-Height)', ar: 'تباعد الأسطر (Leading)' },
    definition: {
      en: 'Vertical distance from one baseline to the next. Tight leading suits big display headlines; generous leading (1.5–1.7) keeps body paragraphs effortless.',
      ar: 'المسافة الرأسية بين خط قاعدة سطر والذي يليه. التباعد الضيق يناسب العناوين، والرحب يناسب الفقرات.',
    },
    ruleOfThumb: {
      en: 'Set body line-height to 1.5–1.65× and headline line-height to 1.05–1.2×.',
      ar: 'اضبط تباعد أسطر المتن بين 1.5 و1.65 والعناوين بين 1.05 و1.2.',
    },
    diagramType: 'leading-gauge',
  },
  {
    id: 'tracking',
    category: 'Typography',
    term: { en: 'Tracking (Letter-Spacing)', ar: 'تتبع الحروف (Tracking)' },
    definition: {
      en: 'Uniform adjustment of horizontal spacing across an entire word or block of text.',
      ar: 'تعديل موحّد للمسافة الأفقية بين جميع حروف كلمة أو كتلة نصية كاملة.',
    },
    ruleOfThumb: {
      en: 'Never add positive letter-spacing to connected Arabic script; use it lightly on small uppercase Latin labels.',
      ar: 'لا تضف تباعداً بين الحروف العربية المتصلة؛ استخدمه بحذر في العناوين الإنجليزية القصيرة فقط.',
    },
    diagramType: 'tracking-spread',
  },
  {
    id: 'baseline-anatomy',
    category: 'Typography',
    term: { en: 'Baseline & X-Height', ar: 'خط القاعدة وارتفاع الحرف' },
    definition: {
      en: 'The invisible line where letters rest (baseline) and the height of lowercase bodies (x-height), governing perceived legibility.',
      ar: 'الخط الوهمي الذي ترتكز عليه الحروف وارتفاع جسم الحرف الصغير، وهو أساس وضوح الخط.',
    },
    ruleOfThumb: {
      en: 'Pair fonts with compatible x-heights when mixing display and inline labels.',
      ar: 'اختر خطوطاً متقاربة في الارتفاع البصري عند مزجها في سطر واحد.',
    },
    diagramType: 'baseline-anatomy',
  },
  {
    id: 'serif-vs-sans',
    category: 'Typography',
    term: { en: 'Serif vs. Sans-Serif', ar: 'خطوط السيريف مقابل السان سيريف' },
    definition: {
      en: 'Serifs feature structural terminal strokes conveying editorial heritage; sans-serifs use clean geometric endings ideal for UI and clarity.',
      ar: 'تمتاز خطوط السيريف بزوائد طرفية تمنح طابعاً تحريرياً، بينما تتسم خطوط السان سيريف بالبساطة والوضوح.',
    },
    ruleOfThumb: {
      en: 'Pair an expressive serif display with a crisp geometric sans body.',
      ar: 'اجمع عنوان سيريف تعبيري مع متن سان سيريف هندسي نظيف.',
    },
    diagramType: 'serif-vs-sans',
  },
  {
    id: 'measure',
    category: 'Typography',
    term: { en: 'Line Measure', ar: 'طول السطر (Measure)' },
    definition: {
      en: 'The horizontal width of a text column measured in characters per line.',
      ar: 'العرض الأفقي لعمود النص مقاساً بعدد الأحرف في السطر الواحد.',
    },
    ruleOfThumb: {
      en: 'Keep prose columns between 45 and 75 characters (`max-w-[65ch]`).',
      ar: 'حافظ على طول السطر بين 45 و75 حرفاً لضمان راحة العين.',
    },
    diagramType: 'measure-line',
  },
  {
    id: 'color-60-30-10',
    category: 'Color',
    term: { en: '60-30-10 Rule', ar: 'قاعدة 60-30-10 اللونية' },
    definition: {
      en: 'Proportional color distribution: 60% calm dominant background, 30% structural surfaces, and 10% high-intent accent.',
      ar: 'توزيع نسبي للألوان: 60% خلفية هادئة سائدة، 30% سطوح بنيوية، و10% لون تركيز.',
    },
    ruleOfThumb: {
      en: 'If everything is accented, nothing feels important.',
      ar: 'إذا تلوّن كل شيء بلون الإبراز فقدَ الإبراز معناه.',
    },
    diagramType: 'color-603010',
  },
  {
    id: 'complementary',
    category: 'Color',
    term: { en: 'Complementary Harmony', ar: 'التوافق المكمل' },
    definition: {
      en: 'Two hues positioned 180° apart on the color wheel (such as deep cobalt blue and warm ochre yellow), producing vibrant contrast.',
      ar: 'لونان متقابلان بزاوية 180 درجة على عجلة الألوان (مثل الأزرق والأصفر الدافئ) لصنع تباين حيوي.',
    },
    ruleOfThumb: {
      en: 'Make one hue dominant and mute its saturation; use the opposite hue as a crisp accent.',
      ar: 'اجعل أحد اللونين سائداً هادئاً والآخر لمسة مركزة بنسبة صغيرة.',
    },
    diagramType: 'complementary-arc',
  },
  {
    id: 'analogous',
    category: 'Color',
    term: { en: 'Analogous Harmony', ar: 'التوافق المتجاور' },
    definition: {
      en: 'Three neighboring hues within ~60° on the color wheel that create serene, unified atmospheres.',
      ar: 'ثلاثة ألوان متجاورة على عجلة الألوان تمنح تصميماً هادئاً ومتناغماً.',
    },
    ruleOfThumb: {
      en: 'Ensure sufficient lightness difference between adjacent hues so text stays readable.',
      ar: 'اضمن فرق إضاءة واضحاً بين الدرجات المتجاورة للحفاظ على المقروئية.',
    },
    diagramType: 'analogous-arc',
  },
  {
    id: 'triadic',
    category: 'Color',
    term: { en: 'Triadic Harmony', ar: 'التوافق الثلاثي' },
    definition: {
      en: 'Three colors spaced evenly 120° around the color wheel for energetic yet balanced compositions.',
      ar: 'ثلاثة ألوان متباعدة بزاوية 120 درجة متساوية تمنح حيوية متوازنة.',
    },
    ruleOfThumb: {
      en: 'Let one color lead and soften the other two so the palette never clashes.',
      ar: 'امنح السيادة للون واحد وخفف تشبع اللونين الآخرين.',
    },
    diagramType: 'triadic-arc',
  },
  {
    id: 'wcag-contrast',
    category: 'Color',
    term: { en: 'WCAG Contrast Ratio', ar: 'نسبة التباين (WCAG)' },
    definition: {
      en: 'Relative luminance ratio between foreground text and background surface (AA requires 4.5:1 for normal text, 3:1 for large headings).',
      ar: 'نسبة السطوع النسبي بين النص والخلفية (المعيار يتطلب 4.5:1 للنص العادي و3:1 للعناوين الكبيرة).',
    },
    ruleOfThumb: {
      en: 'Never rely on color hue alone — verify numeric contrast before publishing.',
      ar: 'تحقق من نسبة التباين الرقمية دائماً قبل اعتماد أي لون للنصوص.',
    },
    diagramType: 'wcag-contrast',
  },
  {
    id: 'tint-shade-tone',
    category: 'Color',
    term: { en: 'Tint, Tone & Shade', ar: 'الدرجات الفاتحة والداكنة (Tint & Shade)' },
    definition: {
      en: 'Adding white produces a Tint, adding gray produces a Tone, and adding black deepens a Shade — building elevation depth from one hue.',
      ar: 'إضافة الأبيض تعطي Tint، والرمادي تعطي Tone، والأسود تعطي Shade لبناء عمق من لون واحد.',
    },
    ruleOfThumb: {
      en: 'Create surface hierarchy using subtle 6–10% lightness steps rather than new hues.',
      ar: 'اصنع تدرج البطاقات والخلفيات بتغييرات إضاءة طفيفة بدلاً من إضافة ألوان جديدة.',
    },
    diagramType: 'value-tint-shade',
  },
  {
    id: 'saturation',
    category: 'Color',
    term: { en: 'Chromatic Restraint', ar: 'انضباط التشبع اللوني' },
    definition: {
      en: 'Controlling color intensity (saturation) so neutral backgrounds stay calm (<15% saturation) while focal accents carry energy.',
      ar: 'ضبط شدة تشبع اللون بحيث تبقى الخلفيات هادئة ومريحة للعين مقابل لمسات مركزة.',
    },
    ruleOfThumb: {
      en: 'Over-saturated backgrounds fatigue the eye and drown out focal buttons.',
      ar: 'الخلفيات المشبعة بإفراط ترهق العين وتضعف بروز الأزرار.',
    },
    diagramType: 'saturation-mute',
  },
  {
    id: 'rgb-vs-cmyk',
    category: 'Print & Digital',
    term: { en: 'RGB vs. CMYK', ar: 'نظام RGB مقابل CMYK' },
    definition: {
      en: 'RGB is additive light for digital screens; CMYK is subtractive ink (Cyan, Magenta, Yellow, Key/Black) for physical printing.',
      ar: 'نظام RGB يعتمد على الضوء للشاشات، بينما CMYK يعتمد على الأحبار للطباعة الورقية.',
    },
    ruleOfThumb: {
      en: 'Neon electric blues in RGB cannot print identically in CMYK — convert and proof before print.',
      ar: 'الأزرق الكهربائي الساطع على الشاشة يبدو أهدأ عند الطباعة؛ راجع ملف CMYK قبل الطبع.',
    },
    diagramType: 'rgb-vs-cmyk',
  },
  {
    id: 'swiss-grid',
    category: 'Layout',
    term: { en: 'Modular / Swiss Grid', ar: 'الشبكة المعيارية السويسرية' },
    definition: {
      en: 'A structured matrix of columns, rows, and gutters that aligns headlines, images, and metadata cleanly across pages.',
      ar: 'مصفوفة منظمة من الأعمدة والصفوف والفواصل تحاذي العناوين والصور بدقة عبر الصفحات.',
    },
    ruleOfThumb: {
      en: 'Designers break the grid intentionally only after establishing it visibly.',
      ar: 'اكسر الشبكة بوعي بعد أن تؤسس حضورها بوضوح أولاً.',
    },
    diagramType: 'swiss-grid',
  },
  {
    id: 'rule-of-thirds',
    category: 'Layout',
    term: { en: 'Rule of Thirds', ar: 'قاعدة الأثلاث' },
    definition: {
      en: 'Dividing a canvas into a 3×3 matrix and placing focal subjects near the four intersection power points.',
      ar: 'تقسيم الإطار إلى شبكة 3×3 ووضع العنصر البؤري عند إحدى نقاط التقاطع الأربع.',
    },
    ruleOfThumb: {
      en: 'Off-center focal placement creates dynamic visual tension compared to static dead-center framing.',
      ar: 'التموضع عند نقاط الأثلاث يخلق ديناميكية بصرية أجمل من التوسيط الجامد.',
    },
    diagramType: 'rule-of-thirds',
  },
  {
    id: 'golden-ratio',
    category: 'Layout',
    term: { en: 'Golden Ratio (1 : 1.618)', ar: 'النسبة الذهبية (1 : 1.618)' },
    definition: {
      en: 'Classical geometric proportion used for harmonious typographic scales, split layouts, and natural visual flow.',
      ar: 'نسبة هندسية كلاسيكية تُستخدم لضبط تناسب الأحجام والتقسيمات وتدفق العين الطبيعي.',
    },
    ruleOfThumb: {
      en: 'Use 1.25×–1.618× steps for dramatic poster headlines vs body copy.',
      ar: 'استخدم مضاعفات متدرجة بين 1.25 و1.618 لبناء سلم عناوين متناسق.',
    },
    diagramType: 'golden-ratio',
  },
  {
    id: 'negative-space',
    category: 'Layout',
    term: { en: 'Negative Space', ar: 'المساحة السالبة' },
    definition: {
      en: 'Unoccupied breathing room around and between subjects that clarifies shape, elevates elegance, and shapes figure-ground contrast.',
      ar: 'الفراغ المحيط بالعناصر والذي يوضح أشكالها ويرفع فخامة التكوين ويبرز العلاقة بين الشكل والخلفية.',
    },
    ruleOfThumb: {
      en: 'Before adding another element, try removing one and widening the padding.',
      ar: 'قبل إضافة عنصر جديد، جرّب إزالة عنصر وتوسيع المساحة المحيطة.',
    },
    diagramType: 'negative-space',
  },
  {
    id: 'alignment',
    category: 'Layout',
    term: { en: 'Optical Alignment', ar: 'المحاذاة البصرية' },
    definition: {
      en: 'Connecting elements along shared invisible vertical or horizontal axes so nothing appears accidentally scattered.',
      ar: 'ربط العناصر على محاور أفقية أو رأسية مشتركة حتى لا تبدو متناثرة عشوائياً.',
    },
    ruleOfThumb: {
      en: 'Avoid mixing left, center, and right alignment inside the same tight card.',
      ar: 'تجنب خلط المحاذاة يميناً ووسطاً ويساراً داخل البطاقة الواحدة.',
    },
    diagramType: 'alignment-axis',
  },
  {
    id: 'proximity',
    category: 'Layout',
    term: { en: 'Law of Proximity', ar: 'قانون التقارب' },
    definition: {
      en: 'Related items placed close together are perceived as a single group; unrelated items require clear outer separation.',
      ar: 'العناصر المتقاربة مكانياً تدركها العين كمجموعة واحدة، بينما تحتاج المجموعات المختلفة لفصل أوضح.',
    },
    ruleOfThumb: {
      en: 'Outer section spacing must always exceed inner card spacing.',
      ar: 'تباعد الأقسام الخارجية يجب أن يكون أكبر من تباعد العناصر داخلها.',
    },
    diagramType: 'proximity-group',
  },
  {
    id: 'asymmetric-balance',
    category: 'Layout',
    term: { en: 'Asymmetric Balance', ar: 'التوازن غير المتماثل' },
    definition: {
      en: 'Balancing one heavy visual anchor (e.g., bold photo) on one side with structured typography and clean whitespace on the other.',
      ar: 'موازنة كتلة بصرية ثقيلة في جانب مع نصوص منظمة ومساحة فارغة في الجانب المقابل.',
    },
    ruleOfThumb: {
      en: 'Asymmetry feels modern and editorial when both sides carry equal visual weight.',
      ar: 'عدم التماثل يمنح طابعاً عصرياً حين يتعادل الثقل البصري بين الجانبين.',
    },
    diagramType: 'visual-balance',
  },
  {
    id: 'margin-rhythm',
    category: 'Layout',
    term: { en: 'Margin & Padding Math', ar: 'حساب الهوامش والحشو' },
    definition: {
      en: 'Consistent inner/outer spacing scale (e.g. 8px / 16px / 24px / 48px) where outer containers breathe more than nested elements.',
      ar: 'مقياس تباعد ثابت حيث تكون الهوامش الخارجية أوسع دائماً من المسافات الداخلية.',
    },
    ruleOfThumb: {
      en: 'Nested radius = Outer radius − Container padding.',
      ar: 'انحناء الزاوية الداخلية = انحناء الخارجية مطروحاً منه الحشو.',
    },
    diagramType: 'whitespace-margin',
  },
  {
    id: 'z-pattern',
    category: 'Layout',
    term: { en: 'Z-Pattern Scan Path', ar: 'مسار المسح البصري Z' },
    definition: {
      en: 'Natural eye movement across sparse landing heroes: Top-Left brand → Top-Right action → Diagonal focal center → Bottom CTA.',
      ar: 'حركة العين الطبيعية في الواجهات البسيطة: أعلى البداية ثم النهاية ثم القطر نحو زر الإجراء.',
    },
    ruleOfThumb: {
      en: 'Place your primary CTA along the terminal point of the reading path.',
      ar: 'ضع زر الإجراء الرئيسي في نقطة استقرار العين النهائية.',
    },
    diagramType: 'z-pattern',
  },
  {
    id: 'f-pattern',
    category: 'Layout',
    term: { en: 'F-Pattern Reading Flow', ar: 'نمط القراءة F' },
    definition: {
      en: 'Scan behavior on text-rich editorial pages: strong top horizontal scan followed by vertical scanning along left/start edges.',
      ar: 'سلوك مسح العين في المقالات: مسح أفقي علوي يتبعه مسح رأسي على امتداد بداية الأسطر.',
    },
    ruleOfThumb: {
      en: 'Front-load meaningful keywords at the start of headings and bullet points.',
      ar: 'ابدأ العناوين والنقاط بالكلمات الدالة الأهم.',
    },
    diagramType: 'f-pattern',
  },
  {
    id: 'brand-clearspace',
    category: 'Branding',
    term: { en: 'Logo Clearspace', ar: 'المساحة الآمنة للشعار' },
    definition: {
      en: 'A protected buffer zone around a logo measured from an internal unit (such as cap-height X) that no text or edge may invade.',
      ar: 'منطقة حماية محيطة بالشعار تقاس بوحدة من أجزائه لمنع اقتراب أي نص أو حافة منه.',
    },
    ruleOfThumb: {
      en: 'Give every mark at least 1× cap-height padding on all four sides.',
      ar: 'امنح الشعار مساحة أمان لا تقل عن ارتفاع عنصره الأساسي من الجهات الأربع.',
    },
    diagramType: 'brand-clearspace',
  },
  {
    id: 'logomark-wordmark',
    category: 'Branding',
    term: { en: 'Logomark vs. Wordmark', ar: 'الرمز مقابل الشعار النصي' },
    definition: {
      en: 'A logomark is a pure graphic symbol; a wordmark sets the brand name in bespoke typography; a lockup pairs both.',
      ar: 'الرمز هو علامة رسومية خالصة، والشعار النصي يعتمد على اسم العلامة مطبوعاً، والجمع بينهما يصنع القفل البصري.',
    },
    ruleOfThumb: {
      en: 'Ensure the symbol still works alone as a 32px favicon.',
      ar: 'تأكد من وضوح الرمز منفرداً بحجم أيقونة متصفح صغيرة.',
    },
    diagramType: 'logomark-vs-wordmark',
  },
  {
    id: 'monogram',
    category: 'Branding',
    term: { en: 'Monogram Construction', ar: 'بناء المونوغرام' },
    definition: {
      en: 'Interlocking two or three brand initials into a cohesive geometric emblem using shared stroke weights and angles.',
      ar: 'دمج حرفين أو ثلاثة من اسم العلامة في رمز هندسي موحد بسماكة وزوايا متناسقة.',
    },
    ruleOfThumb: {
      en: 'Keep stroke widths identical across interwoven letters.',
      ar: 'وحّد سماكة الخطوط بين الحروف المتداخلة ليبدو الرمز كقطعة واحدة.',
    },
    diagramType: 'monogram-lockup',
  },
  {
    id: 'brand-consistency',
    category: 'Branding',
    term: { en: 'Design Token Consistency', ar: 'اتساق رموز الهوية' },
    definition: {
      en: 'Using locked hex colors, radius scales, and font pairings consistently across print, social, and web interfaces.',
      ar: 'استخدام درجات ألوان محددة، زوايا ثابتة، وخطوط متفق عليها عبر المطبوعات والمنصات الرقمية.',
    },
    ruleOfThumb: {
      en: 'Consistency builds brand recognition faster than novelty.',
      ar: 'الاتساق يرسّخ العلامة التجارية أسرع من تغيير الأسلوب في كل منشور.',
    },
    diagramType: 'brand-consistency',
  },
  {
    id: 'packaging-dieline',
    category: 'Print & Digital',
    term: { en: 'Packaging Dieline & Fold', ar: 'مخطط قص وطيّ التغليف (Dieline)' },
    definition: {
      en: 'Flat technical template showing cut lines, fold creases, glue flaps, and front-facing label panels before box assembly.',
      ar: 'المخطط المسطح الذي يحدد خطوط القص والطيّ واللصق وواجهة العبوة قبل تجميعها.',
    },
    ruleOfThumb: {
      en: 'Keep critical brand typography away from fold creases by at least 4–6mm.',
      ar: 'أبعد النصوص الأساسية عن خطوط الطيّ بمسافة أمان واضحة.',
    },
    diagramType: 'packaging-dieline',
  },
  {
    id: 'bezier-curve',
    category: 'Print & Digital',
    term: { en: 'Bézier Anchor & Handles', ar: 'نقاط ومقابض منحنى بيزييه' },
    definition: {
      en: 'Mathematical control points and tangent handles that shape smooth, infinitely scalable vector curves.',
      ar: 'نقاط ارتكاز ومقابض مماسية تتحكم بانسيابية المنحنيات المتجهة بدقة لا نهائية.',
    },
    ruleOfThumb: {
      en: 'Fewer anchor points placed at curve extrema produce cleaner, smoother vector shapes.',
      ar: 'استخدام عدد أقل من نقاط الارتكاز عند القمم يمنح منحنيات أنظف وأكثر سلاسة.',
    },
    diagramType: 'bezier-handles',
  },
  {
    id: 'vector-vs-raster',
    category: 'Print & Digital',
    term: { en: 'Vector vs. Raster Graphics', ar: 'الرسوم المتجهة مقابل النقطية' },
    definition: {
      en: 'Vectors (SVG, AI) scale mathematically with zero blur; rasters (JPG, PNG) are pixel grids suited for photography.',
      ar: 'المتجهات تتكبر بلا حدود دون تشوش، بينما الصور النقطية تتكون من شبكة بكسلات وتناسب التصوير الفوتوغرافي.',
    },
    ruleOfThumb: {
      en: 'Always export logos and icons as SVG/vector, and photos as optimized WebP/JPG.',
      ar: 'صدّر الشعارات والأيقونات بصيغ متجهة، والصور الفوتوغرافية بصيغ نقطية مضغوطة.',
    },
    diagramType: 'vector-vs-raster',
  },
  {
    id: 'bleed-trim',
    category: 'Print & Digital',
    term: { en: 'Bleed, Trim & Safe Margin', ar: 'الزيادة الطباعية والقص والأمان' },
    definition: {
      en: 'Extending background artwork 3mm past the trim cut edge (bleed) so physical guillotine cuts never leave white paper slivers.',
      ar: 'تمديد خلفية التصميم 3 ملم خارج خط القص حتى لا تظهر حواف بيضاء غير مرغوبة بعد التقطيع.',
    },
    ruleOfThumb: {
      en: 'Extend backgrounds to the bleed line; keep text inside the inner safe margin.',
      ar: 'مدد الخلفية إلى خط الزيادة، وأبقِ النصوص داخل هامش الأمان.',
    },
    diagramType: 'bleed-trim',
  },
  {
    id: 'dpi-resolution',
    category: 'Print & Digital',
    term: { en: 'PPI / DPI Resolution', ar: 'دقة الطباعة والشاشة (DPI / PPI)' },
    definition: {
      en: 'Pixel density per inch: screens use 72–144+ PPI while sharp commercial print demands 300 DPI at final physical dimensions.',
      ar: 'كثافة النقاط في البوصة: الطباعة الاحترافية تتطلب 300 DPI عند المقاس الفعلي لضمان الحدة.',
    },
    ruleOfThumb: {
      en: 'Never upscale a small 72 PPI web thumbnail for a 300 DPI printed poster.',
      ar: 'لا تكبّر صورة ويب صغيرة للطباعة على بوستر كبير لأنها ستظهر مشوشة.',
    },
    diagramType: 'dpi-resolution',
  },
  {
    id: 'gestalt-closure',
    category: 'Branding',
    term: { en: 'Gestalt Closure', ar: 'مبدأ الإغلاق الإدراكي (غشتالت)' },
    definition: {
      en: 'The human brain completes incomplete geometric forms automatically, allowing clever minimal marks with fewer strokes.',
      ar: 'يكمل الدماغ البشري تلقائياً الأشكال الهندسية غير المكتملة، مما يسمح بابتكار شعارات ذكية بخطوط أقل.',
    },
    ruleOfThumb: {
      en: 'Test closure marks at small sizes to confirm the implied shape remains obvious.',
      ar: 'اختبر الشعارات المعتمدة على الإغلاق في أحجام صغيرة للتأكد من وضوح الفكرة.',
    },
    diagramType: 'gestalt-closure',
  },
  {
    id: 'focal-anchor',
    category: 'Layout',
    term: { en: 'Single Focal Anchor', ar: 'نقطة الارتكاز البؤرية الواحدة' },
    definition: {
      en: 'Ensuring every frame has one dominant entry point rather than rival banners or competing primary buttons.',
      ar: 'وجود عنصر بصري مهيمن واحد يدخل منه المشاهد قبل الانتقال لبقية التفاصيل.',
    },
    ruleOfThumb: {
      en: 'One primary CTA per viewport frame keeps decision-making calm and clear.',
      ar: 'زر إجراء رئيسي واحد في الإطار يمنح وضوحاً وهدوءاً في اتخاذ القرار.',
    },
    diagramType: 'focal-anchor',
  },
];
