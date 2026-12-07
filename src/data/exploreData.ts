import { BiText } from './i18n';

export interface InspirationCase {
  id: string;
  discipline: 'Poster' | 'Editorial' | 'Branding' | 'Packaging' | 'Typography' | 'Social';
  title: BiText;
  designerFocus: BiText;
  image: string;
  imageAlt: BiText;
  palette: string[];
  fontPairing: string;
  takeaway: BiText;
}

export interface CritiqueComparison {
  id: string;
  category: BiText;
  title: BiText;
  summary: BiText;
  kind: 'poster' | 'social' | 'editorial' | 'card';
  flawedPoints: BiText[];
  refinedPoints: BiText[];
}

export type ChallengeMode = 'diagnosis' | 'hotspot' | 'order' | 'repair';

export interface HotspotZoneItem {
  id: string;
  label: BiText;
  isFlaw: boolean;
  feedback: BiText;
}

export interface OrderStageItem {
  id: string;
  label: BiText;
  roleHint: BiText;
}

export interface RepairFixItem {
  id: string;
  label: BiText;
  detail: BiText;
}

export interface ChallengeItem {
  id: string;
  mode: ChallengeMode;
  category: BiText;
  prompt: BiText;
  scenarioTitle: BiText;
  scenarioVisual?: 'hierarchy-clash' | 'contrast-fail' | 'font-clash' | 'margin-cramp' | 'cta-competition' | 'grid-drift';
  options?: BiText[];
  correctIndex?: number;
  hotspotZones?: HotspotZoneItem[];
  orderItems?: OrderStageItem[];
  correctOrderIds?: string[];
  repairFixes?: RepairFixItem[];
  repairVariant?: 'workshop-flyer' | 'product-label';
  explanation: BiText;
  xpReward: number;
}

export type ResourceCategory =
  | 'Colors'
  | 'Typography'
  | 'YouTube'
  | 'Design Apps'
  | 'Stock Photos'
  | 'Icons & Stickers'
  | 'Learning & UI';

export interface ResourceCategoryMeta {
  id: ResourceCategory;
  label: BiText;
  summary: BiText;
}

export const RESOURCE_CATEGORIES: ResourceCategoryMeta[] = [
  {
    id: 'Colors',
    label: { en: 'Color Palettes & Contrast', ar: 'الألوان والباليتات' },
    summary: {
      en: 'Palette generators, harmony wheels, and contrast verification tools.',
      ar: 'مولّدات لوحات الألوان، عجلات التناسق، وفحص التباين القرائي.',
    },
  },
  {
    id: 'Typography',
    label: { en: 'Typography & Fonts', ar: 'الخطوط والتايبوغرافي' },
    summary: {
      en: 'Bilingual Latin & Arabic typefaces, pairings, and specimen archives.',
      ar: 'مكتبات خطوط عربية ولاتينية، تنسيقات الثنائيات، ونماذج حقيقية.',
    },
  },
  {
    id: 'YouTube',
    label: { en: 'YouTube Channels', ar: 'قنوات يوتيوب تعليمية' },
    summary: {
      en: 'Structured video lessons in Arabic and English on layout, critique, and branding.',
      ar: 'شروحات فيديو منظمة بالعربية والإنجليزية للتكوين والنقد والتطبيق العملي.',
    },
  },
  {
    id: 'Design Apps',
    label: { en: 'Design Software & Apps', ar: 'تطبيقات وبرامج التصميم' },
    summary: {
      en: 'Browser and desktop tools for vectors, posters, UI layouts, and retouching.',
      ar: 'أدوات سحابية ومكتبية لتصميم البوسترات والفيكتور وتحرير الصور.',
    },
  },
  {
    id: 'Stock Photos',
    label: { en: 'Stock Photography', ar: 'مواقع الصور المجانية' },
    summary: {
      en: 'High-resolution photography and textures ready for mockups and editorial grids.',
      ar: 'صور احترافية عالية الدقة وخامات بصرية جاهزة للمشاريع والبوسترات.',
    },
  },
  {
    id: 'Icons & Stickers',
    label: { en: 'Icons, Stickers & Vectors', ar: 'أيقونات وستيكرات ورسوم' },
    summary: {
      en: 'Consistent SVG icon sets, custom stickers, and editable flat illustrations.',
      ar: 'حزم أيقونات متجهة، ملصقات إبداعية، ورسومات توضيحية قابلة للتعديل.',
    },
  },
  {
    id: 'Learning & UI',
    label: { en: 'Design Principles & Inspiration', ar: 'مراجع التعلم والتغذية البصرية' },
    summary: {
      en: 'Foundational guides, UX psychology principles, accessibility standards, and case studies.',
      ar: 'أدلة المبادئ البصرية، قوانين تجربة المستخدم، معايير الوصول ودراسات الحالة.',
    },
  },
];

export interface ResourceItem {
  id: string;
  group: ResourceCategory;
  title: BiText;
  description: BiText;
  url: string;
  attributionNote: BiText;
}

export const INSPIRATION_CASES: InspirationCase[] = [
  {
    id: 'insp-poster',
    discipline: 'Poster',
    title: { en: 'Form und Funktion Exhibition Poster', ar: 'بوستر معرض الشكل والوظيفة' },
    designerFocus: { en: 'Asymmetric Swiss Grid & Focal Yellow Circle', ar: 'الشبكة السويسرية والدائرة الصفراء البؤرية' },
    image: '/src/assets/images/poster_bauhaus_hierarchy_1796679510903.jpg',
    imageAlt: { en: 'Bauhaus Swiss modernist graphic design poster specimen', ar: 'نموذج بوستر باوهاوس سويسري حديث' },
    palette: ['#0B1933', '#1D4ED8', '#EAB308', '#EAE7DF'],
    fontPairing: 'Geometric Grotesque Display + Condensed Metadata',
    takeaway: {
      en: 'Diagonal construction lines dynamically link the top headline to the bottom two-column schedule.',
      ar: 'تربط الخطوط القطرية العنوان العلوي بجدول المواعيد السفلي بانسيابية واضحة.',
    },
  },
  {
    id: 'insp-editorial',
    discipline: 'Editorial',
    title: { en: 'Nordic Minimalism Magazine Spread', ar: 'انتشار مجلة العمارة البسيطة' },
    designerFocus: { en: 'Margin Discipline & Asymmetric Two-Page Rhythm', ar: 'انضباط الهوامش وإيقاع الصفحتين' },
    image: '/src/assets/images/editorial_magazine_spread_1796679510858.jpg',
    imageAlt: { en: 'Open editorial architecture magazine spread', ar: 'صفحتا مجلة معمارية مفتوحتان' },
    palette: ['#1E293B', '#94A3B8', '#D97706', '#F8FAFC'],
    fontPairing: 'High-Contrast Serif Display + Clean Sans Body',
    takeaway: {
      en: 'Generous top whitespace on the right page balances the heavy serif headline on the left page.',
      ar: 'المساحة البيضاء العلوية في الصفحة اليمنى توازن ثقل العنوان في الصفحة اليسرى.',
    },
  },
  {
    id: 'insp-branding',
    discipline: 'Branding',
    title: { en: 'Aether Geometrics Brand Identity Suite', ar: 'هوية بصرية كاملة لشركة معمارية' },
    designerFocus: { en: 'Monogram Scalability & Codified Swatches', ar: 'قابلية تصغير المونوغرام وتوثيق الألوان' },
    image: '/src/assets/images/brand_identity_mockup_1796679511191.jpg',
    imageAlt: { en: 'Brand identity stationery suite with color swatches', ar: 'مجموعة مطبوعات هوية بصرية مع بطاقات الألوان' },
    palette: ['#0B1933', '#1E40AF', '#D4AF37', '#F8FAFC'],
    fontPairing: 'Geometric Sans Wordmark + Clean Correspondence Sans',
    takeaway: {
      en: 'Every touchpoint repeats the same three colors and geometric stroke weight without visual drift.',
      ar: 'تكرر كل القطع نفس الألوان الثلاثة وسماكة الخط الهندسي بدقة متناهية.',
    },
  },
  {
    id: 'insp-packaging',
    discipline: 'Packaging',
    title: { en: 'Aurora & Lumina Packaging System', ar: 'نظام تغليف القهوة والعناية بالبشرة' },
    designerFocus: { en: 'Tactile Color Blocking & Label Hierarchy', ar: 'تكتيل الألوان وهرمية ملصق العبوة' },
    image: '/src/assets/images/packaging_design_showcase_1796679512457.jpg',
    imageAlt: { en: 'Minimalist modern coffee and skincare packaging boxes', ar: 'علب تغليف حديثة للقهوة والعناية بالبشرة' },
    palette: ['#0F172A', '#D4A853', '#EFECE6'],
    fontPairing: 'Refined Serif Product Name + Light Sans Volume Spec',
    takeaway: {
      en: 'Inverting cream and midnight navy creates product-line variety while keeping shelf recognition unified.',
      ar: 'عكس الكريمي والأزرق الداكن يصنع تنوعاً بين الأصناف مع وحدة فورية على الرف.',
    },
  },
  {
    id: 'insp-typography',
    discipline: 'Typography',
    title: { en: 'Garamond & Avenir Type Specimen Sheet', ar: 'ورقة اختبار وتنسيق الخطوط الطباعية' },
    designerFocus: { en: 'Display Contrast vs. Baseline Grid Columns', ar: 'تباين العنوان مقابل شبكة أسطر المتن' },
    image: '/src/assets/images/typography_specimen_print_1796679511797.jpg',
    imageAlt: { en: 'Printed typography specimen poster with three text columns', ar: 'نموذج مطبوع لتنسيق خطين بثلاثة أعمدة نصية' },
    palette: ['#18181B', '#71717A', '#F4F1EA'],
    fontPairing: 'Expressive Editorial Serif + Geometric Sans',
    takeaway: {
      en: 'Visible baseline hairlines reveal why consistent vertical rhythm keeps multi-column copy effortless.',
      ar: 'خطوط القاعدة المنتظمة توضح سبب سهولة قراءة الأعمدة المتجاورة.',
    },
  },
  {
    id: 'insp-social',
    discipline: 'Social',
    title: { en: 'Multi-Format Digital Brand Campaign', ar: 'حملة رقمية متكاملة عبر مقاسات التواصل' },
    designerFocus: { en: 'Responsive Format Adaptation & CTA Clarity', ar: 'تكييف المقاسات ووضوح زر الإجراء' },
    image: '/src/assets/images/social_campaign_visual_1796679512088.jpg',
    imageAlt: { en: 'Digital social media campaign templates and mobile mockups', ar: 'نماذج حملات تواصل اجتماعي رقمية على الهاتف والحاسوب' },
    palette: ['#0A1931', '#2563EB', '#FACC15', '#F8FAFC'],
    fontPairing: 'Bold Condensed Display + Clean UI Sans',
    takeaway: {
      en: 'Reserving yellow exclusively for CTAs makes every action unmistakable across feed, story, and web.',
      ar: 'تخصيص الأصفر لأزرار الإجراء وحدها يجعل الخطوة المطلوبة واضحة في كل مقاس.',
    },
  },
];

export const CRITIQUE_COMPARISONS: CritiqueComparison[] = [
  {
    id: 'crit-poster',
    category: { en: 'Poster Hierarchy', ar: 'تسلسل البوستر' },
    title: { en: 'Tech & Design Symposium Poster', ar: 'بوستر ندوة التصميم والتقنية' },
    summary: {
      en: 'Compare an overcrowded centered flyer with a structured asymmetric studio poster.',
      ar: 'قارن بين إعلان مزدحم متمركز في الوسط وبوستر استوديو غير متماثل منضبط.',
    },
    kind: 'poster',
    flawedPoints: [
      { en: 'Centered headline, date, and speaker names share almost identical font sizes.', ar: 'تشابه أحجام العنوان والتاريخ والمتحدثين يفقد الترتيب.' },
      { en: 'Multiple glowing pill badges compete with the main event title.', ar: 'كثرة الشارات الملونة تشتت الانتباه عن اسم الحدث.' },
      { en: 'Cramped 12px outer padding leaves no quiet framing around the poster.', ar: 'الهوامش الضيقة جداً تخنق التكوين.' },
    ],
    refinedPoints: [
      { en: '3.2× scale jump from Display Headline to supporting metadata establishes instant entry.', ar: 'فارق الحجم الكبير (3.2×) يحدد نقطة الدخول الفورية.' },
      { en: 'Consistent left axis aligns kicker, title, description, and CTA along one crisp rail.', ar: 'محور محاذاة واحد يربط كل عناصر النص بوضوح.' },
      { en: 'Single yellow CTA & generous perimeter whitespace elevate calm studio authority.', ar: 'زر إجراء أصفر وحيد وهوامش رحبة تمنح التصميم حضوراً مهنياً.' },
    ],
  },
  {
    id: 'crit-social',
    category: { en: 'Social Media Card', ar: 'بطاقة تواصل اجتماعي' },
    title: { en: 'Workshop Announcement Carousel Card', ar: 'بطاقة إعلان ورشة عمل' },
    summary: {
      en: 'Fixing contrast, text-over-shape collisions, and competing badges on a 1:1 social card.',
      ar: 'معالجة ضعف التباين وتداخل النصوص في بطاقة مربعة لمنصات التواصل.',
    },
    kind: 'social',
    flawedPoints: [
      { en: 'Light gray body text over a mid-blue gradient falls below 3:1 WCAG contrast.', ar: 'النص الرمادي على الخلفية المتدرجة ضعيف التباين.' },
      { en: 'Three competing CTA stickers crowd the lower edge.', ar: 'ثلاثة أزرار متنافسة تشتت القارئ.' },
      { en: 'Line length runs edge-to-edge without safe margins.', ar: 'النص يلامس الحواف بلا هوامش أمان.' },
    ],
    refinedPoints: [
      { en: 'Deep midnight surface (#07132A) raises text contrast above 13:1.', ar: 'الخلفية الداكنة ترفع تباين النص فوق 13:1.' },
      { en: 'Clean two-zone split isolates copy from decorative geometry.', ar: 'فصل واضح بين منطقة النص والرسوم المساندة.' },
      { en: 'One high-contrast yellow button states the exact next action.', ar: 'زر واحد واضح يحدد الخطوة التالية بدقة.' },
    ],
  },
  {
    id: 'crit-editorial',
    category: { en: 'Editorial Article Card', ar: 'بطاقة مقال تحريري' },
    title: { en: 'Design Journal Feature Block', ar: 'مقطع مقال في مجلة التصميم' },
    summary: {
      en: 'Transforming cramped walls of text into scannable editorial typography.',
      ar: 'تحويل فقرة مزدحمة إلى تخطيط تحريري مريح وسريع القراءة.',
    },
    kind: 'editorial',
    flawedPoints: [
      { en: 'All-caps stretched headline with wide letter-spacing slows word recognition.', ar: 'العنوان المشدود بحروف متباعدة يبطئ القراءة.' },
      { en: 'Tight 1.15 body line-height causes consecutive lines to visually collide.', ar: 'تباعد الأسطر الضيق يدمج السطور ببعضها.' },
      { en: 'Metadata tags wrapped in heavy bordered pills clutter the top.', ar: 'الوسوم المعلّبة في كبسولات ثقيلة تشوش بداية المقال.' },
    ],
    refinedPoints: [
      { en: 'Title-case Playfair Display headline with balanced measure reads naturally.', ar: 'عنوان أنيق بقياس مضبوط يقرأ بسلاسة.' },
      { en: '1.65 body line-height and 60ch measure create effortless editorial pacing.', ar: 'تباعد أسطر 1.65 وعرض سطر مضبوط يريحان العين.' },
      { en: 'Unboxed inline metadata (`Editorial · 6 min read`) keeps top hierarchy clean.', ar: 'بيانات وصفية نصية هادئة دون إطارات زائدة.' },
    ],
  },
  {
    id: 'crit-card',
    category: { en: 'Brand Business Card', ar: 'بطاقة أعمال تجارية' },
    title: { en: 'Studio Identity Business Card', ar: 'بطاقة تعريف استوديو تصميم' },
    summary: {
      en: 'Replacing cluttered corner-to-corner contact lists with poised brand clearspace.',
      ar: 'استبدال تشتت الزوايا بترتيب هادئ ومساحة آمنة للشعار.',
    },
    kind: 'card',
    flawedPoints: [
      { en: 'Logo touches the top-left border with zero clearspace.', ar: 'ملامسة الشعار لحافة البطاقة بلا مساحة أمان.' },
      { en: 'Four contact lines scattered across all four corners break visual grouping.', ar: 'توزيع البيانات على الزوايا الأربع يفكك الترابط.' },
      { en: 'Two decorative font families fight for attention.', ar: 'خطان زخرفيان يتنافسان في مساحة صغيرة.' },
    ],
    refinedPoints: [
      { en: 'Protected clearspace around the geometric mark anchors the left zone.', ar: 'مساحة الأمان حول الشعار تثبت المنطقة اليسرى.' },
      { en: 'Law of Proximity groups Name + Role separately from Phone + Email + Web.', ar: 'تجميع الاسم والمسمى معاً والبيانات معاً وفق قانون التقارب.' },
      { en: 'Tabular monospace alignment keeps contact details crisp and scannable.', ar: 'المحاذاة الدقيقة تجعل معلومات التواصل سهلة المسح.' },
    ],
  },
];

export const CHALLENGES: ChallengeItem[] = [
  {
    id: 'chal-1',
    mode: 'diagnosis',
    category: { en: 'Visual Hierarchy', ar: 'التسلسل البصري' },
    scenarioTitle: { en: 'Competing Event Poster Titles', ar: 'تزاحم العناوين في بوستر الفعالية' },
    prompt: {
      en: 'A student club poster sets the event title at 26px, the date at 24px, and the location at 22px—all centered. What is the single highest-impact fix?',
      ar: 'بوستر نادي طلابي يعرض العنوان بحجم 26px والتاريخ بـ 24px والمكان بـ 22px جميعها في المنتصف. ما التعديل الأعلى تأثيراً؟',
    },
    scenarioVisual: 'hierarchy-clash',
    options: [
      {
        en: 'Create a bold scale jump (e.g. Title 56px vs Date/Location 15px) and group logistics onto one clean baseline.',
        ar: 'صنع قفزة حجم جريئة (العنوان 56px مقابل التفاصيل 15px) وتجميع المعلومات اللوجستية معاً.',
      },
      {
        en: 'Add a glowing neon box around every single text line.',
        ar: 'إضافة إطار متوهج حول كل سطر نصي.',
      },
      {
        en: 'Change each line to a different decorative script font.',
        ar: 'تغيير كل سطر إلى خط زخرفي مختلف.',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Clear scale separation (3×+) immediately signals what matters most without forcing readers to decode every line equally.',
      ar: 'فارق الحجم الكبير يوضح للعين نقطة البداية فوراً دون الحاجة لقراءة كل سطر للبحث عن العنوان.',
    },
    xpReward: 60,
  },
  {
    id: 'chal-repair-1',
    mode: 'repair',
    repairVariant: 'workshop-flyer',
    category: { en: 'Live Design Repair', ar: 'إصلاح تصميم مباشر' },
    scenarioTitle: { en: 'Heal the Broken Campus Flyer', ar: 'أصلِح بطاقة الورشة المكسورة مباشرة' },
    prompt: {
      en: 'This workshop announcement suffers from dim contrast, flat hierarchy, scattered alignment, and zero outer margin. Toggle all 4 fixes to transform it live!',
      ar: 'هذه البطاقة تعاني من ضعف التباين، وتساوي الأحجام، وتشتت المحاذاة، وضيق الهوامش. فعّل الإصلاحات الأربعة لتشاهد التحول الفوري!',
    },
    repairFixes: [
      {
        id: 'contrast',
        label: { en: 'Fix WCAG Text Contrast', ar: 'إصلاح تباين النص WCAG' },
        detail: { en: 'Raises dark-on-navy text to crisp off-white & high-contrast yellow.', ar: 'يرفع وضوح النص إلى الأبيض الناصع والأصفر عالي التباين.' },
      },
      {
        id: 'scale',
        label: { en: 'Apply 3× Headline Scale Jump', ar: 'تكبير العنوان بنسبة 3×' },
        detail: { en: 'Separates main title from date metadata.', ar: 'يميز العنوان الرئيسي عن تفاصيل التاريخ والمكان.' },
      },
      {
        id: 'align',
        label: { en: 'Lock Shared Start Alignment', ar: 'توحيد محور المحاذاة' },
        detail: { en: 'Snaps every line onto one crisp vertical rail.', ar: 'يرتب العنوان والتفاصيل والزر على خط بداية واحد.' },
      },
      {
        id: 'margin',
        label: { en: 'Add 28px Outer Breathing Margin', ar: 'توسيع الهوامش إلى 28px' },
        detail: { en: 'Eliminates edge crowding and groups content calmly.', ar: 'يحمي النصوص من الالتصاق بالإطار ويمنح اتزاناً مريحاً.' },
      },
    ],
    explanation: {
      en: 'Fixing four foundational properties—Contrast, Scale Hierarchy, Alignment, and Outer Margins—turns any amateur flyer into a studio-grade layout without adding clutter.',
      ar: 'معالجة القواعد الأربع الأساسية (التباين، قفزة الحجم، المحاذاة، والهوامش) تحوّل أي إعلان ضعيف إلى تصميم احترافي متكامل.',
    },
    xpReward: 80,
  },
  {
    id: 'chal-spot-1',
    mode: 'hotspot',
    category: { en: 'Visual Audit · Hotspot', ar: 'تدقيق بصري · اكتشف الأخطاء' },
    scenarioTitle: { en: 'Spot the 3 Design Flaws on This Poster', ar: 'اكتشف الأخطاء الثلاثة في هذا البوستر' },
    prompt: {
      en: 'Click directly on the 3 problematic elements inside the preview poster while sparing the 1 clean element.',
      ar: 'انقر مباشرة على العناصر الثلاثة التي تحتوي على أخطاء تصميمية داخل نموذج البوستر وتجنّب العنصر السليم.',
    },
    hotspotZones: [
      {
        id: 'hz-kicker',
        label: { en: 'Top Clean Tag · NEURON CLUB', ar: 'الشارة العلوية النظيفة · NEURON CLUB' },
        isFlaw: false,
        feedback: {
          en: 'This top kicker is actually well-proportioned and readable—not a flaw!',
          ar: 'هذا الشريط العلوي منسّق وواضح، وليس خطأً تصميمياً.',
        },
      },
      {
        id: 'hz-flat-title',
        label: { en: '20px Event Title + 19px Subhead', ar: 'العنوان 20px والوصف 19px متقاربان' },
        isFlaw: true,
        feedback: {
          en: 'Flaw spotted! Headline and subhead are almost identical in size—zero focal entry.',
          ar: 'خطأ مكتشف! تقارب حجم العنوان والوصف يضيع الأولوية البصرية فوراً.',
        },
      },
      {
        id: 'hz-dim-contrast',
        label: { en: 'Gray Date Text (#475569) on Dark Navy', ar: 'نص التاريخ الرمادي الداكن على الخلفية الكحلية' },
        isFlaw: true,
        feedback: {
          en: 'Flaw spotted! Contrast falls below 2.4:1 WCAG AA, making schedule details hard to read.',
          ar: 'خطأ مكتشف! التباين أقل من 2.4:1 ويفشل في اختبارات الوضوح.',
        },
      },
      {
        id: 'hz-cramped-cta',
        label: { en: '3 Competing Edge-Hugging Buttons', ar: '3 أزرار متزاحمة تلامس الحافة السفلية' },
        isFlaw: true,
        feedback: {
          en: 'Flaw spotted! Equal buttons split user intent while kissing the card edge.',
          ar: 'خطأ مكتشف! تعدد الأزرار المتساوية عند الحافة يشتت الإجراء ويخنق الهامش.',
        },
      },
    ],
    explanation: {
      en: 'Auditing a layout means quickly separating clean structural anchors from hierarchy, contrast, and margin defects.',
      ar: 'المصمم المحترف يميّز بسرعة بين العناصر السليمة وعيوب التسلسل والتباين والهوامش.',
    },
    xpReward: 75,
  },
  {
    id: 'chal-order-1',
    mode: 'order',
    category: { en: 'Reading Flow · Sequence', ar: 'مسار القراءة · الترتيب' },
    scenarioTitle: { en: 'Order the Poster Attention Sequence (1 → 4)', ar: 'رتّب مسار عين المشاهد في البوستر (1 ← 4)' },
    prompt: {
      en: 'Click the 4 poster components in the exact visual priority sequence a viewer’s eye should follow from entry (1) to final footnote (4).',
      ar: 'انقر على عناصر البوستر الأربعة بالترتيب البصري الصحيح الذي يجب أن تقرأه العين من نقطة الدخول (1) حتى الملاحظة السفلية (4).',
    },
    orderItems: [
      {
        id: 'tier-3-meta',
        label: { en: 'Date, Hall & Schedule Line (14px)', ar: 'سطر التاريخ والقاعة والموعد (14px)' },
        roleHint: { en: 'Logistics tier', ar: 'التفاصيل اللوجستية' },
      },
      {
        id: 'tier-1-headline',
        label: { en: 'Dominant Exhibition Title (58px)', ar: 'العنوان الرئيسي الكبير للمعرض (58px)' },
        roleHint: { en: 'Primary hook', ar: 'نقطة الدخول الأولى' },
      },
      {
        id: 'tier-4-cta',
        label: { en: 'Single Yellow Action Button & URL', ar: 'زر التسجيل الأصفر الوحيد والرابط' },
        roleHint: { en: 'Closing action', ar: 'الإجراء الختامي' },
      },
      {
        id: 'tier-2-subtitle',
        label: { en: 'Supporting Context Tagline (22px)', ar: 'العنوان الفرعي التوضيحي (22px)' },
        roleHint: { en: 'Context bridge', ar: 'سياق الفكرة' },
      },
    ],
    correctOrderIds: ['tier-1-headline', 'tier-2-subtitle', 'tier-3-meta', 'tier-4-cta'],
    explanation: {
      en: 'The ideal poster path pulls viewers in via the Dominant Title (1), clarifies value in the Subtitle (2), confirms When/Where in Metadata (3), and closes at one crisp CTA (4).',
      ar: 'المسار الصحيح يبدأ بالعنوان المهيمن (1)، ثم يوضح الفكرة بالعنوان الفرعي (2)، يليه التوقيت والمكان (3)، وأخيراً زر الإجراء الوحيد (4).',
    },
    xpReward: 70,
  },
  {
    id: 'chal-2',
    mode: 'diagnosis',
    category: { en: 'WCAG Contrast', ar: 'تباين الألوان' },
    scenarioTitle: { en: 'Low-Contrast Cyan Body Copy', ar: 'نص أزرق فاتح على خلفية زرقاء' },
    prompt: {
      en: 'Body copy in #60A5FA sits over a #1E3A8A card surface (contrast ~2.9:1). Which change fixes accessibility while preserving the midnight-blue theme?',
      ar: 'نص بلون #60A5FA فوق خلفية #1E3A8A يعطي تبايناً ~2.9:1. أي تعديل يحقق المقروئية مع الحفاظ على الطابع الكحلي؟',
    },
    scenarioVisual: 'contrast-fail',
    options: [
      {
        en: 'Switch body text to crisp off-white (#F1F5F9) and reserve bright cyan/blue for large accents or icons.',
        ar: 'تغيير نص المتن إلى الأبيض المائل للرمادي (#F1F5F9) وحصر الأزرق الساطع في اللمسات الكبيرة.',
      },
      {
        en: 'Make the font thinner and add 4px letter-spacing.',
        ar: 'ترفيع سماكة الخط وزيادة التباعد بين الحروف.',
      },
      {
        en: 'Keep the colors and add a thick drop shadow behind 14px body copy.',
        ar: 'الإبقاء على نفس الألوان مع إضافة ظل ثقيل خلف النص الصغير.',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Normal body copy requires at least 4.5:1 luminance contrast (WCAG AA). Off-white on midnight navy achieves 12:1+ effortless legibility.',
      ar: 'نصوص المتن تتطلب تباين 4.5:1 على الأقل، والأبيض الدافئ على الأزرق الليلي يحقق أكثر من 12:1.',
    },
    xpReward: 60,
  },
  {
    id: 'chal-repair-2',
    mode: 'repair',
    repairVariant: 'product-label',
    category: { en: 'Packaging & 60-30-10 Repair', ar: 'إصلاح ملصق تغليف' },
    scenarioTitle: { en: 'Fix the Cluttered Packaging Label Card', ar: 'أصلِح بطاقة ملصق التغليف المزدحمة' },
    prompt: {
      en: 'Repair this packaging card by restoring 60-30-10 calm, grouping product origin cleanly, fixing Arabic script tracking, and adding clear perimeter margins.',
      ar: 'أصلِح هذا الملصق عبر إعادة توزيع 60-30-10، وتصحيح اتصال الحروف العربية، وتجميع البيانات داخل هوامش متوازنة.',
    },
    repairFixes: [
      {
        id: 'palette',
        label: { en: 'Apply 60-30-10 Luxury Contrast', ar: 'تطبيق نسب 60-30-10 الهادئة' },
        detail: { en: 'Replaces noisy 3-way rainbow background with calm midnight + ochre.', ar: 'يستبدل الخلفية الصاخبة بتوازن الكحلي السائد والذهبي الهادئ.' },
      },
      {
        id: 'arabicFix',
        label: { en: 'Restore Arabic Ligature Connection', ar: 'إصلاح اتصال الخط العربي (0em)' },
        detail: { en: 'Removes broken letter-spacing from Arabic label.', ar: 'يزيل التباعد الخاطئ بين الحروف العربية ليعود الخط متصلاً.' },
      },
      {
        id: 'proximity',
        label: { en: 'Group Origin & Weight Together', ar: 'تجميع المصدر والوزن بالتقارب' },
        detail: { en: 'Pairs related product specs cleanly inside one metadata footer.', ar: 'يربط تفاصيل المنشأ والوزن معاً في مجموعة متجانسة.' },
      },
      {
        id: 'safePad',
        label: { en: 'Protect Print Safe Margin', ar: 'حماية هامش الأمان الطباعي' },
        detail: { en: 'Pulls border text safely away from guillotine trim edge.', ar: 'يبعد النصوص عن حافة القص المطبعي بأمان تام.' },
      },
    ],
    explanation: {
      en: 'Packaging must stay legible from across an aisle while keeping bilingual typography crisp inside safe trim lines.',
      ar: 'يتطلب التغليف الناجح وضوحاً عن بُعد، وسلامةً تامة للخط العربي، واحتراماً لهوامش القص الطباعي.',
    },
    xpReward: 80,
  },
  {
    id: 'chal-3',
    mode: 'diagnosis',
    category: { en: 'Typography', ar: 'تنسيق الخطوط' },
    scenarioTitle: { en: 'Four-Font Flyer Overload', ar: 'استخدام أربعة خطوط متنافرة' },
    prompt: {
      en: 'An editorial card mixes Playfair Display, Roboto, Lobster Script, and Comic Sans across one 400px box. How should you refine it?',
      ar: 'بطاقة تحريرية تجمع 4 عائلات خطوط مختلفة في مساحة 400px. ما التصحيح المهني؟',
    },
    scenarioVisual: 'font-clash',
    options: [
      {
        en: 'Apply the 2+1 rule: keep Playfair Display for headlines and one clean sans-serif (Manrope) for body and labels.',
        ar: 'تطبيق قاعدة 2+1: الإبقاء على Playfair للعناوين وخط واحد نظيف مثل Manrope للمتن والتفاصيل.',
      },
      {
        en: 'Make all four fonts italic so they feel connected.',
        ar: 'جعل الخطوط الأربعة مائلة لتبدو مترابطة.',
      },
      {
        en: 'Keep all four fonts but center-align every paragraph.',
        ar: 'إبقاء الخطوط الأربعة مع توسيط جميع الفقرات.',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Restricting a layout to two intentional font families creates contrast without visual noise.',
      ar: 'الاكتفاء بعائلتي خطوط متكاملتين يخلق تبايناً أنيقاً دون فوضى بصرية.',
    },
    xpReward: 60,
  },
  {
    id: 'chal-spot-2',
    mode: 'hotspot',
    category: { en: 'Social Safe Zone · Hotspot', ar: 'مناطق الأمان · اكتشف الأخطاء' },
    scenarioTitle: { en: 'Inspect the 9:16 Story Draft for 3 Mistakes', ar: 'افحص مسودة القصة 9:16 واكتشف 3 أخطاء' },
    prompt: {
      en: 'Find the 3 layout mistakes on this mobile story screen—skip the one element that obeys good design.',
      ar: 'اضغط على 3 عناصر مخطئة في شاشة القصة الطولية هذه وتجنب العنصر السليم.',
    },
    hotspotZones: [
      {
        id: 'sz-top-collision',
        label: { en: 'Event Title Stuck Under Top Profile Bar', ar: 'العنوان مخفي أسفل شريط الحساب العلوي' },
        isFlaw: true,
        feedback: {
          en: 'Flaw spotted! Native profile avatars and close icons cover the top 14% edge.',
          ar: 'خطأ مكتشف! شريط الحساب وأيقونة الإغلاق يحجبان أعلى الشاشة.',
        },
      },
      {
        id: 'sz-safe-card',
        label: { en: 'High-Contrast Midnight Card Surface', ar: 'خلفية البطاقة الداكنة واضحة التباين' },
        isFlaw: false,
        feedback: {
          en: 'Actually, the calm dark slate background gives great low-glare contrast—keep looking for flaws!',
          ar: 'الخلفية الكحلية الهادئة ممتازة ومريحة للعين وليست خطأً.',
        },
      },
      {
        id: 'sz-arabic-broken',
        label: { en: 'Spaced-Out Arabic Tag (تـ صـ مـ يـ م)', ar: 'وسم عربي مفكك الحروف بالتباعد' },
        isFlaw: true,
        feedback: {
          en: 'Flaw spotted! Positive tracking breaks Arabic cursive ligatures.',
          ar: 'خطأ مكتشف! زيادة التباعد تفصل الحروف العربية وتفسد قراءتها.',
        },
      },
      {
        id: 'sz-bottom-cta',
        label: { en: 'Register Button Inside Reply Input Zone', ar: 'زر التسجيل مغطى بخانة الرد السفلية' },
        isFlaw: true,
        feedback: {
          en: 'Flaw spotted! Viewers cannot tap a CTA buried beneath Instagram’s reply bar.',
          ar: 'خطأ مكتشف! لا يمكن الضغط على زر مدفون تحت شريط الرسائل والردود.',
        },
      },
    ],
    explanation: {
      en: 'Always place text titles and tappable CTAs strictly inside the protected central safe window and never track Arabic letters apart.',
      ar: 'ثبّت العناوين وأزرار الإجراء في الوسط المحمي بعيداً عن أشرطة التطبيق، وحافظ على تباعد الحروف العربية عند الصفر.',
    },
    xpReward: 75,
  },
  {
    id: 'chal-4',
    mode: 'diagnosis',
    category: { en: 'Whitespace & Margins', ar: 'الهوامش والمساحة البيضاء' },
    scenarioTitle: { en: 'Edge-Cramped Magazine Card', ar: 'بطاقة مضغوطة الحواف' },
    prompt: {
      en: 'Inside a card, outer padding is 8px while the gap between title and image is 24px. Why does it feel visually broken?',
      ar: 'داخل بطاقة، الحشو الخارجي 8px بينما المسافة بين العنوان والصورة 24px. لماذا تبدو البطاقة مفككة؟',
    },
    scenarioVisual: 'margin-cramp',
    options: [
      {
        en: 'It violates Proximity & Spatial Math: outer container padding must be >= internal spacing so related elements stay grouped.',
        ar: 'لأنها تخالف قانون التقارب: الحشو الخارجي يجب أن يكون أكبر أو مساوياً للفراغات الداخلية لتبقى المجموعة متماسكة.',
      },
      {
        en: 'Because cards should never use padding above 4px.',
        ar: 'لأن البطاقات لا ينبغي أن يزيد حشوها عن 4px.',
      },
      {
        en: 'Because images must touch the border edge on all four sides.',
        ar: 'لأن الصور يجب أن تلتصق بالإطار من كل الجهات.',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When internal gaps exceed outer padding, elements appear closer to neighboring cards than to their own siblings.',
      ar: 'عندما تتجاوز الفواصل الداخلية الحشو الخارجي تبدو العناصر منتمية للخارج لا لبعضها.',
    },
    xpReward: 60,
  },
  {
    id: 'chal-order-2',
    mode: 'order',
    category: { en: 'Production Workflow', ar: 'تسلسل الإنتاج الصحيح' },
    scenarioTitle: { en: 'Order the Studio Design Workflow (1 → 4)', ar: 'رتّب خطوات العمل في الاستوديو (1 ← 4)' },
    prompt: {
      en: 'Click the 4 studio steps in the most effective sequence—from setting structure first down to final accent & print prep.',
      ar: 'رتّب خطوات تصميم البوستر أو الهوية في الاستوديو بالترتيب المنهجي الصحيح من الأساس إلى الإخراج النهائي.',
    },
    orderItems: [
      {
        id: 'step-accent',
        label: { en: 'Add 10% Accent Color & Focal Anchor', ar: 'إضافة لون الإبراز 10% والنقطة البؤرية' },
        roleHint: { en: 'Emphasis pass', ar: 'مرحلة الإبراز' },
      },
      {
        id: 'step-grid',
        label: { en: 'Lock Margins, Columns & Grid Tracks', ar: 'تثبيت الهوامش والأعمدة والشبكة' },
        roleHint: { en: 'Architecture first', ar: 'البنية أولاً' },
      },
      {
        id: 'step-export',
        label: { en: 'Verify WCAG Contrast & Bleed / Safe Zones', ar: 'فحص التباين ومناطق الأمان قبل التصدير' },
        roleHint: { en: 'Quality audit', ar: 'التدقيق النهائي' },
      },
      {
        id: 'step-type',
        label: { en: 'Place Typographic Hierarchy Tiers (2+1 Fonts)', ar: 'توزيع مستويات الخطوط والتسلسل النصي' },
        roleHint: { en: 'Content structure', ar: 'هيكلة النصوص' },
      },
    ],
    correctOrderIds: ['step-grid', 'step-type', 'step-accent', 'step-export'],
    explanation: {
      en: 'Great design starts with structural Grids & Margins (1), establishes clear Type Hierarchy (2), applies restrained Accent Emphasis (3), and finishes with Contrast & Safe-Zone Verification (4).',
      ar: 'العمل الاحترافي يبدأ بالشبكة والهوامش (1)، ثم التسلسل الطباعي (2)، ثم لمسة الإبراز اللونية (3)، وأخيراً التدقيق قبل التصدير (4).',
    },
    xpReward: 70,
  },
];

export const RESOURCES: ResourceItem[] = [
  // Colors
  {
    id: 'res-coolors',
    group: 'Colors',
    title: { en: 'Coolors — Fast Palette Generator', ar: 'Coolors — مولّد لوحات الألوان السريع' },
    description: {
      en: 'Generate balanced 5-color palettes, lock anchor hues, check contrast ratios, and simulate color blindness.',
      ar: 'توليد باليتات متوازنة من 5 ألوان، تثبيت الدرجات الأساسية، وفحص التباين وعمى الألوان.',
    },
    url: 'https://coolors.co/',
    attributionNote: { en: 'coolors.co · Free web palette studio', ar: 'coolors.co · أداة ويب مجانية للألوان' },
  },
  {
    id: 'res-adobe-color',
    group: 'Colors',
    title: { en: 'Adobe Color — Harmony & Color Wheel', ar: 'Adobe Color — عجلة التناسق اللوني' },
    description: {
      en: 'Build complementary, analogous, and triadic schemes, extract palettes from photos, and test WCAG accessibility.',
      ar: 'بناء علاقات لونية متكاملة وثلاثية، استخراج الألوان من الصور، وفحص التباين.',
    },
    url: 'https://color.adobe.com/',
    attributionNote: { en: 'color.adobe.com · Free color theory lab', ar: 'color.adobe.com · مختبر مجاني لنظرية الألوان' },
  },
  {
    id: 'res-huemint',
    group: 'Colors',
    title: { en: 'Huemint — Context-Aware Color Testing', ar: 'Huemint — اختبار الألوان على تصاميم حقيقية' },
    description: {
      en: 'Preview how generated dominant, secondary, and accent colors behave on real posters, brand cards, and UI layouts.',
      ar: 'معاينة توزيع اللون السائد والثانوي والإبراز مباشرة على بوسترات وواجهات حقيقية.',
    },
    url: 'https://huemint.com/',
    attributionNote: { en: 'huemint.com · Palette preview engine', ar: 'huemint.com · محرك معاينة اللوحات اللونية' },
  },
  {
    id: 'res-realtime-colors',
    group: 'Colors',
    title: { en: 'Realtime Colors — Live 60-30-10 Tester', ar: 'Realtime Colors — تجربة قاعدة 60-30-10 مباشرة' },
    description: {
      en: 'Test background, text, primary, and accent colors together on a live page layout before committing to tokens.',
      ar: 'اختبار ألوان الخلفية والنص والإبراز معاً على تخطيط مباشر قبل اعتماد الهوية.',
    },
    url: 'https://www.realtimecolors.com/',
    attributionNote: { en: 'realtimecolors.com · Interactive palette preview', ar: 'realtimecolors.com · أداة اختبار مباشرة' },
  },

  // Typography
  {
    id: 'res-google-fonts',
    group: 'Typography',
    title: { en: 'Google Fonts — Bilingual Latin & Arabic Catalog', ar: 'Google Fonts — مكتبة الخطوط اللاتينية والعربية' },
    description: {
      en: 'Open-source typefaces including Playfair Display, Manrope, IBM Plex Sans Arabic, Tajawal, and Cairo.',
      ar: 'خطوط مفتوحة المصدر تشمل Playfair Display وManrope وIBM Plex Sans Arabic وتجول والقاهرة.',
    },
    url: 'https://fonts.google.com/',
    attributionNote: { en: 'fonts.google.com · Open Font License (OFL)', ar: 'fonts.google.com · خطوط مجانية مفتوحة المصدر' },
  },
  {
    id: 'res-fontshare',
    group: 'Typography',
    title: { en: 'Fontshare — Curated Display & Sans Families', ar: 'Fontshare — عائلات خطوط احترافية مجانية' },
    description: {
      en: 'Free high-craft fonts by Indian Type Foundry with full weight ranges for modern posters and editorial titles.',
      ar: 'مجموعة خطوط عصرية مجانية للاستخدام الشخصي والتجاري بأوزان متعددة للعناوين والهويات.',
    },
    url: 'https://www.fontshare.com/',
    attributionNote: { en: 'fontshare.com · 100% free font service', ar: 'fontshare.com · خدمة خطوط مجانية بالكامل' },
  },
  {
    id: 'res-fonts-in-use',
    group: 'Typography',
    title: { en: 'Fonts In Use — Real Poster & Editorial Archive', ar: 'Fonts In Use — أرشيف الخطوط في أعمال حقيقية' },
    description: {
      en: 'Browse thousands of books, posters, and brand identities indexed by typeface pairing and grid context.',
      ar: 'استعراض آلاف البوسترات والمجلات والهويات مصنّفة حسب الخطوط المستخدمة وطريقة تنسيقها.',
    },
    url: 'https://fontsinuse.com/',
    attributionNote: { en: 'fontsinuse.com · Typography archive', ar: 'fontsinuse.com · أرشيف تطبيقي للخطوط' },
  },
  {
    id: 'res-typewolf',
    group: 'Typography',
    title: { en: 'Typewolf — Font Pairing & Hierarchy Guides', ar: 'Typewolf — دليل تنسيق الخطوط وبناء التباين' },
    description: {
      en: 'Independent typography resource highlighting reliable display-plus-body combinations and typesetting checklists.',
      ar: 'مرجع متخصص في اختيار ثنائيات العناوين والنصوص وتجنب أخطاء التباين الطباعي.',
    },
    url: 'https://www.typewolf.com/',
    attributionNote: { en: 'typewolf.com · Editorial type reference', ar: 'typewolf.com · مرجع تحريري للخطوط' },
  },

  // YouTube
  {
    id: 'res-yt-satori',
    group: 'YouTube',
    title: { en: 'Satori Graphics — Composition & Poster Craft', ar: 'Satori Graphics — أساسيات التكوين وتصميم البوستر' },
    description: {
      en: 'Focused video breakdowns on grid alignment, negative space, visual hierarchy, and logo geometry.',
      ar: 'شروحات عملية دقيقة حول الشبكات، الفراغ السلبي، التسلسل البصري، وهندسة الشعارات.',
    },
    url: 'https://www.youtube.com/@SatoriGraphics',
    attributionNote: { en: 'YouTube · Visual & vector design tutorials', ar: 'يوتيوب · دروس تصميم جرافيكي بالإنجليزية' },
  },
  {
    id: 'res-yt-futur',
    group: 'YouTube',
    title: { en: 'The Futur — Live Critiques & Art Direction', ar: 'The Futur — نقد التصاميم والإخراج الفني' },
    description: {
      en: 'Watch real design critiques demonstrating how tightening spacing and hierarchy fixes weak posters immediately.',
      ar: 'جلسات نقد حقيقية تشرح كيف يصنع تعديل المسافات وحجم العنوان فرقاً فورياً في التصميم.',
    },
    url: 'https://www.youtube.com/@thefutur',
    attributionNote: { en: 'YouTube · Critique & branding systems', ar: 'يوتيوب · نقد إبداعي وأنظمة هوية' },
  },
  {
    id: 'res-yt-flux',
    group: 'YouTube',
    title: { en: 'Flux Academy — Layout Grids & UI Systems', ar: 'Flux Academy — شبكات التخطيط وأنظمة الواجهات' },
    description: {
      en: 'Clear step-by-step lessons on visual balance, spacing rhythm, color application, and modern digital layouts.',
      ar: 'دروس منظمة خطوة بخطوة حول التوازن البصري، إيقاع المسافات، وتطبيق الألوان.',
    },
    url: 'https://www.youtube.com/@FluxAcademy',
    attributionNote: { en: 'YouTube · Digital layout & portfolio craft', ar: 'يوتيوب · تخطيط الواجهات والبورتفوليو' },
  },
  {
    id: 'res-yt-makram',
    group: 'YouTube',
    title: { en: 'Mostafa Makram — Arabic Design Courses', ar: 'مصطفى مكرم — كورسات التصميم الجرافيكي بالعربية' },
    description: {
      en: 'Structured Arabic playlists covering Photoshop, Illustrator, social media visuals, and color grading.',
      ar: 'قوائم تشغيل عربية شاملة لتعلم فوتوشوب وإليستريتور وتصميم إعلانات السوشيال ميديا.',
    },
    url: 'https://www.youtube.com/@mostafamakram',
    attributionNote: { en: 'YouTube · Arabic graphic design courses', ar: 'يوتيوب · قناة عربية لتعليم التصميم' },
  },

  // Design Apps
  {
    id: 'res-app-figma',
    group: 'Design Apps',
    title: { en: 'Figma — Collaborative Layout & UI Studio', ar: 'Figma — استوديو التصميم الشبكي والواجهات' },
    description: {
      en: 'Industry-standard browser tool for grids, Auto Layout frames, vector graphics, and interactive prototypes.',
      ar: 'الأداة القياسية لبناء الشبكات والإطارات المتجاوبة والرسوم المتجهة والنماذج التفاعلية مجاناً.',
    },
    url: 'https://www.figma.com/',
    attributionNote: { en: 'figma.com · Free starter plan in browser', ar: 'figma.com · مجاني عبر المتصفح' },
  },
  {
    id: 'res-app-canva',
    group: 'Design Apps',
    title: { en: 'Canva — Rapid Posters & Social Layouts', ar: 'Canva — تصميم البوسترات والعروض بسرعة' },
    description: {
      en: 'Accessible browser studio for applying margin discipline, font pairing, and clean presentation decks.',
      ar: 'منصة سريعة لتطبيق قواعد الهوامش وتنسيق الخطوط وتصميم البوسترات والعروض.',
    },
    url: 'https://www.canva.com/',
    attributionNote: { en: 'canva.com · Web & mobile design tool', ar: 'canva.com · يعمل على الويب والهاتف' },
  },
  {
    id: 'res-app-photopea',
    group: 'Design Apps',
    title: { en: 'Photopea — Free Browser PSD & Mockup Editor', ar: 'Photopea — محرر صور وملفات PSD مجاني بالمتصفح' },
    description: {
      en: 'Full layer-based raster editor supporting PSD smart objects, masks, and export without installation.',
      ar: 'محرر صور متكامل يدعم الطبقات وملفات PSD والموكاب مباشرة من المتصفح دون تثبيت.',
    },
    url: 'https://www.photopea.com/',
    attributionNote: { en: 'photopea.com · Zero-install web editor', ar: 'photopea.com · محرر مجاني بدون تثبيت' },
  },
  {
    id: 'res-app-inkscape',
    group: 'Design Apps',
    title: { en: 'Inkscape — Open-Source Vector Illustrator', ar: 'Inkscape — برنامج رسوم متجهة مجاني ومفتوح المصدر' },
    description: {
      en: 'Precision Bézier paths, typography outlines, and print-ready SVG/PDF vector editing for logos and posters.',
      ar: 'أداة مجانية احترافية لرسم المسارات الهندسية والشعارات وتصدير ملفات SVG وPDF للطباعة.',
    },
    url: 'https://inkscape.org/',
    attributionNote: { en: 'inkscape.org · Open-source desktop app', ar: 'inkscape.org · مفتوح المصدر لسطح المكتب' },
  },

  // Stock Photos
  {
    id: 'res-photo-unsplash',
    group: 'Stock Photos',
    title: { en: 'Unsplash — Editorial & Studio Photography', ar: 'Unsplash — صور فوتوغرافية عالية الدقة' },
    description: {
      en: 'Curated architectural, product, and portrait photography ideal for minimalist posters and cover spreads.',
      ar: 'مكتبة صور معمارية وإبداعية مجانية مثالية لأغلفة المجلات والبوسترات الحديثة.',
    },
    url: 'https://unsplash.com/',
    attributionNote: { en: 'unsplash.com · Free high-res license', ar: 'unsplash.com · صور مجانية عالية الدقة' },
  },
  {
    id: 'res-photo-pexels',
    group: 'Stock Photos',
    title: { en: 'Pexels — Curated Photos & Lighting Moods', ar: 'Pexels — صور وخامات بإضاءة استوديو' },
    description: {
      en: 'Searchable library of clean portrait, workspace, and abstract texture photos with color filtering.',
      ar: 'مكتبة قابلة للبحث باللون والموضوع لصور العمل والخامات والتفاصيل البصرية.',
    },
    url: 'https://www.pexels.com/',
    attributionNote: { en: 'pexels.com · Free for personal & commercial use', ar: 'pexels.com · مجاني للاستخدام الشخصي والتجاري' },
  },
  {
    id: 'res-photo-pixabay',
    group: 'Stock Photos',
    title: { en: 'Pixabay — Photos, Cutouts & Visual Assets', ar: 'Pixabay — صور ومفرغات وعناصر بصرية مجانية' },
    description: {
      en: 'Broad collection of royalty-free photography, isolated PNG elements, and editorial textures.',
      ar: 'مجموعة واسعة من الصور المفرغة والخامات الجاهزة للتدريب والتطبيق.',
    },
    url: 'https://pixabay.com/',
    attributionNote: { en: 'pixabay.com · Pixabay Content License', ar: 'pixabay.com · أصول مجانية بدون حقوق مقيدة' },
  },
  {
    id: 'res-photo-kaboompics',
    group: 'Stock Photos',
    title: { en: 'Kaboompics — Photoshoots with Color Palettes', ar: 'Kaboompics — جلسات تصوير مع باليت ألوان جاهز' },
    description: {
      en: 'Cohesive photoshoot sets where every image includes its extracted palette for effortless moodboard building.',
      ar: 'سلاسل تصوير متناسقة تتضمن استخراج باليت الألوان الخاص بكل صورة لبناء Moodboard متكامل.',
    },
    url: 'https://kaboompics.com/',
    attributionNote: { en: 'kaboompics.com · Moodboard-ready shoots', ar: 'kaboompics.com · صور مع أكواد ألوانها' },
  },

  // Icons & Stickers
  {
    id: 'res-icons-lucide',
    group: 'Icons & Stickers',
    title: { en: 'Lucide Icons — Clean Consistent SVG Icons', ar: 'Lucide Icons — مكتبة أيقونات متجهة متناسقة' },
    description: {
      en: 'Lightweight 24px stroke icon family with uniform visual weight for interfaces, infographics, and badges.',
      ar: 'مكتبة أيقونات خفيفة بسمك موحد مثالية للواجهات والإنفوجرافيك والعلامات الإرشادية.',
    },
    url: 'https://lucide.dev/',
    attributionNote: { en: 'lucide.dev · Open-source ISC SVG library', ar: 'lucide.dev · مكتبة SVG مجانية مفتوحة المصدر' },
  },
  {
    id: 'res-icons-flaticon',
    group: 'Icons & Stickers',
    title: { en: 'Flaticon — Icon Packs & Vector Stickers', ar: 'Flaticon — حزم الأيقونات والملصقات المتجهة' },
    description: {
      en: 'Millions of categorized icons and cohesive sticker packs for social posts, slides, and mobile badges.',
      ar: 'ملايين الأيقونات وحزم الستيكرات المصنفة لمنشورات التواصل والعروض التقديمية.',
    },
    url: 'https://www.flaticon.com/',
    attributionNote: { en: 'flaticon.com · Free with attribution / SVG', ar: 'flaticon.com · مجاني مع ذكر المصدر' },
  },
  {
    id: 'res-icons-storyset',
    group: 'Icons & Stickers',
    title: { en: 'Storyset — Editable Vector Illustrations', ar: 'Storyset — رسومات متجهة قابلة لتغيير الألوان' },
    description: {
      en: 'Customize character poses, hide background layers, and recolor flat scenes to match your brand palette.',
      ar: 'تعديل ألوان الشخصيات وإخفاء العناصر لتتطابق الرسومات التوضيحية مع باليت مشروعك.',
    },
    url: 'https://storyset.com/',
    attributionNote: { en: 'storyset.com · Customizable SVG & PNG', ar: 'storyset.com · رسومات SVG قابلة للتخصيص' },
  },
  {
    id: 'res-icons-freepik',
    group: 'Icons & Stickers',
    title: { en: 'Freepik — Mockups, Stickers & Vectors', ar: 'Freepik — موكاب، ملصقات، وعناصر جرافيك' },
    description: {
      en: 'Extensive library of print mockups, sticker sheets, geometric badges, and editable PSD scenes.',
      ar: 'مكتبة ضخمة لقوالب العرض (Mockups) وصفحات الملصقات والرسوم المتجهة القابلة للتعديل.',
    },
    url: 'https://www.freepik.com/',
    attributionNote: { en: 'freepik.com · Free tier with attribution', ar: 'freepik.com · باقة مجانية مع ذكر المصدر' },
  },

  // Learning & UI
  {
    id: 'res-learn-canva-school',
    group: 'Learning & UI',
    title: { en: 'Canva Design School — Visual Hierarchy & Principles', ar: 'مدرسة Canva للتصميم — مبادئ التسلسل البصري' },
    description: {
      en: 'Official free tutorials on composition, color pairing, and structured layout hierarchy without clutter.',
      ar: 'دروس رسمية مجانية حول التكوين وتنسيق الألوان وبناء التسلسل البصري باحترافية.',
    },
    url: 'https://www.canva.com/learn/design/',
    attributionNote: { en: 'canva.com/learn · Official design tutorials', ar: 'canva.com/learn · دروس تصميم رسمية مجانية' },
  },
  {
    id: 'res-learn-laws-of-ux',
    group: 'Learning & UI',
    title: { en: 'Laws of UX — Visual & Cognitive Principles', ar: 'Laws of UX — مبادئ الإدراك وتنظيم الواجهة' },
    description: {
      en: 'Clear illustrated cards explaining Proximity, Similarity, Miller’s Law, and visual hierarchy behavior.',
      ar: 'بطاقات مرجعية تشرح قوانين التقارب والتشابه وتقليل الحمل البصري في التصميم.',
    },
    url: 'https://lawsofux.com/',
    attributionNote: { en: 'lawsofux.com · Free visual psychology guide', ar: 'lawsofux.com · دليل مجاني لسيكولوجيا التصميم' },
  },
  {
    id: 'res-learn-behance',
    group: 'Learning & UI',
    title: { en: 'Behance — Brand & Poster Case Studies', ar: 'Behance — دراسات حالة للهويات والبوسترات' },
    description: {
      en: 'Study complete creative processes from moodboard and grid construction to typography specs and mockups.',
      ar: 'استكشاف مشاريع متكاملة من مرحلة الفكرة والشبكة والخطوط حتى التطبيق النهائي.',
    },
    url: 'https://www.behance.net/',
    attributionNote: { en: 'behance.net · Creative portfolio showcase', ar: 'behance.net · منصة أعمال ودراسات حالة' },
  },
  {
    id: 'res-learn-wcag',
    group: 'Learning & UI',
    title: { en: 'W3C WCAG 2.2 Contrast Guidelines', ar: 'معايير W3C للتباين وإتاحة القراءة' },
    description: {
      en: 'Authoritative specification for luminance contrast ratios across normal text, display headings, and UI controls.',
      ar: 'المرجع القياسي لحساب نسب السطوع والتباين بين النصوص والخلفيات.',
    },
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
    attributionNote: { en: 'w3.org · W3C Accessibility Initiative', ar: 'w3.org · مبادرة إتاحة الويب W3C' },
  },
];

export interface CommunityNote {
  id: string;
  author: string;
  role: BiText;
  topic: BiText;
  note: BiText;
  likes: number;
}

export const INITIAL_COMMUNITY_NOTES: CommunityNote[] = [
  {
    id: 'comm-1',
    author: 'Nofi',
    role: { en: 'Founder · LEARN DESIGN', ar: 'مؤسس · LEARN DESIGN' },
    topic: { en: 'Why Whitespace Wins', ar: 'لماذا تنتصر المساحة البيضاء' },
    note: {
      en: 'When critiquing student posters, removing 20% of decorative clutter almost always doubles the clarity of the headline.',
      ar: 'عند نقد بوسترات الطلبة، غالباً ما يؤدي إزالة 20% من العناصر الزخرفية إلى مضاعفة وضوح العنوان.',
    },
    likes: 24,
  },
  {
    id: 'comm-2',
    author: 'Yasmine K.',
    role: { en: 'NEURON Design Member', ar: 'عضوة تصميم في نيورون' },
    topic: { en: 'Bilingual Poster Grids', ar: 'شبكات البوسترات ثنائية اللغة' },
    note: {
      en: 'Pairing IBM Plex Sans Arabic with Manrope in the Typography Lab solved the baseline jump on our bilingual event flyers.',
      ar: 'تنسيق خط IBM Plex Sans Arabic مع Manrope في مختبر الخطوط حلّ مشكلة تفاوت الأسطر في إعلاناتنا الثنائية.',
    },
    likes: 18,
  },
  {
    id: 'comm-3',
    author: 'Amine B.',
    role: { en: 'Visual Systems Learner', ar: 'متعلم أنظمة بصرية' },
    topic: { en: '60-30-10 Discipline', ar: 'انضباط قاعدة 60-30-10' },
    note: {
      en: 'Limiting warm yellow strictly to primary buttons and focal circles made our workshop slides feel immediately calm and authoritative.',
      ar: 'حصر اللون الأصفر في أزرار الإجراء ونقطة تركيز واحدة منح عروض الورش هدوءاً وثباتاً احترافياً.',
    },
    likes: 15,
  },
];
