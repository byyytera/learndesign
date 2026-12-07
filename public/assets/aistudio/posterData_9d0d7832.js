/* ==========================================================================
   NEURON — DESIGN CORNER | Poster Composition Lab Data & Scoring Rubric
   5 exercises across Beginner, Intermediate, Advanced, and Expert levels.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  const POSTER_EXERCISES = [
    {
      id: 'poster-ex-1',
      number: 'Exercise 1',
      title: 'Visual Hierarchy — Tech Talk Poster',
      level: 'Beginner',
      brief: 'Organize the event title, subtitle, date, venue, and organizer by clear visual importance. Make the main headline lead, group logistics cleanly, and leave healthy margins.',
      hint: 'Place the Main Headline clearly above or prominently larger than Secondary Headline and Supporting Info. Keep Date and Location aligned near each other and inside a safe 6% margin.',
      bgColor: '#0B1933',
      elements: [
        { id: 'el-head', role: 'primary', type: 'text', label: 'Main Headline', text: 'FUTURE OF VISUAL AI', x: 10, y: 68, w: 76, h: 12, fontSize: 16, fontWeight: 500, fontFamily: 'sans', color: '#A9B5C7', align: 'left' },
        { id: 'el-sub', role: 'secondary', type: 'text', label: 'Secondary Headline', text: 'Design Systems & Generative Interfaces', x: 10, y: 20, w: 72, h: 9, fontSize: 22, fontWeight: 700, fontFamily: 'serif', color: '#F5C928', align: 'left' },
        { id: 'el-desc', role: 'body', type: 'text', label: 'Supporting Description', text: 'An interactive campus studio evening exploring grid systems, type scale, and intelligent visual tools.', x: 10, y: 36, w: 75, h: 12, fontSize: 13, fontWeight: 400, fontFamily: 'sans', color: '#DCE4F0', align: 'left' },
        { id: 'el-date', role: 'meta', type: 'text', label: 'Date', text: '18 MAY 2026 · 17:30', x: 52, y: 10, w: 42, h: 6, fontSize: 12, fontWeight: 700, fontFamily: 'mono', color: '#DCE3EE', align: 'left' },
        { id: 'el-loc', role: 'meta', type: 'text', label: 'Location', text: 'INFORMATICS HALL B2', x: 10, y: 84, w: 44, h: 6, fontSize: 12, fontWeight: 600, fontFamily: 'mono', color: '#A9B5C7', align: 'left' },
        { id: 'el-org', role: 'organizer', type: 'text', label: 'Organizer Name', text: 'NEURON × DESIGN CORNER', x: 10, y: 8, w: 42, h: 5, fontSize: 11, fontWeight: 700, fontFamily: 'sans', color: '#F5C928', align: 'left' }
      ]
    },
    {
      id: 'poster-ex-2',
      number: 'Exercise 2',
      title: 'Poster Arrangement — Fix Misplaced Elements',
      level: 'Intermediate',
      brief: 'All elements are scattered with weak alignment and colliding zones. Realign text blocks, balance the main visual frame, and separate primary message from logistics.',
      hint: 'Snap text blocks to a shared left edge (e.g., x: 8–12%) or balanced two-column grid. Prevent the main image from overlapping readable headlines.',
      bgColor: '#142746',
      elements: [
        { id: 'el-img', role: 'visual', type: 'shape', shape: 'rect', label: 'VISUAL ARTWORK', x: 5, y: 12, w: 46, h: 36, color: '#DCE3EE', opacity: 0.78 },
        { id: 'el-head', role: 'primary', type: 'text', label: 'Main Headline', text: 'TYPOGRAPHY STUDIO', x: 24, y: 26, w: 72, h: 14, fontSize: 32, fontWeight: 800, fontFamily: 'serif', color: '#FFFFFF', align: 'right' },
        { id: 'el-sub', role: 'secondary', type: 'text', label: 'Secondary Headline', text: 'Mastering Rhythm, Kerning & Scale', x: 42, y: 58, w: 54, h: 8, fontSize: 16, fontWeight: 600, fontFamily: 'sans', color: '#F5C928', align: 'center' },
        { id: 'el-desc', role: 'body', type: 'text', label: 'Supporting Description', text: 'Bring your laptop for live critique and hands-on poster layout exercises.', x: 6, y: 74, w: 58, h: 10, fontSize: 12, fontWeight: 400, fontFamily: 'sans', color: '#DCE4F0', align: 'left' },
        { id: 'el-date', role: 'meta', type: 'text', label: 'Date', text: '24 MAY · 14:00', x: 64, y: 86, w: 32, h: 6, fontSize: 12, fontWeight: 700, fontFamily: 'mono', color: '#F5C928', align: 'right' },
        { id: 'el-loc', role: 'meta', type: 'text', label: 'Location', text: 'LAB 04 · DESIGN WING', x: 4, y: 4, w: 44, h: 6, fontSize: 12, fontWeight: 600, fontFamily: 'mono', color: '#A9B5C7', align: 'left' },
        { id: 'el-org', role: 'organizer', type: 'text', label: 'Organizer Name', text: 'NEURON CLUB', x: 58, y: 74, w: 36, h: 5, fontSize: 11, fontWeight: 700, fontFamily: 'sans', color: '#DCE3EE', align: 'right' }
      ]
    },
    {
      id: 'poster-ex-3',
      number: 'Exercise 3',
      title: 'Grid Composition — Swiss Exhibition',
      level: 'Intermediate',
      brief: 'Toggle the Grid overlay and snap every element cleanly to column lines. Create a disciplined Swiss-inspired asymmetric composition with strong whitespace.',
      hint: 'Use the "Toggle 4×4 Grid" button! Align elements to column starts (8%, 29%, 52%) and keep decorative circles balanced against your text column.',
      bgColor: '#FFFFFF',
      elements: [
        { id: 'el-deco', role: 'deco', type: 'shape', shape: 'circle', label: '', x: 56, y: 12, w: 34, h: 25, color: '#F5C928', opacity: 0.9 },
        { id: 'el-img', role: 'visual', type: 'shape', shape: 'rect', label: 'GRID MODULE', x: 52, y: 46, w: 38, h: 32, color: '#17191F', opacity: 0.92 },
        { id: 'el-org', role: 'organizer', type: 'text', label: 'Organizer Name', text: 'NEURON // SWISS SERIES', x: 18, y: 6, w: 50, h: 5, fontSize: 11, fontWeight: 700, fontFamily: 'mono', color: '#17191F', align: 'left' },
        { id: 'el-head', role: 'primary', type: 'text', label: 'Main Headline', text: 'ORDER & FORM', x: 14, y: 16, w: 68, h: 14, fontSize: 34, fontWeight: 800, fontFamily: 'sans', color: '#17191F', align: 'left' },
        { id: 'el-sub', role: 'secondary', type: 'text', label: 'Secondary Headline', text: 'Modular Grid Exhibition', x: 24, y: 36, w: 46, h: 7, fontSize: 16, fontWeight: 600, fontFamily: 'sans', color: '#DCE3EE', align: 'left' },
        { id: 'el-desc', role: 'body', type: 'text', label: 'Supporting Description', text: 'Student showcase of geometric posters, type systems, and spatial proportions.', x: 10, y: 54, w: 36, h: 14, fontSize: 12, fontWeight: 400, fontFamily: 'sans', color: '#3E4A5B', align: 'left' },
        { id: 'el-date', role: 'meta', type: 'text', label: 'Date', text: '02–09 JUNE', x: 12, y: 84, w: 28, h: 5, fontSize: 12, fontWeight: 700, fontFamily: 'mono', color: '#17191F', align: 'left' },
        { id: 'el-loc', role: 'meta', type: 'text', label: 'Location', text: 'ATRIUM GALLERY', x: 46, y: 84, w: 40, h: 5, fontSize: 12, fontWeight: 600, fontFamily: 'mono', color: '#17191F', align: 'left' }
      ]
    },
    {
      id: 'poster-ex-4',
      number: 'Exercise 4',
      title: 'Poster Reconstruction — Color & AI Night',
      level: 'Advanced',
      brief: 'Reconstruct a complete poster from unorganized raw blocks: establish clear hierarchy, non-overlapping focal visual, unified alignment, and balanced spacing.',
      hint: 'Give the Main Headline >= 32px, place the Visual Frame cleanly either as a top hero or balanced side column, and cluster Date + Location + Additional Info cleanly at the bottom.',
      bgColor: '#0B1933',
      elements: [
        { id: 'el-org', role: 'organizer', type: 'text', label: 'Organizer Name', text: 'NEURON · DESIGN CORNER', x: 8, y: 82, w: 44, h: 5, fontSize: 11, fontWeight: 700, fontFamily: 'mono', color: '#F5C928', align: 'left' },
        { id: 'el-head', role: 'primary', type: 'text', label: 'Main Headline', text: 'CHROMATIC INTELLIGENCE', x: 12, y: 50, w: 78, h: 14, fontSize: 24, fontWeight: 700, fontFamily: 'serif', color: '#FFFFFF', align: 'left' },
        { id: 'el-sub', role: 'secondary', type: 'text', label: 'Secondary Headline', text: 'Color Systems for Digital Creators', x: 18, y: 12, w: 66, h: 7, fontSize: 17, fontWeight: 600, fontFamily: 'sans', color: '#DCE3EE', align: 'left' },
        { id: 'el-img', role: 'visual', type: 'shape', shape: 'rect', label: 'HERO VISUAL', x: 54, y: 18, w: 36, h: 32, color: '#F5C928', opacity: 0.85 },
        { id: 'el-deco', role: 'deco', type: 'shape', shape: 'circle', label: '', x: 14, y: 24, w: 18, h: 13, color: '#DCE3EE', opacity: 0.45 },
        { id: 'el-desc', role: 'body', type: 'text', label: 'Supporting Description', text: 'Hands-on exploration of contrast accessibility, emotional palettes, and creative branding.', x: 10, y: 66, w: 72, h: 10, fontSize: 12, fontWeight: 400, fontFamily: 'sans', color: '#C5D0E0', align: 'left' },
        { id: 'el-date', role: 'meta', type: 'text', label: 'Date', text: '14 JUNE · 18:00', x: 56, y: 82, w: 34, h: 5, fontSize: 12, fontWeight: 700, fontFamily: 'mono', color: '#FFFFFF', align: 'left' },
        { id: 'el-loc', role: 'meta', type: 'text', label: 'Location', text: 'AUDITORIUM A1', x: 56, y: 88, w: 34, h: 5, fontSize: 11, fontWeight: 600, fontFamily: 'mono', color: '#A9B5C7', align: 'left' },
        { id: 'el-extra', role: 'extra', type: 'text', label: 'Additional Info', text: 'OPEN TO ALL STUDENTS · FREE ENTRY', x: 8, y: 88, w: 46, h: 5, fontSize: 10, fontWeight: 700, fontFamily: 'mono', color: '#DCE3EE', align: 'left' }
      ]
    },
    {
      id: 'poster-ex-5',
      number: 'Exercise 5',
      title: 'Creative Brief — NEURON Creative Hackathon',
      level: 'Expert',
      brief: 'Open-ended studio brief: Design a compelling poster for the "NEURON Design × AI Hackathon". Multiple valid compositions exist—express your own aesthetic while upholding hierarchy, alignment, balance, and breathing room.',
      hint: 'Feel free to customize colors, fonts (Editorial Serif vs. Modern Sans), alignment, and add accent shapes. Ensure no text collides, keep safe margins, and maintain strong hierarchy.',
      bgColor: '#0B1933',
      elements: [
        { id: 'el-org', role: 'organizer', type: 'text', label: 'Organizer Name', text: 'NEURON — AI & INFORMATICS CLUB', x: 8, y: 7, w: 68, h: 5, fontSize: 11, fontWeight: 700, fontFamily: 'mono', color: '#F5C928', align: 'left' },
        { id: 'el-head', role: 'primary', type: 'text', label: 'Main Headline', text: 'BUILD THE UNSEEN', x: 8, y: 16, w: 84, h: 16, fontSize: 36, fontWeight: 800, fontFamily: 'serif', color: '#FFFFFF', align: 'left' },
        { id: 'el-sub', role: 'secondary', type: 'text', label: 'Secondary Headline', text: '48-Hour Design & AI Prototyping Sprint', x: 8, y: 34, w: 72, h: 7, fontSize: 16, fontWeight: 600, fontFamily: 'sans', color: '#DCE3EE', align: 'left' },
        { id: 'el-img', role: 'visual', type: 'shape', shape: 'rect', label: 'KEY VISUAL', x: 46, y: 44, w: 44, h: 30, color: '#F5C928', opacity: 0.85 },
        { id: 'el-deco', role: 'deco', type: 'shape', shape: 'circle', label: '', x: 10, y: 46, w: 24, h: 18, color: '#DCE3EE', opacity: 0.35 },
        { id: 'el-desc', role: 'body', type: 'text', label: 'Supporting Description', text: 'Collaborate across UI, branding, and machine intelligence to ship real interactive prototypes.', x: 8, y: 66, w: 36, h: 14, fontSize: 12, fontWeight: 400, fontFamily: 'sans', color: '#DCE4F0', align: 'left' },
        { id: 'el-date', role: 'meta', type: 'text', label: 'Date', text: '26–28 JUNE 2026', x: 8, y: 84, w: 38, h: 5, fontSize: 12, fontWeight: 700, fontFamily: 'mono', color: '#FFFFFF', align: 'left' },
        { id: 'el-loc', role: 'meta', type: 'text', label: 'Location', text: 'INNOVATION HUB', x: 50, y: 84, w: 42, h: 5, fontSize: 12, fontWeight: 600, fontFamily: 'mono', color: '#F5C928', align: 'right' },
        { id: 'el-extra', role: 'extra', type: 'text', label: 'Additional Info', text: 'DESIGN CORNER EDITION', x: 50, y: 89, w: 42, h: 5, fontSize: 10, fontWeight: 600, fontFamily: 'mono', color: '#A9B5C7', align: 'right' }
      ]
    }
  ];

  /* Principle-based flexible scoring rubric (does NOT enforce one single rigid layout!) */
  function evaluateComposition(elements, bgColor) {
    const primary = elements.find((e) => e.role === 'primary') || elements[0];
    const secondary = elements.find((e) => e.role === 'secondary');
    const body = elements.find((e) => e.role === 'body');
    const metas = elements.filter((e) => e.role === 'meta');
    const textEls = elements.filter((e) => e.type === 'text');

    const positives = [];
    const improvements = [];
    const criteria = {};

    // 1. Visual Hierarchy (0-15)
    let hierarchyScore = 6;
    if (primary && secondary && primary.fontSize >= secondary.fontSize + 8) {
      hierarchyScore += 5;
    } else if (primary && secondary) {
      improvements.push('Increase the size gap between the Main Headline and Secondary Headline (aim for +8px or more).');
    }
    if (primary && body && primary.fontSize >= body.fontSize * 1.9) {
      hierarchyScore += 4;
      positives.push('Strong scale contrast lets the Main Headline lead the poster immediately.');
    } else {
      improvements.push('Make the Main Headline roughly 2x larger than the supporting description.');
    }
    criteria['Visual Hierarchy'] = Math.min(15, hierarchyScore);

    // 2. Margins & Spacing / Breathing Room (0-15)
    let marginViolations = 0;
    textEls.forEach((el) => {
      if (el.x < 4 || el.y < 3 || el.x + el.w > 97 || el.y + el.h > 97) {
        marginViolations++;
      }
    });
    const spacingScore = marginViolations === 0 ? 15 : Math.max(5, 15 - marginViolations * 3);
    if (marginViolations === 0) {
      positives.push('Clean outer margins keep all text breathing comfortably inside the frame.');
    } else {
      improvements.push(`Keep all text blocks at least 5% away from canvas edges (${marginViolations} element(s) sit too close to the border).`);
    }
    criteria['Spacing & Margins'] = spacingScore;

    // 3. Alignment Consistency (0-15)
    const xBuckets = new Set(textEls.map((e) => Math.round(e.x / 5) * 5));
    let alignScore = 15;
    if (xBuckets.size <= 3) {
      positives.push('Text blocks share clean vertical alignment axes across the layout.');
    } else if (xBuckets.size === 4) {
      alignScore = 11;
      improvements.push('Try aligning more text blocks to 2–3 consistent vertical grid columns.');
    } else {
      alignScore = 7;
      improvements.push('Too many scattered horizontal starting positions—snap text blocks onto shared alignment lines.');
    }
    criteria['Alignment'] = alignScore;

    // 4. Collision / Readability Check (0-15)
    let overlaps = 0;
    for (let i = 0; i < textEls.length; i++) {
      for (let j = i + 1; j < textEls.length; j++) {
        const a = textEls[i];
        const b = textEls[j];
        const hitX = a.x < b.x + b.w - 2 && a.x + a.w - 2 > b.x;
        const hitY = a.y < b.y + b.h - 1 && a.y + a.h - 1 > b.y;
        if (hitX && hitY) overlaps++;
      }
    }
    const readabilityScore = overlaps === 0 ? 15 : Math.max(4, 15 - overlaps * 4);
    if (overlaps === 0) {
      positives.push('Zero text-on-text collisions—every line has unobstructed reading clarity.');
    } else {
      improvements.push(`Resolve ${overlaps} overlapping text zone(s) so descriptions and dates never collide.`);
    }
    criteria['Readability'] = readabilityScore;

    // 5. Balance & Center of Mass (0-15)
    let cxSum = 0;
    let cySum = 0;
    elements.forEach((e) => {
      cxSum += e.x + (e.w || 20) / 2;
      cySum += e.y + (e.h || 10) / 2;
    });
    const avgX = cxSum / Math.max(1, elements.length);
    const avgY = cySum / Math.max(1, elements.length);
    const offBalance = Math.abs(avgX - 50) + Math.abs(avgY - 50);
    const balanceScore = offBalance < 22 ? 15 : offBalance < 35 ? 11 : 7;
    if (balanceScore >= 14) {
      positives.push('Visual weight is well balanced across the vertical and horizontal axes.');
    } else {
      improvements.push('Visual weight clusters too heavily toward one corner—redistribute elements across open space.');
    }
    criteria['Balance'] = balanceScore;

    // 6. Typography & Consistency (0-15)
    const contrastOk = textEls.every((e) => DC.utils.getContrastRatio(e.color || '#FFFFFF', bgColor) >= 4.0);
    const metaGrouped =
      metas.length < 2 ||
      (Math.abs(metas[0].y - metas[1].y) < 16 || Math.abs(metas[0].x - metas[1].x) < 12);
    let typoScore = 5 + (contrastOk ? 6 : 1) + (metaGrouped ? 4 : 1);
    if (contrastOk) {
      positives.push('Text contrast against the poster background is crisp and accessible.');
    } else {
      improvements.push('At least one text block has low contrast against the poster background—brighten or darken its ink.');
    }
    if (!metaGrouped) {
      improvements.push('Use Proximity: group Date and Location closer together so event logistics scan in one glance.');
    }
    criteria['Typography & Consistency'] = typoScore;

    // 7. Composition Bonus (0-10)
    const headAboveBody = !primary || !body || primary.y < body.y;
    const compScore = (headAboveBody ? 6 : 2) + (overlaps === 0 && marginViolations === 0 ? 4 : 1);
    if (!headAboveBody) {
      improvements.push('Place the Main Headline earlier in the visual reading flow (typically above supporting body copy).');
    }
    criteria['Composition Flow'] = compScore;

    const total = Object.values(criteria).reduce((acc, v) => acc + v, 0);
    const explanation =
      total >= 85
        ? 'Excellent studio composition! Your hierarchy, alignment, spacing, and contrast work together cleanly while maintaining breathing room.'
        : total >= 70
        ? 'Solid composition with clear strengths. Refining the highlighted alignment or spacing notes will push this poster to gallery-ready quality.'
        : 'Good starting exploration! Focus on strengthening headline scale, separating colliding zones, and snapping elements to clean margins.';

    return {
      total,
      criteria,
      positives,
      improvements,
      explanation
    };
  }

  function getPosterExercises() {
    const custom = DC.store.getState().adminContent.customPosterExercises || [];
    return [...POSTER_EXERCISES, ...custom];
  }

  DC.posterData = {
    POSTER_EXERCISES,
    getPosterExercises,
    evaluateComposition
  };
})(window);
