/* ==========================================================================
   NEURON — DESIGN CORNER | Inspiration Gallery, Resources & Community Showcase
   Original SVG compositions (no unauthorized external copyrighted artwork)
   and verified official resource URLs.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  const INSPIRATION_CATEGORIES = [
    'All',
    'Poster Gallery',
    'Typography Inspiration',
    'Color Inspiration',
    'Branding Inspiration',
    'Layout Inspiration',
    'Editorial Inspiration',
    'Experimental Design'
  ];

  const INSPIRATION_ITEMS = [
    {
      id: 'insp-1',
      title: 'Swiss Modular Robotics Symposium',
      category: 'Poster Gallery',
      palette: ['#0B1933', '#142746', '#F5C928', '#FFFFFF'],
      typography: 'Space Grotesk Bold + JetBrains Mono metadata',
      composition: 'Asymmetric 4-column grid anchoring a geometric yellow orbit against crisp left-aligned titles.',
      hierarchy: '3-tier hierarchy: 1) Symposium Title, 2) Orbit Focal Diagram, 3) Mono Logistics Footer.',
      principles: ['Grid Systems', 'Asymmetrical Balance', 'High Value Contrast'],
      lessons: 'Even complex technical topics feel effortless when locked to consistent column gutters and 3 clear hierarchy sizes.',
      svgTheme: 'swiss-poster'
    },
    {
      id: 'insp-2',
      title: 'Editorial Issue 04 — Clean Paper Monograph',
      category: 'Editorial Inspiration',
      palette: ['#FFFFFF', '#17191F', '#F5C928', '#525B6B'],
      typography: 'Playfair Display Italic + Inter Regular (1.65 leading)',
      composition: 'Generous 15% outer margins framing an editorial serif lead with subtle ruled metadata.',
      hierarchy: 'Expressive serif title leads softly into structured body columns and subtle mono folios.',
      principles: ['White Space', 'Editorial Pacing', 'Typography Contrast'],
      lessons: 'Clean white surfaces reduce noise while giving classic serifs room to breathe.',
      svgTheme: 'editorial-spread'
    },
    {
      id: 'insp-3',
      title: 'Kinetic Scale — Experimental Type Study',
      category: 'Typography Inspiration',
      palette: ['#142746', '#F5C928', '#FFFFFF', '#0B1933'],
      typography: 'Syne ExtraBold oversized glyphs + Inter micro-labels',
      composition: 'Cropped oversized letterforms act as sculptural backdrop while clean date specs stay crisp.',
      hierarchy: 'Extreme scale contrast (72px vs. 11px) creates immediate visual magnetism.',
      principles: ['Scale Contrast', 'Figure-Ground', 'Controlled Experimentation'],
      lessons: 'When hero typography becomes experimental artwork, keep practical logistics ultra-clean and predictable.',
      svgTheme: 'experimental-type'
    },
    {
      id: 'insp-4',
      title: 'Chromatic Horizon — Nocturne Palette Study',
      category: 'Color Inspiration',
      palette: ['#0B1933', '#142746', '#F5C928', '#FFFFFF'],
      typography: 'Manrope SemiBold + JetBrains Mono HEX swatches',
      composition: 'Deep navy foundation punctuated by one luminous yellow accent focal point.',
      hierarchy: 'Color temperature separation pulls the yellow badge forward cleanly without clutter.',
      principles: ['60-30-10 Proportion', 'Warm vs Cool Contrast', 'WCAG Clarity'],
      lessons: 'Restraining warm accents to 5–10% of the canvas makes navy palettes feel sharp and balanced.',
      svgTheme: 'color-study'
    },
    {
      id: 'insp-5',
      title: 'NEURON Sub-Brand Identity Grid',
      category: 'Branding Inspiration',
      palette: ['#0B1933', '#142746', '#F5C928', '#FFFFFF'],
      typography: 'Manrope 800 Wordmark + Playfair Display Editorial Tagline',
      composition: 'Cohesive dual-mark system uniting geometric node emblem with editorial wordmark lockup.',
      hierarchy: 'Parent organization mark anchors trust; sub-initiative lockup expresses creative focus.',
      principles: ['Repetition', 'Brand Architecture', 'Monochrome Scalability'],
      lessons: 'Clear brand systems separate parent club authority from initiative personality through intentional color & type roles.',
      svgTheme: 'brand-system'
    },
    {
      id: 'insp-6',
      title: '12-Column Responsive Academy Wireframe',
      category: 'Layout Inspiration',
      palette: ['#0B1933', '#142746', '#F5C928', '#FFFFFF'],
      typography: 'Inter SemiBold UI headers + regular card summaries',
      composition: 'Modular bento card arrangement balancing a 2-column feature panel against compact metric tiles.',
      hierarchy: 'Consistent 16px internal padding and 24px card gaps group each module unmistakably via Proximity.',
      principles: ['Proximity', 'Alignment', 'Modular Rhythm'],
      lessons: 'Consistent spacing intervals make dense dashboards look calm without heavy borders.',
      svgTheme: 'bento-layout'
    },
    {
      id: 'insp-7',
      title: 'Bauhaus Form & Signal Poster',
      category: 'Experimental Design',
      palette: ['#FFFFFF', '#17191F', '#F5C928', '#0B1933'],
      typography: 'Geometric Sans-Serif all-caps tight tracking',
      composition: 'Circle, triangle, and diagonal bar intersecting along a crisp 45-degree Bauhaus dynamic axis.',
      hierarchy: 'Primary geometric cluster anchors upper-right while tight title anchors bottom-left.',
      principles: ['Diagonal Tension', 'Geometric Primitives', 'Negative Space'],
      lessons: 'Three flat geometric primitives arranged with bold negative space rival complex 3D renders.',
      svgTheme: 'bauhaus-signal'
    }
  ];

  const RESOURCE_CATEGORIES = ['All', 'Fonts', 'Colors', 'Images', 'Icons', 'Design Tools'];

  const RESOURCES = [
    {
      id: 'res-gfonts',
      name: 'Google Fonts',
      category: 'Fonts',
      url: 'https://fonts.google.com/',
      description: 'Open-source library of over 1,500 high-craft typefaces ready for web, print, and UI mockups.',
      usage: 'Free for personal, academic, and commercial projects (OFL).'
    },
    {
      id: 'res-fontshare',
      name: 'Fontshare',
      category: 'Fonts',
      url: 'https://www.fontshare.com/',
      description: 'Curated studio-quality free fonts launched by the Indian Type Foundry—ideal for modern posters and branding.',
      usage: 'Free for personal and commercial use under ITF Free Font License.'
    },
    {
      id: 'res-fontpair',
      name: 'Fontpair',
      category: 'Fonts',
      url: 'https://www.fontpair.co/',
      description: 'Practical pairing inspiration showcasing tested Google Font headline + body combinations.',
      usage: 'Free inspiration reference.'
    },
    {
      id: 'res-coolors',
      name: 'Coolors',
      category: 'Colors',
      url: 'https://coolors.co/',
      description: 'Fast palette generator, contrast checker, and gradient builder for exploring color schemes.',
      usage: 'Free web generator with optional pro features.'
    },
    {
      id: 'res-adobe-color',
      name: 'Adobe Color Wheel',
      category: 'Colors',
      url: 'https://color.adobe.com/',
      description: 'Interactive harmony wheel and WCAG contrast accessibility tools for designers.',
      usage: 'Free web tool.'
    },
    {
      id: 'res-webaim',
      name: 'WebAIM Contrast Checker',
      category: 'Colors',
      url: 'https://webaim.org/resources/contrastchecker/',
      description: 'Industry-standard WCAG AA/AAA foreground-to-background contrast validator.',
      usage: 'Free accessibility utility.'
    },
    {
      id: 'res-unsplash',
      name: 'Unsplash',
      category: 'Images',
      url: 'https://unsplash.com/',
      description: 'High-resolution photography contributed by photographers worldwide for posters, editorial layouts, and mockups.',
      usage: 'Free under Unsplash License (check model/trademark rules for commercial ads).'
    },
    {
      id: 'res-pexels',
      name: 'Pexels',
      category: 'Images',
      url: 'https://www.pexels.com/',
      description: 'Free stock photography and video library curated for creative projects and student presentations.',
      usage: 'Free under Pexels License.'
    },
    {
      id: 'res-lucide',
      name: 'Lucide Icons',
      category: 'Icons',
      url: 'https://lucide.dev/',
      description: 'Clean, consistent open-source SVG icon set with crisp 2px strokes—ideal for modern web interfaces.',
      usage: 'Open-source ISC License.'
    },
    {
      id: 'res-phosphor',
      name: 'Phosphor Icons',
      category: 'Icons',
      url: 'https://phosphoricons.com/',
      description: 'Flexible icon family supporting thin, light, regular, bold, fill, and duotone weights.',
      usage: 'Open-source MIT License.'
    },
    {
      id: 'res-figma',
      name: 'Figma',
      category: 'Design Tools',
      url: 'https://www.figma.com/',
      description: 'Collaborative browser-based interface, vector, and poster design studio.',
      usage: 'Free Starter & Education plans available.'
    },
    {
      id: 'res-canva',
      name: 'Canva',
      category: 'Design Tools',
      url: 'https://www.canva.com/',
      description: 'Accessible visual layout platform for quick campus flyers, presentations, and social graphics.',
      usage: 'Free tier + Education access.'
    },
    {
      id: 'res-adobe',
      name: 'Adobe Creative Cloud',
      category: 'Design Tools',
      url: 'https://www.adobe.com/creativecloud.html',
      description: 'Industry-standard suite including Illustrator (vector), Photoshop (raster), and InDesign (editorial).',
      usage: 'Commercial software with student discounts.'
    },
    {
      id: 'res-penpot',
      name: 'Penpot',
      category: 'Design Tools',
      url: 'https://penpot.app/',
      description: 'Open-source vector & UI prototyping platform built natively on SVG and CSS Grid standards.',
      usage: 'Free & open-source.'
    }
  ];

  // Community Wall starter examples (clearly marked as sample studio showcase items; no personal PII!)
  const starterCommunity = [
    {
      id: 'cw-sample-1',
      title: 'NEURON Robotics Night — Concept Poster',
      creator: 'Studio Sample · Member Showcase',
      category: 'Poster Design',
      description: 'Asymmetric 4-column poster pairing Deep Navy with an electric cyan geometric focal mark.',
      palette: ['#0B1933', '#F5C928', '#FFFFFF'],
      status: 'approved',
      featured: true,
      likes: 18,
      comments: [
        { author: 'Design Reviewer', text: 'Great margin breathing room and clear 3-tier hierarchy!' }
      ],
      createdAt: '2026-05-10T10:00:00Z'
    },
    {
      id: 'cw-sample-2',
      title: 'Clean White Editorial Typography Study',
      creator: 'Studio Sample · Editorial Track',
      category: 'Typography',
      description: 'Testing Playfair Display headline scale against Inter 16px body text on clean white.',
      palette: ['#FFFFFF', '#17191F', '#F5C928'],
      status: 'approved',
      featured: false,
      likes: 12,
      comments: [],
      createdAt: '2026-05-14T14:30:00Z'
    },
    {
      id: 'cw-sample-3',
      title: 'Bauhaus Geometry Exercise',
      creator: 'Studio Sample · Fundamentals',
      category: 'Composition',
      description: 'Built inside Design Playground Mode C using three primary shapes and balanced negative space.',
      palette: ['#142746', '#F5C928', '#FFFFFF'],
      status: 'approved',
      featured: false,
      likes: 9,
      comments: [],
      createdAt: '2026-05-19T16:15:00Z'
    }
  ];

  function renderInspirationSvg(theme) {
    switch (theme) {
      case 'swiss-poster':
        return `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#0B1933"/><g stroke="#F5C928" stroke-opacity="0.18"><line x1="75" y1="0" x2="75" y2="380"/><line x1="150" y1="0" x2="150" y2="380"/><line x1="225" y1="0" x2="225" y2="380"/></g><circle cx="190" cy="145" r="76" fill="none" stroke="#F5C928" stroke-width="10"/><circle cx="190" cy="145" r="34" fill="#FFFFFF" opacity="0.9"/><rect x="24" y="34" width="126" height="20" fill="#FFFFFF"/><rect x="24" y="64" width="84" height="8" fill="#F5C928"/><rect x="24" y="295" width="90" height="8" fill="#DCE3EE"/><rect x="24" y="312" width="140" height="6" fill="#9AA7BC"/></svg>`;
      case 'editorial-spread':
        return `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#FFFFFF"/><rect x="32" y="36" width="88" height="6" fill="#F5C928"/><text x="32" y="96" font-family="Playfair Display, Georgia, serif" font-size="34" font-weight="700" fill="#17191F">Editorial</text><text x="32" y="130" font-family="Playfair Display, Georgia, serif" font-size="34" font-style="italic" fill="#17191F">Clarity.</text><line x1="32" y1="156" x2="268" y2="156" stroke="#17191F" stroke-opacity="0.18"/><rect x="32" y="180" width="236" height="8" rx="2" fill="#17191F" opacity="0.72"/><rect x="32" y="198" width="210" height="8" rx="2" fill="#17191F" opacity="0.55"/><rect x="32" y="216" width="224" height="8" rx="2" fill="#17191F" opacity="0.55"/><rect x="32" y="256" width="236" height="84" rx="8" fill="#0B1933"/><circle cx="76" cy="298" r="22" fill="#F5C928"/></svg>`;
      case 'experimental-type':
        return `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#142746"/><text x="-12" y="165" font-family="Inter, sans-serif" font-size="168" font-weight="800" fill="#F5C928" opacity="0.18">Aa</text><text x="28" y="215" font-family="Space Grotesk, sans-serif" font-size="52" font-weight="800" fill="#FFFFFF">FORM</text><text x="28" y="262" font-family="Space Grotesk, sans-serif" font-size="52" font-weight="800" fill="#F5C928">SCALE</text><rect x="28" y="310" width="120" height="6" fill="#FFFFFF" opacity="0.7"/><rect x="28" y="324" width="80" height="5" fill="#9AA7BC"/></svg>`;
      case 'color-study':
        return `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#0B1933"/><rect x="28" y="36" width="244" height="190" rx="14" fill="#142746" stroke="#F5C928" stroke-opacity="0.35"/><circle cx="212" cy="118" r="34" fill="#F5C928"/><rect x="28" y="252" width="54" height="54" rx="8" fill="#0B1933" stroke="#FFFFFF" stroke-opacity="0.3"/><rect x="91" y="252" width="54" height="54" rx="8" fill="#142746"/><rect x="154" y="252" width="54" height="54" rx="8" fill="#F5C928"/><rect x="217" y="252" width="54" height="54" rx="8" fill="#FFFFFF"/></svg>`;
      case 'brand-system':
        return `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#0B1933"/><rect x="30" y="34" width="240" height="140" rx="14" fill="#142746" stroke="#F5C928" stroke-opacity="0.4"/><polygon points="150,64 188,130 112,130" fill="none" stroke="#F5C928" stroke-width="5"/><circle cx="150" cy="108" r="14" fill="#FFFFFF"/><rect x="30" y="196" width="114" height="140" rx="12" fill="#FFFFFF"/><rect x="156" y="196" width="114" height="64" rx="12" fill="#F5C928"/><rect x="156" y="272" width="114" height="64" rx="12" fill="#142746" stroke="#FFFFFF" stroke-opacity="0.25"/></svg>`;
      case 'bento-layout':
        return `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#0B1933"/><rect x="24" y="28" width="252" height="110" rx="12" fill="#142746" stroke="#F5C928" stroke-opacity="0.35"/><rect x="24" y="152" width="120" height="100" rx="12" fill="#142746"/><rect x="156" y="152" width="120" height="100" rx="12" fill="#142746"/><rect x="24" y="266" width="252" height="82" rx="12" fill="#F5C928" opacity="0.2" stroke="#F5C928"/></svg>`;
      case 'bauhaus-signal':
      default:
        return `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#FFFFFF"/><circle cx="184" cy="134" r="78" fill="#F5C928"/><polygon points="56,220 164,90 218,220" fill="#0B1933"/><rect x="44" y="258" width="210" height="22" fill="#17191F"/><rect x="44" y="294" width="140" height="12" fill="#0B1933"/></svg>`;
    }
  }

  function getResources() {
    const custom = DC.store.getState().adminContent.customResources || [];
    return [...RESOURCES, ...custom];
  }

  DC.exploreData = {
    INSPIRATION_CATEGORIES,
    INSPIRATION_ITEMS,
    RESOURCE_CATEGORIES,
    RESOURCES,
    starterCommunity,
    renderInspirationSvg,
    getResources
  };
})(window);
