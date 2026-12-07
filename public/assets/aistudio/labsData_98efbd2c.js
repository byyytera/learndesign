/* ==========================================================================
   NEURON — DESIGN CORNER | Color Lab, Typography Lab & Playground Data
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  const HARMONY_MODES = [
    {
      id: 'Complementary',
      desc: 'Pairs hues 180° apart on the color wheel for maximum contrast and high-energy focal points.'
    },
    {
      id: 'Analogous',
      desc: 'Selects neighboring hues (~30° apart) for fluid, harmonious, naturally cohesive visuals.'
    },
    {
      id: 'Triadic',
      desc: 'Spaces three hues evenly (120° apart) for vibrant variety balanced by geometric symmetry.'
    },
    {
      id: 'Split Complementary',
      desc: 'Combines one base hue with the two hues adjacent to its complement—high contrast with softer tension.'
    },
    {
      id: 'Monochromatic',
      desc: 'Explores tints, tones, and shades of a single hue for effortless unity and modern restraint.'
    },
    {
      id: 'Tetradic',
      desc: 'Uses four hues spaced at 90° intervals (two complementary pairs) for rich editorial systems.'
    }
  ];

  const PALETTE_CATEGORIES = [
    'All', 'Minimal', 'Pastel', 'Luxury', 'Vintage', 'Earthy',
    'Bold', 'Futuristic', 'Neutral', 'Dark Cinematic', 'Monochromatic'
  ];

  const CURATED_PALETTES = [
    { id: 'pal-futuristic-1', name: 'NEURON Studio Core', category: 'Futuristic', colors: ['#0B1933', '#142746', '#F5C928', '#FFFFFF', '#17191F'], note: 'Deep navy foundation with luminous yellow focal accents and clean white.' },
    { id: 'pal-minimal-1', name: 'Alabaster Editorial', category: 'Minimal', colors: ['#FFFFFF', '#F4F6FA', '#17191F', '#525B6B', '#F5C928'], note: 'Clean white paper ground with crisp ink and a focused yellow highlight.' },
    { id: 'pal-pastel-1', name: 'Morning Studio', category: 'Pastel', colors: ['#F9F4F5', '#D6E8EE', '#C8C2F2', '#F4D8CD', '#243044'], note: 'Airy low-saturation pastels anchored by deep slate ink.' },
    { id: 'pal-luxury-1', name: 'Obsidian Atelier', category: 'Luxury', colors: ['#0D0E12', '#1B1D24', '#C9A86A', '#EFECE6', '#7A756B'], note: 'Deep obsidian neutral tones elevated by warm champagne gold.' },
    { id: 'pal-vintage-1', name: 'Letterpress 1968', category: 'Vintage', colors: ['#F2E8D5', '#2E4037', '#B84A39', '#D19A45', '#1F2421'], note: 'Warm cream stock with muted forest green and heritage rust.' },
    { id: 'pal-earthy-1', name: 'Terracotta Clay', category: 'Earthy', colors: ['#F5EFE6', '#C67D58', '#6B7F5E', '#3D352E', '#DFC5A4'], note: 'Grounded botanical sage and sun-baked clay neutrals.' },
    { id: 'pal-bold-1', name: 'Swiss Impact', category: 'Bold', colors: ['#111317', '#F4F3EE', '#E63946', '#FFB703', '#2A9D8F'], note: 'Unapologetic primary-inspired contrast on clean charcoal/chalk.' },
    { id: 'pal-neutral-1', name: 'Architectural Stone', category: 'Neutral', colors: ['#F4F4F0', '#DCDAD3', '#8C8980', '#383834', '#191917'], note: 'Timeless warm grays for portfolios and content-first layouts.' },
    { id: 'pal-cinematic-1', name: 'Midnight Blade', category: 'Dark Cinematic', colors: ['#070B14', '#101B2E', '#E06D53', '#3AAFA9', '#D9E2EC'], note: 'Teal-and-amber cinematic grading tuned for dark screens.' },
    { id: 'pal-mono-1', name: 'Deep Cobalt Scale', category: 'Monochromatic', colors: ['#0B1730', '#163166', '#2B59B5', '#7EA4F0', '#EBF1FC'], note: 'Five stepped luminance tiers within a single indigo-blue hue.' }
  ];

  const PALETTE_BRIEFS = [
    {
      id: 'brief-luxury',
      title: 'Luxury Fashion House',
      brief: 'Create a 5-color palette for a luxury fashion brand launching an autumn editorial campaign.',
      targetMood: 'Restrained, timeless, spacious, high-value',
      idealHueRange: 'neutrals + warm gold/champagne or deep burgundy/obsidian',
      maxSaturationRecommended: 55,
      minContrastTarget: 4.5,
      hint: 'Luxury thrives on deep neutrals or warm ivory paired with one refined muted metallic or jewel accent—avoid neon saturation.'
    },
    {
      id: 'brief-ai-summit',
      title: 'University AI & Robotics Summit',
      brief: 'Design a palette for NEURON\'s annual Student AI & Design Symposium poster and web badge.',
      targetMood: 'Intelligent, futuristic, energetic, high-contrast',
      idealHueRange: 'cool blues, electric cyan, violet',
      maxSaturationRecommended: 90,
      minContrastTarget: 4.5,
      hint: 'Anchor with a deep dark navy/slate background for screen depth and add 1–2 luminous cool accents.'
    },
    {
      id: 'brief-eco-cafe',
      title: 'Sustainable Campus Coffee Bar',
      brief: 'Build a warm, organic palette for zero-waste packaging and menu boards.',
      targetMood: 'Grounded, welcoming, tactile, natural',
      idealHueRange: 'warm browns, terracotta, sage green, cream',
      maxSaturationRecommended: 65,
      minContrastTarget: 4.5,
      hint: 'Combine soft cream/oat neutrals with earthy green or terracotta and rich espresso brown for readable text.'
    }
  ];

  const FONT_LIBRARY = [
    { id: 'f-playfair', name: 'Playfair Display', css: "'Playfair Display', Georgia, serif", category: 'Serif', personality: 'Editorial, refined, authoritative', bestFor: 'Hero headlines, magazines, luxury & academy titles', sample: 'Visual Harmony Begins With Space.' },
    { id: 'f-inter', name: 'Inter', css: "'Inter', system-ui, sans-serif", category: 'Sans-Serif', personality: 'Neutral, crisp, ultra-legible', bestFor: 'Body copy, UI controls, dense educational lessons', sample: 'Clarity at every scale across desktop and mobile.' },
    { id: 'f-manrope', name: 'Manrope', css: "'Manrope', system-ui, sans-serif", category: 'Sans-Serif', personality: 'Modern geometric, clean, approachable', bestFor: 'Navigation bars, UI headings, tech cards', sample: 'Learn. Explore. Create with precision.' },
    { id: 'f-space', name: 'Space Grotesk', css: "'Space Grotesk', 'Inter', sans-serif", category: 'Display', personality: 'Futuristic, architectural, rhythmic', bestFor: 'Tech posters, robotics showcases, bold subheads', sample: 'NEURON DESIGN LABS // 2026' },
    { id: 'f-syne', name: 'Syne', css: "'Syne', 'Manrope', sans-serif", category: 'Display', personality: 'Avant-garde, wide, artistic', bestFor: 'Exhibition posters and experimental titles (28px+)', sample: 'EXPERIMENTAL FORM' },
    { id: 'f-mono', name: 'JetBrains Mono', css: "'JetBrains Mono', monospace", category: 'Monospace', personality: 'Technical, tabular, precise', bestFor: 'HEX codes, coordinates, UI metadata tags', sample: '#F5C928 · 16px / 1.6 · GRID 04' },
    { id: 'f-tajawal', name: 'Tajawal', css: "'Tajawal', sans-serif", category: 'Sans-Serif', personality: 'Clean geometric Arabic & Latin clarity', bestFor: 'Bilingual Arabic UI, lessons, and modern headlines', sample: 'تعلّم. استكشف. أبدع.' },
    { id: 'f-cairo', name: 'Cairo', css: "'Cairo', sans-serif", category: 'Display', personality: 'Balanced contemporary Arabic & editorial voice', bestFor: 'Arabic headlines, posters, and academy titles', sample: 'التصميم الجرافيكي الإبداعي' },
    { id: 'f-cormorant', name: 'Cormorant Garamond', css: "'Cormorant Garamond', Georgia, serif", category: 'Serif', personality: 'Poetic, high-contrast, classic luxury', bestFor: 'Fashion editorials, exhibition lookbooks', sample: 'Quiet Confidence in Proportion.' },
    { id: 'f-dancing', name: 'Dancing Script', css: "'Dancing Script', cursive", category: 'Script', personality: 'Warm, fluid, expressive handwritten accent', bestFor: 'Short 1–3 word signatures or invitation accents (never all-caps!)', sample: 'Creative Studio' }
  ];

  const TYPOGRAPHY_SCENARIOS = [
    {
      id: 'ts-1',
      title: 'Scenario 1: Editorial Design Article',
      brief: 'Set up typography for a 1,200-word Design Academy essay: choose an authoritative heading font, readable sans-serif body, comfortable line-height (1.5–1.75), and clear heading-to-body size ratio (at least 1.8x).',
      check: (cfg) => {
        const ratio = cfg.headSize / Math.max(12, cfg.bodySize);
        const goodLead = cfg.lineHeight >= 1.45 && cfg.lineHeight <= 1.8;
        const goodBody = cfg.bodyCategory === 'Sans-Serif' || cfg.bodyCategory === 'Serif';
        const notScriptBody = cfg.bodyCategory !== 'Script' && cfg.bodyCategory !== 'Display';
        const score = (ratio >= 1.8 ? 35 : 15) + (goodLead ? 35 : 12) + (notScriptBody && goodBody ? 30 : 10);
        return {
          score,
          notes: [
            ratio >= 1.8 ? 'Strong scale contrast between headline and body.' : 'Increase heading-to-body size ratio to at least 1.8x for clear hierarchy.',
            goodLead ? 'Line height sits comfortably inside the 1.45–1.8 editorial reading zone.' : 'Adjust body line-height toward 1.5–1.7 for effortless reading.',
            notScriptBody ? 'Body typeface keeps long-form reading clean and fatigue-free.' : 'Avoid Display or Script fonts for long body paragraphs.'
          ]
        };
      }
    },
    {
      id: 'ts-2',
      title: 'Scenario 2: Tech Robotics Event Poster',
      brief: 'Configure bold poster display typography: use a high-impact Display or Sans heading >= 44px, tight headline leading, crisp tracking, and heavy weight (700+).',
      check: (cfg) => {
        const bigHead = cfg.headSize >= 44;
        const heavy = cfg.headWeight >= 700;
        const goodTrack = cfg.letterSpacing >= -0.04 && cfg.letterSpacing <= 0.06;
        const score = (bigHead ? 40 : 18) + (heavy ? 35 : 15) + (goodTrack ? 25 : 10);
        return {
          score,
          notes: [
            bigHead ? 'Headline commands distance visibility (44px+).' : 'Push headline size to 44px+ so it grabs attention from across a room.',
            heavy ? 'Bold/ExtraBold weight anchors the poster cleanly.' : 'Increase heading weight to 700+ for stronger poster punch.',
            goodTrack ? 'Letter spacing keeps display words cohesive.' : 'Keep display letter-spacing near -0.03em to +0.05em.'
          ]
        };
      }
    }
  ];

  // Design Playground Mode B — Fix & Improve Broken Designs
  const BROKEN_DESIGNS = [
    {
      id: 'fix-1',
      title: 'Broken Club Workshop Flyer',
      subtitle: 'Spot and fix 4 intentional layout & typography flaws.',
      previewInit: {
        align: 'center-messy',
        contrast: 'low',
        hierarchy: 'flat',
        clutter: 'high'
      },
      issues: [
        {
          id: 'contrast',
          label: 'Improve text contrast on background',
          badDesc: 'Muted slate text (#7E8A9B) on mid-blue (#26436E) fails WCAG readability.',
          goodDesc: 'Switches copy to crisp light ink (#F4F7FB) on deep navy (#0B1423) for >11:1 contrast.'
        },
        {
          id: 'hierarchy',
          label: 'Establish 3-tier headline scale',
          badDesc: 'Title, date, and description are all stuck at 16px.',
          goodDesc: 'Scales the main workshop title to 34px bold while keeping metadata compact at 13px.'
        },
        {
          id: 'alignment',
          label: 'Align blocks to a clean left grid axis',
          badDesc: 'Random mix of centered title, right-leaning badge, and indented body text.',
          goodDesc: 'Anchors eyebrow, headline, paragraph, and CTA strictly to one left vertical edge.'
        },
        {
          id: 'clutter',
          label: 'Remove decorative border clutter & cramped padding',
          badDesc: 'Excessive flashing badges, dashed frames, and tight 6px margins suffocate content.',
          goodDesc: 'Opens generous 28px outer margins and removes redundant boxes.'
        }
      ]
    },
    {
      id: 'fix-2',
      title: 'Broken UI Feature Card',
      subtitle: 'Identify and repair proximity, font pairing, and CTA mistakes.',
      issues: [
        {
          id: 'proximity',
          label: 'Fix inverted proximity spacing',
          badDesc: 'Heading floats closer to the previous card than its own paragraph.',
          goodDesc: 'Binds heading tightly (6px) to its body text and adds 24px margin above.'
        },
        {
          id: 'font',
          label: 'Replace all-caps script body with clean sans-serif',
          badDesc: 'ALL-CAPS cursive script makes the feature summary nearly unreadable.',
          goodDesc: 'Applies Inter 400 at 15px / 1.55 line-height for effortless scanning.'
        },
        {
          id: 'cta',
          label: 'Distinguish primary CTA from static tags',
          badDesc: 'The "Join Session" button looks identical to passive category pills.',
          goodDesc: 'Styles the primary action in high-contrast Electric Cyan pill while keeping tags subtle.'
        }
      ]
    }
  ];

  function getPalettes() {
    const custom = DC.store.getState().adminContent.customPalettes || [];
    return [...custom, ...CURATED_PALETTES];
  }

  function getFonts() {
    const custom = DC.store.getState().adminContent.customFonts || [];
    return [...FONT_LIBRARY, ...custom];
  }

  DC.labsData = {
    HARMONY_MODES,
    PALETTE_CATEGORIES,
    CURATED_PALETTES,
    PALETTE_BRIEFS,
    FONT_LIBRARY,
    TYPOGRAPHY_SCENARIOS,
    BROKEN_DESIGNS,
    getPalettes,
    getFonts
  };
})(window);
