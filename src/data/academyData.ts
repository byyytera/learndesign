import { BiText } from './i18n';
import { InfographicType } from '../components/AcademyInfographic';
import { LessonLabType } from '../components/LessonInteractiveLab';

export interface SpecimenAnnotation {
  id: number;
  xPercent: number;
  yPercent: number;
  title: BiText;
  detail: BiText;
}

export interface AcademyLesson {
  id: string;
  trackId: string;
  orderLabel: string;
  title: BiText;
  summary: BiText;
  durationMin: number;
  xpReward: number;
  image?: string;
  imageAlt?: BiText;
  aspectClass?: 'aspect-[3/4]' | 'aspect-[4/3]';
  infographicType?: InfographicType;
  interactiveLabType: LessonLabType;
  interactiveLabPrompt: BiText;
  corePrinciple: BiText;
  whatToNotice: BiText[];
  annotations: SpecimenAnnotation[];
  goodVsBad: {
    flawedTitle: BiText;
    flawedNote: BiText;
    refinedTitle: BiText;
    refinedNote: BiText;
  };
  canvaTip: {
    title: BiText;
    description: BiText;
    templateCategory: string;
    canvaUrl: string;
  };
  quiz: {
    question: BiText;
    options: BiText[];
    correctIndex: number;
    explanation: BiText;
  };
}

export interface AcademyTrack {
  id: string;
  number: string;
  title: BiText;
  subtitle: BiText;
  lessonCountLabel: BiText;
  accentHex: string;
}

export const ACADEMY_TRACKS: AcademyTrack[] = [
  {
    id: 'hierarchy',
    number: '01',
    title: { en: 'Visual Hierarchy & Focal Flow', ar: 'التسلسل البصري وتدفق الانتباه' },
    subtitle: {
      en: 'Guide the viewer eye in milliseconds using scale, contrast, balance, and spatial grouping.',
      ar: 'توجيه عين المشاهد خلال أجزاء من الثانية عبر الحجم والتباين والتوازن والتجميع المكاني.',
    },
    lessonCountLabel: { en: 'Module 01 · 3 Visual Lessons', ar: 'الوحدة 01 · 3 دروس تطبيقية' },
    accentHex: '#38BDF8',
  },
  {
    id: 'typography',
    number: '02',
    title: { en: 'Typography & Bilingual Pairing', ar: 'الطباعة وتنسيق الخطوط الثنائية' },
    subtitle: {
      en: 'Expressive serif vs geometric sans, kerning & leading anatomy, and Arabic-Latin harmony.',
      ar: 'التباين بين الخطوط الكلاسيكية والهندسية، تشريح الحرف، وتناغم العربية واللاتينية.',
    },
    lessonCountLabel: { en: 'Module 02 · 3 Visual Lessons', ar: 'الوحدة 02 · 3 دروس تطبيقية' },
    accentHex: '#FACC15',
  },
  {
    id: 'color',
    number: '03',
    title: { en: 'Color Systems & 60-30-10 Discipline', ar: 'أنظمة الألوان وقاعدة 60-30-10' },
    subtitle: {
      en: 'Color wheel geometry, accessible WCAG contrast, temperature depth, and restrained focal accents.',
      ar: 'هندسة عجلة الألوان، التباين المقروء WCAG، حرارة الألوان، وتوزيع النسب.',
    },
    lessonCountLabel: { en: 'Module 03 · 3 Visual Lessons', ar: 'الوحدة 03 · 3 دروس تطبيقية' },
    accentHex: '#2563EB',
  },
  {
    id: 'layout',
    number: '04',
    title: { en: 'Editorial Grids, Proximity & Whitespace', ar: 'الشبكات التحريرية والتقارب والمساحة البيضاء' },
    subtitle: {
      en: 'Swiss modular columns, outer margin discipline, and proximity math that keeps layouts calm.',
      ar: 'الأعمدة السويسرية المنظمة، انضباط الهوامش الخارجية، وقوانين التقارب والمحاذاة.',
    },
    lessonCountLabel: { en: 'Module 04 · 3 Visual Lessons', ar: 'الوحدة 04 · 3 دروس تطبيقية' },
    accentHex: '#38BDF8',
  },
  {
    id: 'branding',
    number: '05',
    title: { en: 'Brand Identity, Gestalt & Print Craft', ar: 'الهوية البصرية ومبادئ جشطالت والطباعة' },
    subtitle: {
      en: 'Unify marks, Gestalt perception, packaging systems, and 3mm print bleed production specs.',
      ar: 'توحيد الشعار والهوية، مبادئ الإدراك البصري جشطالت، وتجهيز ملفات الطباعة الاحترافية.',
    },
    lessonCountLabel: { en: 'Module 05 · 3 Visual Lessons', ar: 'الوحدة 05 · 3 دروس تطبيقية' },
    accentHex: '#FACC15',
  },
  {
    id: 'social',
    number: '06',
    title: { en: 'Social Campaigns, Safe Zones & Styles', ar: 'الحملات الرقمية ومناطق الأمان والمدارس' },
    subtitle: {
      en: 'Multi-format digital campaigns, 9:16 social safe margins, and iconic visual directions.',
      ar: 'تكييف الحملات الرقمية عبر المقاسات، مناطق الأمان في القصص، ومدارس التصميم الكبرى.',
    },
    lessonCountLabel: { en: 'Module 06 · 3 Visual Lessons', ar: 'الوحدة 06 · 3 دروس تطبيقية' },
    accentHex: '#2563EB',
  },
];

export const ACADEMY_LESSONS: AcademyLesson[] = [
  // ==========================================
  // TRACK 01: VISUAL HIERARCHY & FOCAL FLOW
  // ==========================================
  {
    id: 'hierarchy-poster-1',
    trackId: 'hierarchy',
    orderLabel: '01.1',
    title: {
      en: 'Deconstructing Poster Visual Hierarchy',
      ar: 'تفكيك التسلسل البصري في البوستر',
    },
    summary: {
      en: 'Examine how a Swiss Bauhaus poster forces a clear 1-2-3-4 reading order from headline to event details.',
      ar: 'اكتشف كيف يفرض البوستر السويسري مسار قراءة واضحاً من العنوان الرئيسي حتى التفاصيل.',
    },
    durationMin: 6,
    xpReward: 40,
    image: '/src/assets/images/poster_bauhaus_hierarchy_1796679510903.jpg',
    imageAlt: {
      en: 'Swiss Bauhaus exhibition poster on dark slate with bold typography, cobalt blue geometry, and warm yellow circle focal anchor',
      ar: 'بوستر معرض سويسري بتصميم باوهاوس يظهر العنوان الكبير والأشكال الهندسية الزرقاء والدائرة الصفراء',
    },
    aspectClass: 'aspect-[3/4]',
    interactiveLabType: 'hierarchy-tuner',
    interactiveLabPrompt: {
      en: 'Push the display headline above 32px and align it to the start axis until the hierarchy signal turns green.',
      ar: 'ارفع حجم العنوان الرئيسي فوق 32px وحوّل المحاذاة إلى بداية السطر لتلاحظ تشكل الأولوية الفورية.',
    },
    corePrinciple: {
      en: 'Hierarchy fails when every element shouts at the same volume. Notice how this poster separates Primary Display Type, Focal Geometry (single yellow circle anchor), Secondary Two-Column Schedule, and Quiet Legal Metadata.',
      ar: 'يفشل التسلسل البصري عندما تصرخ كل العناصر بنفس الحجم. لاحظ هنا الفصل الواضح بين العنوان الرئيسي المهيمن، النقطة البؤرية الصفراء، شبكة المعلومات الثنائية، والتفاصيل الثانوية في الأسفل.',
    },
    whatToNotice: [
      {
        en: 'The headline occupies the full upper width with tight leading, establishing instant entry.',
        ar: 'يشغل العنوان الرئيسي العرض العلوي بالكامل بتباعد أسطر محكم ليضمن دخول العين فوراً.',
      },
      {
        en: 'A single restrained yellow circle pulls attention toward the central diagonal grid lines.',
        ar: 'تعمل الدائرة الصفراء الوحيدة كنقطة ارتكاز توجه النظر نحو خطوط الشبكة القطرية.',
      },
      {
        en: 'Event dates and curator credits are grouped into two crisp aligned columns below the artwork.',
        ar: 'تُجمع تواريخ المعرض وأسماء المشاركين في عمودين محاذيين بدقة أسفل التكوين.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 48,
        yPercent: 21,
        title: { en: '1. Dominant Headline Anchor', ar: '1. مرساة العنوان المهيمن' },
        detail: {
          en: 'Heavy grotesque capitals establish Level 1 priority within 0.3 seconds of viewing.',
          ar: 'الخط العريض بالحجم الأكبر يحدد الأولوية الأولى خلال أجزاء من الثانية.',
        },
      },
      {
        id: 2,
        xPercent: 64,
        yPercent: 46,
        title: { en: '2. Single Chromatic Focal Point', ar: '2. نقطة التركيز اللونية الوحيدة' },
        detail: {
          en: 'Warm yellow against deep navy & cobalt creates a high-contrast visual magnet without clutter.',
          ar: 'الأصفر الدافئ أمام الأزرق الداكن يخلق جذباً بصرياً عالياً دون فوضى.',
        },
      },
      {
        id: 3,
        xPercent: 38,
        yPercent: 72,
        title: { en: '3. Structured Two-Column Details', ar: '3. تفاصيل منظمة في عمودين' },
        detail: {
          en: 'Equal baselines and clear weight contrast (Bold venue vs Regular hours) make scanning effortless.',
          ar: 'خطوط القاعدة المتوازنة وتباين السماكة يسهّلان مسح المواعيد والمكان.',
        },
      },
      {
        id: 4,
        xPercent: 45,
        yPercent: 83,
        title: { en: '4. Quiet Baseline Footer', ar: '4. حاشية هادئة في الأسفل' },
        detail: {
          en: 'URL and museum strip sit at the lowest typographic scale so they never compete with the title.',
          ar: 'الرابط ومعلومات المتحف بأصغر حجم واضح حتى لا ينافسا العنوان.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Common Mistake: Competing Headlines', ar: 'خطأ شائع: عناوين متنافسة' },
      flawedNote: {
        en: 'Setting the title, date, venue, and speaker list at similar font sizes with centered alignment forces the reader to read every line sequentially.',
        ar: 'تساوي أحجام العنوان والتاريخ والمكان يجبر القارئ على قراءة كل سطر للبحث عن الأهم.',
      },
      refinedTitle: { en: 'Studio Practice: 3× Scale Jumps', ar: 'ممارسة الاستوديو: قفزات حجم 3×' },
      refinedNote: {
        en: 'Separate Display, Subhead, and Detail tiers by clear scale jumps (e.g. 64px / 22px / 13px) and align details to a clean shared left axis.',
        ar: 'افصل بين العنوان والعنوان الفرعي والتفاصيل بفوارق حجم جريئة مع محاذاة عمودية نظيفة.',
      },
    },
    canvaTip: {
      title: { en: 'Applying This in Canva Poster Grids', ar: 'تطبيق المبدأ في قوالب بوسترات Canva' },
      description: {
        en: 'When starting from a Canva Event Poster template, enable Rulers & Guides (Shift+R), lock a 2-column bottom grid for metadata, and remove extra decorative stickers that dilute the single focal anchor.',
        ar: 'عند استخدام قوالب البوسترات في Canva، فعّل المساطر والأدلة، وثبّت عمودين للمعلومات في الأسفل، واحذف الزخارف الإضافية التي تشتت نقطة التركيز.',
      },
      templateCategory: 'Canva Design School · Poster Hierarchy',
      canvaUrl: 'https://www.canva.com/learn/design/',
    },
    quiz: {
      question: {
        en: 'Why does the single warm yellow circle work so effectively in this poster?',
        ar: 'لماذا تنجح الدائرة الصفراء الوحيدة بهذه القوة في هذا البوستر؟',
      },
      options: [
        {
          en: 'Because it is isolated against cool midnight and cobalt tones, forming one unmistakable focal anchor.',
          ar: 'لأنها معزولة أمام درجات الأزرق الباردة، مما يصنع نقطة تركيز واحدة لا لبس فيها.',
        },
        {
          en: 'Because posters should always put a bright yellow shape in the exact dead center.',
          ar: 'لأن كل بوستر يجب أن يضع دائرة صفراء في المنتصف تماماً.',
        },
        {
          en: 'Because it hides the alignment grid lines behind it.',
          ar: 'لأنها تخفي خطوط الشبكة الهندسية خلفها.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Restrained accent colors (10% budget) gain power from scarcity. One yellow geometric shape against 90% navy/cobalt/cream creates instant contrast.',
        ar: 'قوة اللون المميّز تأتي من ندرته (حصة 10%). شكل واحد دافئ أمام 90% درجات باردة يخلق تبايناً فورياً.',
      },
    },
  },
  {
    id: 'hierarchy-tiers-2',
    trackId: 'hierarchy',
    orderLabel: '01.2',
    title: {
      en: 'Three-Tier Scale Architecture & Reading Order',
      ar: 'هندسة المستويات الثلاثة وترتيب القراءة',
    },
    summary: {
      en: 'Visualize why separating Tier 1 Display, Tier 2 Context, and Tier 3 Metadata makes every poster scannable in 0.5s.',
      ar: 'شاهد في الإنفوجرافيك كيف يختصر الفصل الواضح بين العنوان والسياق والتفاصيل زمن فهم التصميم.',
    },
    durationMin: 5,
    xpReward: 40,
    infographicType: 'hierarchy-pyramid',
    interactiveLabType: 'hierarchy-tuner',
    interactiveLabPrompt: {
      en: 'Test small (18px) vs bold (38px+) headline sizing and observe how reading priority snaps into focus.',
      ar: 'قارن بين عنوان صغير (18px) وعنوان كبير (38px+) ولاحظ متى يصبح المسار البصري فورياً.',
    },
    corePrinciple: {
      en: 'A reader should never ask "where do I start?" Grouping content into three distinct typographic weights and scales guides eyes naturally from the promise (Tier 1) to context (Tier 2) and action (Tier 3).',
      ar: 'يجب ألا يسأل المشاهد "من أين أبدأ؟". تقسيم المحتوى إلى 3 مستويات واضحة بالحجم والوزن يقود العين تلقائياً من الفكرة إلى السياق ثم الإجراء.',
    },
    whatToNotice: [
      {
        en: 'Tier 1 uses a bold 3× jump over body metadata so attention locks instantaneously.',
        ar: 'يحقق المستوى الأول قفزة حجم بمقدار 3 أضعاف عن النصوص الصغيرة لضمان جذب النظر فوراً.',
      },
      {
        en: 'Tier 2 bridges curiosity without matching the headline weight.',
        ar: 'يعمل المستوى الثاني كجسر سياقي واضح دون أن ينافس العنوان الرئيسي.',
      },
      {
        en: 'Tier 3 pairs quiet date/venue typography with one clear yellow primary CTA.',
        ar: 'يجمع المستوى الثالث البيانات اللوجستية الهادئة مع زر إجراء واحد بارز.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 25,
        yPercent: 20,
        title: { en: '1. Entry Hook (Tier 1)', ar: '1. خطاف الدخول (المستوى 1)' },
        detail: {
          en: '48–64px display title commands attention first before any body detail is read.',
          ar: 'العنوان الكبير يفرض حضوره قبل قراءة أي سطر تفصيلي آخر.',
        },
      },
      {
        id: 2,
        xPercent: 45,
        yPercent: 48,
        title: { en: '2. Context Bridge (Tier 2)', ar: '2. جسر السياق (المستوى 2)' },
        detail: {
          en: 'Medium-weight subtitle translates interest into understanding in one short line.',
          ar: 'العنوان الفرعي يوضح فائدة الإعلان في سطر قصير ومركز.',
        },
      },
      {
        id: 3,
        xPercent: 75,
        yPercent: 80,
        title: { en: '3. Action Termination (Tier 3)', ar: '3. نقطة الإجراء (المستوى 3)' },
        detail: {
          en: 'Once details are verified, one vivid CTA completes the visual journey.',
          ar: 'بعد الاطلاع على التوقيت والمكان، يغلق زر الإجراء المسار البصري بنجاح.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Flat 1.1× Step Sizes', ar: 'تدرجات مسطحة متقاربة' },
      flawedNote: {
        en: 'Using 22px, 19px, and 16px across three sections blurs hierarchy tiers together.',
        ar: 'استخدام 22px و19px و16px يدمج المستويات الثلاثة في كتلة رمادية متشابهة.',
      },
      refinedTitle: { en: 'Intentional 3× Ratios', ar: 'نسب واضحة 3× فأكثر' },
      refinedNote: {
        en: 'Keep Tier 1 ≥ 2.5× larger than Tier 3 metadata, and reserve bright accent color strictly for Tier 1 tags or Tier 3 CTA.',
        ar: 'اجعل العنوان الرئيسي أكبر بـ 2.5× على الأقل من التفاصيل واحصر اللون المميّز في نقطة واحدة.',
      },
    },
    canvaTip: {
      title: { en: 'Check Hierarchy Using the "Squint Test"', ar: 'اختبار التضبيب السريع في Canva' },
      description: {
        en: 'Zoom out your Canva canvas to 25% or squint slightly—only one headline and one focal element should clearly stand out first.',
        ar: 'صغّر عرض الصفحة في Canva إلى 25% — يجب أن يبرز عنوان واحد ونقطة ارتكاز واحدة فوراً.',
      },
      templateCategory: 'Canva Visual Hierarchy Guide',
      canvaUrl: 'https://www.canva.com/learn/visual-hierarchy/',
    },
    quiz: {
      question: {
        en: 'If you zoom out to 25% and every line in a poster carries the same visual weight, what is missing?',
        ar: 'إذا صغّرت التصميم إلى 25% وبدا كل سطر بنفس الثقل، فما العنصر المفقود؟',
      },
      options: [
        {
          en: 'Distinct scale and weight contrast between primary, secondary, and metadata tiers.',
          ar: 'فارق الحجم والوزن الواضح بين العنوان والمستوى الثانوي والتفاصيل.',
        },
        {
          en: 'More decorative borders around each paragraph.',
          ar: 'إطارات زخرفية إضافية حول كل فقرة.',
        },
        {
          en: 'Rotating every sentence diagonally.',
          ar: 'تدوير كل سطر بزاوية مائلة.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Zooming out exposes weak size/weight contrast immediately—true hierarchy stays obvious even at thumbnail scale.',
        ar: 'التصغير يكشف فوراً ضعف التباين الحجمي؛ التسلسل المتقن يظل واضحاً حتى في المعاينة المصغرة.',
      },
    },
  },
  {
    id: 'hierarchy-balance-3',
    trackId: 'hierarchy',
    orderLabel: '01.3',
    title: {
      en: 'Symmetric Calm vs Asymmetric Dynamic Balance',
      ar: 'التوازن المتناظر الهادئ مقابل التوازن الديناميكي',
    },
    summary: {
      en: 'Master visual weight physics so one bold shape can counterbalance an opposite multi-line typography block.',
      ar: 'تعلّم كيف يعادل شكل لوني صغير كثافة كتلة نصية أكبر في الجهة المقابلة لتحقيق اتزان حديث.',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'balance-symmetry-asymmetry',
    interactiveLabType: 'balance-fulcrum',
    interactiveLabPrompt: {
      en: 'Adjust the yellow counterweight circle diameter until its visual pull balances the left blue text card.',
      ar: 'حرّك قطر الدائرة الصفراء لتعادل بصرياً ثقل الكتلة النصية الزرقاء في الجهة المقابلة.',
    },
    corePrinciple: {
      en: 'Balance does not mean mirroring left and right halves. Symmetrical layouts evoke classical formality, whereas asymmetrical balance pairs unequal sizes anchored by contrasting color weight and negative space.',
      ar: 'الاتزان لا يعني نسخ اليمين واليسار بالمثل. التناظر يمنح طابعاً رسمياً هادئاً، بينما التوازن غير المتناظر يعادل كتلة كبيرة بلون أو موقع مركز في الجهة المقابلة.',
    },
    whatToNotice: [
      {
        en: 'Left panel uses centered mirror symmetry along a central vertical axis.',
        ar: 'اللوح الأيسر يعتمد تناظراً مرآتياً حول المحور العمودي الأوسط.',
      },
      {
        en: 'Right panel balances a tall dark blue text card with one intense warm yellow sphere.',
        ar: 'اللوح الأيمن يوازن كتلة النص الزرقاء بدائرة صفراء صغيرة لكنها عالية الكثافة اللونية.',
      },
      {
        en: 'High chromatic intensity (yellow) weighs more per pixel than muted navy.',
        ar: 'السطوع واللون الدافئ يحملان ثقلاً بصرياً أكبر لكل بكسل مقارنة بالأزرق الداكن.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 25,
        yPercent: 45,
        title: { en: '1. Formal Mirror Axis', ar: '1. محور التناظر الرسمي' },
        detail: {
          en: 'Best suited for certificates, wedding invitations, and ceremonial covers.',
          ar: 'مناسب للشهادات والدعوات الرسمية والأغلفة الكلاسيكية.',
        },
      },
      {
        id: 2,
        xPercent: 82,
        yPercent: 44,
        title: { en: '2. Chromatic Counterweight', ar: '2. ثقل لوني موازن' },
        detail: {
          en: 'Small bright warm mass offsets a larger cooler text mass across an asymmetric fulcrum.',
          ar: 'كتلة صفراء دافئة صغيرة توازن كتلة نصية زرقاء أكبر في الجهة المقابلة.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Heavy Lopsided Corner Loading', ar: 'تكديس ثقيل في جانب واحد' },
      flawedNote: {
        en: 'Placing large photos, bold titles, and logos all on the left side leaves the right half looking accidentally unfinished.',
        ar: 'تجميع الصور والعناوين والشعار في جهة واحدة فقط يترك الجهة الأخرى تبدو فارغة دون قصد.',
      },
      refinedTitle: { en: 'Intentional Counterbalance', ar: 'توازن مقصود عبر التباين' },
      refinedNote: {
        en: 'Offset an asymmetric text column with whitespace or one focused visual anchor aligned cleanly on an opposite grid track.',
        ar: 'عادل عمود النص غير المتماثل بمساحة سلبية مقصودة أو عنصر بؤري واحد في الجهة المقابلة.',
      },
    },
    canvaTip: {
      title: { en: 'Asymmetry in Presentation Slides', ar: 'التوازن غير المتناظر في شرائح العرض' },
      description: {
        en: 'Place your key insight on a clean 5-column left rail and balance it with one framed specimen photo or stat block on the right—never cram bullets across all 12 columns.',
        ar: 'ضع النص الرئيسي على الأعمدة اليسرى ووازنه بصورة أو إحصائية واضحة في الجهة المقابلة دون ملء الشريحة بالكامل.',
      },
      templateCategory: 'Canva Composition & Balance',
      canvaUrl: 'https://www.canva.com/learn/design-principles/',
    },
    quiz: {
      question: {
        en: 'How can a relatively small element successfully balance a larger neutral block in an asymmetric layout?',
        ar: 'كيف يستطيع عنصر صغير نسبياً أن يوازن كتلة نصية كبيرة في تصميم غير متناظر؟',
      },
      options: [
        {
          en: 'By carrying stronger chromatic contrast (e.g. bright yellow against midnight navy) and clean surrounding whitespace.',
          ar: 'عن طريق حمله تبايناً لونياً أقوى (مثل الأصفر الدافئ أمام الكحلي) وإحاطته بمساحة فارغة مريحة.',
        },
        {
          en: 'By copying the exact same block onto the other side.',
          ar: 'بنسخ الكتلة نفسها في الجهة المقابلة تماماً.',
        },
        {
          en: 'By shrinking outer margins to zero.',
          ar: 'بتصغير الهوامش الخارجية إلى الصفر.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Visual weight depends on contrast, hue warmth, density, and isolation—not pixel area alone.',
        ar: 'الوزن البصري يعتمد على التباين وحرارة اللون والعزل في الفراغ، وليس على المساحة الهندسية فقط.',
      },
    },
  },

  // ==========================================
  // TRACK 02: TYPOGRAPHY & BILINGUAL PAIRING
  // ==========================================
  {
    id: 'typography-pairing-1',
    trackId: 'typography',
    orderLabel: '02.1',
    title: {
      en: 'Expressive Serif & Geometric Sans Pairing',
      ar: 'تنسيق الخط الكلاسيكي التعبيري مع الخط الهندسي',
    },
    summary: {
      en: 'Learn why contrasting voice + shared structural clarity produces effortless editorial typography.',
      ar: 'تعلّم كيف يصنع التباين المدروس بين شخصية العنوان ووضوح المتن صفحة تحريرية متقنة.',
    },
    durationMin: 7,
    xpReward: 40,
    image: '/src/assets/images/typography_specimen_print_1796679511797.jpg',
    imageAlt: {
      en: 'Printed typography specimen sheet pairing high-contrast serif headline with three-column geometric sans-serif body text on baseline grid',
      ar: 'ورقة نموذج طباعي تقارن عنواناً بخط سيريف تعبيري مع أعمدة نصية بخط هندسي نظيف على شبكة أسطر',
    },
    aspectClass: 'aspect-[3/4]',
    interactiveLabType: 'kerning-leading',
    interactiveLabPrompt: {
      en: 'Tighten the A–V display kerning pair and adjust paragraph line-height to test editorial readability.',
      ar: 'قلّص الفراغ البصري بين A وV واضبط ارتفاع الأسطر لاختبار راحة القراءة في الفقرات.',
    },
    corePrinciple: {
      en: 'Great font pairings balance contrast and harmony: pair an expressive, characterful Display face (like Playfair Display or Garamond) with an ultra-clean neutral Body face locked to a visible baseline rhythm.',
      ar: 'التنسيق الناجح يجمع بين التباين والانسجام: خط عنوان ذو شخصية واضحة مع خط متن هادئ عالي المقروئية منضبط على إيقاع أسطر ثابت.',
    },
    whatToNotice: [
      {
        en: 'Display serif carries editorial personality at large scale where fine stroke contrast shines.',
        ar: 'يبرز جمال تباين السماكات في خط السيريف عند استخدامه في العناوين الكبيرة فقط.',
      },
      {
        en: 'Three narrow body columns preserve a comfortable 35–48 character measure with crisp baseline rules.',
        ar: 'تحافظ الأعمدة الثلاثة الضيقة على طول سطر مريح مع خطوط قاعدة منتظمة.',
      },
      {
        en: 'Notice how only two font families handle the entire specimen — zero font soup.',
        ar: 'تكتفي الصفحة بعائلتي خطوط فقط دون تشتيت القارئ.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 48,
        yPercent: 27,
        title: { en: '1. Display Serif Voice', ar: '1. صوت العنوان التعبيري' },
        detail: {
          en: 'High-contrast strokes and subtle ligature curves create authority and editorial warmth.',
          ar: 'تباين السماكات والانحناءات الأنيقة يمنحان العنوان حضوراً تحريرياً.',
        },
      },
      {
        id: 2,
        xPercent: 45,
        yPercent: 49,
        title: { en: '2. Structural Hairline Divider', ar: '2. فاصل خطي هيكلي' },
        detail: {
          en: 'A single 1px rule cleanly separates the expressive display zone from the analytical reading zone.',
          ar: 'خط رفيع يفصل بوضوح بين منطقة العرض التعبيرية ومنطقة القراءة.',
        },
      },
      {
        id: 3,
        xPercent: 52,
        yPercent: 72,
        title: { en: '3. Baseline-Locked Sans Columns', ar: '3. أعمدة متن منضبطة القاعدة' },
        detail: {
          en: 'Open counters and even stroke weight keep small 10–14px copy sharp across columns.',
          ar: 'المسافات الداخلية المفتوحة تجعل النص الصغير واضحاً عبر الأعمدة.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Common Mistake: Pairing Two Similar Fonts', ar: 'خطأ شائع: جمع خطين متشابهين' },
      flawedNote: {
        en: 'Using two slightly different geometric sans-serifs (or two competing decorative scripts) feels like an accidental inconsistency rather than intentional contrast.',
        ar: 'استخدام خطين متقاربين جداً يبدو كخطأ غير مقصود لا كتباين بصري واعٍ.',
      },
      refinedTitle: { en: 'Studio Practice: The 2+1 Rule', ar: 'ممارسة الاستوديو: قاعدة 2+1' },
      refinedNote: {
        en: 'Limit every project to 1 Display voice + 1 readable Body voice (+ optional Monospace strictly for numerical specs and metadata).',
        ar: 'التزم بخط عرض واحد + خط متن واحد مريح (+ خط أحادي العرض للأرقام والبيانات فقط).',
      },
    },
    canvaTip: {
      title: { en: 'Font Pairing Discipline in Canva', ar: 'انضباط تنسيق الخطوط في Canva' },
      description: {
        en: 'Use Canva Brand Kit or Type Styles to lock just two fonts (e.g., Playfair Display + Manrope, or Cairo + IBM Plex Sans Arabic) across an entire presentation before placing photos.',
        ar: 'ثبّت خطّين فقط في Brand Kit داخل Canva قبل البدء بإضافة الصور لضمان اتساق كل الشرائح.',
      },
      templateCategory: 'Canva Typography Guides',
      canvaUrl: 'https://www.canva.com/learn/canva-tutorials/typography/',
    },
    quiz: {
      question: {
        en: 'Why should high-contrast display serifs generally be avoided for tiny 11px paragraph copy?',
        ar: 'لماذا يُفضّل تجنب خطوط السيريف عالية التباين في فقرات النص الصغيرة جداً؟',
      },
      options: [
        {
          en: 'Ultra-thin hairlines break up at small sizes, reducing legibility across long paragraphs.',
          ar: 'لأن الخطوط الشعرية الدقيقة تتآكل بصرياً في الأحجام الصغيرة وتضعف المقروئية.',
        },
        {
          en: 'Because display serifs cannot align to left margins.',
          ar: 'لأنها لا تقبل المحاذاة لليسار أو اليمين.',
        },
        {
          en: 'Because browsers only render sans-serif fonts below 16px.',
          ar: 'لأن المتصفحات تمنع عرض السيريف تحت 16 بكسل.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Display faces shine at large headline scale where fine details are crisp; body text needs sturdy, even strokes and generous x-height.',
        ar: 'خطوط العرض تتألق في العناوين الكبيرة، أما المتن فيحتاج سماكة متوازنة وارتفاعاً وسطياً واضحاً.',
      },
    },
  },
  {
    id: 'typography-anatomy-2',
    trackId: 'typography',
    orderLabel: '02.2',
    title: {
      en: 'Type Anatomy, x-Height, Kerning & Leading',
      ar: 'تشريح الحرف وتقنين الأزواج وتباعد الأسطر',
    },
    summary: {
      en: 'Understand baseline, cap height, x-height, optical kerning pairs, and vertical leading ratios.',
      ar: 'افهم خط القاعدة والارتفاع الوسطي (x-height) وتقنين المسافات بين الأزواج المتنافرة.',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'type-anatomy-kerning',
    interactiveLabType: 'kerning-leading',
    interactiveLabPrompt: {
      en: 'Dial A–V kerning to around -3px and set line-height between 1.55 and 1.65 for clean editorial cadence.',
      ar: 'قلّل مسافة A–V إلى حوالي -3px واضبط تباعد الأسطر بين 1.55 و1.65 لإيقاع قراءة مريح.',
    },
    corePrinciple: {
      en: 'Equal mathematical gaps between letters rarely look optically equal. Slanted letters like A, V, W, T leave hollow triangles that require negative optical kerning in large headlines, while body prose relies on 1.55×+ line-height.',
      ar: 'المسافات الرياضية المتساوية لا تبدو متوازنة بصرياً دائماً؛ فالأحرف المائلة مثل A وV تترك فجوات تحتاج تقليصاً (Kerning) في العناوين الكبيرة.',
    },
    whatToNotice: [
      {
        en: 'Generous x-height increases legibility dramatically at 12–15px UI and article sizes.',
        ar: 'كلما كبر الارتفاع الوسطي للحرف (x-height) زادت سهولة قراءته في النصوص الصغيرة.',
      },
      {
        en: 'Display headlines work well with slightly tighter leading (1.05–1.15); paragraphs need 1.5–1.7.',
        ar: 'تحتاج العناوين الكبيرة لتباعد أسطر ضيق (1.08)، بينما تحتاج الفقرات 1.55 فأكثر.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 60,
        yPercent: 25,
        title: { en: '1. Cap Height & Ascenders', ar: '1. ارتفاع الحروف الكبيرة والصواعد' },
        detail: {
          en: 'Upper structural limit anchoring tall lowercase ascenders like h, d, k.',
          ar: 'الحد العلوي الذي تستقر عليه الحروف الصاعدة والكبيرة.',
        },
      },
      {
        id: 2,
        xPercent: 60,
        yPercent: 40,
        title: { en: '2. x-Height Readability Engine', ar: '2. الارتفاع الوسطي (x-Height)' },
        detail: {
          en: 'Determines how large a font actually looks at a given pixel size.',
          ar: 'يحدد الحجم الفعلي المدرك للخط عند مقاسات القراءة الصغيرة.',
        },
      },
      {
        id: 3,
        xPercent: 50,
        yPercent: 85,
        title: { en: '3. Optical Kerning Rule', ar: '3. قاعدة تقنين الأزواج' },
        detail: {
          en: 'Tuck slanted diagonal neighbors closer by -2% to -5% in poster titles.',
          ar: 'قرّب الحروف المتجاورة المائلة قليلاً في العناوين الضخمة لتوازن الكلمة.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Stretched All-Caps Without Kerning', ar: 'أحرف متباعدة بعشوائية' },
      flawedNote: {
        en: 'Default tracking on giant A V or T o pairs creates awkward holes inside poster headlines.',
        ar: 'ترك المسافات الافتراضية بين الحروف الكبيرة يكوّن فجوات تقطع الكلمة.',
      },
      refinedTitle: { en: 'Optical Balance Per Context', ar: 'ضبط بصري حسب السياق' },
      refinedNote: {
        en: 'Reserve subtle positive letter-spacing strictly for tiny uppercase kickers (10–12px), never multi-line headlines.',
        ar: 'احصر زيادة التباعد اللاتيني في الشارات الصغيرة العلوية (10–12px) فقط.',
      },
    },
    canvaTip: {
      title: { en: 'Adjusting Letter & Line Spacing in Canva', ar: 'تعديل التباعد بين الأسطر والأحرف في Canva' },
      description: {
        en: 'Use the Spacing icon on the top toolbar to tighten Line Height (0.95–1.1) on stacked 2-line display headings while lifting paragraph Line Spacing to 1.5.',
        ar: 'استخدم أداة التباعد في شريط Canva العلوي لتقريب أسطر العنوان الكبير وزيادة تباعد فقرات الشرح.',
      },
      templateCategory: 'Canva Typography Spacing',
      canvaUrl: 'https://www.canva.com/learn/kerning/',
    },
    quiz: {
      question: {
        en: 'What does higher x-height in a body typeface typically improve?',
        ar: 'ما الأثر المباشر لارتفاع الـ x-height في خطوط المتن الصغيرة؟',
      },
      options: [
        {
          en: 'Open counters and clearer letterforms at small reading sizes (12–16px).',
          ar: 'زيادة وضوح تفاصيل الحروف ومقروئيتها في النصوص الصغيرة.',
        },
        {
          en: 'It forces paragraphs into center alignment.',
          ar: 'يجبر الفقرات على التوسط التلقائي.',
        },
        {
          en: 'It converts RGB colors into CMYK ink.',
          ar: 'يحوّل ألوان الشاشة إلى طباعة.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Generous x-height opens lowercase bowls and counters, making text crisp on both mobile screens and print.',
        ar: 'الارتفاع الوسطي الواضح يفتح التجويفات الداخلية للحروف فتقرأ بسهولة على الهاتف والورق.',
      },
    },
  },
  {
    id: 'typography-arabic-3',
    trackId: 'typography',
    orderLabel: '02.3',
    title: {
      en: 'Arabic Connected Script & Bilingual Baseline Harmony',
      ar: 'قواعد الخط العربي وتناغمه مع اللاتيني',
    },
    summary: {
      en: 'Prevent broken Arabic ligatures and harmonize Arabic-Latin weight, baseline, and RTL alignment.',
      ar: 'احمِ اتصال الحروف العربية وتعلّم موازنة السماكة وخط القاعدة في التصاميم ثنائية اللغة.',
    },
    durationMin: 5,
    xpReward: 40,
    infographicType: 'arabic-latin-baseline',
    interactiveLabType: 'arabic-spacing',
    interactiveLabPrompt: {
      en: 'Toggle positive letter-spacing to inspect why Arabic connected script must always remain at letter-spacing: 0em.',
      ar: 'جرّب تفعيل خطأ التباعد لترى كيف يتمزق اتصال الحروف العربية، ثم أعده إلى 0em.',
    },
    corePrinciple: {
      en: 'Arabic is a continuous connected cursive script—adding positive CSS letter-spacing breaks glyphs apart into disconnected islands. Pair Arabic faces like Tajawal or IBM Plex Sans Arabic with neutral Latin sans of matching stroke weight.',
      ar: 'الخط العربي متصل البنية؛ أي إضافة لتباعد الأحرف (tracking/letter-spacing) تفصل الحروف عن بعضها وتدمّر القراءة. اختر خطوطاً متوازنة السماكة مثل Tajawal أو IBM Plex Sans Arabic.',
    },
    whatToNotice: [
      {
        en: 'Arabic text visually reads slightly smaller than Latin at equal pixel values—bump Arabic scale by ~5–8% when mixed inline.',
        ar: 'يبدو الخط العربي أصغر بصرياً قليلاً من اللاتيني عند نفس الرقم، لذا يُرفع بمقدار بسيط ليتعادلا.',
      },
      {
        en: 'Keep directional symmetry cleanly mirrored (`dir="rtl"` aligns headings right, icons flip gracefully).',
        ar: 'اضبط اتجاه الصفحة (RTL) ليحاذي العناوين يميناً ويعكس الأسهم بدقة.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 48,
        yPercent: 30,
        title: { en: '1. Shared Visual Weight & x-Height', ar: '1. تساوي الثقل البصري وخط القاعدة' },
        detail: {
          en: 'Tajawal + Manrope share geometric proportions so mixed-language cards never look patched.',
          ar: 'يتناغم خط تجول مع Manrope في السماكة والشكل الهندسي داخل البطاقة الواحدة.',
        },
      },
      {
        id: 2,
        xPercent: 52,
        yPercent: 78,
        title: { en: '2. Zero Letter-Spacing Law', ar: '2. قاعدة منع تباعد الحروف العربية' },
        detail: {
          en: 'Connected ligatures require 0em tracking across headings, buttons, and uppercase badges.',
          ar: 'يجب الحفاظ على letter-spacing: 0 في جميع العناوين والأزرار العربية بلا استثناء.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Copying Latin All-Caps Tracking onto Arabic', ar: 'نسخ تباعد الأحرف اللاتينية للعربية' },
      flawedNote: {
        en: 'Applying letter-spacing: 0.12em splits Arabic words into unreadable separated letters.',
        ar: 'تطبيق تباعد الأحرف يحوّل الكلمة العربية إلى حروف مقطّعة مشوهة.',
      },
      refinedTitle: { en: 'Zero Tracking + Intentional Line Height', ar: 'تباعد أحرف صفري مع تباعد أسطر مريح' },
      refinedNote: {
        en: 'Keep Arabic tracking strictly 0 and use clean 1.65 line-height to accommodate diacritics and ascenders.',
        ar: 'اترك تباعد الأحرف عند الصفر وامنح الأسطر ارتفاع 1.65 ليستوعب النقاط والتشكيل بأناقة.',
      },
    },
    canvaTip: {
      title: { en: 'Setting Clean Arabic Type in Canva', ar: 'تنسيق الخطوط العربية في Canva' },
      description: {
        en: 'Ensure Canva Letter Spacing stays at 0 for Arabic text boxes, use RTL paragraph alignment, and pair Cairo or Tajawal with Montserrat or Manrope.',
        ar: 'تأكد من بقاء خيار تباعد الحروف عند 0 في مربعات النص العربية داخل Canva، واختر محاذاة اليمين.',
      },
      templateCategory: 'Canva Bilingual Typography',
      canvaUrl: 'https://www.canva.com/learn/typography/',
    },
    quiz: {
      question: {
        en: 'Why must designers avoid adding positive letter-spacing to Arabic headings?',
        ar: 'لماذا يجب تجنب زيادة التباعد بين الحروف في العناوين العربية؟',
      },
      options: [
        {
          en: 'Because Arabic letters connect into continuous word forms; positive tracking physically detaches characters.',
          ar: 'لأن الحروف العربية متصلة في بنية الكلمة، والتباعد يفصلها ويفسد شكلها ومقروئيتها.',
        },
        {
          en: 'Because Arabic does not support bold font weights.',
          ar: 'لأن العربية لا تدعم الأوزان العريضة.',
        },
        {
          en: 'Because Arabic cannot be rendered on dark backgrounds.',
          ar: 'لأن العربية لا تقرأ على الخلفيات الداكنة.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Connected ligatures are fundamental to Arabic legibility—always verify tracking/letter-spacing is 0.',
        ar: 'الاتصال جوهر الكتابة العربية؛ حافظ دائماً على تباعد الحروف عند الصفر.',
      },
    },
  },

  // ==========================================
  // TRACK 03: COLOR SYSTEMS & 60-30-10
  // ==========================================
  {
    id: 'color-603010-1',
    trackId: 'color',
    orderLabel: '03.1',
    title: {
      en: '60-30-10 Color Allocation & Packaging Contrast',
      ar: 'توزيع الألوان 60-30-10 وتباين التغليف',
    },
    summary: {
      en: 'See how dominant neutrals, structural surfaces, and restrained ochre accents create luxury clarity.',
      ar: 'شاهد كيف تصنع النسب المنضبطة بين الخلفية السائدة والسطوح ولمسات اللون وضوحاً فاخراً.',
    },
    durationMin: 6,
    xpReward: 40,
    image: '/src/assets/images/packaging_design_showcase_1796679512457.jpg',
    imageAlt: {
      en: 'Minimalist coffee and skincare packaging boxes showcasing deep navy, warm cream, and restrained ochre yellow color blocking',
      ar: 'علب تغليف حديثة لقهوة وعناية بالبشرة تُظهر توازن الأزرق الداكن والكريمي والأصفر الهادئ',
    },
    aspectClass: 'aspect-[4/3]',
    interactiveLabType: 'contrast-603010',
    interactiveLabPrompt: {
      en: 'Switch between the low-contrast blue failure (2.9:1) and balanced 60-30-10 midnight contrast (>12:1).',
      ar: 'بدّل بين الخطأ الشائع منخفض التباين وبين نظام 60-30-10 المتوازن عالي المقروئية.',
    },
    corePrinciple: {
      en: 'Color harmony comes from proportion, not quantity. Assigning 60% to a calm dominant field (cream or deep navy), 30% to supporting structural blocks, and 10% to warm ochre/gold accents keeps multi-product systems cohesive.',
      ar: 'الانسجام اللوني ينبع من النِّسَب لا من كثرة الألوان: 60% لون سائد هادئ، 30% كتل بنيوية مساندة، و10% لون إبراز دافئ.',
    },
    whatToNotice: [
      {
        en: 'Inverted variants (cream box with navy label vs navy box with cream label) still obey the same family identity.',
        ar: 'تبديل الخلفية والملصق بين الكريمي والأزرق الداكن يحافظ على وحدة الهوية عبر المنتجات.',
      },
      {
        en: 'High contrast between foil gold/cream lettering and matte navy stock makes product names readable from across a shelf.',
        ar: 'التباين العالي بين الخط الفاتح والخلفية الداكنة يضمن قراءة اسم المنتج من مسافة بعيدة.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 21,
        yPercent: 45,
        title: { en: '1. Framed Color Blocking', ar: '1. تأطير الكتل اللونية' },
        detail: {
          en: 'The deep navy label inset inside the cream box acts as a natural container—no extra borders needed.',
          ar: 'كتلة الملصق الداكنة داخل العلبة الفاتحة تحدد منطقة القراءة دون الحاجة لحدود زائدة.',
        },
      },
      {
        id: 2,
        xPercent: 46,
        yPercent: 49,
        title: { en: '2. Restrained Ochre Variant', ar: '2. نسخة الأصفر الهادئ' },
        detail: {
          en: 'Warm ochre signals a specific blend while dark ink keeps 7:1+ label readability.',
          ar: 'يميز الأصفر الترابي صنفاً محدداً مع بقاء النص الداكن بتباين عالٍ.',
        },
      },
      {
        id: 3,
        xPercent: 82,
        yPercent: 57,
        title: { en: '3. Consistent Weight Hierarchy', ar: '3. ثبات هرمية التسمية' },
        detail: {
          en: 'Brand mark top, origin/product middle, weight/volume bottom — identical anchor points across sizes.',
          ar: 'الشعار أعلى، اسم الصنف في الوسط، والوزن أسفل — ثبات التموضع عبر كل الأحجام.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Common Mistake: Equal 33% / 33% / 33% Split', ar: 'خطأ شائع: توزيع الألوان بالتساوي' },
      flawedNote: {
        en: 'Giving three vibrant colors equal area destroys visual calm and leaves no resting surface for typography.',
        ar: 'إعطاء ثلاثة ألوان قوية مساحات متساوية يفقد التصميم هدوءه ويشوش قراءة النصوص.',
      },
      refinedTitle: { en: 'Studio Practice: Test Contrast First', ar: 'ممارسة الاستوديو: اختبر التباين أولاً' },
      refinedNote: {
        en: 'Validate every text-on-surface pair for WCAG AA (4.5:1+) in our Color Lab before committing to print or UI.',
        ar: 'تحقق من نسبة التباين (4.5:1 فأعلى) في مختبر الألوان قبل اعتماد اللوحة للطباعة أو الشاشة.',
      },
    },
    canvaTip: {
      title: { en: 'Using Color Styles Across Canva Mockups', ar: 'تطبيق الألوان في قوالب Canva' },
      description: {
        en: 'Pick one neutral canvas background first, apply your brand dark/light pair to 30% containers, and reserve your brightest yellow or blue solely for headlines or call-to-action pills.',
        ar: 'اختر لون الخلفية المحايد أولاً، ثم طبّق ألوان الهوية على 30% من العناصر، واحفظ اللون المشرق للأزرار والعناوين.',
      },
      templateCategory: 'Canva Color Palette Theory',
      canvaUrl: 'https://www.canva.com/colors/',
    },
    quiz: {
      question: {
        en: 'In the 60-30-10 rule, what role does the 10% accent color play?',
        ar: 'في قاعدة 60-30-10، ما دور حصة الـ 10%؟',
      },
      options: [
        {
          en: 'Directing attention to primary focal elements, calls to action, or active states.',
          ar: 'توجيه الانتباه إلى العناصر البؤرية الرئيسية وأزرار الإجراء.',
        },
        {
          en: 'Coloring the entire page background.',
          ar: 'تلوين خلفية الصفحة بالكامل.',
        },
        {
          en: 'Filling long paragraph text blocks.',
          ar: 'تلوين فقرات النص الطويلة.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Reserving 10% for your accent ensures that wherever it appears, the viewer immediately recognizes a point of emphasis or action.',
        ar: 'تخصيص 10% فقط للون الإبراز يجعل كل ظهور له إشارة واضحة ومؤثرة.',
      },
    },
  },
  {
    id: 'color-harmonies-2',
    trackId: 'color',
    orderLabel: '03.2',
    title: {
      en: 'Color Wheel Harmonies: 180°, 30° & 120°',
      ar: 'هندسة عجلة الألوان: التوافق المتكامل والمتجاور والثلاثي',
    },
    summary: {
      en: 'Compare Complementary energy, Analogous serenity, and Triadic playfulness on the chromatic wheel.',
      ar: 'قارن بين قوة الألوان المتكاملة (180°) وهدوء المتجاورة (30°) وحيوية الثلاثية (120°).',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'color-wheel-harmonies',
    interactiveLabType: 'contrast-603010',
    interactiveLabPrompt: {
      en: 'Compare low-value saturation against crisp 60-30-10 foreground contrast.',
      ar: 'اختبر تطبيق التوافق اللوني مع الحفاظ على مقروئية النصوص البيضاء أو الداكنة.',
    },
    corePrinciple: {
      en: 'Rather than picking random hex codes by guesswork, harmonic schemes derive secondary and accent colors geometrically: Complementary (180° opposite for high pop), Analogous (30° neighbors for calm harmony), and Triadic (120° vibrant balance).',
      ar: 'بدلاً من اختيار الألوان عشوائياً، تشتق الأنظمة اللونية هندسياً من العجلة: المتكامل (180° للإبراز)، المتجاور (30° للهدوء)، والثلاثي (120° للطاقة المتوازنة).',
    },
    whatToNotice: [
      {
        en: 'NEURON LEARN DESIGN pairs cool Cobalt/Midnight Navy with its 180° warm Yellow complement.',
        ar: 'تجمع هوية المنصة بين درجات الأزرق الليلي الباردة ونظيرها الأصفر الدافئ عند 180°.',
      },
      {
        en: 'Analogous hues shine in background gradients and multi-stage charts without visual tension.',
        ar: 'تنجح الألوان المتجاورة في الخلفيات والرسوم البيانية الهادئة.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 20,
        yPercent: 48,
        title: { en: '1. Complementary (180° Contrast)', ar: '1. التوافق المتكامل (180°)' },
        detail: {
          en: 'Maximizes energy between blue and yellow—mute one into 60% dark background so they never vibrate.',
          ar: 'يمنح أعلى طاقة بصرية؛ هدّئ أحد الطرفين في الخلفية ليتألق الآخر كعنصر بؤري.',
        },
      },
      {
        id: 2,
        xPercent: 50,
        yPercent: 48,
        title: { en: '2. Analogous (30° Calm)', ar: '2. التوافق المتجاور (30°)' },
        detail: {
          en: 'Cyan, royal blue, and indigo blend seamlessly across cards and infographics.',
          ar: 'السماوي والأزرق والنيلي ينسابون معاً بأناقة في المخططات والخلفيات.',
        },
      },
      {
        id: 3,
        xPercent: 80,
        yPercent: 48,
        title: { en: '3. Triadic (120° Energy)', ar: '3. التوافق الثلاثي (120°)' },
        detail: {
          en: 'Three equidistant hues—keep two desaturated or minor to avoid circus clutter.',
          ar: 'ثلاث زوايا متساوية تمنح حيوية تحتاج ضبط النِّسَب بصرامة.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Vibrating Saturated Opposites Side by Side', ar: 'تنافر الألوان المشبعة المتجاورة' },
      flawedNote: {
        en: 'Placing 100% saturated red text on 100% saturated cyan hurts human retinas (chromostereopsis).',
        ar: 'وضع نص مشبع فوق خلفية مضادة بنفس التشبع العالي يسبب إجهاداً بصرياً فورياً.',
      },
      refinedTitle: { en: 'Separate Value Before Picking Hue', ar: 'افصل الإضاءة (القيمة) قبل الصبغة' },
      refinedNote: {
        en: 'Ensure your text surface is dramatically darker or lighter than text ink, then apply hue harmony to containers and focal elements.',
        ar: 'اضبط الفارق بين السطوع والداكن أولاً قبل إضافة الصبغة اللونية.',
      },
    },
    canvaTip: {
      title: { en: 'Canva Color Wheel Tool', ar: 'استخدام عجلة ألوان Canva' },
      description: {
        en: 'Use Canva’s free Color Wheel generator to lock a complementary or analogous triplet, then soften the 60% surface shade by lowering lightness/saturation.',
        ar: 'استعمل عجلة Canva لتوليد ثلاثي متناغم، ثم خفّض سطوع لون الخلفية ليحمل 60% من التصميم.',
      },
      templateCategory: 'Canva Color Wheel Explorer',
      canvaUrl: 'https://www.canva.com/colors/color-wheel/',
    },
    quiz: {
      question: {
        en: 'Which geometric relationship on the color wheel yields the calmest, lowest-tension background blends?',
        ar: 'أي علاقة على عجلة الألوان تنتج أهدأ انتقال لوني في الخلفيات والرسوم؟',
      },
      options: [
        {
          en: 'Analogous colors positioned ~30° apart.',
          ar: 'الألوان المتجاورة بزاوية ~30° على العجلة.',
        },
        {
          en: '100% neon complementary colors alternating pixel by pixel.',
          ar: 'ألوان متضادة مشبعة بنسبة 100% متجاورة.',
        },
        {
          en: 'Random uncalibrated rainbow swatches.',
          ar: 'ألوان قوس قزح عشوائية غير منضبطة.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Adjacent hues share common undertones, producing smooth, comfortable visual transitions.',
        ar: 'تشترك الألوان المتجاورة في الأساس اللوني فتمنح العين راحة وانتقالاً سلساً.',
      },
    },
  },
  {
    id: 'color-wcag-temp-3',
    trackId: 'color',
    orderLabel: '03.3',
    title: {
      en: 'Color Temperature Depth & WCAG Contrast Accessibility',
      ar: 'عمق حرارة الألوان ومعايير التباين WCAG',
    },
    summary: {
      en: 'Combine atmospheric depth (cool backdrops vs warm accents) with strict ≥ 4.5:1 text luminance ratios.',
      ar: 'وظّف تراجع الألوان الباردة وتقدم الدافئة مع ضمان نسبة تباين WCAG مقروءة للجميع.',
    },
    durationMin: 5,
    xpReward: 40,
    infographicType: 'color-temperature-wcag',
    interactiveLabType: 'contrast-603010',
    interactiveLabPrompt: {
      en: 'Click to contrast a failing 2.8:1 sky-on-navy text pair against an AAA 17.4:1 off-white surface.',
      ar: 'بدّل بين زوج منخفض التباين (2.8:1) وآخر بمعيار AAA عالي الوضوح (17.4:1).',
    },
    corePrinciple: {
      en: 'Human vision naturally perceives cool tones (navy, slate, indigo) as receding depth planes while warm highlights (gold, amber, coral) step forward. Regardless of hue, body typography MUST hit ≥ 4.5:1 WCAG AA contrast.',
      ar: 'تتراجع الدرجات الباردة بصرياً لتصنع عمقاً هادئاً بينما تتقدم اللمسات الدافئة للأمام. وفي كل الأحوال يجب أن يتجاوز تباين النص العادي 4.5:1.',
    },
    whatToNotice: [
      {
        en: 'Cool midnight blue creates a comfortable low-glare reading room.',
        ar: 'الأزرق الليلي البارد يصنع خلفية مريحة قليلة التوهج.',
      },
      {
        en: 'Checking luminance in grayscale immediately exposes whether blue-on-blue fails WCAG AA.',
        ar: 'تحويل اللوحة مؤقتاً للرمادي يكشف فوراً ضعف التباين بين الدرجات المتشابهة في الإضاءة.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 28,
        yPercent: 35,
        title: { en: '1. AAA Luminance Gap (17.4:1)', ar: '1. فارق سطوع ممتاز (17.4:1)' },
        detail: {
          en: 'Off-white ink (#F8FAFC) over Midnight (#0B1933) exceeds both AA and AAA thresholds effortlessly.',
          ar: 'النص الفاتح على الكحلي الداكن يتخطى أعلى معايير الوضوح بسلاسة.',
        },
      },
      {
        id: 2,
        xPercent: 72,
        yPercent: 35,
        title: { en: '2. Luminance Trap (2.8:1 Fail)', ar: '2. فخ الإضاءة المتقاربة (2.8:1)' },
        detail: {
          en: 'Mid-blue text on royal-blue card looks stylish at first glance but strains eyes outdoors or on phones.',
          ar: 'الأزرق الفاتح فوق الأزرق المتوسط يتعب العين ويفشل في القراءة تحت إضاءة الشمس.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Judging Contrast Only on a Bright Studio Monitor', ar: 'الحكم على التباين من شاشة ساطعة فقط' },
      flawedNote: {
        en: 'Subtle gray-on-navy text becomes unreadable on mobile screens outdoors.',
        ar: 'النصوص الرمادية الخافتة على الخلفيات الداكنة تختفي عملياً على شاشة الهاتف.',
      },
      refinedTitle: { en: 'Verify Numeric Ratios in the Color Lab', ar: 'التحقق الرقمي في مختبر الألوان' },
      refinedNote: {
        en: 'Target ≥ 4.5:1 for paragraphs and ≥ 3.0:1 for bold 24px+ headlines and icons.',
        ar: 'التزم بنسبة 4.5:1 فأعلى للنصوص العادية و3.0:1 فأعلى للعناوين الكبيرة والأيقونات.',
      },
    },
    canvaTip: {
      title: { en: 'Testing Grayscale Readability', ar: 'اختبار التباين بالرمادي في Canva' },
      description: {
        en: 'Briefly pull Saturation down to -100 on a draft screenshot in Canva or use our Color Lab ratio readout to verify every overlay headline pops clearly.',
        ar: 'اخفض التشبع إلى -100 مؤقتاً على مسودتك لترى هل ما زال العنوان يبرز بوضوح في الدرجات الرمادية.',
      },
      templateCategory: 'W3C Accessibility + Color Depth',
      canvaUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
    },
    quiz: {
      question: {
        en: 'What is the minimum WCAG AA contrast ratio required for regular body paragraph text?',
        ar: 'ما الحد الأدنى لنسبة التباين حسب معيار WCAG AA لنصوص الفقرات العادية؟',
      },
      options: [
        { en: '4.5 : 1', ar: '4.5 : 1' },
        { en: '1.8 : 1', ar: '1.8 : 1' },
        { en: '2.5 : 1', ar: '2.5 : 1' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'WCAG 2.2 AA mandates at least 4.5:1 for normal body copy (and 3:1 for large display text ≥ 24px).',
        ar: 'يشترط معيار WCAG AA نسبة 4.5:1 على الأقل للمتن العادي و3:1 للعناوين الكبيرة.',
      },
    },
  },

  // ==========================================
  // TRACK 04: EDITORIAL GRIDS, PROXIMITY & WHITESPACE
  // ==========================================
  {
    id: 'layout-editorial-1',
    trackId: 'layout',
    orderLabel: '04.1',
    title: {
      en: 'Editorial Magazine Spreads & Asymmetric Grids',
      ar: 'تخطيط المجلات والشبكات التحريرية غير المتماثلة',
    },
    summary: {
      en: 'See how generous margins, asymmetric columns, and whitespace pacing transform dense articles into inviting stories.',
      ar: 'تعرف كيف تحوّل الهوامش السخية والأعمدة غير المتماثلة المقالات الكثيفة إلى تجربة قراءة ممتعة.',
    },
    durationMin: 7,
    xpReward: 40,
    image: '/src/assets/images/editorial_magazine_spread_1796679510858.jpg',
    imageAlt: {
      en: 'Open architectural magazine spread showing asymmetric two-page editorial grid, bold serif headline, architectural photography, and generous margins',
      ar: 'صفحتا مجلة معمارية مفتوحتان تُظهران الشبكة التحريرية والهوامش السخية والصور المعمارية',
    },
    aspectClass: 'aspect-[4/3]',
    interactiveLabType: 'grid-swiss',
    interactiveLabPrompt: {
      en: 'Toggle the 4-column Swiss grid overlay to see how invisible vertical tracks organize asymmetric layouts.',
      ar: 'فعّل الشبكة السويسرية من 4 أعمدة لتشاهد كيف تصطف الكتل المبعثرة بانتظام فوري.',
    },
    corePrinciple: {
      en: 'Whitespace is structural oxygen, not wasted empty pixels. An editorial spread paces attention by contrasting a spacious headline + hero photo page against a multi-column reading page anchored by consistent outer margins.',
      ar: 'المساحة الفارغة هي أكسجين التصميم وليست فراغاً ضائعاً. يوازن الانتشار التحريري بين صفحة عنوان وصورة واسعة وصفحة قراءة متعددة الأعمدة بهوامش متسقة.',
    },
    whatToNotice: [
      {
        en: 'Wide outer margins frame both pages and prevent ink from crowding the reader’s thumbs.',
        ar: 'تحمي الهوامش الخارجية الواسعة المحتوى وتمنح العين راحة فورية.',
      },
      {
        en: 'Running headers and page folios sit cleanly on the top and bottom grid rails.',
        ar: 'تستقر أرقام الصفحات ورؤوس الأقسام بدقة على خطوط الشبكة العليا والسفلى.',
      },
      {
        en: 'Captions and architectural floorplans align strictly to column edges.',
        ar: 'تلتزم التعليقات والرسوم التوضيحية بحواف الأعمدة دون أي عشوائية.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 31,
        yPercent: 34,
        title: { en: '1. Balanced Display Block', ar: '1. كتلة عنوان متوازنة' },
        detail: {
          en: 'Four stacked lines with tight leading align smoothly above the architectural photograph.',
          ar: 'تتراصف أربعة أسطر بتباعد محكم أعلى الصورة المعمارية بانسجام تام.',
        },
      },
      {
        id: 2,
        xPercent: 60,
        yPercent: 31,
        title: { en: '2. Intentional Breathing Room', ar: '2. مساحة تنفس مقصودة' },
        detail: {
          en: 'Open whitespace above the right columns prevents the spread from feeling like a wall of text.',
          ar: 'الفراغ العلوي في الصفحة اليمنى يكسر ثقل الأعمدة النصية.',
        },
      },
      {
        id: 3,
        xPercent: 78,
        yPercent: 45,
        title: { en: '3. Secondary Inset Media', ar: '3. صورة ثانوية مضمنة' },
        detail: {
          en: 'A vertical corridor photo + small plan diagram break up dense prose while staying locked to column width.',
          ar: 'صورة رأسية ومخطط هندسي يقطعان رتابة النص ضمن عرض العمود المحدد.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Common Mistake: Filling Every Corner', ar: 'خطأ شائع: ملء كل زاوية فارغة' },
      flawedNote: {
        en: 'Shrinking margins to cram extra callout boxes destroys reading rhythm and makes important headings indistinguishable from footnotes.',
        ar: 'تقليص الهوامش لحشر صناديق إضافية يدمر إيقاع القراءة ويرهق المتصفح.',
      },
      refinedTitle: { en: 'Studio Practice: Lock Outer Margins First', ar: 'ممارسة الاستوديو: ثبّت الهوامش أولاً' },
      refinedNote: {
        en: 'Set outer padding larger than internal column gutters, and align every photo edge to an existing column guide.',
        ar: 'اجعل الهوامش الخارجية أكبر من الفواصل الداخلية بين الأعمدة والتزم بمحاذاتها.',
      },
    },
    canvaTip: {
      title: { en: 'Editorial Grid Templates in Canva', ar: 'قوالب المجلات والكتيبات في Canva' },
      description: {
        en: 'Turn on Margin Guides in Canva (File → Settings → Show Margins) and group related photo + caption pairs so they snap cleanly along a 2- or 3-column rhythm.',
        ar: 'فعّل إظهار الهوامش في Canva، وحافظ على محاذاة الصور مع التعليقات ضمن شبكة من عمودين أو ثلاثة.',
      },
      templateCategory: 'Canva Magazine & Editorial Layouts',
      canvaUrl: 'https://www.canva.com/templates/',
    },
    quiz: {
      question: {
        en: 'What is the primary role of generous outer margins in an editorial layout?',
        ar: 'ما الدور الرئيسي للهوامش الخارجية السخية في التخطيط التحريري؟',
      },
      options: [
        {
          en: 'Framing the content field so the eye separates structural boundaries from reading columns.',
          ar: 'تأطير مساحة المحتوى وفصل حدود الصفحة عن أعمدة القراءة براحة بصرية.',
        },
        {
          en: 'Increasing the total number of words per page.',
          ar: 'زيادة عدد الكلمات في الصفحة الواحدة.',
        },
        {
          en: 'Replacing the need for column alignment.',
          ar: 'إلغاء الحاجة لمحاذاة الأعمدة.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Outer margins anchor the reading zone and create calm contrast between the page edge and content.',
        ar: 'الهوامش تثبّت منطقة القراءة وتخلق فاصلاً مريحاً بين حافة الصفحة والمحتوى.',
      },
    },
  },
  {
    id: 'layout-swiss-grid-2',
    trackId: 'layout',
    orderLabel: '04.2',
    title: {
      en: 'Swiss Modular Grid Anatomy: Columns, Gutters & Margins',
      ar: 'تشريح الشبكة السويسرية: الأعمدة والفواصل والهوامش',
    },
    summary: {
      en: 'Understand the structural geometry of columns, gutters, and multi-column spanning headlines.',
      ar: 'افهم الهندسة الداخلية للأعمدة والفواصل وكيفية تمديد العناوين عبر أكثر من عمود بانتظام.',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'swiss-grid-anatomy',
    interactiveLabType: 'grid-swiss',
    interactiveLabPrompt: {
      en: 'Snap drifting blocks into the 4-column Swiss track overlay and watch structural order snap into place.',
      ar: 'فعّل الشبكة السويسرية من 4 أعمدة لتختبر تحويل الكتل المتناثرة إلى صف منتظم.',
    },
    corePrinciple: {
      en: 'A Swiss grid defines explicit Margins (perimeter buffer), Columns (vertical content lanes), and Gutters (consistent space separating lanes). Elements may span 1, 2, or 3 columns, yet always terminate cleanly on a column boundary.',
      ar: 'تقوم الشبكة السويسرية على 3 ركائز: الهوامش المحيطية، والأعمدة العمودية، والفواصل المنتظمة (Gutters). يمكن للعنصر أن يمتد لعمودين أو ثلاثة لكنه يبدأ وينتهي دائماً عند حدود الشبكة.',
    },
    whatToNotice: [
      {
        en: 'Gutters remain identical between every neighboring column pair.',
        ar: 'تتساوى الفواصل (Gutters) تماماً بين كل زوج من الأعمدة المتجاورة.',
      },
      {
        en: 'Spanning a headline across 3 columns while leaving column 4 empty creates sleek modern asymmetry.',
        ar: 'تمديد العنوان على 3 أعمدة وترك العمود الرابع فارغاً يمنح التصميم حداثة متوازنة.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 40,
        yPercent: 25,
        title: { en: '1. Multi-Column Span Module', ar: '1. امتداد العنوان على عدة أعمدة' },
        detail: {
          en: 'Headline spans columns 1–3, stopping sharply on the inner gutter edge.',
          ar: 'يمتد العنوان عبر 3 أعمدة ويتوقف بدقة على حافة العمود الثالث.',
        },
      },
      {
        id: 2,
        xPercent: 45,
        yPercent: 55,
        title: { en: '2. Uniform Gutter Width', ar: '2. توحيد عرض الفاصل (Gutter)' },
        detail: {
          en: 'Never vary gutters arbitrarily—keep spacing predictable (e.g. 16px or 24px).',
          ar: 'ثبّت عرض الفاصل بين جميع الأعمدة لخلق إيقاع مريح.',
        },
      },
      {
        id: 3,
        xPercent: 25,
        yPercent: 92,
        title: { en: '3. Outer Margin Buffer', ar: '3. حاجز الهامش الخارجي' },
        detail: {
          en: 'Always keep perimeter margin ≥ gutter width so cards never spill into the edge.',
          ar: 'اجعل الهامش الخارجي أكبر من الفواصل الداخلية لتبقى الكتل محمية داخل الإطار.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Eyeballing Offsets Manually', ar: 'تقدير المواقع بالعين فقط' },
      flawedNote: {
        en: 'Nudging cards slightly left or right by eye leaves sloppy 3px misalignments across sections.',
        ar: 'تحريك الصناديق يدوياً بالعين يترك انحرافات بسيطة تشعر المشاهد بعدم الاحترافية.',
      },
      refinedTitle: { en: 'Lock Everything to Grid Tracks', ar: 'اربط كل عنصر بمسارات الشبكة' },
      refinedNote: {
        en: 'Align photos, subtitles, and metadata edges strictly to existing column boundaries.',
        ar: 'طابق حواف الصور والعناوين والنصوص مع خطوط الأعمدة نفسها.',
      },
    },
    canvaTip: {
      title: { en: 'Add Custom Guides in Canva', ar: 'إضافة شبكة أعمدة مخصصة في Canva' },
      description: {
        en: 'Open File → View Settings → Add Guides → Choose 4 or 6 Columns with a 20px gap and 40px margin before placing any element.',
        ar: 'من قائمة الملف في Canva اختر إضافة أدلة (Add Guides) وحدد 4 أو 6 أعمدة قبل وضع العناصر.',
      },
      templateCategory: 'Canva Grid Foundations',
      canvaUrl: 'https://www.canva.com/learn/grid-design/',
    },
    quiz: {
      question: {
        en: 'What is the "Gutter" in a modular layout grid?',
        ar: 'ماذا يعني مصطلح الفاصل (Gutter) في الشبكة المعيارية؟',
      },
      options: [
        {
          en: 'The uniform blank corridor separating adjacent columns so content tracks stay distinct.',
          ar: 'الممر الفارغ المتساوي الذي يفصل بين الأعمدة المتجاورة ليحافظ على وضوحها.',
        },
        {
          en: 'The decorative drop shadow beneath images.',
          ar: 'الظل الأسود خلف الصور.',
        },
        {
          en: 'The page number at the bottom corner.',
          ar: 'رقم الصفحة في الزاوية السفلية.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Consistent gutters separate adjacent columns while tying the grid rhythm together.',
        ar: 'تمنع الفواصل المتساوية تصادم الأعمدة وتمنح التصميم انتظاماً هندسياً.',
      },
    },
  },
  {
    id: 'layout-proximity-3',
    trackId: 'layout',
    orderLabel: '04.3',
    title: {
      en: 'Law of Proximity & Spatial Padding Math',
      ar: 'قانون التقارب ومعادلة المسافات الخارجية والداخلية',
    },
    summary: {
      en: 'Master the #1 spacing law: Outer ≥ Inner + shared vertical axis eliminates messy scattered flyers.',
      ar: 'أتقن القاعدة الذهبية للمسافات: الهامش الخارجي أكبر من الفواصل الداخلية مع محور محاذاة واحد.',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'proximity-alignment-grid',
    interactiveLabType: 'proximity-spacer',
    interactiveLabPrompt: {
      en: 'Raise Outer Padding above Inner Gap so the two internal cards visibly belong to the same group.',
      ar: 'اجعل الحشو الخارجي أكبر من الفاصل الداخلي لتلاحظ كيف ترتبط البطاقتان بصرياً.',
    },
    corePrinciple: {
      en: 'Our brains assume items placed close together share meaning, while wide space separates unrelated groups. Always make gaps between separate sections larger than gaps inside a single group—and align siblings along one shared axis.',
      ar: 'يدرك الدماغ العناصر القريبة كمجموعة واحدة. اجعل الفراغ بين المجموعات المختلفة أكبر دائماً من الفراغ بين عناصر المجموعة الواحدة، وثبّتها على محور محاذاة مشترك.',
    },
    whatToNotice: [
      {
        en: 'Left side spreads every item at equal 30px spacing on staggered horizontal offsets—causing instant eye fatigue.',
        ar: 'الجانب الأيسر يساوي كل المسافات مع انحراف أفقي مما يربك القارئ.',
      },
      {
        en: 'Right side uses tight 8px intra-group pairing, generous 32px inter-group separation, and one yellow vertical rail.',
        ar: 'الجانب الأيمن يربط العنوان بوصفه بفارق 8px ويفصل بين المجموعتين بـ 32px على محور واحد.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 25,
        yPercent: 45,
        title: { en: '1. Horizontal Drift & Equal Gaps', ar: '1. تشتت المحاور وتساوي الفواصل' },
        detail: {
          en: 'Without clear inner vs outer gap contrast, the brain cannot tell which subtitle belongs to which title.',
          ar: 'عند تساوي الفواصل يصعب تمييز أي وصف يتبع أي عنوان بسرعة.',
        },
      },
      {
        id: 2,
        xPercent: 70,
        yPercent: 45,
        title: { en: '2. Shared Left Rail + 4× Group Gap', ar: '2. محور واحد + تباعد واضح للمجموعات' },
        detail: {
          en: '8px inside each pair + 32px between pairs tells the whole structure silently without lines or boxes.',
          ar: 'فارق 8px داخل المجموعة و32px بين المجموعات يشرح البنية دون الحاجة لصناديق زائدة.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Boxing Every Element Instead of Grouping', ar: 'إحاطة كل عنصر بصندوق وإطار' },
      flawedNote: {
        en: 'Beginners wrap every text block in heavy borders because spacing feels messy—only adding visual noise.',
        ar: 'إضافة حدود حول كل فقرة لعلاج سوء الترتيب يزيد الضوضاء البصرية.',
      },
      refinedTitle: { en: 'Group Silently Through Proximity', ar: 'اجمع العناصر صامتاً عبر المسافات' },
      refinedNote: {
        en: 'Remove unnecessary boxes and rely on tight intra-group spacing + generous outer breathing room.',
        ar: 'احذف الإطارات غير الضرورية واعتمد على تقارب المجموعة واتساع المسافة حولها.',
      },
    },
    canvaTip: {
      title: { en: 'Group & Align in One Click inside Canva', ar: 'التجميع والمحاذاة الفورية في Canva' },
      description: {
        en: 'Select Title + Date + Location together, choose Position → Tidy Up / Align Left so every item locks to one shared vertical edge.',
        ar: 'حدّد العنوان والتاريخ والمكان ثم اختر Position → Align Left وتنظيم المسافات العمودية.',
      },
      templateCategory: 'Canva Alignment & Proximity',
      canvaUrl: 'https://www.canva.com/learn/proximity-design-principle/',
    },
    quiz: {
      question: {
        en: 'To keep cards inside a container visually grouped, how should Outer Container Padding relate to Inner Grid Gutter?',
        ar: 'للحفاظ على تماسك البطاقات داخل إطار واحد، كيف يجب أن تكون علاقة الحشو الخارجي بالفاصل الداخلي؟',
      },
      options: [
        {
          en: 'Outer padding should be greater than or equal to the internal gap between siblings.',
          ar: 'يجب أن يكون الحشو الخارجي أكبر من أو مساوياً للفاصل الداخلي بين العناصر.',
        },
        {
          en: 'Outer padding should always be 0px while inner gaps stay at 40px.',
          ar: 'يجب أن يكون الحشو الخارجي صفراً دائماً.',
        },
        {
          en: 'Randomly alternate outer padding on every corner.',
          ar: 'تغيير الحشو عشوائياً في كل زاوية.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'When outer padding ≥ inner gutter, siblings look closer to each other than to outside borders—true visual grouping.',
        ar: 'عندما يكون الإطار الخارجي أوسع، تبدو العناصر الداخلية مترابطة كوحدة واحدة.',
      },
    },
  },

  // ==========================================
  // TRACK 05: BRAND IDENTITY, GESTALT & PRINT CRAFT
  // ==========================================
  {
    id: 'branding-identity-1',
    trackId: 'branding',
    orderLabel: '05.1',
    title: {
      en: 'Cohesive Brand Identity Across Stationery & Swatches',
      ar: 'اتساق الهوية البصرية عبر المطبوعات والألوان',
    },
    summary: {
      en: 'Understand how a geometric monogram, fixed palette tokens, and typography unify an entire brand system.',
      ar: 'افهم كيف يوحد الشعار الهندسي وبطاقات الألوان والخطوط نظام الهوية البصرية بالكامل.',
    },
    durationMin: 6,
    xpReward: 40,
    image: '/src/assets/images/brand_identity_mockup_1796679511191.jpg',
    imageAlt: {
      en: 'Brand identity stationery suite featuring geometric monogram business cards, letterhead, envelope, and midnight blue, cobalt, and warm gold color swatch cards',
      ar: 'مجموعة هوية بصرية تضم بطاقات عمل وظرفاً وورقة رسمية مع بطاقات الألوان المعتمدة',
    },
    aspectClass: 'aspect-[4/3]',
    interactiveLabType: 'brand-scalability',
    interactiveLabPrompt: {
      en: 'Stress-test the brand monogram down to a 16px browser favicon and up to 96px signage scale.',
      ar: 'اختبر وضوح الشعار من مقاس 16px المصغر جداً (أيقونة متصفح) حتى 96px.',
    },
    corePrinciple: {
      en: 'A brand is not a single logo file — it is a repeatable system of logo clearspace, 2–3 exact color swatches, consistent typography rules, and tactile material contrast across every touchpoint.',
      ar: 'الهوية البصرية ليست شعاراً منفرداً، بل نظام متكامل من المساحات الآمنة للشعار، ودرجات الألوان الدقيقة، وقواعد الخطوط عبر كل نقطة تواصل.',
    },
    whatToNotice: [
      {
        en: 'The AG monogram scales cleanly from a dark embossed card to a crisp white letterhead corner.',
        ar: 'يحافظ الشعار على وضوحه سواء على بطاقة داكنة أو في زاوية ورقة رسمية بيضاء.',
      },
      {
        en: 'Explicit swatch cards (Midnight Blue, Cobalt Blue, Warm Gold) ensure color consistency across print and digital.',
        ar: 'تضمن بطاقات الألوان الصريحة تطابق الدرجات بين الطباعة والشاشات.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 28,
        yPercent: 26,
        title: { en: '1. Scalable Geometric Mark', ar: '1. شعار هندسي قابل للتصغير' },
        detail: {
          en: 'Clean uniform strokes remain sharp on textured dark paper and tiny favicons alike.',
          ar: 'الخطوط الهندسية النظيفة تبقى حادة على الورق الخشن والأيقونات الصغيرة.',
        },
      },
      {
        id: 2,
        xPercent: 56,
        yPercent: 22,
        title: { en: '2. Letterhead Clearspace & Rule', ar: '2. المساحة الآمنة في الورقة الرسمية' },
        detail: {
          en: 'Generous breathing room around the lockup and a crisp gold hairline frame the correspondence body.',
          ar: 'المساحة الحرة حول الشعار والخط الذهبي الرفيع ينظمان رأس الصفحة.',
        },
      },
      {
        id: 3,
        xPercent: 68,
        yPercent: 78,
        title: { en: '3. Codified Swatch System', ar: '3. نظام ألوان موثّق' },
        detail: {
          en: 'Pairing deep navy, cobalt blue, and warm gold creates immediate recognizability.',
          ar: 'الجمع بين الأزرق الليلي والكوبالت والذهبي الدافئ يرسّخ تميّز العلامة.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Common Mistake: Reinventing Styles Per Asset', ar: 'خطأ شائع: تغيير النمط في كل تصميم' },
      flawedNote: {
        en: 'Using one font on business cards, another palette on envelopes, and random effects on social posts erodes brand trust.',
        ar: 'تغيير الخط والألوان من بطاقة لأخرى يُضعف الذاكرة البصرية للعلامة.',
      },
      refinedTitle: { en: 'Studio Practice: Lock Tokens First', ar: 'ممارسة الاستوديو: ثبّت الرموز أولاً' },
      refinedNote: {
        en: 'Define logo clearspace, hex/CMYK values, and headline/body font rules in a 1-page brand sheet before designing deliverables.',
        ar: 'وثّق الألوان والخطوط والمساحة الآمنة للشعار في دليل من صفحة واحدة قبل أي تنفيذ.',
      },
    },
    canvaTip: {
      title: { en: 'Brand Kits & Consistent Mockups', ar: 'مجموعة العلامة التجارية في Canva' },
      description: {
        en: 'Store your exact Midnight Navy, Cobalt, and Gold hex codes plus your 2 paired fonts inside a Brand Kit so every team member applies identical visual tokens.',
        ar: 'احفظ أكواد الألوان الدقيقة والخطين المعتمدين داخل Brand Kit لتوحيد كل مخرجات الفريق.',
      },
      templateCategory: 'Canva Brand Identity Guidelines',
      canvaUrl: 'https://www.canva.com/learn/branding/',
    },
    quiz: {
      question: {
        en: 'Why must a primary brand mark have clear minimum stroke thickness and clearspace?',
        ar: 'لماذا يحتاج الشعار الرئيسي إلى سماكة خطوط واضحة ومساحة آمنة؟',
      },
      options: [
        {
          en: 'So it remains recognizable and legible across small favicons, embossed cards, and large signage.',
          ar: 'ليبقى واضحاً ومقروءاً في الأيقونات الصغيرة وبطاقات العمل واللوحات الكبيرة.',
        },
        {
          en: 'So designers can stretch its aspect ratio on narrow banners.',
          ar: 'ليتمكن المصمم من مطّ أبعاده حسب الحاجة.',
        },
        {
          en: 'To allow adding drop shadows inside the mark.',
          ar: 'لإضافة ظلال كثيفة داخل الشعار.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Real-world brand applications span tiny mobile icons to textured print stationery; clear geometry and breathing room preserve clarity everywhere.',
        ar: 'الهوية الواقعية تُعرض على شاشات صغيرة ومطبوعات متنوعة، لذا تضمن الهندسة الواضحة والمساحة الآمنة بقاء الشعار متزناً.',
      },
    },
  },
  {
    id: 'branding-gestalt-2',
    trackId: 'branding',
    orderLabel: '05.2',
    title: {
      en: 'Gestalt Principles in Logo Marks: Closure & Figure-Ground',
      ar: 'مبادئ جشطالت في تصميم الشعارات: الإغلاق والشكل والأرضية',
    },
    summary: {
      en: 'See why clever negative space and implied closure create unforgettable vector logos using fewer shapes.',
      ar: 'اكتشف كيف تصنع المساحة السالبة الذكية ومبدأ الإغلاق شعارات عالقة في الذاكرة بأقل عدد من الأشكال.',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'gestalt-closure-figure',
    interactiveLabType: 'gestalt-closure',
    interactiveLabPrompt: {
      en: 'Slide Stroke Break Gap from 6px up to 38px to test the exact threshold where Gestalt Closure breaks down.',
      ar: 'حرّك مؤشر فجوات المسار لترى الحد الذي يبدأ عنده العقل برؤية الدائرة مفككة بدلاً من مكتملة.',
    },
    corePrinciple: {
      en: 'Gestalt psychology shows the human mind automatically completes broken contours (Closure) and separates foreground marks from active backgrounds (Figure-Ground). Clever logos let negative space carry half the message.',
      ar: 'تثبت مدرسة جشطالت أن الدماغ يُكمل الفراغات الناقصة تلقائياً (الإغلاق) ويفصل الشكل عن الأرضية. الشعارات الذكية تجعل الفراغ السالب يحمل نصف الفكرة.',
    },
    whatToNotice: [
      {
        en: 'Three notched blue circles instantly conjure an invisible white/navy triangle via Closure.',
        ar: 'ثلاث دوائر مقصوصة تصنع مثلثاً مركزياً مرئياً دون رسم أي خط حوله (مثلث كانيزا).',
      },
      {
        en: 'High contrast between yellow container and navy cutout produces razor-sharp Figure-Ground readability.',
        ar: 'التباين الصريح بين الأرضية الصفراء والقطع الداكن يحقق فصلاً حاداً للشكل عن الأرضية.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 26,
        yPercent: 48,
        title: { en: '1. Gestalt Closure Triangle', ar: '1. مثلث الإغلاق الإدراكي' },
        detail: {
          en: 'No outline exists around the inner triangle—the brain bridges the gaps cleanly.',
          ar: 'لا يوجد خط مرسوم حول المثلث الداخلي، لكن الدماغ يكمله فوراً من حواف الدوائر.',
        },
      },
      {
        id: 2,
        xPercent: 74,
        yPercent: 48,
        title: { en: '2. Active Figure-Ground Contrast', ar: '2. تفعيل الشكل والأرضية' },
        detail: {
          en: 'Negative space carves recognizable silhouettes without tiny delicate lines that disappear at small scale.',
          ar: 'ينحت الفراغ السالب رمزاً واضحاً دون خطوط دقيقة تختفي عند تصغير الشعار.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Over-Detailed Illustrative Mascots', ar: 'شعارات مزدحمة بتفاصيل دقيقة' },
      flawedNote: {
        en: 'Packing gradients, 15 thin leaves, and tiny shadows turns a logo into an unrecognizable smudge at 24px.',
        ar: 'تكديس الظلال والخطوط الرفيعة الكثيرة يحول الشعار إلى بقعة غير واضحة عند تصغيره.',
      },
      refinedTitle: { en: 'Bold Pure Vector Silhouette', ar: 'شكل فيكتور نقي وقوي التباين' },
      refinedNote: {
        en: 'Simplify forms using Figure-Ground and Closure so the silhouette still reads unmistakably in black-and-white.',
        ar: 'اختزل العناصر باستخدام الفراغ السالب ليبقى الشعار مفهوماً حتى باللونين الأبيض والأسود.',
      },
    },
    canvaTip: {
      title: { en: 'Boolean Cutouts in Vector Logos', ar: 'الاختزال البسيط في بناء الرموز' },
      description: {
        en: 'Test your brand mark inside a flat 1-color monochrome circle first before introducing secondary brand gradients.',
        ar: 'اختبر الشعار بلون واحد مصمت داخل دائرة صغيرة أولاً قبل إضافة أي تدرجات لونية.',
      },
      templateCategory: 'Gestalt Visual Perception',
      canvaUrl: 'https://www.canva.com/learn/gestalt-theory/',
    },
    quiz: {
      question: {
        en: 'Why do designers test a finished vector logo in pure 100% black & white first?',
        ar: 'لماذا يختبر المصممون الشعار النهائي بالأسود والأبيض الصرف أولاً؟',
      },
      options: [
        {
          en: 'To verify strong Figure-Ground separation and silhouette clarity without relying on gradients or drop shadows.',
          ar: 'للتأكد من قوة فصل الشكل عن الأرضية ووضوح الرمز دون الاعتماد على التدرجات والظلال.',
        },
        {
          en: 'Because printers refuse color artwork.',
          ar: 'لأن المطابع ترفض التصاميم الملونة.',
        },
        {
          en: 'To inflate file size for high-resolution exports.',
          ar: 'لزيادة حجم الملف عند التصدير.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'A logo that succeeds purely via silhouette and negative space will thrive on stamps, favicons, embroidery, and digital screens alike.',
        ar: 'الشعار الذي ينجح بالشكل والفراغ السالب فقط سيعمل بكفاءة في الأختام والهواتف واللوحات الكبيرة.',
      },
    },
  },
  {
    id: 'branding-print-bleed-3',
    trackId: 'branding',
    orderLabel: '05.3',
    title: {
      en: 'Print Production Specs: 3mm Bleed, Trim, Safe Margin & CMYK',
      ar: 'تجهيز الطباعة الاحترافي: الزيادة (Bleed) والقص وCMYK',
    },
    summary: {
      en: 'Avoid costly white paper slivers and fuzzy low-res prints by locking bleed extensions and 300 DPI CMYK specs.',
      ar: 'تجنب أخطاء الحواف البيضاء ودقة الصور الباهتة عبر ضبط هامش الزيادة 3mm ودقة 300 DPI ونظام CMYK.',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'print-bleed-cmyk',
    interactiveLabType: 'bleed-print',
    interactiveLabPrompt: {
      en: 'Toggle +3mm Bleed Extension to eliminate the risk of ugly white slivers along physical guillotine cut edges.',
      ar: 'فعّل تمديد الخلفية 3mm Bleed لتشاهد كيف يحمي الحواف من ظهور شريط أبيض عند القص.',
    },
    corePrinciple: {
      en: 'Printing guillotines always shift by ±0.5–1mm during stacking. Extending background color or photography 3mm past the Trim edge (Bleed) guarantees seamless edge-to-edge ink, while keeping all text inside an inner Safe Zone prevents sliced letters.',
      ar: 'مقصلة المطبعة قد تنحرف بمقدار مليمتر واحد أثناء القص؛ لذلك نمدد الخلفية 3mm خارج خط القص (Bleed) ونُبقي النصوص داخل هامش الأمان الداخلي مع دقة 300 DPI.',
    },
    whatToNotice: [
      {
        en: 'Three concentric zones govern every print file: Bleed (+3mm outside), Trim (final cut paper), Safe Margin (inside).',
        ar: 'ثلاث مناطق تحكم ملف الطباعة: الزيادة الخارجية 3mm، خط القص النهائي، ومنطقة الأمان للنصوص.',
      },
      {
        en: 'Screen graphics use additive 72–144 PPI RGB; physical print requires 300 DPI CMYK PDF/X.',
        ar: 'الشاشات تستخدم RGB بدقة 72، بينما تتطلب الطباعة 300 DPI ونظام ألوان CMYK.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 18,
        yPercent: 16,
        title: { en: '1. +3mm Bleed Perimeter', ar: '1. منطقة الزيادة (Bleed +3mm)' },
        detail: {
          en: 'Backgrounds and edge photos must extend completely past the dashed red trim guide.',
          ar: 'يجب أن تمتد الخلفيات والصور كاملة حتى حدود القص الخارجية.',
        },
      },
      {
        id: 2,
        xPercent: 52,
        yPercent: 20,
        title: { en: '2. Final Trim Cut Line', ar: '2. خط القص النهائي (Trim)' },
        detail: {
          en: 'Physical paper dimension after industrial cutting.',
          ar: 'المقاس الفعلي للبطاقة أو البوستر بعد القص المطبعي.',
        },
      },
      {
        id: 3,
        xPercent: 72,
        yPercent: 50,
        title: { en: '3. Safe Text & Logo Margin', ar: '3. منطقة الأمان للنصوص' },
        detail: {
          en: 'Keep all copy, page numbers, and logos at least 5–8mm inside the Trim edge.',
          ar: 'أبقِ كل النصوص والشعارات داخل حدود الأمان بمسافة 5–8mm على الأقل من الحافة.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Exporting 72 PPI Web PNGs for Large Posters', ar: 'إرسال صور ويب 72 PPI للطباعة' },
      flawedNote: {
        en: 'RGB neons print dull and pixelated when blown up onto A2 exhibition paper without bleed.',
        ar: 'الصور المأخوذة من الشاشة تخرج مشوشة وباهتة الألوان عند طباعتها بمقاسات كبيرة.',
      },
      refinedTitle: { en: 'Export PDF Print With Crop Marks & Bleed', ar: 'التصدير بصيغة PDF Print مع العلامات' },
      refinedNote: {
        en: 'Turn on Crop Marks + Bleed on PDF export and verify embedded images meet 300 DPI at 100% print scale.',
        ar: 'فعّل خيارات Crop Marks وBleed عند التصدير للطباعة وتأكد من دقة الصور 300 DPI.',
      },
    },
    canvaTip: {
      title: { en: 'Canva Print Bleed & PDF Print Export', ar: 'تفعيل Print Bleed في Canva' },
      description: {
        en: 'In Canva, toggle File → View Settings → Show Print Bleed before designing flyers, then export using "PDF Print" with CMYK Color Profile selected.',
        ar: 'فعّل Show Print Bleed داخل Canva قبل الترتيب النهائي، ثم صدّر بصيغة PDF Print وبملف CMYK.',
      },
      templateCategory: 'Canva Print Preparation',
      canvaUrl: 'https://www.canva.com/learn/print-bleed/',
    },
    quiz: {
      question: {
        en: 'Why do print designers extend background images 3mm beyond the final Trim cut edge (Bleed)?',
        ar: 'لماذا يمدد المصممون الخلفية 3mm خارج خط القص النهائي عند إعداد الطباعة؟',
      },
      options: [
        {
          en: 'So slight mechanical paper shifts during cutting never leave an accidental white paper sliver along edges.',
          ar: 'حتى لا يظهر شريط أبيض غير مرغوب على الحواف عند أي انحراف بسيط لشفرة القص.',
        },
        {
          en: 'To increase the brightness of RGB monitor colors.',
          ar: 'لزيادة سطوع شاشات الهاتف.',
        },
        {
          en: 'To shrink font sizes automatically.',
          ar: 'لتصغير حجم النصوص تلقائياً.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Paper stacks move slightly during industrial trimming—3mm bleed keeps full-bleed color crisp right to the edge.',
        ar: 'تمنح الزيادة الطباعية هامش أمان للقص الميكانيكي فتخرج البطاقة ملوّنة بالكامل حتى الحافة.',
      },
    },
  },

  // ==========================================
  // TRACK 06: SOCIAL CAMPAIGNS, SAFE ZONES & STYLES
  // ==========================================
  {
    id: 'social-campaign-1',
    trackId: 'social',
    orderLabel: '06.1',
    title: {
      en: 'Cohesive Multi-Format Social Campaign Architecture',
      ar: 'هندسة الحملات الرقمية متعددة المقاسات',
    },
    summary: {
      en: 'Learn how to scale a single strong design system across square posts, vertical reels, and web banners.',
      ar: 'تعلّم كيف تكيّف نظام تصميم واحد بسلاسة بين المنشورات المربعة والقصص الطولية واللافتات.',
    },
    durationMin: 6,
    xpReward: 40,
    image: '/src/assets/images/social_campaign_visual_1796679512088.jpg',
    imageAlt: {
      en: 'Cohesive suite of digital social media campaign cards, mobile story mockups, and laptop banner in midnight blue, electric blue, and yellow CTA accents',
      ar: 'مجموعة متناسقة من بطاقات الحملات الرقمية وشاشات الهاتف بالأزرق الداكن والأزرق الكهربائي وأزرار الإجراء الصفراء',
    },
    aspectClass: 'aspect-[4/3]',
    interactiveLabType: 'social-safezone',
    interactiveLabPrompt: {
      en: 'Move the story headline out of the top app interface collision bar into the guarded central safe frame.',
      ar: 'انقل العنوان من شريط الواجهة العلوي المحجوب إلى داخل منطقة الأمان الوسطى.',
    },
    corePrinciple: {
      en: 'Campaign consistency means keeping the same visual anchor: midnight blue canvas, crisp electric blue headlines, high-contrast subject photography, and one unmistakable yellow CTA button across every aspect ratio.',
      ar: 'اتساق الحملة يعني الحفاظ على نفس المرساة البصرية: خلفية كحلية داكنة، عناوين زرقاء جريئة، صور واضحة، وزر إجراء أصفر واحد عبر جميع المقاسات.',
    },
    whatToNotice: [
      {
        en: 'Whether 1:1 square, 9:16 mobile story, or 16:9 laptop hero, the 3-step reading order stays identical.',
        ar: 'سواء كان المقاس مربعاً أو طولياً أو أفقياً، يبقى تسلسل القراءة ثلاثي الخطوات متطابقاً.',
      },
      {
        en: 'Every card leaves generous navy breathing space behind the display text so copy stays crisp.',
        ar: 'تمنح كل بطاقة خلفية كحلية هادئة خلف العنوان ليبقى النص فائق الوضوح.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 18,
        yPercent: 25,
        title: { en: '1. Bold Left-Aligned Display Type', ar: '1. عنوان كبير محاذٍ لبداية السطر' },
        detail: {
          en: 'Stacked uppercase display phrases occupy the cleanest negative space away from photo details.',
          ar: 'تترتب كلمات العنوان في المساحة السالبة الأهدأ بعيداً عن تفاصيل الصورة.',
        },
      },
      {
        id: 2,
        xPercent: 58,
        yPercent: 45,
        title: { en: '2. Cross-Device Grid Recognition', ar: '2. تمييز بصري عبر كل الأجهزة' },
        detail: {
          en: 'When viewed inside an Instagram grid, consistent color blocking builds instant profile cohesion.',
          ar: 'داخل شبكة إنستغرام، يصنع تكرار الكتل اللونية واجهة متماسكة فوراً.',
        },
      },
      {
        id: 3,
        xPercent: 15,
        yPercent: 39,
        title: { en: '3. High-Contrast Action Anchor', ar: '3. زر إجراء عالي التباين' },
        detail: {
          en: 'Dark ink on restrained yellow CTA ensures effortless scanning without neon glare.',
          ar: 'النص الداكن على الأصفر المدروس يضمن وضوحاً فورياً دون وهج مزعج.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Common Mistake: Placing Text Over Busy Photos', ar: 'خطأ شائع: وضع النص فوق تفاصيل مزدحمة' },
      flawedNote: {
        en: 'Floating low-contrast white captions directly across bright faces or architecture ruins mobile legibility.',
        ar: 'وضع النصوص البيضاء مباشرة فوق مناطق مضيئة في الصور يفقدها المقروئية على الهاتف.',
      },
      refinedTitle: { en: 'Studio Practice: Split Media & Copy Zones', ar: 'ممارسة الاستوديو: افصل منطقة النص عن الصورة' },
      refinedNote: {
        en: 'Either split the card into dedicated dark surface + photo panels or apply a measured dark scrim before setting headline text.',
        ar: 'افصل البطاقة إلى منطقة لون صلب للنص ومنطقة للصورة، أو أضف تدرجاً داكناً مدروساً خلف النص.',
      },
    },
    canvaTip: {
      title: { en: 'Responsive Resizing Without Breaking Hierarchy', ar: 'تغيير المقاسات في Canva دون كسر التوازن' },
      description: {
        en: 'Use Canva Magic Switch / Resize as a starting point, then manually re-anchor your headline-to-photo ratio and verify CTA contrast on 390px mobile preview.',
        ar: 'بعد تغيير المقاس بين المنشور والقصة في Canva، أعد ضبط نسبة العنوان إلى الصورة وتأكد من وضوح الزر على شاشة الهاتف.',
      },
      templateCategory: 'Canva Social Media Campaigns',
      canvaUrl: 'https://www.canva.com/templates/s/social-media/',
    },
    quiz: {
      question: {
        en: 'What makes multi-format campaign cards feel unified from laptop banner to 9:16 mobile stories?',
        ar: 'ما الذي يجعل بطاقات الحملة تبدو موحدة من شاشة الحاسوب حتى القصص الطولية؟',
      },
      options: [
        {
          en: 'Repeating the exact color hierarchy, type contrast, and CTA treatment while adapting proportions per frame.',
          ar: 'تكرار نفس هرمية الألوان وتباين الخطوط وشكل زر الإجراء مع تكييف النسب لكل إطار.',
        },
        {
          en: 'Using a completely different font family on mobile stories.',
          ar: 'تغيير عائلة الخط كلياً في القصص الطولية.',
        },
        {
          en: 'Adding five different accent colors on larger banners.',
          ar: 'إضافة خمسة ألوان زاهية إضافية في المقاسات الكبيرة.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Consistent visual tokens (palette + typography + focal CTA) let formats adapt naturally without losing brand identity.',
        ar: 'ثبات الرموز البصرية (الألوان والخطوط وزر الإجراء) يسمح بتكييف المقاسات دون فقدان الهوية.',
      },
    },
  },
  {
    id: 'social-safezones-2',
    trackId: 'social',
    orderLabel: '06.2',
    title: {
      en: '9:16 Story & Reel Safe Zones Under UI Overlays',
      ar: 'مناطق الأمان في القصص الطولية والريلز 9:16',
    },
    summary: {
      en: 'Protect titles and buttons from being covered by Instagram/TikTok headers, captions, and reply bars.',
      ar: 'احمِ العناوين والأزرار من الاختفاء خلف شريط الحساب العلوي ومربع التعليقات السفلي في المنصات.',
    },
    durationMin: 5,
    xpReward: 40,
    infographicType: 'social-safe-zones',
    interactiveLabType: 'social-safezone',
    interactiveLabPrompt: {
      en: 'Toggle Safe Center Positioning to lift the workshop headline clear of app UI overlays.',
      ar: 'فعّل وضع الأمان لتجربة حماية العنوان من واجهة التطبيق العلوية والسفلية.',
    },
    corePrinciple: {
      en: 'On 1080×1920 vertical Reels and Stories, roughly the top 250px and bottom 340px (plus the right-side like/comment column) are covered by native app interface chrome. Keep all crucial text and CTAs inside the protected central zone.',
      ar: 'في مقاسات 1080×1920، تستهلك واجهة التطبيق أعلى 250 بكسل وأسفل 340 بكسل مع أزرار التفاعل الجانبية. أبقِ كل النصوص الحيوية والأزرار في المنطقة الوسطى الآمنة.',
    },
    whatToNotice: [
      {
        en: 'Top crimson zone is claimed by the profile avatar, timestamp, and close button.',
        ar: 'المنطقة العلوية الحمراء مخصصة لصورة الحساب والاسم وعلامة الإغلاق.',
      },
      {
        en: 'Bottom crimson zone hosts swipe-up, reply input, and reaction buttons.',
        ar: 'المنطقة السفلية تغطيها خانة الرد السريع وأزرار المشاركة والإعجاب.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 50,
        yPercent: 18,
        title: { en: '1. Top Profile Chrome Zone', ar: '1. منطقة الشريط العلوي المحجوزة' },
        detail: {
          en: 'Avoid placing event dates or logos in the upper 14% of vertical templates.',
          ar: 'تجنب وضع شعارك أو التاريخ في أعلى 14% من التصميم الطولي.',
        },
      },
      {
        id: 2,
        xPercent: 50,
        yPercent: 52,
        title: { en: '2. Protected Focal & CTA Window', ar: '2. نافذة الرسالة الآمنة' },
        detail: {
          en: 'Center your focal promise, short subtext, and yellow CTA cleanly in the middle window.',
          ar: 'ركز الرسالة الرئيسية والوصف وزر الإجراء بوضوح في الثلث الأوسط المحمي.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Placing Pricing or Links Along the Bottom Edge', ar: 'وضع السعر أو الرابط أسفل الحافة' },
      flawedNote: {
        en: 'The native "Send Message" input bar completely buries bottom-pinned text on live phones.',
        ar: 'يغطي شريط "إرسال رسالة" أو وصف الريل أي نص قريب من الحافة السفلية.',
      },
      refinedTitle: { en: 'Full-Bleed Backdrop + Centered Safe Frame', ar: 'خلفية كاملة + محتوى في الوسط المحمي' },
      refinedNote: {
        en: 'Let atmospheric background colors or textures fill 100% of 9:16 while locking all readable typography inside the central safe box.',
        ar: 'اجعل الخلفية تملأ كامل الشاشة مع حصر النصوص والأزرار داخل المربع الأوسط المحمي.',
      },
    },
    canvaTip: {
      title: { en: 'Build a Reusable 9:16 Safe-Zone Guide Frame', ar: 'إنشاء دليل مناطق أمان قابل للتكرار في Canva' },
      description: {
        en: 'Drop two semi-transparent red guide rectangles (top 250px, bottom 340px) onto Page 1 of your Canva template, lock them while designing, and hide before final PNG export.',
        ar: 'ضع مستطيلين شفافين أعلى وأسفل القالب في Canva لتحديد المناطق المحجوبة ثم احذفهما قبل التصدير.',
      },
      templateCategory: 'Canva Vertical Story Specs',
      canvaUrl: 'https://www.canva.com/sizes/instagram/',
    },
    quiz: {
      question: {
        en: 'In a 9:16 vertical mobile design, why should crucial text stay clear of the top 14% and bottom 20%?',
        ar: 'في تصاميم الهاتف الطولية 9:16، لماذا نُبعد النصوص الأساسية عن أعلى 14% وأسفل 20%؟',
      },
      options: [
        {
          en: 'Because native social app headers, profile bars, and reply/caption overlays cover those zones.',
          ar: 'لأن واجهة التطبيقات تغطيها بصورة الحساب والأزرار وخانة التعليقات.',
        },
        {
          en: 'Because mobile screens crop off top and bottom pixels.',
          ar: 'لأن الهواتف تقص هذه المساحات تلقائياً.',
        },
        {
          en: 'Because typography only loads in the center.',
          ar: 'لأن الخطوط لا تعمل إلا في المنتصف.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Designing inside platform safe zones prevents unintentional collisions with native platform UI.',
        ar: 'مراعاة مناطق الأمان تحمي التصميم من التداخل مع أزرار وواجهات المنصات الرقمية.',
      },
    },
  },
  {
    id: 'social-movements-3',
    trackId: 'social',
    orderLabel: '06.3',
    title: {
      en: 'Visual Directions: Bauhaus Geometry vs Swiss Grid vs Luxury Whitespace',
      ar: 'المدارس البصرية: الباوهاوس مقابل السويسرية مقابل الفخامة الهادئة',
    },
    summary: {
      en: 'Choose intentional aesthetic systems based on audience mood instead of generic gradients.',
      ar: 'اختر المدرسة البصرية الأنسب لجمهور المشروع بدلاً من الاعتماد على خلفيات متدرجة مكررة.',
    },
    durationMin: 6,
    xpReward: 40,
    infographicType: 'bauhaus-geometry-poster',
    interactiveLabType: 'balance-fulcrum',
    interactiveLabPrompt: {
      en: 'Balance bold primary geometric counterweights against clean typographic blocks as practiced in Bauhaus & Swiss schools.',
      ar: 'وازن بين الكتل الهندسية الجريئة وكتل النص بأسلوب مدرستي الباوهاوس والسويسرية.',
    },
    corePrinciple: {
      en: 'Style is functional communication. Bauhaus uses primary geometry (circle, triangle, square) to celebrate craft; Swiss International Style champions clean sans-serif grids and objectivity; Modern Luxury speaks through high-contrast serifs and vast breathing space.',
      ar: 'الأسلوب البصري رسالة وظيفية: الباوهاوس توظف الأشكال الأولية الجريئة، المدرسة السويسرية تعتمد الشبكة الموضوعية الصارمة، بينما تعتمد الفخامة الحديثة على المساحة البيضاء والخطوط الكلاسيكية.',
    },
    whatToNotice: [
      {
        en: 'Each visual direction keeps a strict 2–3 color palette rather than random multi-hue rainbows.',
        ar: 'تلتزم كل مدرسة بلوحة ضيقة من لونين أو ثلاثة ألوان ذات شخصية واضحة.',
      },
      {
        en: 'Choosing one clear visual direction from the start unifies every future slide, poster, and social card.',
        ar: 'تحديد المدرسة البصرية قبل التنفيذ يوحّد جميع منشورات وعروض المشروع لاحقاً.',
      },
    ],
    annotations: [
      {
        id: 1,
        xPercent: 18,
        yPercent: 50,
        title: { en: '1. Bauhaus Primary Geometry', ar: '1. هندسة الباوهاوس (1919)' },
        detail: {
          en: 'Warm cream paper + bold primary blue/yellow shapes ideal for cultural festivals and workshops.',
          ar: 'أشكال هندسية صريحة وألوان أساسية مثالية للملتقيات الثقافية والورش الإبداعية.',
        },
      },
      {
        id: 2,
        xPercent: 50,
        yPercent: 50,
        title: { en: '2. Swiss International Grid', ar: '2. الشبكة السويسرية (1950s)' },
        detail: {
          en: 'Precision columns, structural rules, and crisp sans hierarchy suited to tech clubs and universities.',
          ar: 'أعمدة دقيقة وعناوين واضحة مثالية للأندية التقنية والمؤتمرات العلمية.',
        },
      },
      {
        id: 3,
        xPercent: 82,
        yPercent: 50,
        title: { en: '3. Modern Editorial Luxury', ar: '3. الفخامة التحريرية الحديثة' },
        detail: {
          en: 'Minimal elements, refined serif wordmarks, and over 60% calm empty canvas space.',
          ar: 'تقليل العناصر إلى الحد الأدنى مع خط كلاسيكي أنيق وفراغ هادئ واسع.',
        },
      },
    ],
    goodVsBad: {
      flawedTitle: { en: 'Mixing Clashing Styles on One Canvas', ar: 'خلط ثلاث مدارس متضاربة في تصميم واحد' },
      flawedNote: {
        en: 'Combining neon cyber gradients, rustic hand-drawn doodles, and formal gold serifs creates visual confusion.',
        ar: 'دمج النيون المستقبلي مع الرسوم اليدوية والخطوط الملكية يفقد الرسالة هويتها.',
      },
      refinedTitle: { en: 'Commit to One Coherent Direction', ar: 'الالتزام بتوجه بصري واحد متماسك' },
      refinedNote: {
        en: 'Pick Bauhaus, Swiss Grid, or Minimal Luxury upfront—then align typography, geometry, and palette tokens strictly to it.',
        ar: 'اختر اتجاهاً واضحاً منذ الدقيقة الأولى وطابق الألوان والخطوط والتكوين معه بالكامل.',
      },
    },
    canvaTip: {
      title: { en: 'Searching by Visual Movement in Canva', ar: 'البحث بالاتجاهات البصرية داخل Canva' },
      description: {
        en: 'Search Canva templates with specific design vocabulary ("Swiss grid poster", "Bauhaus workshop flyer", "Minimal editorial") to study authentic structural discipline.',
        ar: 'ابحث بكلمات دقيقة مثل "Swiss grid" أو "Bauhaus" أو "Editorial" لتجد قوالب مبنية على أسس هندسية واضحة.',
      },
      templateCategory: 'Canva Design Movements',
      canvaUrl: 'https://www.canva.com/learn/design-movements/',
    },
    quiz: {
      question: {
        en: 'Which design direction is best characterized by disciplined multi-column alignment, bold grotesque sans-serif titles, and functional hairline rules?',
        ar: 'أي مدرسة تصميمية تتميز بالانضباط الشبكي الصارم والأعمدة المنظمة والخطوط الهندسية النظيفة؟',
      },
      options: [
        { en: 'Swiss International Typographic Style', ar: 'المدرسة السويسرية الدولية (Swiss Style)' },
        { en: 'Baroque Ornamental Framing', ar: 'الزخرفة الباروكية الكثيفة' },
        { en: 'Random Vaporwave Collage', ar: 'الكولاج العشوائي' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Swiss International Style pioneered objective grid alignment, clean sans-serif hierarchy, and mathematical spacing.',
        ar: 'أرسَت المدرسة السويسرية قواعد الشبكة الهندسية وتنظيم المعلومات بوضوح موضوعي.',
      },
    },
  },
];
