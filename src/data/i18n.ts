export type Lang = 'en' | 'ar';

export interface BiText {
  en: string;
  ar: string;
}

export function tBi(text: BiText, lang: Lang): string {
  return lang === 'ar' ? text.ar : text.en;
}

export const UI_COPY = {
  brandSub: { en: 'BY NEURON', ar: 'من نيورون' },
  tagline: { en: 'Learn. Explore. Create.', ar: 'تعلّم. استكشف. أبدِع.' },
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    learn: { en: 'Learn', ar: 'تعلّم' },
    create: { en: 'Create', ar: 'أبدِع' },
    labs: { en: 'Labs', ar: 'المختبرات' },
    challenges: { en: 'Challenges', ar: 'التحديات' },
    explore: { en: 'Explore', ar: 'استكشف' },
    profile: { en: 'Profile', ar: 'الملف' },
    progress: { en: 'My Progress', ar: 'تقدمي' },
    admin: { en: 'Studio Console', ar: 'لوحة الاستوديو' },
    soundOn: { en: 'Sound Effects: ON', ar: 'المؤثرات الصوتية: مفعّلة' },
    soundOff: { en: 'Sound Effects: OFF', ar: 'المؤثرات الصوتية: متوقفة' },
  },
  subnav: {
    academy: { en: 'Design Academy', ar: 'أكاديمية التصميم' },
    dictionary: { en: 'Design Dictionary', ar: 'قاموس التصميم' },
    playground: { en: 'Layout Playground', ar: 'ملعب التخطيط' },
    posterLab: { en: 'Poster Studio', ar: 'استوديو البوستر' },
    colorLab: { en: 'Color Lab', ar: 'مختبر الألوان' },
    typographyLab: { en: 'Typography Lab', ar: 'مختبر الخطوط' },
    inspiration: { en: 'Inspiration Gallery', ar: 'معرض الإلهام' },
    critique: { en: 'Design Critique', ar: 'نقد التصميم' },
    resources: { en: 'Resource Library', ar: 'مكتبة الموارد' },
    community: { en: 'Community Wall', ar: 'جدار المجتمع' },
  },
  hero: {
    kicker: { en: 'NEURON Creative Learning Studio', ar: 'استوديو نيورون للتعلّم الإبداعي' },
    title: {
      en: 'Master Graphic Design Through Visual Clarity & Practice',
      ar: 'أتقن التصميم الجرافيكي عبر الوضوح البصري والتطبيق العملي',
    },
    subtitle: {
      en: 'An interactive bilingual studio for visual hierarchy, typography pairings, color systems, editorial grids, and real poster critique.',
      ar: 'استوديو تفاعلي ثنائي اللغة لتعلّم التسلسل البصري، تنسيق الخطوط، أنظمة الألوان، الشبكات التحريرية، ونقد البوسترات الحقيقي.',
    },
    primaryCta: { en: 'Start Learning', ar: 'ابدأ التعلّم' },
    secondaryCta: { en: 'Open Poster Studio', ar: 'افتح استوديو البوستر' },
    pauseArt: { en: 'Pause Motion', ar: 'إيقاف الحركة' },
    playArt: { en: 'Resume Motion', ar: 'تشغيل الحركة' },
  },
  home: {
    metrics: [
      { value: '18', label: { en: 'Visual & Infographic Lessons', ar: 'درساً وإنفوجرافيك تفاعلياً' } },
      { value: '36', label: { en: 'Visual Dictionary Terms', ar: 'مصطلحاً بصرياً' } },
      { value: '10', label: { en: 'Real Interactive Challenges', ar: 'تحديات تطبيقية حقيقية' } },
      { value: 'EN / AR', label: { en: 'Bilingual Studio Labs', ar: 'مختبرات ثنائية اللغة' } },
    ],
    studioOverviewTitle: {
      en: 'Structured Around Real Design Craft',
      ar: 'منهجية مبنية على حرفة التصميم الحقيقية',
    },
    studioOverviewDesc: {
      en: 'Move smoothly between annotated real-world specimens, hands-on color and typography laboratories, and side-by-side critique comparisons.',
      ar: 'انتقل بسلاسة بين النماذج الواقعية المشروحة، ومختبرات الألوان والخطوط التفاعلية، ومقارنات النقد البصري.',
    },
    featuredTitle: {
      en: 'Real Design Specimens, Dissected',
      ar: 'نماذج تصميم حقيقية مشروحة بصرياً',
    },
    featuredDesc: {
      en: 'Every lesson pairs authentic poster, editorial, packaging, and branding photography with clickable teaching callouts.',
      ar: 'يربط كل درس صوراً ونماذج حقيقية للبوسترات والمجلات والتغليف والهوية البصرية مع نقاط شرح تفاعلية.',
    },
    workflowTitle: {
      en: 'Studio Workflow & Canva Integration',
      ar: 'سير العمل الاحترافي وتكامل Canva',
    },
    workflowDesc: {
      en: 'Understand the grid, hierarchy, and color discipline behind professional templates so you customize tools like Canva with intention rather than guesswork.',
      ar: 'افهم قواعد الشبكة والتسلسل البصري والألوان خلف القوالب الاحترافية لتستخدم أدوات مثل Canva بوعي إبداعي لا بالتخمين.',
    },
  },
  footer: {
    desc: {
      en: 'An independent interactive graphic design learning platform and creative studio under NEURON — Artificial Intelligence & Informatics Club.',
      ar: 'منصة تفاعلية مستقلة لتعلّم التصميم الجرافيكي واستوديو إبداعي تابع لنادي نيورون للذكاء الاصطناعي والمعلوماتية.',
    },
    attribution: {
      en: 'Created and managed by Nofi — LEARN DESIGN, a creative initiative by NEURON.',
      ar: 'تم الإنشاء والإدارة بواسطة نوفي — LEARN DESIGN، مبادرة إبداعية من نادي نيورون.',
    },
    destinations: { en: 'Destinations', ar: 'الأقسام الرئيسية' },
    tools: { en: 'Labs & Studios', ar: 'المختبرات والاستوديو' },
    community: { en: 'Community & Official', ar: 'المجتمع والروابط الرسمية' },
    copyright: {
      en: '© 2026 LEARN DESIGN · NEURON — Artificial Intelligence & Informatics Club.',
      ar: '© 2026 LEARN DESIGN · نادي نيورون للذكاء الاصطناعي والمعلوماتية.',
    },
  },
  mentor: {
    buttonLabel: { en: 'Design Mentor', ar: 'مرشد التصميم' },
    title: { en: 'Studio Design Mentor', ar: 'مرشد استوديو التصميم' },
    subtitle: {
      en: 'Ask about hierarchy, typography, contrast, or layout critique',
      ar: 'اسأل عن التسلسل البصري، الخطوط، التباين، أو نقد التصميم',
    },
    placeholder: {
      en: 'Ask how to improve poster hierarchy or pair Arabic & Latin fonts...',
      ar: 'اسأل كيف تحسّن التسلسل البصري لبوستر أو تنسق الخطوط...',
    },
    send: { en: 'Send', ar: 'إرسال' },
    fastMode: { en: 'Fast Tips', ar: 'رد سريع' },
    studioMode: { en: 'Studio Mentor', ar: 'مرشد متعمق' },
    clear: { en: 'New Thread', ar: 'محادثة جديدة' },
  },
};
