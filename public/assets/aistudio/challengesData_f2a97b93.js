/* ==========================================================================
   NEURON — DESIGN CORNER | Design Challenges (10 Interactive Categories)
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  const CHALLENGE_CATEGORIES = [
    'All',
    'Daily Challenge',
    'Design Quiz',
    'Spot the Mistake',
    'Guess the Style',
    'Color Challenge',
    'Font Challenge',
    'Layout Challenge',
    'Visual Hierarchy Challenge',
    'Poster Challenge',
    'Composition Challenge'
  ];

  const CHALLENGES = [
    {
      id: 'ch-daily-1',
      category: 'Daily Challenge',
      isDaily: true,
      title: 'Fix the Tech Summit Announcement',
      difficulty: 'Beginner',
      duration: '4 min',
      description: 'Identify the primary visual flaw in a midnight event card and choose the strongest hierarchy fix.',
      instructions: 'Inspect the visual mockup carefully, then select the fix that solves readability, hierarchy, and whitespace together.',
      type: 'choice',
      visualType: 'daily-card',
      prompt: 'Which combination best transforms this cluttered midnight announcement into a clear editorial card?',
      options: [
        'Keep every line centered at 15px, add glowing neon borders around every sentence, and place white text over bright cyan.',
        'Scale the headline to 32px bold, align all blocks to a clean left column, switch body copy to crisp off-white, and add generous 28px padding.',
        'Replace the body text with all-caps script and shrink the date to 8px in the bottom corner.'
      ],
      correctIndex: 1,
      explanation: 'Clear scale contrast (32px headline vs. compact metadata), unified left alignment, high value contrast, and breathing room instantly organize the viewer\'s reading order.'
    },
    {
      id: 'ch-quiz-1',
      category: 'Design Quiz',
      title: 'Fundamentals & Gestalt Rapid Quiz',
      difficulty: 'Beginner',
      duration: '5 min',
      description: 'Test your grasp of proximity, alignment, contrast, and Gestalt visual grouping across 4 visual scenarios.',
      instructions: 'Answer all 4 questions to earn full points toward your Creative Mind progress.',
      type: 'multi-quiz',
      visualType: 'quiz-banner',
      questions: [
        {
          q: 'Which spacing rule properly demonstrates Proximity inside a UI card?',
          options: ['8px between title and its summary, 32px between separate cards', '32px between title and its summary, 6px between separate cards', 'Identical 16px gaps everywhere'],
          a: 0
        },
        {
          q: 'What is the minimum WCAG AA contrast ratio required for standard body text?',
          options: ['2.0:1', '4.5:1', '1.8:1'],
          a: 1
        },
        {
          q: 'Which Gestalt law lets viewers perceive a complete circle even when small gaps break its stroke?',
          options: ['Closure', 'Saturation', 'Kerning'],
          a: 0
        },
        {
          q: 'What does negative space primarily accomplish in editorial layouts?',
          options: ['Wastes expensive screen pixels', 'Frames focal content and raises legibility', 'Lowers color contrast'],
          a: 1
        }
      ],
      explanation: 'Proximity pairs related blocks tightly, 4.5:1 protects readability, Closure completes broken shapes mentally, and negative space frames content cleanly.'
    },
    {
      id: 'ch-mistake-1',
      category: 'Spot the Mistake',
      title: 'Click the Flawed Zones in This Poster',
      difficulty: 'Intermediate',
      duration: '4 min',
      description: 'Inspect a broken campus lecture poster and click every zone containing an intentional design mistake.',
      instructions: 'Select all 3 flawed regions on the poster below (avoid the well-designed area!).',
      type: 'hotspot',
      targets: [
        { id: 'h-contrast', label: 'Low-contrast gray subtitle on mid-blue fill', x: 10, y: 24, w: 80, h: 14, isMistake: true, reason: 'Dark muted slate on mid-blue fails readability contrast.' },
        { id: 'h-good-head', label: 'Bold top headline aligned cleanly to left margin', x: 10, y: 8, w: 80, h: 13, isMistake: false, reason: 'This headline actually has strong scale, weight, and clean margin alignment!' },
        { id: 'h-script', label: 'ALL-CAPS SCRIPT PARAGRAPH', x: 10, y: 44, w: 80, h: 20, isMistake: true, reason: 'Script fonts set in ALL CAPS break letter connections and become illegible.' },
        { id: 'h-cramped', label: 'Edge-touching unpadded footer text', x: 2, y: 88, w: 96, h: 10, isMistake: true, reason: 'Text sits right against the outer border with zero protective margin.' }
      ],
      explanation: 'Never set connected scripts in ALL CAPS, always protect outer poster margins, and verify strong value contrast on subtitles.'
    },
    {
      id: 'ch-style-1',
      category: 'Guess the Style',
      title: 'Identify the Visual Movement',
      difficulty: 'Intermediate',
      duration: '3 min',
      description: 'Examine the geometric composition and typographic cues to identify the historical design style.',
      instructions: 'Look closely at the visual sample and match it to its authentic design movement.',
      type: 'choice',
      visualType: 'style-swiss',
      prompt: 'Featuring strict asymmetric columns, flush-left grotesque sans-serif type, mathematical gutters, and bold geometric contrast—which style is shown?',
      options: [
        'Art Deco (1920s Ornamental Glamour)',
        'Swiss Design (International Typographic Style)',
        'Victorian Letterpress Vintage',
        'Y2K Liquid Chrome'
      ],
      correctIndex: 1,
      explanation: 'Strict mathematical grids, flush-left sans-serif typography, and objective geometric balance are the signature hallmarks of 1950s Swiss Design.'
    },
    {
      id: 'ch-color-1',
      category: 'Color Challenge',
      title: 'Harmony & WCAG Contrast Audit',
      difficulty: 'Beginner',
      duration: '4 min',
      description: 'Choose the most accessible and harmonious palette pairing for a dark navy studio interface.',
      instructions: 'Evaluate both hue relationship and text readability against #0B1933 Deep Navy.',
      type: 'choice',
      visualType: 'color-audit',
      prompt: 'Which accent color guarantees crisp AAA contrast (> 10:1) while staying true to our Deep Navy & Yellow palette on #0B1933?',
      options: [
        '#142746 (Secondary Navy)',
        '#F5C928 (Brand Yellow)',
        '#3C4858 (Low-Contrast Slate)'
      ],
      correctIndex: 1,
      explanation: 'Brand Yellow (#F5C928) achieves strong contrast (> 10:1) against Deep Navy (#0B1933), whereas mid/dark blues blend into the canvas.'
    },
    {
      id: 'ch-font-1',
      category: 'Font Challenge',
      title: 'Choose the Ideal Font Pairing',
      difficulty: 'Intermediate',
      duration: '4 min',
      description: 'Match an expressive editorial headline typeface with the right high-clarity UI body font.',
      instructions: 'Select the pairing that creates crisp visual contrast without sacrificing body readability.',
      type: 'choice',
      visualType: 'font-pairing',
      prompt: 'You are designing an interactive Design Academy reading page on Warm Off-White (#F6F5F1). Which font pairing works best?',
      options: [
        'Playfair Display (Heading) + Inter (Body)',
        'Dancing Script ALL-CAPS (Heading) + Syne Display 12px (Body)',
        'Comic Brush (Heading) + Ultra-Thin 100 Serif (Body)'
      ],
      correctIndex: 0,
      explanation: 'Playfair Display provides warm editorial character in titles while Inter maintains crisp, fatigue-free legibility in body paragraphs.'
    },
    {
      id: 'ch-layout-1',
      category: 'Layout Challenge',
      title: 'Select the Cleanest 4-Column Grid Span',
      difficulty: 'Intermediate',
      duration: '4 min',
      description: 'Practice grid alignment by picking the layout whose cards align cleanly to column tracks and gutters.',
      instructions: 'Inspect the three wireframe previews and select the structurally sound grid.',
      type: 'choice',
      visualType: 'layout-wires',
      prompt: 'Which layout follows true modular grid alignment with consistent gutters and balanced margins?',
      options: [
        'Wireframe A: Equal 16px gutters, outer margins aligned, cards spanning clean 2-column & 1-column tracks.',
        'Wireframe B: Staggered random widths (143px, 211px, 92px) overlapping column gutters.',
        'Wireframe C: Zero outer margins with text touching edge-to-edge.'
      ],
      correctIndex: 0,
      explanation: 'Modular grids align edges cleanly to column boundaries while preserving uniform gutters and outer margins.'
    },
    {
      id: 'ch-hierarchy-1',
      category: 'Visual Hierarchy Challenge',
      title: 'Order These Poster Elements by Priority',
      difficulty: 'Beginner',
      duration: '4 min',
      description: 'Rank four poster elements from Primary Focal Lead (1st) down to Supporting Footnote (4th).',
      instructions: 'Click the items in proper visual hierarchy order (1st = biggest/most prominent -> 4th = smallest).',
      type: 'order',
      items: [
        { id: 'o-head', text: 'Main Event Title: "NEURON DESIGN SUMMIT"', rank: 0 },
        { id: 'o-sub', text: 'Theme Subtitle: "Visual Craft & AI Tools"', rank: 1 },
        { id: 'o-meta', text: 'Date & Venue: "May 24 · Hall B2"', rank: 2 },
        { id: 'o-note', text: 'Footnote: "Doors open 15 minutes prior"', rank: 3 }
      ],
      explanation: 'Viewers scan Event Title -> Theme Context -> Date/Venue Logistics -> Minor Footnotes.'
    },
    {
      id: 'ch-poster-1',
      category: 'Poster Challenge',
      title: 'Complete a Poster Composition Scoring 75%+',
      difficulty: 'Advanced',
      duration: '8 min',
      description: 'Head into the Poster Composition Lab and arrange Exercise 1 or Exercise 2 to achieve at least 75/100.',
      instructions: 'Launch the Poster Composition Lab, arrange elements cleanly, click "Evaluate Composition", then verify completion here.',
      type: 'poster-bridge',
      minScore: 75,
      explanation: 'Evaluating real spatial hierarchy, margins, and alignment inside Poster Composition Lab builds practical muscle memory.'
    },
    {
      id: 'ch-comp-1',
      category: 'Composition Challenge',
      title: 'Balance Asymmetrical Visual Weight',
      difficulty: 'Advanced',
      duration: '4 min',
      description: 'Understand how color, size, and negative space create equilibrium without boring symmetry.',
      instructions: 'Analyze the composition balance problem and pick the strongest asymmetrical solution.',
      type: 'choice',
      visualType: 'comp-balance',
      prompt: 'A heavy dark-navy headline block sits on the left side of a light poster. What balances it best asymmetrically on the right?',
      options: [
        'A compact, high-contrast Electric Cyan geometric illustration framed by generous breathing room.',
        'Nothing at all—leave the entire right 55% completely blank while cramming logos onto the bottom-left.',
        'Ten unrelated gray boxes stacked vertically on the far right border.'
      ],
      correctIndex: 0,
      explanation: 'A compact, vibrant high-contrast accent carries strong visual weight, balancing a larger quiet typographic mass effortlessly.'
    }
  ];

  function getAllChallenges() {
    const custom = DC.store.getState().adminContent.customChallenges || [];
    return [...CHALLENGES, ...custom];
  }

  DC.challengesData = {
    CHALLENGE_CATEGORIES,
    CHALLENGES,
    getAllChallenges
  };
})(window);
