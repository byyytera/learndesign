/* ==========================================================================
   NEURON — DESIGN CORNER | Design Academy Curriculum (Categories A - E)
   63 structured lessons across Beginner, Intermediate, and Advanced paths.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  const CATEGORIES = [
    {
      id: 'A',
      code: 'Category A',
      title: 'Design Fundamentals',
      subtitle: 'Core visual grammar: elements, principles, hierarchy, grids, and perception.',
      accent: '#F5C928'
    },
    {
      id: 'B',
      code: 'Category B',
      title: 'Color Theory',
      subtitle: 'Color wheel mechanics, harmonies, psychology, contrast, and palette engineering.',
      accent: '#F5C928'
    },
    {
      id: 'C',
      code: 'Category C',
      title: 'Typography',
      subtitle: 'Letterforms, font pairing, spacing micro-craft, hierarchy, and editorial clarity.',
      accent: '#F5C928'
    },
    {
      id: 'D',
      code: 'Category D',
      title: 'Design Styles',
      subtitle: 'Historical and contemporary movements from Bauhaus and Swiss to Brutalism and Y2K.',
      accent: '#F5C928'
    },
    {
      id: 'E',
      code: 'Category E',
      title: 'Design Categories',
      subtitle: 'Applied creative disciplines from posters and branding to UI/UX and packaging.',
      accent: '#F5C928'
    }
  ];

  // Raw lesson specifications: [id, cat, title, level, diagramType, relatedRoute, relatedLabel, intro, explanation, apps, goodExample, badExample, principles, tips, mistakes, quiz]
  const RAW_LESSONS = [
    // ================= CATEGORY A — DESIGN FUNDAMENTALS (15) =================
    [
      'A-01', 'A', 'Introduction to Graphic Design', 'Beginner', 'composition', 'playground', 'Open Design Playground',
      'Graphic design is visual problem-solving: organizing type, imagery, shape, and color to communicate a clear message.',
      'Unlike pure illustration or personal fine art, graphic design always serves a communication goal. Every visual decision—whether choosing a typeface, setting margins, or placing a focal point—exists to guide a viewer\'s attention and make information effortless to understand.',
      ['Event posters for university clubs', 'Digital product interfaces', 'Editorial magazines and club handbooks'],
      'A clear NEURON workshop poster with one bold headline, readable date block, and calm margins.',
      'A crowded flyer with five competing fonts, neon gradients behind body text, and no clear focal point.',
      ['Form follows communication purpose', 'Clarity precedes decoration', 'Every element must justify its space'],
      ['Write down the single most important message before opening any design tool.', 'Squint at your layout: the main message should still stand out.'],
      ['Starting with decorative effects before structuring content.', 'Trying to make every sentence equally loud.'],
      [
        { q: 'What distinguishes graphic design from pure decoration?', options: ['Using expensive software', 'Intentional visual communication for a clear audience', 'Adding as many gradients as possible'], a: 1 },
        { q: 'What should you define first when starting a design?', options: ['Drop shadows', 'The core message and target audience', 'Border radius'], a: 1 }
      ]
    ],
    [
      'A-02', 'A', 'Elements of Design', 'Beginner', 'composition', 'playground', 'Practice in Playground',
      'Line, shape, form, color, texture, space, and type are the atomic building blocks of every composition.',
      'Before arranging complex layouts, designers learn to see compositions as combinations of fundamental elements. A line directs the eye; a geometric shape signals structure; texture adds tactile depth; and space gives every element room to breathe.',
      ['Icon systems built from geometric primitives', 'Poster backgrounds using subtle grid lines', 'Editorial spreads balancing text and imagery'],
      'Combining clean geometric rectangles with one contrasting circular focal element and generous space.',
      'Mixing photographic textures, jagged lines, 3D bevels, and cluttered shapes with no shared visual language.',
      ['Every complex layout reduces to basic visual elements', 'Contrast between shapes creates immediate interest', 'Space is an active element, not empty leftover area'],
      ['Limit a beginner poster to 2–3 repeating shape motifs.', 'Use subtle line weights (1px–2px) to separate sections cleanly.'],
      ['Treating shapes purely as filler to cover blank areas.', 'Ignoring scale relationships between elements.'],
      [
        { q: 'Which of these is considered an active element of design?', options: ['Negative space', 'Software version', 'File compression'], a: 0 },
        { q: 'What do clean geometric shapes primarily communicate?', options: ['Random chaos', 'Structure, order, and visual clarity', 'Low resolution'], a: 1 }
      ]
    ],
    [
      'A-03', 'A', 'Principles of Design', 'Beginner', 'hierarchy', 'playground', 'Try Mode A: Arrange',
      'Principles are the rules of orchestration—how design elements interact to create harmony and meaning.',
      'If elements are the vocabulary of design, principles—such as hierarchy, balance, contrast, alignment, proximity, and rhythm—are its grammar. Mastering these principles lets you diagnose why a layout feels awkward and fix it systematically.',
      ['Evaluating a landing page before launch', 'Critiquing club social media announcements', 'Structuring slide decks'],
      'A card grid where alignment, consistent spacing, and clear contrast guide the eye effortlessly.',
      'A slide where titles shift position on every page and callout boxes compete with body paragraphs.',
      ['Principles work together as a system', 'Consistency builds viewer trust', 'Breaking a rule only works when done intentionally'],
      ['Run a 5-point principle check: Hierarchy, Alignment, Contrast, Proximity, Balance.', 'Keep layout rules consistent across multi-page projects.'],
      ['Applying principles mechanically without checking readability.', 'Changing layout rules on every section of one page.'],
      [
        { q: 'How do design elements relate to design principles?', options: ['They are identical', 'Elements are ingredients; principles are how you organize them', 'Principles only apply to print'], a: 1 },
        { q: 'When is breaking a layout rule effective?', options: ['By accident', 'Intentionally, to create a deliberate focal contrast', 'Never'], a: 1 }
      ]
    ],
    [
      'A-04', 'A', 'Visual Hierarchy', 'Beginner', 'hierarchy', 'poster-lab', 'Open Poster Composition Lab',
      'Visual hierarchy ranks information so viewers read the most important message first, second, and third.',
      'Viewers do not read a poster or webpage word-by-word from top left—they scan. Scale, weight, color contrast, and placement establish a clear reading path: Primary headline -> Secondary context -> Supporting details.',
      ['Event posters (Title -> Date/Venue -> Registration link)', 'Dashboards (KPI figure -> Label -> Trend note)', 'Editorial articles'],
      'A bold 48px headline, 18px subheading, and calm 14px metadata arranged in a clear top-to-bottom flow.',
      'Title, date, organizer, and paragraph all styled at 16px bold centered text.',
      ['Size and contrast drive scanning order', 'Limit a composition to 3 clear hierarchy tiers', 'Position reinforces importance'],
      ['Make primary titles at least 2x larger than body copy in posters.', 'Test hierarchy by blurring your eyes—only the headline and key action should dominate.'],
      ['Making everything bold, which makes nothing stand out.', 'Hiding essential dates or actions in low-contrast corners.'],
      [
        { q: 'What is the primary goal of visual hierarchy?', options: ['Fill every pixel', 'Guide the viewer\'s reading order by importance', 'Use as many colors as possible'], a: 1 },
        { q: 'If every element is bright and oversized, what happens to hierarchy?', options: ['It becomes stronger', 'It collapses because nothing has priority', 'It improves accessibility'], a: 1 }
      ]
    ],
    [
      'A-05', 'A', 'Balance', 'Beginner', 'composition', 'poster-lab', 'Practice Balance in Poster Lab',
      'Balance distributes visual weight across a canvas so the composition feels stable and intentional.',
      'Visual weight comes from size, darkness, color saturation, and density. Symmetrical balance mirrors weight evenly for formal calm; asymmetrical balance pairs a large quiet shape with a smaller high-contrast focal point for dynamic modern energy.',
      ['Symmetric book covers and certificates', 'Asymmetric tech posters and editorial spreads', 'Balanced dual-column hero sections'],
      'A large dark-navy headline block on the left balanced by a luminous cyan geometric visual on the right.',
      'All heavy headlines, images, and badges stacked on the top-left corner while 60% of the bottom-right sits awkwardly empty.',
      ['Visual weight is determined by size, contrast, and color—not just area', 'Asymmetry creates modern dynamism while maintaining equilibrium', 'Radial balance radiates outward from a central anchor'],
      ['Imagine your layout resting on a fulcrum at its center—does one side tip over?', 'Balance large muted shapes against small vibrant accents.'],
      ['Confusing symmetry with the only valid form of balance.', 'Overloading one edge of a poster while leaving dead corners elsewhere.'],
      [
        { q: 'Which type of balance creates dynamic modern energy without mirroring?', options: ['Asymmetrical balance', 'Uniform clutter', 'Zero margin'], a: 0 },
        { q: 'Which element carries more visual weight?', options: ['A tiny light-gray dot', 'A high-contrast vibrant shape or large bold headline', 'Empty margin'], a: 1 }
      ]
    ],
    [
      'A-06', 'A', 'Contrast', 'Beginner', 'color', 'color-lab', 'Test Contrast in Color Lab',
      'Contrast creates visual separation through differences in value, color, scale, weight, or texture.',
      'Without contrast, elements blend into visual noise. High value contrast (light vs. dark) ensures text readability, while scale contrast (giant display type vs. crisp micro-labels) creates editorial drama.',
      ['Readable body text meeting WCAG AA (4.5:1+)', 'Call-to-action buttons standing out from backgrounds', 'Typographic pairing between heavy headlines and light captions'],
      'Near-black ink (#151B28) on warm off-white (#F6F5F1) with a sharp cyan action badge.',
      'Light gray text on a pastel cyan background that strains the eyes.',
      ['Value contrast is the foundation of legibility', 'Contrast directs attention to primary actions', 'Subtlety works for backgrounds; decisive contrast works for foregrounds'],
      ['Check text-to-background contrast ratios using the Color Lab WCAG checker.', 'Pair a bold editorial serif with a clean light sans-serif for natural contrast.'],
      ['Using low-contrast muted gray for important paragraphs.', 'Relying solely on hue difference without lightness difference.'],
      [
        { q: 'What is the minimum WCAG AA contrast ratio for normal body text?', options: ['1.5:1', '4.5:1', '12:1'], a: 1 },
        { q: 'Beyond color, how else can you create strong contrast?', options: ['Scale, font weight, and shape differences', 'Using the same size everywhere', 'Removing margins'], a: 0 }
      ]
    ],
    [
      'A-07', 'A', 'Alignment', 'Beginner', 'grid', 'playground', 'Practice Alignment in Playground',
      'Alignment connects invisible lines across elements so a layout feels crisp, organized, and deliberate.',
      'Human eyes naturally detect misalignment—even a 3-pixel drift makes a design feel amateur. Strong left-aligned edges create a clean vertical axis that speeds reading and unifies unrelated blocks.',
      ['Multi-card feature grids', 'Poster metadata columns (date, time, location)', 'Form fields and navigation bars'],
      'Headline, subhead, body paragraph, and CTA button all anchored strictly to the same left grid line.',
      'Centered title, left-aligned paragraph, slightly indented list, and right-floating button with no shared axis.',
      ['Every element should visually align with at least one other element', 'Flush-left alignment is easiest to scan for multi-line text', 'Reserve center alignment for short, formal headlines or symmetrical emblems'],
      ['Turn on grid guides in the Poster Lab to snap edges cleanly.', 'Avoid centering long paragraphs—it creates ragged, hard-to-track left edges.'],
      ['Mixing left, center, and right alignment inside a single narrow card.', 'Eyeballing positions without shared axes.'],
      [
        { q: 'Why is flush-left alignment preferred for body paragraphs?', options: ['It uses less ink', 'It gives the eye a consistent starting anchor on every line', 'It hides spelling errors'], a: 1 },
        { q: 'What does shared alignment across blocks create?', options: ['Visual unity and professionalism', 'Visual tension', 'Lower contrast'], a: 0 }
      ]
    ],
    [
      'A-08', 'A', 'Proximity', 'Beginner', 'grid', 'playground', 'Organize Groups in Playground',
      'Proximity groups related items together and separates unrelated items using intentional space.',
      'When a label sits closer to the previous card than to its own input, users get confused. Proximity communicates relationships instantly without needing boxes or heavy divider lines.',
      ['Grouping a heading tightly with its paragraph', 'Separating card sections cleanly', 'Form labels paired tightly with their inputs'],
      '8px gap between card title and description, and 32px gap between separate cards.',
      'Equal 20px spacing between headings, paragraphs, and neighboring sections so nothing feels grouped.',
      ['Items that belong together should sit close together', 'Space between groups should clearly exceed space inside a group', 'Proximity reduces the need for decorative borders'],
      ['Use a consistent spacing scale (e.g., 4, 8, 16, 24, 40px) so grouping feels rhythmic.', 'Remove extra divider lines once proximity already separates sections.'],
      ['Uniform spacing everywhere, which destroys visual grouping.', 'Floating captions equidistant between two photos.'],
      [
        { q: 'What does proximity communicate to a viewer?', options: ['Which elements belong together conceptually', 'File size', 'Print resolution'], a: 0 },
        { q: 'How should spacing inside a group compare to spacing between groups?', options: ['Inside spacing should be smaller than between-group spacing', 'They must be identical', 'Inside spacing should be larger'], a: 0 }
      ]
    ],
    [
      'A-09', 'A', 'Repetition', 'Intermediate', 'grid', 'academy', 'Review Grid Systems Next',
      'Repetition reuses visual patterns—colors, fonts, icon strokes, and spacing—to unify a design.',
      'Repetition transforms separate pages or cards into a cohesive brand experience. When every badge uses the same pill radius and every section header shares the same eyebrow style, the viewer learns the interface immediately.',
      ['Consistent card anatomy across a dashboard', 'Repeating brand accent colors in a presentation deck', 'Uniform icon stroke weights'],
      'All 6 Quick Access cards on a homepage sharing identical corner radius, icon container, and button placement.',
      'Six cards where each uses a different border style, button shape, and random icon treatment.',
      ['Repetition builds brand recognition and cognitive ease', 'Repeat structural patterns, vary only meaningful content', 'Too little repetition feels chaotic; rigid repetition without hierarchy feels dull'],
      ['Define 2–3 reusable component tokens before designing multiple cards.', 'Repeat a signature color accent sparingly to anchor the eye across a long page.'],
      ['Reinventing button or heading styles on every section.', 'Overusing decorative patterns until they distract from text.'],
      [
        { q: 'What is the primary benefit of repetition across a multi-page design?', options: ['Cohesion, predictability, and brand identity', 'Larger file sizes', 'Slower reading speed'], a: 0 },
        { q: 'Which elements should typically repeat across a UI?', options: ['Every single headline word', 'Spacing rhythm, button styles, and typographic rules', 'Random background photos'], a: 1 }
      ]
    ],
    [
      'A-10', 'A', 'Rhythm', 'Intermediate', 'composition', 'poster-lab', 'Experiment with Rhythm',
      'Rhythm creates visual tempo and movement through recurring intervals of shape, scale, or whitespace.',
      'Like music, a layout can feel staccato, flowing, or steady. Alternating dark and light bands, stepping card heights, or repeating diagonal intervals keeps a viewer moving gracefully down a page or across a poster.',
      ['Alternating dark-and-light website sections', 'Editorial magazine pacing across spreads', 'Poster typography cascades'],
      'Alternating compact metadata rows with bold visual breaks at predictable vertical intervals.',
      'An unbroken wall of identical gray boxes with no pacing variation from top to bottom.',
      ['Regular rhythm calms; progressive rhythm builds momentum', 'Whitespace intervals act as visual pauses ("rests" in music)', 'Contrast in density keeps long layouts engaging'],
      ['Alternate dense reading blocks with open visual diagrams or breathing room.', 'Repeat a subtle grid cadence across long pages.'],
      ['Creating monotonous blocks with zero pacing changes.', 'Erratic spacing jumps that break reading momentum.'],
      [
        { q: 'In visual rhythm, what role does whitespace play?', options: ['Wasted area', 'Visual pauses that regulate reading tempo', 'Border decoration'], a: 1 },
        { q: 'What is progressive rhythm?', options: ['Gradually stepping scale, spacing, or intensity in a sequence', 'Using completely random sizes', 'Removing all repetition'], a: 0 }
      ]
    ],
    [
      'A-11', 'A', 'White Space', 'Beginner', 'composition', 'playground', 'Practice Whitespace in Playground',
      'White space (negative space) is the unmarked breathing room around and between design elements.',
      'Despite its name, white space does not have to be white—it can be deep navy, warm paper, or clean sky. Generous margins and padding elevate perceived quality, sharpen focus, and dramatically improve comprehension.',
      ['Luxury editorial branding', 'Clean poster margins that frame the headline', 'Readable article layouts'],
      'A poster headline surrounded by generous deep-navy negative space that commands instant attention.',
      'Text stretched edge-to-edge within 6px of the canvas border with zero breathing room.',
      ['White space is a luxury signal and clarity amplifier', 'Macro white space frames sections; micro white space separates lines and letters', 'Never fear empty margins'],
      ['Give outer poster margins at least 6–10% of canvas width.', 'When a layout feels cramped, try increasing padding before shrinking fonts.'],
      ['Cramming extra badges or text into every open corner.', 'Treating negative space as wasted space.'],
      [
        { q: 'Does white space have to be literally white?', options: ['Yes, always #FFFFFF', 'No—it refers to any open breathing space regardless of background color', 'Only in print'], a: 1 },
        { q: 'What happens when a layout uses generous, intentional white space?', options: ['Readability and perceived sophistication increase', 'The message disappears', 'Contrast drops'], a: 0 }
      ]
    ],
    [
      'A-12', 'A', 'Composition', 'Intermediate', 'composition', 'poster-lab', 'Build Compositions in Poster Lab',
      'Composition is the intentional orchestration of every element inside the frame as a unified whole.',
      'A great composition guides entry, movement, and rest. Using focal anchors, rule-of-thirds intersections, directional cues, and balanced negative space ensures the viewer experiences the entire piece rather than isolated fragments.',
      ['Poster layouts and cover art', 'Hero sections on websites', 'Exhibition graphics and social carousels'],
      'A focal illustration at a rule-of-thirds intersection pointing toward a crisp editorial headline block.',
      'Unconnected stickers scattered around the canvas with no clear entry point or eye path.',
      ['Every composition needs one clear primary focal point', 'Directional lines and gaze cues guide eye flow', 'Frame edges interact with internal shapes'],
      ['Check your composition as a small thumbnail—strong compositions remain readable at 15% scale.', 'Keep critical text away from unstable corner edges.'],
      ['Placing elements evenly everywhere so the eye has nowhere to land.', 'Cropping important subjects awkwardly at the frame boundary.'],
      [
        { q: 'What is a helpful quick test for strong composition?', options: ['Zooming out to thumbnail size to check focal clarity', 'Adding more drop shadows', 'Increasing saturation to 100%'], a: 0 },
        { q: 'How many primary focal points should a standard poster have?', options: ['One dominant focal point (with clear secondary supports)', 'At least seven equal focal points', 'Zero'], a: 0 }
      ]
    ],
    [
      'A-13', 'A', 'Grid Systems', 'Intermediate', 'grid', 'poster-lab', 'Try Grid Mode in Poster Lab',
      'A grid system is an invisible scaffold of columns, rows, margins, and gutters that structures layout.',
      'Born in Swiss editorial design, grids speed up decision-making and guarantee visual harmony across complex pages. A 12-column web grid or 4-column poster grid lets elements span 2, 3, or 4 tracks cleanly while keeping gutters consistent.',
      ['Responsive web layouts (12-column grids)', 'Editorial magazines and modular posters', 'Design systems and component libraries'],
      'Headline spanning 3 of 4 poster columns while metadata cleanly occupies the 4th column.',
      'Arbitrary box widths (137px, 219px, 84px) with inconsistent gaps.',
      ['Grids create mathematical harmony without limiting creativity', 'Always align outer edges to columns, not middle gutters', 'Consistent gutters unify disparate content types'],
      ['Start with a simple 3- or 4-column grid for posters before attempting asymmetric spans.', 'Use consistent outer margins across every layout in a series.'],
      ['Letting text boxes drift slightly past column lines.', 'Ignoring gutters so neighboring columns collide.'],
      [
        { q: 'What is a "gutter" in a grid system?', options: ['The outer border of the page', 'The consistent spacing separating columns or rows', 'A font weight'], a: 1 },
        { q: 'Why do designers use grids?', options: ['To enforce structural consistency and faster alignment', 'To make every website look identical', 'To avoid using typography'], a: 0 }
      ]
    ],
    [
      'A-14', 'A', 'Visual Communication', 'Intermediate', 'composition', 'inspiration', 'Explore Inspiration Gallery',
      'Visual communication translates abstract ideas, data, and emotion into immediately understandable imagery.',
      'Effective visual communication combines semiotic clarity (universally recognizable symbols and visual metaphors) with cultural context and concise copy. The fastest message wins.',
      ['Infographics and data storytelling', 'Brand campaigns and club recruitment posters', 'Wayfinding signage and UI icons'],
      'A robotics workshop poster using clean circuit geometry + minimal headline to communicate tech craft instantly.',
      'A wall of 200-word dense paragraphs explaining a workshop on a social media square.',
      ['Show visually whenever possible rather than over-explaining in text', 'Visual metaphors accelerate memory retention', 'Audience context determines tone and symbolism'],
      ['Cut unnecessary words by 30% and let visual hierarchy carry the tone.', 'Test whether a stranger understands the topic in under 3 seconds.'],
      ['Using obscure inside jokes or ambiguous metaphors for public signage.', 'Overloading posters with full essay paragraphs.'],
      [
        { q: 'What is the "3-second test" in visual communication?', options: ['Can a viewer grasp the core topic and tone within 3 seconds?', 'Does the file save in 3 seconds?', 'Are there 3 colors?'], a: 0 },
        { q: 'When should visual metaphors replace long text?', options: ['Whenever an icon, diagram, or composition conveys the concept faster', 'Never', 'Only in children\'s books'], a: 0 }
      ]
    ],
    [
      'A-15', 'A', 'Gestalt Principles', 'Advanced', 'composition', 'challenges', 'Test Perception in Challenges',
      'Gestalt psychology explains how the human brain automatically groups individual shapes into unified wholes.',
      'Key Gestalt laws—Proximity, Similarity, Closure, Continuity, Figure-Ground, and Common Fate—govern how viewers perceive logos and interfaces. For instance, Closure allows the eye to complete an interrupted circle in a minimalist logo mark.',
      ['Minimalist logo design using negative space (Figure-Ground / Closure)', 'Navigation menus using Similarity', 'Data charts relying on Continuity'],
      'A geometric mark where two angled shapes imply a letterform through Closure and crisp Figure-Ground contrast.',
      'A logo with ambiguous figure-ground where foreground strokes and background shapes tangle confusingly.',
      ['The whole is perceived before the individual parts', 'Similarity binds elements with shared color, size, or shape', 'Strong Figure-Ground separation prevents visual ambiguity'],
      ['Use Similarity deliberately: interactive buttons should look distinct from static badges.', 'Check logos in solid black-and-white to verify Figure-Ground clarity.'],
      ['Accidental tangents where two shapes barely touch and confuse Figure-Ground.', 'Using the exact same visual styling for clickable links and static tags.'],
      [
        { q: 'Which Gestalt principle lets viewers see a complete shape even when lines are broken?', options: ['Closure', 'Saturation', 'Tracking'], a: 0 },
        { q: 'What does Figure-Ground describe?', options: ['The visual separation between a focal subject and its background', 'Font size ratios', 'Print bleed'], a: 0 }
      ]
    ],

    // ================= CATEGORY B — COLOR THEORY (14) =================
    [
      'B-01', 'B', 'Introduction to Color Theory', 'Beginner', 'color', 'color-lab', 'Explore Color Lab',
      'Color theory is the science and art of how colors interact, contrast, and evoke emotion.',
      'Every color is defined by three core properties: Hue (its pure pigment family), Saturation (its intensity or purity), and Value/Lightness (how light or dark it appears). Understanding these three axes gives you complete control over mood and readability.',
      ['Building UI theme tokens', 'Choosing poster accents that pop cleanly', 'Correcting muddy color palettes'],
      'Balancing a deep low-saturation navy background with one high-clarity electric cyan accent.',
      'Stacking five 100%-saturated neon hues at identical brightness.',
      ['Value (lightness) controls legibility more than hue alone', 'Saturation should be rationed—neutrals make accents shine', 'Context changes how a color is perceived'],
      ['Convert a design to grayscale to verify value contrast before finalizing colors.', 'Pair saturated accents with deep darks or soft warm neutrals.'],
      ['Using pure #000000 black and pure #FFFFFF white harshly everywhere.', 'Treating hue as the only property of color.'],
      [
        { q: 'Which three properties define any color?', options: ['Hue, Saturation, and Value (Lightness)', 'Font, Margin, and Grid', 'Width, Height, and Opacity'], a: 0 },
        { q: 'Why do designers check palettes in grayscale?', options: ['To verify value contrast and readability', 'To delete colors', 'To measure font size'], a: 0 }
      ]
    ],
    [
      'B-02', 'B', 'Color Wheel', 'Beginner', 'color', 'color-lab', 'Spin the Interactive Color Wheel',
      'The color wheel maps hues around a 360-degree circle so relationships between colors become geometric.',
      'Originally systematized from Isaac Newton\'s spectrum, the color wheel places similar hues adjacent to one another and opposing hues 180 degrees apart. Designers use angular geometry on the wheel to build harmonious palettes systematically.',
      ['Generating complementary or triadic palettes', 'Understanding warm vs. cool hemispheres', 'Adjusting hue shifts for UI hover states'],
      'Selecting a cyan base at 178 deg and pairing it geometrically with violet/magenta or warm amber opposites.',
      'Picking random hex codes from memory that clash in temperature and saturation.',
      ['Angular relationships on the wheel predict visual harmony', 'RGB additive wheels power screens; RYB/CMYK govern pigments and print', 'Adjusting lightness and saturation keeps wheel harmonies refined'],
      ['Use the Interactive Color Wheel in Color Lab to test 30°, 120°, and 180° relationships.', 'Shift hue slightly toward warm or cool for richer shadows instead of pure black.'],
      ['Using raw default primaries straight from the outer edge of the wheel.', 'Ignoring saturation harmony across chosen wheel angles.'],
      [
        { q: 'How many degrees apart are directly opposite hues on a color wheel?', options: ['90 degrees', '180 degrees', '360 degrees'], a: 1 },
        { q: 'What happens when you shift lightness alongside hue?', options: ['Palettes gain depth, hierarchy, and usability', 'Colors become invisible', 'The wheel breaks'], a: 0 }
      ]
    ],
    [
      'B-03', 'B', 'Primary Colors', 'Beginner', 'color', 'color-lab', 'Inspect RGB vs Pigment',
      'Primary colors are the foundational building blocks from which other hues in a color model are mixed.',
      'In digital screen design (additive light), the primaries are Red, Green, and Blue (RGB). In commercial print (subtractive ink), they are Cyan, Magenta, and Yellow (CMYK). Traditional art classes also teach Red, Yellow, Blue (RYB).',
      ['Preparing digital graphics in RGB vs. print flyers in CMYK', 'Understanding why neon screen cyan dulls in print', 'Calibrating brand assets'],
      'Exporting web posters in sRGB while converting print deliverables to CMYK with safe ink limits.',
      'Sending neon RGB electric cyan flyers directly to an offset printer and expecting glowing screen brightness.',
      ['RGB mixes light toward white; CMYK mixes ink toward dark', 'Digital screens emit light; paper reflects light', 'Know your final medium before finalizing vibrant primaries'],
      ['Keep screen UI palettes in RGB/HEX; preview print deliverables early.', 'Remember that pure primary hues often work better softened slightly for backgrounds.'],
      ['Confusing screen RGB brightness with physical ink capability.', 'Using raw primary red (#FF0000) and blue (#0000FF) side by side for text.'],
      [
        { q: 'What are the primary colors of the additive digital screen model?', options: ['Red, Green, Blue (RGB)', 'Cyan, Violet, Brown', 'Black, White, Gray'], a: 0 },
        { q: 'Why can electric screen colors look duller when printed?', options: ['Paper reflects ambient light using subtractive CMYK ink rather than emitting RGB light', 'Printers ignore fonts', 'Screens use lower resolution'], a: 0 }
      ]
    ],
    [
      'B-04', 'B', 'Secondary Colors', 'Beginner', 'color', 'color-lab', 'Explore Secondary Hues',
      'Secondary colors sit midway between primary colors on the wheel, created by mixing two primaries.',
      'In the RGB light model, combining primaries yields Cyan, Magenta, and Yellow. In traditional RYB pigment theory, mixing primaries yields Orange, Green, and Violet. Secondary colors often carry nuanced emotional energy ideal for modern brands.',
      ['Using violet (#F5C928) as a sophisticated secondary tech accent', 'Building balanced dual-tone duotones', 'Creating vibrant editorial illustrations'],
      'Pairing deep neutral navy with a refined soft violet secondary accent for modern AI aesthetics.',
      'Using uncalibrated neon green and neon orange together at full saturation.',
      ['Secondary colors bridge the starkness of raw primaries', 'Tuning saturation makes secondaries feel editorial and mature', 'Pairing one secondary with neutrals yields effortless balance'],
      ['Test muted or pastel variations of violet, teal, and amber for modern backgrounds.', 'Anchor vibrant secondary accents with calm dark or warm off-white surfaces.'],
      ['Over-saturating secondary colors across large background areas.', 'Mixing incompatible color models in documentation.'],
      [
        { q: 'In traditional RYB theory, which colors are secondary?', options: ['Orange, Green, Violet', 'Red, Yellow, Blue', 'Black, Gray, White'], a: 0 },
        { q: 'In RGB light mixing, what do Green + Blue light produce?', options: ['Brown', 'Cyan', 'Orange'], a: 1 }
      ]
    ],
    [
      'B-05', 'B', 'Tertiary Colors', 'Beginner', 'color', 'color-lab', 'Mix Tertiary Hues in Color Lab',
      'Tertiary colors sit between primary and secondary hues—such as blue-green (teal), red-orange, and blue-violet.',
      'Tertiary hues give brands distinctive, memorable personalities because they feel nuanced rather than generic. Electric teal, warm terracotta, and indigo-violet are all tertiary-zone tones heavily favored in contemporary studio design.',
      ['Distinctive brand signatures (e.g., Cyan-Teal + Indigo-Violet)', 'Natural earthy palettes', 'Subtle gradient transitions'],
      'A sleek gradient transitioning from cyan-teal (#F5C928) through indigo-violet (#F5C928).',
      'Generic flat primary blue + primary yellow everywhere.',
      ['Tertiary colors add sophistication and brand uniqueness', 'Smooth gradients often travel through neighboring tertiary hues', 'Subtle shifts in warmth completely transform a tertiary tone'],
      ['Reach for tertiary nuances (amber-gold, slate-blue, cyan-mint) instead of default crayons.', 'Use tertiary tones for subtle UI surface tints.'],
      ['Choosing muddy mid-tones with poor contrast against dark backgrounds.', 'Overcomplicating palettes with 8 unrelated tertiary hues.'],
      [
        { q: 'How are tertiary colors formed on the wheel?', options: ['By combining a primary color with an adjacent secondary color', 'By removing all saturation', 'By inverting black and white'], a: 0 },
        { q: 'Why are tertiary hues popular in modern brand identity?', options: ['They offer unique, refined character beyond basic primaries', 'They cannot be seen on screens', 'They require zero contrast'], a: 0 }
      ]
    ],
    [
      'B-06', 'B', 'Warm and Cool Colors', 'Beginner', 'color', 'color-lab', 'Compare Temperatures in Color Lab',
      'The color wheel splits into warm hues (reds, oranges, yellows) and cool hues (blues, cyans, violets, greens).',
      'Warm colors visually advance toward the viewer and evoke energy, urgency, or warmth. Cool colors visually recede, conveying calm, precision, technology, and depth. Pairing a cool backdrop with a subtle warm accent creates natural spatial depth.',
      ['Cool dark navy/cyan interfaces for tech clubs', 'Warm amber/coral highlights for urgent CTAs', 'Atmospheric depth in editorial posters'],
      'Cool deep navy & cyan environment punctuated by one warm gold badge for the key deadline.',
      'Equal 50/50 battle between hot crimson and icy cyan fighting for foreground dominance.',
      ['Warm colors advance; cool colors recede', 'Temperature contrast is a subtle way to separate foreground from background', 'Even grays can lean warm (#F6F5F1) or cool (#E9EEF5)'],
      ['Let one temperature dominate 80% of the canvas and use the opposite temperature as a crisp accent.', 'Use warm off-white (#F6F5F1) for comfortable long-form reading.'],
      ['Mixing warm-tinted paper with icy blue-gray borders arbitrarily.', 'Forgetting that temperature affects perceived distance.'],
      [
        { q: 'Which colors typically appear to advance toward the viewer?', options: ['Warm colors (reds, oranges, yellows)', 'Deep muted slate', 'Dark cool navy'], a: 0 },
        { q: 'Why is #F6F5F1 (Warm Off-White) effective for reading backgrounds?', options: ['It softens glare compared to pure harsh white while keeping high contrast', 'It lowers contrast to zero', 'It turns text cyan'], a: 0 }
      ]
    ],
    [
      'B-07', 'B', 'Complementary Colors', 'Intermediate', 'color', 'color-lab', 'Test Complementary Harmony',
      'Complementary colors sit directly opposite each other (180°) on the color wheel, delivering maximum hue contrast.',
      'Opposite hues amplify each other\'s intensity—cyan makes warm coral glow; deep indigo makes amber pop. Because the contrast is so electric, complementary palettes work best under the 60-30-10 rule rather than equal 50/50 splits.',
      ['High-impact sports or event posters', 'Call-to-action buttons against brand backgrounds', 'Editorial duotone covers'],
      'Deep navy-blue background (70%), muted slate/white text (25%), and warm amber accent CTA (5%).',
      'Bright red text vibrating directly on top of an equally bright cyan background.',
      ['Maximum contrast occurs at 180° separation', 'Never pair two full-saturation complements at equal brightness for text—it causes visual vibration', 'Use one hue as dominant and its complement sparingly as accent'],
      ['Apply the 60-30-10 proportion rule when using complements.', 'Desaturate or darken the dominant complementary color for comfortable backgrounds.'],
      ['Placing saturated complementary text directly on a saturated complementary fill.', 'Giving both complements equal area.'],
      [
        { q: 'What happens visually when two equally bright, saturated complements touch as text and background?', options: ['Uncomfortable visual vibration / eye strain', 'Improved AAA legibility', 'Monochrome balance'], a: 0 },
        { q: 'How do pros balance a complementary palette?', options: ['One dominant muted tone + a small proportion of the opposite accent', '50% / 50% neon fill', 'Removing all lightness contrast'], a: 0 }
      ]
    ],
    [
      'B-08', 'B', 'Analogous Colors', 'Intermediate', 'color', 'color-lab', 'Build Analogous Palettes',
      'Analogous colors sit side-by-side on the color wheel (within ~30°–60°), producing serene, cohesive harmony.',
      'Because analogous hues share underlying pigments—such as teal, electric cyan, sky blue, and indigo-violet—they blend effortlessly without clashing. To avoid monotony, vary lightness and saturation sharply across the palette.',
      ['Futuristic UI gradients (Cyan -> Blue -> Violet)', 'Nature-inspired earthy branding', 'Calm educational interfaces'],
      'Deep navy (#0B1933), dark blue (#142746), electric cyan (#F5C928), and soft violet (#F5C928).',
      'Three neighboring mid-tone greens all at the exact same brightness so borders vanish.',
      ['Neighboring hues share natural chromatic harmony', 'Value contrast must replace hue contrast when colors are analogous', 'Choose one dominant hue, one supporting, and one bright accent'],
      ['Design Corner\'s own palette uses a cool analogous spectrum anchored by deep navy and cyan-to-violet accents!', 'Push lightness apart (very dark + very bright) inside analogous schemes.'],
      ['Leaving every analogous swatch at similar mid-level brightness.', 'Adding an unrelated harsh neon that breaks the serene flow.'],
      [
        { q: 'Where are analogous colors located on the color wheel?', options: ['Adjacent to one another', 'Directly 180° opposite', 'Randomly scattered'], a: 0 },
        { q: 'What is essential to keep an analogous design readable?', options: ['Strong lightness/value contrast between foreground and background', 'Zero value difference', 'Removing text'], a: 0 }
      ]
    ],
    [
      'B-09', 'B', 'Triadic Colors', 'Intermediate', 'color', 'color-lab', 'Try Triadic Mode in Color Lab',
      'Triadic schemes use three colors spaced evenly (120° apart) around the color wheel for energetic balance.',
      'Triadic palettes offer rich variety while keeping geometric symmetry. They feel lively, youthful, and creative—especially when one color leads as the canvas and the other two act as controlled accents.',
      ['Creative festival posters', 'Illustration systems and playful brand identities', 'Infographic category coding'],
      'Muted deep indigo canvas with crisp coral-orange headlines and bright mint-teal data markers.',
      'Three screaming primary tones competing evenly across an entire page.',
      ['120° spacing ensures balanced chromatic variety', 'Dominance is critical: avoid equal 33/33/33 distribution', 'Tint or shade two of the three hues for editorial polish'],
      ['Pick one hero color and soften the remaining two as supporting tints or small badges.', 'Keep body text neutral dark or off-white.'],
      ['Using all three saturated hues for large backgrounds simultaneously.', 'Forgetting neutral breathing space.'],
      [
        { q: 'What angle separates colors in a triadic harmony?', options: ['120 degrees', '45 degrees', '180 degrees'], a: 0 },
        { q: 'How should you distribute a triadic palette?', options: ['Let one color dominate and use the others as controlled accents', 'Split strictly 33% each at full neon saturation', 'Avoid neutrals'], a: 0 }
      ]
    ],
    [
      'B-10', 'B', 'Split Complementary Colors', 'Intermediate', 'color', 'color-lab', 'Test Split Complementary',
      'Split complementary pairs one base color with the two colors adjacent to its direct complement.',
      'This gives you nearly the high-impact contrast of a complementary scheme without the harsh tension. For example, pairing deep cobalt/cyan with warm coral and golden amber feels vibrant yet remarkably approachable.',
      ['Modern startup websites and event posters', 'Editorial hero illustrations', 'Product packaging'],
      'Electric cyan hero accent paired with warm amber badge and soft coral highlight against dark navy.',
      'Using all three hues at identical muddy brightness.',
      ['High contrast with softer visual tension than direct complements', 'Great balance for beginners stepping beyond two-color schemes', 'Maintain clear hierarchy among the three hues'],
      ['Use the base hue for structure and split complements for interactive cues and illustrations.', 'Check WCAG contrast whenever placing warm split complements over dark surfaces.'],
      ['Treating split complements as three unrelated random accents.', 'Omitting dark/light neutrals.'],
      [
        { q: 'How is a split complementary palette built?', options: ['Base hue + the two hues adjacent to its 180° opposite', 'Three identical grays', 'Four hues 90° apart'], a: 0 },
        { q: 'Why do designers often prefer split complementary over direct complementary?', options: ['It keeps strong contrast while feeling less harsh and more versatile', 'It has zero contrast', 'It uses only one hue'], a: 0 }
      ]
    ],
    [
      'B-11', 'B', 'Monochromatic Palettes', 'Beginner', 'color', 'color-lab', 'Build Monochromatic Scales',
      'A monochromatic palette explores tints, tones, and shades of a single base hue.',
      'By adding white (tints), gray (tones), or black (shades) to one hue, you guarantee zero color clash while achieving ultra-clean sophistication. Monochromatic systems are beloved in minimalist tech interfaces and luxury packaging.',
      ['Minimalist dashboards and clean UI elevation tiers', 'Architectural and luxury portfolios', 'Focused typographic posters'],
      'Five stepped navy-to-ice-cyan values creating crisp card elevation and effortless readability.',
      'Three near-identical dark blues where buttons disappear into the card background.',
      ['Single hue eliminates chromatic conflict', 'Wide lightness spacing (from 12% to 92%) is mandatory for clarity', 'Typography and texture carry extra expressive weight'],
      ['Build a 5-step scale: very dark background, surface, muted border, mid accent, crisp highlight.', 'Pair monochromatic color with strong typographic contrast.'],
      ['Clustering shades too closely together.', 'Using low-contrast mid-tones for small captions.'],
      [
        { q: 'What creates variety inside a monochromatic palette?', options: ['Changes in lightness (tints and shades) and saturation', 'Adding opposite hues', 'Using rainbow gradients'], a: 0 },
        { q: 'What is a "tint" of a color?', options: ['The base hue lightened toward white', 'The base hue darkened toward black', 'The opposite color'], a: 0 }
      ]
    ],
    [
      'B-12', 'B', 'Color Psychology', 'Intermediate', 'color', 'color-lab', 'Match Moods in Palette Library',
      'Colors carry psychological and cultural associations that shape how audiences feel before reading a word.',
      'Deep navy and electric cyan evoke intelligence, precision, and innovation; soft violet signals creativity and imagination; warm earth tones feel organic and grounded; high-contrast black and gold signal luxury. However, culture and context always shape meaning.',
      ['Aligning brand palettes with club or product values', 'Selecting mood-accurate poster themes', 'Designing trustworthy interfaces'],
      'NEURON Design Corner pairing Deep Navy (precision/depth) with Cyan (technology) and Violet (creativity).',
      'Using bright playful candy-pink and comic-yellow for a serious cybersecurity conference.',
      ['Color sets emotional tone within milliseconds', 'Saturation and lightness alter psychology as much as hue (pastel pink vs. neon crimson)', 'Cultural context can shift color symbolism globally'],
      ['Pick adjectives for your brand (e.g., intelligent, editorial, bold) before opening a color picker.', 'Compare your palette against competitors to stand out intentionally.'],
      ['Assuming color meanings are rigid universal laws without cultural context.', 'Choosing personal favorite colors that contradict the brief.'],
      [
        { q: 'What alters a color\'s emotional tone besides its hue?', options: ['Its saturation and lightness (e.g., muted sage vs. neon green)', 'Its file extension', 'Its pixel coordinates'], a: 0 },
        { q: 'Why does NEURON Design Corner pair Deep Navy with Cyan and Violet?', options: ['To blend technical precision (navy/cyan) with creative imagination (violet)', 'Because no other hex codes exist', 'To reduce contrast'], a: 0 }
      ]
    ],
    [
      'B-13', 'B', 'Color Accessibility', 'Intermediate', 'color', 'color-lab', 'Check WCAG Contrast Live',
      'Accessible color design ensures people with low vision or color vision deficiency can read and navigate effortlessly.',
      'WCAG guidelines require at least 4.5:1 contrast for normal text (AA) and 3:1 for large headings/UI components. Just as important: never communicate status by color alone—pair red/green indicators with icons, labels, or shapes.',
      ['Accessible web buttons, forms, and educational articles', 'Color-blind-safe charts and badges', 'High-contrast mobile dark mode'],
      'Electric cyan (#F5C928) text on deep navy (#0B1933) achieving > 9:1 contrast, plus explicit "Passed" text labels.',
      'Soft pastel mint text on pure white, or status dots differentiated only by red vs. green with no text.',
      ['4.5:1 minimum contrast for body text; 7:1 for AAA', 'Never rely on color alone to convey meaning or error states', 'Test dark and light modes separately'],
      ['Use the live WCAG Contrast Meter in Color Lab for every text/background pair.', 'Add icons or labels alongside color-coded states.'],
      ['Putting cyan text on white paper (very low contrast!).', 'Using trendy ultra-thin light-gray placeholders for critical labels.'],
      [
        { q: 'Why is cyan (#F5C928) great on Deep Navy (#0B1933) but poor on white (#FFFFFF)?', options: ['Cyan has high luminance, creating strong contrast against dark navy and weak contrast against white', 'White blocks CSS', 'Cyan only works in dark mode'], a: 0 },
        { q: 'How should error states avoid excluding color-blind users?', options: ['Combine color with clear text labels and icons', 'Use two shades of red', 'Shrink the text'], a: 0 }
      ]
    ],
    [
      'B-14', 'B', 'Creating Color Palettes', 'Advanced', 'color', 'color-lab', 'Take the Palette Challenge',
      'Building a complete palette requires assigning clear functional roles: background, surface, text, primary accent, and secondary accent.',
      'A beautiful 5-swatch row fails in practice if every swatch is a bright accent color with nowhere for body text to sit. Professional palettes start with 2–3 neutrals (dark/light backgrounds and ink), add 1 primary hero accent, and 1–2 controlled supporting accents.',
      ['Design system color tokens', 'Brand style guides', 'Poster and campaign templates'],
      'A structured 5-role system: Canvas (#0B1933), Card (#142746), Ink (#F4F7FB), Primary (#F5C928), Support (#F5C928).',
      'Five vivid rainbow swatches with no dark/light neutral anchor for readable text.',
      ['Assign functional roles to every color in your palette', 'Follow the 60-30-10 balance (dominant neutral, secondary surface, crisp accent)', 'Validate contrast between every foreground/background pair'],
      ['Build your neutrals first, then introduce your hero accent.', 'Save and organize reusable palettes in Color Lab for future projects.'],
      ['Picking 5 bright colors and calling it a UI palette.', 'Forgetting semantic feedback colors (success, warning, error).'],
      [
        { q: 'What do most beginner 5-color palettes lack?', options: ['Functional neutral backgrounds and readable text inks', 'Bright accents', 'Hex codes'], a: 0 },
        { q: 'In the 60-30-10 rule, what gets the 10% share?', options: ['The primary accent / focal highlights', 'Body paragraphs', 'Page margins'], a: 0 }
      ]
    ],

    // ================= CATEGORY C — TYPOGRAPHY (12) =================
    [
      'C-01', 'C', 'Introduction to Typography', 'Beginner', 'type', 'typography-lab', 'Open Typography Lab',
      'Typography is the art and craft of arranging type to make written language legible, readable, and expressive.',
      'Type carries both literal meaning and emotional voice before a single sentence is finished. Good typography feels invisible during long reading and unmistakable in bold headlines.',
      ['Editorial articles and educational academies', 'Posters and event branding', 'Interface labels and microcopy'],
      'Warm editorial serif headlines paired with crisp sans-serif body text at comfortable 1.6 line height.',
      'All-caps decorative script used for a 10-line event description.',
      ['Legibility is letter recognition; readability is comfortable scanning', 'Typography sets tone as powerfully as photography', 'Restraint beats novelty in body copy'],
      ['Start with 1–2 typefaces maximum per project.', 'Keep body text between 15px and 18px on the web for effortless reading.'],
      ['Using display or script fonts for long paragraphs.', 'Ignoring line length (aim for 50–75 characters per line).'],
      [
        { q: 'What is the difference between legibility and readability?', options: ['Legibility is distinguishing individual letters; readability is how comfortably blocks of text scan', 'They are unrelated', 'Readability only applies to logos'], a: 0 },
        { q: 'What is an ideal line length for comfortable body reading?', options: ['50–75 characters per line', '150+ characters per line', '10 characters per line'], a: 0 }
      ]
    ],
    [
      'C-02', 'C', 'Serif vs Sans Serif', 'Beginner', 'type', 'typography-lab', 'Compare Serif & Sans Serif',
      'Serifs carry small finishing strokes on letter ends; sans-serifs strip them away for clean geometric clarity.',
      'Serifs (like Playfair Display or Georgia) evoke editorial authority, heritage, and storytelling. Sans-serifs (like Inter or Manrope) project modernity, precision, and high-speed legibility across digital screens and UI buttons.',
      ['Playfair Display headlines + Inter UI body (just like Design Corner)', 'Editorial magazines vs. mobile dashboards', 'Academic club publications'],
      'Playfair Display for expressive section titles paired with Inter for crisp navigation and body lessons.',
      'Mixing two nearly identical sans-serifs or two competing decorative serifs.',
      ['Serifs bring editorial warmth and literary rhythm', 'Sans-serifs excel at small UI sizes and sharp labels', 'Contrast between serif and sans creates natural hierarchy'],
      ['Pair a distinct editorial serif headline with a neutral sans-serif body font.', 'Use sans-serifs for small metadata, tables, and buttons.'],
      ['Pairing two fonts from the same category that look like a slight mistake rather than an intentional contrast.', 'Setting ultra-high-contrast thin serifs at 11px on dark screens.'],
      [
        { q: 'What visually defines a serif typeface?', options: ['Small projecting strokes/feet at the ends of letter strokes', 'Strictly monospace widths', 'Slanted handwritten loops'], a: 0 },
        { q: 'Which category is generally strongest for tiny UI labels and buttons?', options: ['Clean sans-serifs', 'Ornate blackletter', 'Brush script'], a: 0 }
      ]
    ],
    [
      'C-03', 'C', 'Display Fonts', 'Beginner', 'type', 'typography-lab', 'Preview Display Fonts',
      'Display fonts are expressive, character-rich typefaces engineered specifically for large headlines and short titles.',
      'With dramatic stroke contrast, geometric quirks, or bold proportions, display fonts command attention on posters and hero banners—but collapse into unreadable noise if shrunk to paragraph sizes.',
      ['Hero headlines and event poster titles', 'Exhibition banners and album covers', 'Short 2–5 word slogans'],
      'A bold display headline at 56px paired with a calm neutral sans-serif for the date and description.',
      'Setting an entire FAQ section in a heavy geometric display font at 13px.',
      ['Display fonts are meant to be seen at 28px+ sizes', 'Limit display copy to a few impactful words', 'Always pair a loud display font with a quiet supporting font'],
      ['Give display headlines generous breathing room and slightly tighter tracking (-0.02em).', 'Test readability from across the room for posters.'],
      ['Using display fonts in body text or tiny mobile buttons.', 'Stacking two unrelated display fonts on the same poster.'],
      [
        { q: 'Where should display fonts be used?', options: ['Large headlines, poster titles, and short hero statements', 'Long 300-word paragraphs', 'Footnotes'], a: 0 },
        { q: 'What kind of font pairs best with an expressive display headline?', options: ['A clean, neutral sans-serif or simple serif', 'Another loud decorative font', 'Comic script'], a: 0 }
      ]
    ],
    [
      'C-04', 'C', 'Script Fonts', 'Beginner', 'type', 'typography-lab', 'Test Script Restraint',
      'Script fonts mimic fluid handwriting, calligraphy, or brush lettering to bring human warmth and elegance.',
      'From formal copperplate scripts to casual brush strokes, scripts add personal flair—but connected strokes break completely when set in ALL CAPS or tight blocks.',
      ['Signatures, certificates, and boutique packaging accents', 'Warm event invitations', 'Short 1–2 word expressive callouts'],
      'A crisp sans-serif poster with one tasteful italic/script accent word.',
      'ALL-CAPS SCRIPT HEADLINE THAT BECOMES AN UNREADABLE TANGLE OF LOOPS.',
      ['Never set script fonts in ALL CAPS', 'Use scripts sparingly for 1–3 words maximum', 'Ensure sufficient contrast and clean background behind thin script strokes'],
      ['Increase font size when using delicate scripts so thin hairlines never vanish.', 'Check whether a classic italic serif delivers elegance with superior readability.'],
      ['Using all-caps script.', 'Applying heavy letter-spacing (tracking) that breaks connected cursive letters apart.'],
      [
        { q: 'Why must script fonts NEVER be set in ALL CAPS?', options: ['Capital script letters are not designed to connect and become illegible', 'Browsers forbid it', 'It turns text gray'], a: 0 },
        { q: 'What happens if you add wide letter-spacing to a connected script font?', options: ['The connecting strokes break apart awkwardly', 'It turns into a serif', 'It improves alignment'], a: 0 }
      ]
    ],
    [
      'C-05', 'C', 'Font Pairing', 'Intermediate', 'type', 'typography-lab', 'Experiment with Font Pairings',
      'Font pairing combines two complementary typefaces—typically one expressive voice and one legible workhorse.',
      'Successful pairings balance contrast with subtle shared DNA (similar x-height or geometric proportions). Classic formulas include: Editorial Serif + Geometric Sans, Bold Display Sans + Neutral Humanist Sans, or a single superfamilies across weights.',
      ['Brand typography guidelines', 'Blog and academy interfaces', 'Multi-tier event posters'],
      'Playfair Display (editorial voice) + Inter (clean utility) + JetBrains Mono (technical metadata).',
      'Combining three distinct novelty fonts that share no proportion or tone.',
      ['Two fonts are usually enough; three only when one is strictly monospace metadata', 'Contrast roles: one attracts attention, the other delivers effortless reading', 'A single versatile font family (bold vs. regular) is always a safe fallback'],
      ['Try proven pairings inside Typography Lab\'s live editor.', 'Match the mood of your pairing to the project subject before tweaking sizes.'],
      ['Pairing two fonts that are too similar (e.g., Inter + Roboto) without clear purpose.', 'Mixing historical styles with clashing proportions.'],
      [
        { q: 'What is the golden rule of font pairing for most projects?', options: ['Pair one expressive display/serif font with one clean, legible body font', 'Use at least five different fonts', 'Pair two nearly identical sans-serifs'], a: 0 },
        { q: 'What is a safe alternative when you are unsure which second font to pick?', options: ['Use contrasting weights and sizes from one high-quality font family', 'Use all-caps script', 'Shrink body text to 9px'], a: 0 }
      ]
    ],
    [
      'C-06', 'C', 'Font Hierarchy', 'Beginner', 'hierarchy', 'typography-lab', 'Practice Hierarchy Controls',
      'Typographic hierarchy uses scale, weight, color, and spacing so readers navigate text without effort.',
      'Even with a single typeface, varying size (42px / 20px / 15px / 12px), weight (800 / 600 / 400), and tone (high-contrast ink vs. muted slate) creates clear distinction between Display Title, Section Header, Body, and Caption.',
      ['Structured articles and lessons', 'Product cards and pricing tables', 'Poster information architecture'],
      'Eyebrow uppercase label -> Playfair title -> Muted lead summary -> Crisp body text.',
      'Bold 18px subheadings sitting next to 19px regular headlines so neither clearly leads.',
      ['Use decisive scale jumps (1.5x–2.5x) rather than timid 2px differences', 'Combine weight + color tone to separate metadata from primary copy', 'Maintain a modular type scale'],
      ['Keep hierarchy levels consistent across every card or page.', 'Test your typographic hierarchy using only one font first—if it works in one font, it will shine with two.'],
      ['Making subheadings too close in size to body text.', 'Overusing underline, bold, and italic all at once.'],
      [
        { q: 'Why are small 1–2px size differences between heading and body text weak?', options: ['The eye perceives them as accidental inconsistency rather than clear hierarchy', 'Browsers cannot render 2px steps', 'They increase file size'], a: 0 },
        { q: 'Can you establish strong typographic hierarchy using only one typeface?', options: ['Yes, by varying size, weight, color contrast, and spacing', 'No, you always need four fonts', 'Only in print'], a: 0 }
      ]
    ],
    [
      'C-07', 'C', 'Kerning', 'Intermediate', 'type', 'typography-lab', 'Inspect Letter Spacing',
      'Kerning adjusts the optical space between specific pairs of adjacent letters (such as A-V, T-o, or W-a).',
      'Diagonal or overhanging letter shapes create awkward visual gaps if spaced mathematically. While good fonts ship with built-in kerning tables for body copy, large headlines and logos always benefit from manual optical kerning checks.',
      ['Logo wordmarks and brand logotypes', 'Oversized poster display headlines', 'Monograms and club titles'],
      'Tightening the gap between "A" and "V" or "T" and "o" in a 72px poster title so spacing feels visually even.',
      'A giant display logo reading "N E U R O N" with huge accidental gaps around "A" or "Y".',
      ['Kerning is pair-specific optical balancing, not uniform spacing', 'Kerning matters most at large display sizes and in logos', 'Trust optical rhythm over ruler measurements'],
      ['Squint or flip large headline wordmarks upside down—uneven gaps jump out immediately!', 'Check letter pairs like AV, To, Wa, LT, and Yo.'],
      ['Confusing kerning (specific pairs) with tracking (whole-word spacing).', 'Manually kerning body paragraphs unnecessarily.'],
      [
        { q: 'What does kerning specifically adjust?', options: ['The space between individual pairs of characters', 'The vertical distance between lines', 'Paragraph margin width'], a: 0 },
        { q: 'Where is manual kerning most critical?', options: ['Logos and large display headlines', '12px footnotes', 'Code blocks'], a: 0 }
      ]
    ],
    [
      'C-08', 'C', 'Tracking', 'Intermediate', 'type', 'typography-lab', 'Adjust Letter-Spacing Live',
      'Tracking (letter-spacing) uniformly increases or decreases space across an entire word, label, or line.',
      'Uppercase eyebrows and micro-labels ("DESIGN ACADEMY", "CATEGORY A") become dramatically crisper with generous positive tracking (+0.08em to +0.16em). Conversely, giant display headlines often look tighter and more cohesive with slight negative tracking (-0.02em).',
      ['Uppercase category labels and navigation eyebrows', 'Large editorial hero headlines', 'Monospace badges'],
      'Uppercase label tracked at +0.14em paired with a tight -0.02em display headline.',
      'Lowercase body paragraphs stretched with wide +0.2em tracking so words break apart.',
      ['Positive tracking helps small uppercase text breathe and read cleanly', 'Large headlines often need slight negative tracking', 'Leave normal lowercase body text near default 0 tracking'],
      ['Experiment with the Letter Spacing slider in Typography Lab to feel the sweet spot.', 'Always pair wide uppercase tracking with smaller font size and heavier weight.'],
      ['Applying wide positive tracking to lowercase paragraphs or script fonts.', 'Crushing small text with negative tracking until letters collide.'],
      [
        { q: 'When is generous positive tracking (+0.1em+) most beneficial?', options: ['Small uppercase labels and eyebrows', 'Cursive script words', 'Long body paragraphs'], a: 0 },
        { q: 'How does tracking differ from kerning?', options: ['Tracking affects a whole range of text uniformly; kerning adjusts specific character pairs', 'They are identical', 'Tracking adjusts line height'], a: 0 }
      ]
    ],
    [
      'C-09', 'C', 'Leading', 'Beginner', 'type', 'typography-lab', 'Tune Line Height Live',
      'Leading (line-height in CSS) controls the vertical distance from one baseline of text to the next.',
      'Tight leading makes multi-line paragraphs feel claustrophobic and causes eyes to re-read lines; overly loose leading fragments a paragraph into disconnected strips. Body copy thrives around 1.5–1.7x font size, while multi-line headlines tighten to 1.05–1.2x.',
      ['Comfortable reading experiences in blogs and lessons', 'Tight, punchy multi-line poster headlines', 'Card descriptions'],
      'Body paragraphs at 16px / 1.6 line-height; 54px display headline at 1.08 line-height.',
      'A 54px stacked headline with 1.8 line-height floating awkwardly apart, or body copy at 1.0 overlapping ascenders.',
      ['Larger text requires proportionally tighter leading', 'Longer line lengths need slightly more leading so the eye tracks back smoothly', '1.45–1.65 is the body copy comfort zone'],
      ['Use the Line Height slider in Typography Lab to compare headline vs. body leading.', 'When lines wrap past 70 characters, bump leading up slightly.'],
      ['Applying body line-height (1.6) to giant multi-line display titles.', 'Setting tight 1.1 leading on long reading paragraphs.'],
      [
        { q: 'What is a standard comfortable line-height multiplier for body paragraphs?', options: ['1.5 to 1.65', '0.85', '2.8'], a: 0 },
        { q: 'Why do large multi-line display headlines use tighter line-height (~1.05–1.15)?', options: ['To keep the headline visually unified as a single bold block', 'To save paper', 'Because CSS forces it'], a: 0 }
      ]
    ],
    [
      'C-10', 'C', 'Font Weights', 'Intermediate', 'type', 'typography-lab', 'Explore Font Weights',
      'Font weight expresses stroke thickness—from Thin (100) and Regular (400) to SemiBold (600) and ExtraBold (800).',
      'Jumping two weight steps (e.g., Regular 400 to Bold 700) creates crisp hierarchy without changing font family or size. Ultra-thin weights look sleek at huge display sizes but vanish or shimmer painfully at small mobile sizes.',
      ['Button labels and active navigation states', 'Subtle emphasis inside paragraphs', 'Bold display headlines vs. regular captions'],
      '400 Regular body copy paired with 700 Bold section headers and 600 SemiBold interactive tags.',
      'Using 100 Thin light gray text for a 13px mobile caption on a dark screen.',
      ['Skip at least two weight steps (400 -> 600/700) for noticeable contrast', 'Avoid ultra-thin (100–200) weights below 28px', 'Heavier weights reduce internal letter counter space—watch small sizes'],
      ['Pair weight shifts with subtle color shifts for crisp UI metadata.', 'Keep body text at 400 (or 450 on high-DPI dark screens) for balanced fatigue-free reading.'],
      ['Relying on synthetic browser "faux bold" when a proper font weight is missing.', 'Setting entire multi-paragraph sections in Bold 700.'],
      [
        { q: 'Why should you avoid 100–200 Thin font weights at small sizes (12–14px)?', options: ['Thin strokes lose contrast and break up on screens', 'They cannot be italicized', 'They always align right'], a: 0 },
        { q: 'How many weight steps should you typically jump to create clear emphasis?', options: ['At least 2 steps (e.g., 400 to 600 or 700)', '0 steps', 'Only 100 to 200'], a: 0 }
      ]
    ],
    [
      'C-11', 'C', 'Typography in Posters', 'Intermediate', 'type', 'poster-lab', 'Design Poster Type in Poster Lab',
      'In poster design, typography acts simultaneously as message carrier and architectural graphic shape.',
      'Great posters treat type as bold visual form: dramatic scale contrast between the main event title and practical metadata (date, venue, organizer) draws viewers across a room while keeping logistics clear up close.',
      ['University tech talks and workshops', 'Cultural festivals and exhibitions', 'Digital announcement flyers'],
      'A commanding 64px headline block anchored to a grid, supported by structured 14px date/location columns.',
      'Every piece of event info centered in mid-sized 22px text with random decorative sparkles.',
      ['Extreme scale contrast creates poster magnetism', 'Group logistics (date, time, venue) cleanly in one structured zone', 'Let negative space frame your typographic mass'],
      ['Build a 3-tier poster voice: Hero Title -> Contextual Subtitle -> Logistics Grid.', 'Practice arranging real poster blocks inside Design Corner\'s Poster Composition Lab!'],
      ['Burying the event title in small text while making the club logo oversized.', 'Rotating text blocks randomly so reading becomes a neck workout.'],
      [
        { q: 'How does poster typography differ from book typography?', options: ['Posters demand dramatic scale contrast and instant distance legibility', 'Posters must never use bold fonts', 'Books use larger titles than posters'], a: 0 },
        { q: 'How should event logistics (date, time, venue) be handled on a poster?', options: ['Grouped cleanly via proximity and smaller structured type', 'Scattered in four separate corners', 'Hidden behind images'], a: 0 }
      ]
    ],
    [
      'C-12', 'C', 'Common Typography Mistakes', 'Beginner', 'type', 'playground', 'Fix Type Mistakes in Mode B',
      'Spot and eliminate the classic typographic errors that instantly undermine otherwise solid designs.',
      'The most frequent pitfalls include: stretching or squishing fonts artificially, centering long paragraphs, ignoring orphans/widows, excessive font mixing, poor contrast, and cramped line-height. Learning to spot them transforms your eye overnight.',
      ['Design self-critique before publishing', 'Fixing broken templates in Design Playground Mode B', 'Peer review in club workshops'],
      'Unstretched authentic font proportions, clean left alignment, 1.55 leading, and clear 2-font discipline.',
      'Horizontally squished headline + centered 8-line paragraph + 4 random fonts + cramped spacing.',
      ['Never scale text non-proportionally (never stretch/squish width)', 'Respect alignment consistency', 'Audit spacing, contrast, and hierarchy separately'],
      ['Always use a font\'s built-in Condensed variant instead of squishing regular letters.', 'Run the Design Critique checklist on every completed poster.'],
      ['Stretching text horizontally to fit a box.', 'Using underlined text for non-links (users expect underlines to be clickable links).'],
      [
        { q: 'Why should you never stretch or squish a font\'s width manually?', options: ['It distorts the designer\'s carefully balanced stroke weights and curves', 'It deletes the text', 'It changes color to black'], a: 0 },
        { q: 'Why avoid underlining headings on websites?', options: ['Users associate underlined text with clickable hyperlinks', 'Underlines are unsupported in CSS', 'They shrink font size'], a: 0 }
      ]
    ],

    // ================= CATEGORY D — DESIGN STYLES (12) =================
    [
      'D-01', 'D', 'Minimalism', 'Beginner', 'composition', 'inspiration', 'Browse Minimal Examples',
      'Minimalism strips away every non-essential element until only pure message, form, and space remain.',
      'Far from being "empty" or lazy, minimalism demands extreme precision: with nowhere to hide behind ornament, typography, alignment, and proportions must be spotless.',
      ['Modern portfolio sites', 'Apple-inspired product showcases', 'Editorial posters with bold focal clarity'],
      'Monochrome warm paper layout with one crisp geometric emblem and flawless typographic hierarchy.',
      'Removing helpful labels and navigation clues until users cannot tell what the page does.',
      ['Subtract until removing one more piece breaks the message', 'Precision in spacing replaces decoration', 'Subtle tonal shifts carry immense weight'],
      ['Start by removing borders, gradients, and drop shadows—see if alignment alone holds the card together.', 'Choose one standout typographic or color detail as the hero.'],
      ['Confusing minimalism with confusing/incomplete usability.', 'Using weak contrast that makes minimal text hard to read.'],
      [
        { q: 'What makes minimalism unforgiving compared to ornate styles?', options: ['Every flaw in alignment, spacing, and typography is immediately visible', 'It bans all fonts', 'It requires 3D renders'], a: 0 },
        { q: 'When should you stop simplifying a minimal design?', options: ['Right before clarity or usability begins to suffer', 'When zero text remains', 'Before checking contrast'], a: 0 }
      ]
    ],
    [
      'D-02', 'D', 'Swiss Design', 'Intermediate', 'grid', 'inspiration', 'Inspect Swiss Grid Posters',
      'Swiss Design (International Typographic Style) champions asymmetric grids, sans-serif clarity, and objective structure.',
      'Emerging in 1950s Switzerland (Josef Müller-Brockmann, Armin Hofmann), Swiss Style treats typography and photography objectively—using strict mathematical grids, flush-left type, and bold geometric contrast.',
      ['Technical conference posters', 'Modern design systems and dashboards', 'Clean editorial layouts'],
      'Strict 4-column grid, bold Helvetica/Inter headline in upper quadrant, crisp diagonal circle accent.',
      'Symmetric floral borders with script fonts and soft drop shadows.',
      ['Mathematical grid discipline', 'Asymmetrical balance over rigid centering', 'Clean grotesque sans-serifs and objective photography'],
      ['Try reconstructing a Swiss grid poster in Exercise 3 of our Poster Composition Lab!', 'Let bold scale contrast between title and grid metadata create energy without ornament.'],
      ['Using grids lazily without maintaining clean gutters.', 'Mixing ornamental scripts into a strict Swiss composition.'],
      [
        { q: 'Which three traits define Swiss (International Typographic) Design?', options: ['Strict grids, asymmetric balance, and clean sans-serif typography', 'Hand-drawn flourishes and pastel stickers', '3D bevels and chrome textures'], a: 0 },
        { q: 'Which type of alignment dominates classic Swiss layouts?', options: ['Flush-left, ragged-right', 'Centered poetry', 'Circular text'], a: 0 }
      ]
    ],
    [
      'D-03', 'D', 'Brutalism', 'Intermediate', 'hierarchy', 'inspiration', 'Explore Experimental Layouts',
      'Graphic and digital Brutalism embraces raw honesty, stark contrast, exposed grids, and anti-polish energy.',
      'Inspired by brutalist concrete architecture, modern neo-brutalist design breaks polite SaaS conventions with heavy black borders, stark monochrome/acid accents, oversized monospace or grotesque type, and unvarnished structural clarity.',
      ['Underground cultural posters and music zines', 'Avant-garde creative studio portfolios', 'Bold neo-brutalist web UI cards'],
      'High-contrast exposed grid boxes, crisp 2px borders, oversized headline, and sharp electric accent.',
      'Unreadable flashing text over broken navigation where visitors get lost.',
      ['Raw honesty and intentional anti-slickness', 'Exposed grid lines and stark value contrast', 'Digital neo-brutalism still preserves usability beneath bold aesthetics'],
      ['Keep navigation intuitive even when experimenting with stark brutalist styling.', 'Use neo-brutalism selectively for creative energy—not formal medical or banking forms.'],
      ['Making pages genuinely unusable under the excuse of "brutalism".', 'Ignoring keyboard focus and contrast accessibility.'],
      [
        { q: 'What inspires Brutalist graphic and web design?', options: ['Raw exposed architectural structure, stark contrast, and unpolished honesty', 'Soft pastel gradients', 'Victorian calligraphy'], a: 0 },
        { q: 'What distinguishes good Neo-Brutalism from broken design?', options: ['Intentional structure and preserved usability beneath raw aesthetics', 'Broken links', 'Illegible text'], a: 0 }
      ]
    ],
    [
      'D-04', 'D', 'Editorial Design', 'Intermediate', 'type', 'academy', 'Experience Editorial Design Here',
      'Editorial design crafts immersive, readable storytelling across magazines, newspapers, books, and digital essays.',
      'Editorial layouts balance expressive serif display headlines, pull quotes, structured columns, captions, and generous warm paper margins to turn long-form reading into an aesthetic pleasure.',
      ['Digital magazines and university journals', 'Design Academy lesson readers', 'Annual reports and lookbooks'],
      'Warm off-white (#F6F5F1) canvas, Playfair Display headline, crisp eyebrow metadata, and airy column pacing.',
      'Neon cyan text on pure black for a 2,000-word article.',
      ['Pacing and typographic hierarchy sustain long attention', 'Pull quotes and diagrams break up text density', 'Margins frame content gracefully'],
      ['Use warm off-white surfaces for long-form educational reading.', 'Style captions, eyebrows, and body copy distinctly so readers orient instantly.'],
      ['Forgetting section breathing room in long articles.', 'Using narrow 10px margins that make text feel cramped.'],
      [
        { q: 'Why do editorial reading pages often prefer Warm Off-White (#F6F5F1) over dark neon backgrounds?', options: ['Dark ink on soft warm off-white maximizes comfort and comprehension during extended reading', 'Screens cannot display serif fonts on dark mode', 'It hides images'], a: 0 },
        { q: 'What role do pull quotes and callouts serve in editorial design?', options: ['They create visual rhythm and highlight key takeaways for scanners', 'They replace headlines completely', 'They reduce readability'], a: 0 }
      ]
    ],
    [
      'D-05', 'D', 'Vintage Design', 'Intermediate', 'color', 'color-lab', 'Explore Vintage Palettes',
      'Vintage design draws inspiration from authentic historical print craftsmanship—letterpress, muted inks, and classic serifs.',
      'True vintage aesthetics rely on warm parchment tones, desaturated earth/ochre inks, engraved line illustrations, and balanced heritage typography rather than artificial filters.',
      ['Coffee packaging and artisan labels', 'Heritage event posters', 'Classic book covers'],
      'Warm cream stock, deep forest green and burnt rust inks, classic serif lockup with balanced emblem.',
      'Modern glossy neon gradients slapped behind a distressed stamp font.',
      ['Authentic historical proportions and muted ink palettes', 'Tactile warmth and balanced emblems', 'Subtle grain—never muddy over-distressing'],
      ['Explore Color Lab\'s Vintage & Earthy curated palettes for authentic muted pairings.', 'Keep body information crisp even when headlines carry heritage charm.'],
      ['Overusing heavy grunge textures until text blurs.', 'Mixing ultra-modern tech icons with 1920s typography.'],
      [
        { q: 'What characterizes an authentic vintage color palette?', options: ['Warm parchment neutrals paired with muted, ink-like desaturated hues', 'Fluorescent RGB neons', 'Pure digital cyan'], a: 0 },
        { q: 'What happens if grunge texture is over-applied?', options: ['Legibility suffers and the design feels muddy', 'Contrast improves', 'Spacing becomes a grid'], a: 0 }
      ]
    ],
    [
      'D-06', 'D', 'Retro Design', 'Intermediate', 'color', 'inspiration', 'Compare Retro Styles',
      'Retro design revives iconic mid-to-late 20th century visual eras—especially 1960s–1980s pop, synth, and bold geometry.',
      'While "vintage" leans toward aged heritage craft, "retro" playfully reimagines vibrant past eras: 70s warm stripes and groovy curves, or 80s geometric grids, neon sunset gradients, and bold italic display type.',
      ['Music festival posters and club night flyers', 'Themed merch and nostalgia campaigns', 'Playful social graphics'],
      '70s warm mustard/terracotta/navy palette with bold rounded display typography and clean curved bands.',
      'Mixing 1920s Art Deco, 1970s disco, and 2020s glassmorphism all on one flyer.',
      ['Commit to one specific retro decade per piece', 'Use clean modern alignment underneath retro styling', 'Balance bold retro colors with generous dark or cream space'],
      ['Reference authentic typography from the chosen decade rather than generic clichés.', 'Keep event dates and URLs in clean modern sans-serif for instant readability.'],
      ['Blending incompatible decades randomly.', 'Letting retro glow effects obscure essential info.'],
      [
        { q: 'How does "Retro" typically differ from "Vintage" in design?', options: ['Retro revives vibrant stylized aesthetics of recent decades (60s–80s), whereas vintage leans toward classic aged print craft', 'They are strictly identical', 'Retro uses only black and white'], a: 0 },
        { q: 'What keeps a retro poster usable today?', options: ['Combining nostalgic display flair with clean modern spacing and readable logistics', 'Hiding dates in neon blur', 'Removing hierarchy'], a: 0 }
      ]
    ],
    [
      'D-07', 'D', 'Y2K', 'Intermediate', 'composition', 'inspiration', 'View Futuristic & Y2K Concepts',
      'Y2K aesthetics channel late-1990s / early-2000s techno-optimism: liquid chrome, pixelated HUDs, ovals, and cyber gradients.',
      'Born at the dawn of consumer internet and rave culture, Y2K mixes metallic 3D textures, acid cyan/silver/lilac palettes, aerodynamic swooshes, and futuristic techno typography. Today\'s Y2K revival pairs those playful cyber motifs with cleaner modern grids.',
      ['Electronic music visuals and youth streetwear', 'Experimental club tech showcases', 'Interactive digital badges'],
      'Deep midnight canvas, brushed chrome pill frames, crisp pixel/mono metadata, and glowing cyan accents.',
      'Cluttered unreadable overlapping chrome stickers with zero focal anchor.',
      ['Cyber-metallic contrast and aerodynamic shapes', 'HUD micro-labels (coordinates, timestamps, serial codes)', 'Modern Y2K works best when anchored by clean grid spacing'],
      ['Pair Y2K metallic elements with ultra-clean JetBrains Mono technical captions.', 'Keep dark backgrounds deep so metallic highlights sparkle.'],
      ['Overloading every corner with tribal swooshes and stars.', 'Sacrificing contrast on glossy silver text.'],
      [
        { q: 'Which visual cues define Y2K graphic design?', options: ['Liquid chrome, cyber HUD micro-labels, oval orbits, and techno-optimistic palettes', 'Warm letterpress woodcut', 'Victorian lace'], a: 0 },
        { q: 'How do modern designers keep Y2K revivals sophisticated?', options: ['By anchoring cyber motifs inside clean contemporary spacing and hierarchy', 'By removing all grids', 'By lowering contrast'], a: 0 }
      ]
    ],
    [
      'D-08', 'D', 'Bauhaus', 'Intermediate', 'composition', 'inspiration', 'Study Bauhaus Geometry',
      'The Bauhaus school unified art, craft, and industrial design around primary geometric forms and functional clarity.',
      'Founded in 1919 Germany (Walter Gropius, Herbert Bayer, Wassily Kandinsky), Bauhaus stripped away historical ornament in favor of circle, triangle, and square—often set at dynamic diagonals with bold geometric sans-serif lettering.',
      ['Exhibition posters and cultural branding', 'Geometric logo construction', 'Educational visual systems'],
      'Clean cream paper canvas, bold black circle + red/blue/yellow geometric anchors, diagonal modular rhythm.',
      'Ornate Victorian curls paired with heavy 3D realistic shadows.',
      ['Function dictates form', 'Circle, triangle, and square are universal visual primitives', 'Asymmetric diagonal tension brings geometric energy'],
      ['Try building a Bauhaus-inspired poster using only rectangles, circles, and clean sans-serif in Playground Mode C!', 'Limit colors to 2–3 flat matte tones plus paper/black.'],
      ['Adding realistic bevels or fuzzy drop shadows to flat Bauhaus geometry.', 'Overcomplicating shapes until they lose geometric purity.'],
      [
        { q: 'Which three geometric shapes are iconic to Bauhaus visual theory?', options: ['Circle, triangle, and square', 'Star, cloud, and ribbon', 'Hexagon, spiral, and wave'], a: 0 },
        { q: 'What was the core Bauhaus philosophy?', options: ['Unifying art and functional industrial craft without unnecessary ornament', 'Maximalist Victorian decoration', 'Hiding typography'], a: 0 }
      ]
    ],
    [
      'D-09', 'D', 'Art Deco', 'Intermediate', 'composition', 'inspiration', 'Explore Luxury & Deco',
      'Art Deco (1920s–1930s) celebrates glamour, architectural symmetry, stepped sunbursts, and sleek geometric luxury.',
      'Characterized by tall, high-contrast inline or geometric typography, metallic gold-and-obsidian palettes, stepped architectural frames, and radiant symmetry, Art Deco remains a timeless reference for theatrical and luxury aesthetics.',
      ['Gala invitations and theater posters', 'Luxury fragrance or watch packaging', 'Architectural emblems'],
      'Deep obsidian navy, brushed champagne gold fine lines, symmetrical stepped frame, and tall geometric display caps.',
      'Messy asymmetric handwritten scribbles inside pastel bubbles.',
      ['Strong bilateral symmetry and stepped architectural borders', 'Metallic contrast against deep darks', 'Tall, elegant geometric letterforms'],
      ['Keep linework crisp and thin (1px–1.5px) for refined Art Deco framing.', 'Use generous tracking on tall uppercase Deco titles.'],
      ['Combining casual rounded comic fonts with Deco frames.', 'Overcrowding the frame with thick clumsy borders.'],
      [
        { q: 'Which structural trait strongly defines Art Deco design?', options: ['Sleek symmetry, stepped geometry, and luxurious metallic contrast', 'Chaotic diagonal splatters', 'Exposed HTML tables'], a: 0 },
        { q: 'What type style fits Art Deco best?', options: ['Tall, geometric display capitals with generous tracking', 'Distressed brush script', 'Pixel bitmap'], a: 0 }
      ]
    ],
    [
      'D-10', 'D', 'Experimental Typography', 'Advanced', 'type', 'typography-lab', 'Push Type Boundaries',
      'Experimental typography bends scale, distortion, layering, and kinetic rhythm so type itself becomes the artwork.',
      'Rather than treating letters purely as polite containers for sentences, experimental designers stretch baselines, interlock oversized characters, slice words across grids, or weave text into geometric pathways—while preserving at least enough legibility to intrigue.',
      ['Art exhibition posters and cultural festivals', 'Interactive web hero visuals', 'Editorial magazine covers'],
      'Oversized cropped display letters forming an architectural backdrop behind crisp readable event metadata.',
      'Distorting critical registration details and dates until nobody can attend the event.',
      ['Break rules intentionally while protecting functional metadata', 'Use contrast between wild hero type and calm utility sans-serif', 'Treat letterforms as sculptural shapes'],
      ['Keep one anchor (like the event date and venue) completely clean and traditional so the poster still works!', 'Test experimental compositions in thumbnail view to verify visual balance.'],
      ['Applying experimental distortion to body paragraphs.', 'Confusing random filter distortion with thoughtful typographic play.'],
      [
        { q: 'When designing an experimental typography poster, what should stay clean and traditional?', options: ['Practical logistics like dates, location, and registration info', 'Nothing—hide everything', 'Only the copyright line'], a: 0 },
        { q: 'How does experimental typography treat letterforms?', options: ['As expressive sculptural and architectural visual forms', 'Strictly as 12px Times New Roman', 'Invisible elements'], a: 0 }
      ]
    ],
    [
      'D-11', 'D', 'Modern Luxury', 'Intermediate', 'color', 'color-lab', 'Test Luxury Palettes',
      'Modern luxury design communicates exclusivity through restraint, spaciousness, refined serifs, and quiet confidence.',
      'Unlike loud discount advertising ("50% OFF!!"), luxury design whispers. It relies on generous negative space, restrained neutral/warm-stone or deep obsidian palettes, crisp editorial serifs, and meticulous micro-typography.',
      ['Fashion, fragrance, and architectural brands', 'VIP exhibition invitations', 'High-end editorial lookbooks'],
      'Warm alabaster canvas, deep charcoal serif title with airy tracking, minimal hairline rule, and 50% open space.',
      'Crowded starburst badges, bright yellow banners, and 5 different drop shadows.',
      ['Restraint signals confidence and high value', 'Space is the primary luxury material', 'Subtlety in color and texture outperforms flashy effects'],
      ['Try the "Luxury" preset category inside Color Lab.', 'Increase breathing room and reduce element count by half when aiming for luxury.'],
      ['Using harsh primary colors or cluttered discount-style badges.', 'Cramping typography tightly inside small boxes.'],
      [
        { q: 'What is the strongest visual signal of Modern Luxury design?', options: ['Generous negative space, restrained palettes, and refined typography', 'Giant flashing banners', 'Neon rainbow borders'], a: 0 },
        { q: 'How does luxury copywriting usually sit on the canvas?', options: ['Quiet, spacious, and unhurried', 'Packed edge-to-edge', 'All rotated 45 degrees'], a: 0 }
      ]
    ],
    [
      'D-12', 'D', 'Futuristic Design', 'Advanced', 'composition', 'home', 'Observe Futuristic Identity',
      'Futuristic design imagines tomorrow\'s visual language: dark luminous depth, precision HUD geometry, and ambient glow.',
      'Instead of tacky sci-fi clichés, modern futuristic studio design combines deep midnight surfaces, translucent glass layers, crisp monospace telemetry, subtle cyan/violet rim lighting, and clean geometric intelligence—exactly the visual philosophy of NEURON.',
      ['AI & Informatics club branding (NEURON)', '3D product launches and robotics showcases', 'Next-gen interactive web apps'],
      'Deep navy (#0B1933), metallic 3D robotic form, subtle cyan/violet rim light, and crisp editorial hierarchy.',
      'Bright green Matrix-code rain covering dark text so nothing can be read.',
      ['Depth comes from layered lighting and subtle glass translucency—not neon overload', 'Pair futuristic visuals with crisp editorial clarity', 'Use glowing accents strictly as focal highlights'],
      ['Balance dark futuristic canvases with high-contrast readable typography.', 'Use subtle 1px translucent borders to define glass panels cleanly.'],
      ['Drowning interfaces in glowing neon drop-shadows.', 'Letting decorative HUD rings obstruct navigation or headlines.'],
      [
        { q: 'How does sophisticated futuristic design use glowing accents like Cyan and Violet?', options: ['Sparingly as directional rim lights and focal highlights against deep dark canvases', 'Across 100% of every background', 'Behind small dark-gray text'], a: 0 },
        { q: 'What balances futuristic 3D/HUD elements so a site stays professional?', options: ['Clean editorial typography, generous spacing, and clear hierarchy', 'More neon scanlines', 'Smaller fonts'], a: 0 }
      ]
    ],

    // ================= CATEGORY E — DESIGN CATEGORIES (10) =================
    [
      'E-01', 'E', 'Poster Design', 'Beginner', 'composition', 'poster-lab', 'Launch Poster Composition Lab',
      'Poster design condenses a message into a single high-impact vertical composition meant to stop passersby.',
      'Whether printed on campus walls or shared digitally, every effective poster answers three questions in seconds: What is happening? Why should I care? When and where do I show up? Clear hierarchy and striking focal imagery make or break it.',
      ['Club recruitment and hackathon posters', 'Art exhibitions and film nights', 'Speaker series announcements'],
      'Bold event headline at top/center, expressive focal graphic, and crisp date/location/organizer footer block.',
      'A poster where the club logo takes up 40% of the space while the event title and date are tiny.',
      ['Command attention from 3 meters away, inform cleanly from 0.5 meters', 'Maintain 3 clear visual layers: Hook, Context, Logistics', 'Protect outer print/screen margins'],
      ['Practice all 5 Poster Composition exercises in our dedicated Poster Lab!', 'Keep organizer attribution subtle and dignified at the top eyebrow or footer.'],
      ['Giving equal size to the title, subtitle, description, and venue.', 'Placing white text directly over busy high-contrast photography without an overlay.'],
      [
        { q: 'What are the three core questions a great event poster answers quickly?', options: ['What is it, why it matters, and when/where it happens', 'File format, designer age, and paper weight', 'Only the organizer name'], a: 0 },
        { q: 'What fixes white text placed over a busy poster photo?', options: ['Adding a subtle dark scrim/gradient overlay or placing text in a clean solid zone', 'Shrinking the font', 'Making the text light yellow'], a: 0 }
      ]
    ],
    [
      'E-02', 'E', 'Logo Design', 'Intermediate', 'composition', 'dictionary', 'Study Gestalt & Mark Terms',
      'A logo is a distilled visual mark engineered to identify an organization instantly across any size.',
      'Great logos are simple, memorable, timeless, versatile, and appropriate. A logo is not a detailed illustration—it must remain sharp as a 16px browser favicon and commanding on a 3-meter stage banner.',
      ['Club emblems like NEURON', 'Wordmarks, lettermarks, and abstract symbols', 'App icons and merchandise stamps'],
      'A clean geometric mark built from 2–3 crisp shapes that reads clearly in solid black-and-white.',
      'A complex multi-color gradient painting with tiny 6pt tagline text baked inside the icon.',
      ['Scalability from 16px to billboard size', 'Test in pure monochrome (black on white) before adding gradients', 'Simplicity drives instant recall'],
      ['Avoid thin hairlines or tiny embedded text that turn into mush when shrunk.', 'Design on a geometric grid for clean balance.'],
      ['Including photographs or intricate shadows inside a logo.', 'Designing a logo that relies on color alone to be recognizable.'],
      [
        { q: 'Why must every logo work in pure black-and-white first?', options: ['Because strong form and contrast ensure versatility across stamps, favicons, and print', 'Because color printers no longer exist', 'To reduce file size'], a: 0 },
        { q: 'What happens to ultra-thin details in a logo at 24px size?', options: ['They blur or disappear completely', 'They become sharper', 'They turn 3D'], a: 0 }
      ]
    ],
    [
      'E-03', 'E', 'Brand Identity', 'Intermediate', 'color', 'color-lab', 'Build Brand Palettes',
      'Brand identity is the cohesive ecosystem of logo, colors, typography, imagery, voice, and layout rules.',
      'A logo alone is not a brand. Brand identity ensures that a club\'s website, Instagram carousel, presentation slides, and hoodies all feel unmistakably connected—even when the logo isn\'t visible.',
      ['NEURON & Design Corner dual-brand architecture', 'Startup design systems and brand books', 'Campus club kits'],
      'Consistent navy/cyan/violet palette + Playfair/Inter typography + robotic/geometric visual motifs across every page.',
      'Having a polished logo while using random unrelated templates, colors, and fonts on every post.',
      ['Identity is a complete system of repeatable rules', 'Consistency builds instant audience trust', 'Document colors, type scale, and voice in a concise brand guide'],
      ['Separate parent brand vs. sub-initiative clearly (like NEURON -> Design Corner).', 'Save your brand\'s primary palette in Color Lab to reuse consistently.'],
      ['Thinking "logo = brand".', 'Changing fonts and primary colors for every new campaign.'],
      [
        { q: 'What is included in a Brand Identity beyond the logo?', options: ['Color palette, typography system, imagery style, layout rules, and tone of voice', 'Only the favicon', 'Only the footer copyright'], a: 0 },
        { q: 'How do you know a brand identity system is truly strong?', options: ['The audience recognizes it immediately from its colors, typography, and layout even before seeing the logo', 'Every post looks totally different', 'It uses 12 primary colors'], a: 0 }
      ]
    ],
    [
      'E-04', 'E', 'Social Media Design', 'Beginner', 'hierarchy', 'playground', 'Test Card Layouts in Playground',
      'Social media design captures fast-scrolling feeds with punchy headlines, modular carousels, and mobile-first readability.',
      'Viewed primarily on small phone screens in under two seconds, social graphics demand larger typography, tighter word counts, high contrast, and smart carousel pacing (Hook slide -> Value slides -> Clear CTA slide).',
      ['Instagram/LinkedIn educational carousels', 'Event countdown stories', 'Club announcements'],
      'Slide 1: bold 4-word hook + clean visual; Slides 2–5: 1 concise tip per slide with generous margins.',
      'Pasting an entire A4 document screenshot onto a 1080x1080 square post.',
      ['Design for thumb-sized mobile screens first', 'One core idea per carousel slide', 'Consistent safe margins prevent platform UI overlays from covering text'],
      ['Keep text under 25–30 words per carousel slide.', 'Preview your graphic zoomed out to 25% on desktop to simulate phone viewing distance.'],
      ['Placing critical text near the top/bottom edges of Stories/Reels where UI icons overlap.', 'Tiny 10pt body fonts on square graphics.'],
      [
        { q: 'How many core ideas belong on a single educational carousel slide?', options: ['One clear idea supported by concise type and visual clarity', 'Five full paragraphs', 'An entire spreadsheet'], a: 0 },
        { q: 'Why leave generous top and bottom safe zones in vertical story graphics?', options: ['So platform profile headers and reply bars do not cover your text', 'To increase file weight', 'To hide colors'], a: 0 }
      ]
    ],
    [
      'E-05', 'E', 'Editorial Design', 'Intermediate', 'grid', 'academy', 'Inspect Editorial Layout Here',
      'Applied editorial design structures multi-page publications, guides, and digital essays into coherent reading journeys.',
      'Managing pacing across 10 or 100 pages requires master grids, consistent running headers/folios, clear chapter openers, and visual variation between dense text spreads and image-led breaks.',
      ['Club annual magazines and zines', 'Multi-lesson digital academies', 'Lookbooks and whitepapers'],
      'Repeating grid columns with distinct chapter intro spreads, pull quotes, and calm warm-paper readability.',
      'Changing margins and font sizes randomly on page 4 compared to page 1.',
      ['Master grids unify multi-page publications', 'Pacing alternates dense information with open visual relief', 'Typography hierarchy structures chapters, subheads, captions, and folios'],
      ['Establish page margins and body type specifications before designing page 1.', 'Use captions thoughtfully—readers almost always read image captions first!'],
      ['Allowing text columns to stretch too wide across landscape pages.', 'Inconsistent spacing before and after subheadings.'],
      [
        { q: 'What element on an editorial page do readers very frequently scan right after the headline?', options: ['Image captions and pull quotes', 'ISBN barcodes', 'Copyright fine print'], a: 0 },
        { q: 'Why use a master grid in multi-page editorial work?', options: ['To ensure consistent margins, columns, and rhythm across every page', 'To make every page contain identical text', 'To disable images'], a: 0 }
      ]
    ],
    [
      'E-06', 'E', 'Packaging Design', 'Advanced', 'composition', 'inspiration', 'Explore Brand & Packaging',
      'Packaging design wraps physical 3D products in tactile, shelf-stopping visual communication.',
      'Unlike flat screens, packaging has front, back, sides, curves, and unboxing moments. Designers balance immediate shelf recognition (brand + product name + key benefit) with legally required details and structural dielines.',
      ['Beverage cans, tech boxes, and club merch kits', 'Cosmetic bottles and minimalist sleeves', 'Sustainable kraft paper wraps'],
      'Front panel with bold brand hierarchy and flavor/variant color coding; clean structured specs on the back.',
      'Wrapping crucial product names around curved bottle edges so shoppers cannot read them.',
      ['Design for 360° 3D form, not just a flat rectangle', 'Clear front-of-pack hierarchy beats shelf clutter', 'Material finish (matte paper vs. foil) is part of the visual palette'],
      ['Print flat mockups and fold them physically at 1:1 scale to test font sizes!', 'Use color coding to distinguish product variants effortlessly.'],
      ['Tiny low-contrast ingredient lists on glossy metallic foil.', 'Forgetting bleed margins on structural dielines.'],
      [
        { q: 'What makes packaging design uniquely challenging compared to poster design?', options: ['It lives in 3D space across multiple panels, folds, and physical materials', 'It cannot use typography', 'It has no color'], a: 0 },
        { q: 'What should dominate the front panel of a package?', options: ['Brand name, product identity, and clear variant differentiation', 'Fine print barcodes', 'Manufacturing addresses'], a: 0 }
      ]
    ],
    [
      'E-07', 'E', 'Advertising Design', 'Intermediate', 'hierarchy', 'challenges', 'Practice Ad Critique',
      'Advertising design pairs a sharp conceptual hook with persuasive clarity and an unmistakable call to action.',
      'Great ads communicate one memorable benefit in a split second—often via clever visual wit or stark contrast—and immediately tell the viewer what to do next without clutter.',
      ['Campus recruitment campaigns', 'Digital banner ads and transit billboards', 'Product launch visuals'],
      'One clever visual metaphor + 5-word headline + crisp CTA button and brand mark.',
      'Three competing offers, five bullet lists, and a microscopic unreadable QR code.',
      ['One persuasive hook outperforms five weak claims', 'Visual wit creates instant shareability', 'Always finish with a clear, high-contrast Call To Action'],
      ['Cut every secondary detail on billboards—drivers and walkers have < 3 seconds.', 'Make sure the product/initiative name is unmistakably legible.'],
      ['Explaining everything in fine print.', 'Clever visuals that leave viewers confused about what is being promoted.'],
      [
        { q: 'How many core promises should a single high-impact advertisement make?', options: ['One memorable core hook', 'Six unrelated bullet points', 'Zero'], a: 0 },
        { q: 'What must follow a strong visual hook in advertising?', options: ['Clear brand attribution and a direct Call To Action', 'A hidden footer', 'Lower contrast'], a: 0 }
      ]
    ],
    [
      'E-08', 'E', 'Infographic Design', 'Intermediate', 'grid', 'academy', 'Structure Data Clearly',
      'Infographic design turns complex statistics, timelines, and processes into scannable visual narratives.',
      'Good infographics don\'t just decorate numbers with cute icons—they encode quantities accurately (bar lengths, proportional circles, clear flow arrows), pair brief labels with data, and eliminate chart junk.',
      ['AI club annual impact reports', 'Step-by-step learning roadmaps', 'Research posters and comparisons'],
      'Clean horizontal timeline with clear step numbers, proportional bar chart, and concise 1-sentence takeaways.',
      '3D exploded pie charts with 14 unreadable slices and misleading bar heights.',
      ['Data accuracy and truthful visual proportion come first', 'Direct labeling beats forcing readers to hunt a distant legend', 'Guide reading flow with clear numbered steps or directional arrows'],
      ['Replace pie charts with > 4 slices using horizontal bar charts for instant comparison.', 'Group related metrics on a consistent grid.'],
      ['Distorting y-axes or 3D perspective so small differences look giant.', 'Adding heavy decorative illustrations that obscure the numbers.'],
      [
        { q: 'Why are horizontal bar charts usually better than complex 3D pie charts?', options: ['Human eyes compare bar lengths far more accurately than 3D angled slices', 'Pie charts cannot use color', 'Bars require no labels'], a: 0 },
        { q: 'What is "direct labeling" in infographics?', options: ['Placing value labels right next to data bars/points instead of a separate legend', 'Hiding numbers', 'Using giant watermarks'], a: 0 }
      ]
    ],
    [
      'E-09', 'E', 'UI/UX Design', 'Intermediate', 'hierarchy', 'playground', 'Design Interactive Interfaces',
      'UI/UX design shapes interactive digital products—balancing user flow logic (UX) with crisp visual craft (UI).',
      'Unlike static posters, interfaces respond to clicks, focus states, errors, loading states, and different screen sizes. Great UI/UX makes complex tools—like Design Corner\'s labs—feel intuitive from the very first tap.',
      ['Web applications and mobile apps', 'Interactive learning platforms and dashboards', 'Design systems and component libraries'],
      'Clear navigation hierarchy, visible focus rings, helpful empty states, responsive mobile drawer, and instant feedback.',
      'Mystery icons with no labels, inconsistent button styles, and mobile layouts that overflow horizontally.',
      ['Clarity beats cleverness in interactive controls', 'Always design all states: default, hover, active, loading, empty, and error', 'Accessibility (keyboard, contrast, reduced motion) is core UX—not an afterthought'],
      ['Label icons on primary navigation so new users never have to guess.', 'Ensure touch targets are at least 40–44px on mobile screens.'],
      ['Hiding critical actions behind unlabeled mystery icons.', 'Designing only the desktop "happy path" without mobile or error states.'],
      [
        { q: 'How does UI differ from UX?', options: ['UX covers the overall user flow, usability, and experience; UI crafts the visual interface and interactive controls', 'They are unrelated', 'UX only means choosing colors'], a: 0 },
        { q: 'Which interactive states should UI designers account for?', options: ['Default, hover/focus, loading, empty, error, and success states', 'Only the static default state', 'Only desktop hover'], a: 0 }
      ]
    ],
    [
      'E-10', 'E', 'Presentation Design', 'Beginner', 'hierarchy', 'poster-lab', 'Apply Slide Hierarchy Rules',
      'Presentation design builds visual slides that amplify a live speaker rather than competing as a reading document.',
      'When audiences read dense paragraphs on a projector, they stop listening to the speaker. High-craft slides feature one takeaway headline per slide, bold visual diagrams or metrics, high contrast for bright rooms, and zero wall-of-text bullets.',
      ['NEURON workshop slide decks', 'Hackathon pitch presentations', 'Academic project defenses'],
      'One crisp statement headline ("Contrast guides attention in 0.3s") + one large visual comparison.',
      '12 tiny bullet points copied directly from a Word document at 14pt font.',
      ['One key message per slide', 'Slides are visual aids, not teleprompters', 'Use large fonts (24pt+ body) readable from the back row'],
      ['Turn every 5-bullet list into 5 fast visual slides—your pacing feels sharper immediately!', 'Maintain consistent header anchor position across the entire deck.'],
      ['Reading bullet lists aloud word-for-word from the screen.', 'Using low-contrast light gray text that washes out on classroom projectors.'],
      [
        { q: 'Why are dense paragraph slides ineffective during a talk?', options: ['Audiences cannot read dense text and listen deeply to the speaker at the same time', 'Projectors cannot render paragraphs', 'Bold titles are forbidden'], a: 0 },
        { q: 'What is a practical minimum font size rule for presentation body text?', options: ['Keep body text large (around 24pt+) so back-row viewers read effortlessly', '10pt', '8pt'], a: 0 }
      ]
    ]
  ];

  const LESSONS = RAW_LESSONS.map((r) => ({
    id: r[0],
    categoryId: r[1],
    title: r[2],
    level: r[3],
    diagramType: r[4],
    relatedRoute: r[5],
    relatedLabel: r[6],
    intro: r[7],
    explanation: r[8],
    applications: r[9],
    goodExample: r[10],
    badExample: r[11],
    principles: r[12],
    tips: r[13],
    mistakes: r[14],
    quiz: r[15]
  }));

  function getCategories() {
    const admin = DC.store.getState().adminContent;
    return [...CATEGORIES, ...(admin.customCategories || [])];
  }

  function getAllLessons() {
    const admin = DC.store.getState().adminContent;
    const deleted = new Set(admin.deletedLessonIds || []);
    const edited = admin.editedLessons || {};
    const merged = LESSONS.filter((l) => !deleted.has(l.id)).map((l) =>
      edited[l.id] ? { ...l, ...edited[l.id] } : l
    );
    const custom = (admin.customLessons || []).filter((l) => !deleted.has(l.id));
    return [...merged, ...custom];
  }

  DC.academyData = {
    CATEGORIES,
    LESSONS,
    getCategories,
    getAllLessons
  };
})(window);
