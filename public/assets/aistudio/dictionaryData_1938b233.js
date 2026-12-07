/* ==========================================================================
   NEURON — DESIGN CORNER | Searchable Design Dictionary (36 Essential Terms)
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  const TERMS = [
    {
      term: 'Alignment',
      category: 'Layout & Grid',
      diagram: 'alignment',
      simple: 'Lining up elements along shared invisible axes so a layout looks intentional and cohesive.',
      detailed: 'Alignment eliminates visual randomness by anchoring text blocks, images, and UI controls to common vertical or horizontal edges. Strong left alignment speeds eye scanning across multi-element layouts.',
      application: 'Align poster headlines, subheadings, and metadata strictly to the same column edge.',
      related: ['Grid', 'Proximity', 'Margin', 'Composition']
    },
    {
      term: 'Analogous',
      category: 'Color',
      diagram: 'color',
      simple: 'Colors positioned right next to each other on the color wheel (such as cyan, blue, and violet).',
      detailed: 'Because analogous hues share similar underlying wavelengths, they blend effortlessly with low tension. To maintain legibility, designers pair analogous hues with crisp differences in lightness.',
      application: 'Used in Design Corner\'s own Deep Navy -> Electric Cyan -> Soft Violet spectrum.',
      related: ['Complementary', 'Hue', 'Monochromatic', 'Saturation']
    },
    {
      term: 'Aspect Ratio',
      category: 'Layout & Grid',
      diagram: 'grid',
      simple: 'The proportional relationship between a frame\'s width and height (e.g., 16:9, 3:4, 1:1).',
      detailed: 'Maintaining consistent aspect ratios prevents photos from stretching awkwardly and prepares deliverables accurately for posters (3:4 / A4), Instagram squares (1:1), or widescreen presentations (16:9).',
      application: 'Design Corner\'s Poster Composition Lab uses a classic 3:4 vertical poster aspect ratio.',
      related: ['Composition', 'Margin', 'Bleed']
    },
    {
      term: 'Balance',
      category: 'Composition',
      diagram: 'composition',
      simple: 'Distributing visual weight evenly across a layout so no side feels overly heavy or empty.',
      detailed: 'Balance can be symmetrical (formal, centered equilibrium) or asymmetrical (a large quiet element offset by a smaller high-contrast accent). Visual weight depends on size, color saturation, and darkness.',
      application: 'Pair a heavy headline block on the left with a glowing visual element on the right.',
      related: ['Composition', 'Negative Space', 'Hierarchy']
    },
    {
      term: 'Bleed',
      category: 'Print & Production',
      diagram: 'grid',
      simple: 'Extra background artwork extending ~3mm beyond the final print trim edge so no white sliver appears after cutting.',
      detailed: 'Commercial paper cutters have slight mechanical tolerances. Extending background fills and full-bleed photos past the trim line guarantees clean edge-to-edge color.',
      application: 'Always include 3mm bleed when exporting NEURON event posters for campus printing.',
      related: ['Margin', 'Aspect Ratio', 'CMYK']
    },
    {
      term: 'Branding',
      category: 'Identity',
      diagram: 'composition',
      simple: 'The cohesive system of logo, colors, typography, and voice that makes an organization unmistakable.',
      detailed: 'Branding goes far beyond a single logo mark—it defines how every poster, website, presentation, and social card feels and speaks to its audience over time.',
      application: 'NEURON (parent AI & Informatics club) and Design Corner (creative studio initiative) maintain distinct yet harmonious brand identities.',
      related: ['Mockup', 'Contrast', 'Grid']
    },
    {
      term: 'CMYK',
      category: 'Color',
      diagram: 'color',
      simple: 'Cyan, Magenta, Yellow, and Key (Black)—the subtractive ink color model used for physical printing.',
      detailed: 'Unlike digital screens that emit RGB light, printers layer translucent CMYK inks on paper. Vibrant neon RGB colors often dull slightly when converted to CMYK.',
      application: 'Switch print-ready flyers to CMYK before sending them to a print shop.',
      related: ['RGB', 'Hue', 'Bleed']
    },
    {
      term: 'Complementary',
      category: 'Color',
      diagram: 'color',
      simple: 'Two hues directly opposite (180 degrees apart) on the color wheel.',
      detailed: 'Complementary pairs deliver maximum chromatic contrast. They thrive when one hue dominates in a muted tone while its opposite acts as a crisp, controlled accent.',
      application: 'Use a warm amber CTA button against a cool deep-navy/cyan interface.',
      related: ['Analogous', 'Contrast', 'Hue']
    },
    {
      term: 'Composition',
      category: 'Composition',
      diagram: 'composition',
      simple: 'The intentional arrangement of all visual and textual elements inside a frame.',
      detailed: 'Strong composition establishes a clear entry point, guides the viewer\'s eye smoothly from headline to details, balances positive shapes with negative space, and unifies the overall piece.',
      application: 'Practice rearranging headline, subtitle, image, and logistics inside the Poster Composition Lab.',
      related: ['Hierarchy', 'Balance', 'Rule of Thirds', 'Negative Space']
    },
    {
      term: 'Contrast',
      category: 'Composition',
      diagram: 'hierarchy',
      simple: 'Clear visual difference between elements—in brightness, color, size, weight, or shape.',
      detailed: 'Contrast creates focal points and ensures text legibility. Without sufficient value contrast, interfaces feel flat and text strains the eyes.',
      application: 'Ensure at least 4.5:1 WCAG contrast ratio between body text and background.',
      related: ['Value', 'Hierarchy', 'Complementary']
    },
    {
      term: 'Gestalt',
      category: 'Composition',
      diagram: 'composition',
      simple: 'Visual psychology laws describing how the human eye groups separate parts into unified wholes.',
      detailed: 'Principles like Proximity, Similarity, Closure, and Figure-Ground explain why we perceive broken strokes as a complete circle or grouped labels as belonging to one card.',
      application: 'Use Closure and clean Figure-Ground separation when designing minimalist club icons.',
      related: ['Proximity', 'Negative Space', 'Balance']
    },
    {
      term: 'Golden Ratio',
      category: 'Layout & Grid',
      diagram: 'grid',
      simple: 'A mathematical proportion (~1:1.618) often used to harmonize layout divisions and type scales.',
      detailed: 'Multiplying a base body size or column width by ~1.618 produces naturally balanced progressive steps between secondary copy and hero proportions.',
      application: 'Use golden-ratio grids as subtle compositional guides—never as rigid dogma.',
      related: ['Rule of Thirds', 'Grid', 'Hierarchy']
    },
    {
      term: 'Gradient',
      category: 'Color',
      diagram: 'color',
      simple: 'A smooth, continuous transition from one color or opacity value to another.',
      detailed: 'Modern digital gradients work best between neighboring analogous hues (like Cyan to Violet) or subtle dark tones rather than muddy transitions across opposite colors.',
      application: 'Use subtle radial gradients to create atmospheric depth behind 3D hero artwork.',
      related: ['Hue', 'Value', 'Analogous']
    },
    {
      term: 'Grid',
      category: 'Layout & Grid',
      diagram: 'grid',
      simple: 'An invisible structure of columns, rows, gutters, and margins that organizes layout placement.',
      detailed: 'Grids speed up layout decisions and enforce visual alignment across pages, posters, and responsive web interfaces.',
      application: 'Toggle the 4x4 layout grid in Poster Composition Lab to align elements precisely.',
      related: ['Alignment', 'Margin', 'Composition']
    },
    {
      term: 'Hierarchy',
      category: 'Composition',
      diagram: 'hierarchy',
      simple: 'Ranking elements by visual importance so viewers immediately know what to read first, second, and third.',
      detailed: 'Hierarchy relies on deliberate jumps in scale, font weight, color contrast, and spatial position to structure scanning flow.',
      application: 'Make poster headlines dramatically larger than event dates and body descriptions.',
      related: ['Contrast', 'Scale', 'Typography']
    },
    {
      term: 'Hue',
      category: 'Color',
      diagram: 'color',
      simple: 'The pure color family or pigment identity (red, cyan, violet, yellow) mapped around 0–360°.',
      detailed: 'Hue is one of the three core color axes alongside Saturation and Value. Shifting hue alone changes color family without necessarily changing brightness.',
      application: 'Pick a base hue on the Color Lab wheel before fine-tuning saturation and lightness.',
      related: ['Saturation', 'Value', 'Analogous', 'Complementary']
    },
    {
      term: 'Kerning',
      category: 'Typography',
      diagram: 'type',
      simple: 'Optical spacing adjustment between two specific adjacent characters (like A and V).',
      detailed: 'Slanted or overhanging glyphs leave uneven gaps when spaced mechanically. Manual kerning balances visual rhythm in logos and giant display titles.',
      application: 'Inspect letter pairs like "AV", "To", and "Wa" whenever setting a large poster wordmark.',
      related: ['Tracking', 'Leading', 'Typography']
    },
    {
      term: 'Leading',
      category: 'Typography',
      diagram: 'type',
      simple: 'The vertical distance between baselines of successive lines of text (CSS line-height).',
      detailed: 'Comfortable leading (1.5–1.65x) prevents lines from colliding in paragraphs, while tight leading (1.05–1.15x) unifies bold stacked headlines.',
      application: 'Adjust the Line Height slider in Typography Lab to compare headline vs. paragraph spacing.',
      related: ['Tracking', 'Kerning', 'Typography']
    },
    {
      term: 'Margin',
      category: 'Layout & Grid',
      diagram: 'grid',
      simple: 'The protective outer buffer between a canvas edge and its internal content.',
      detailed: 'Healthy margins frame compositions like a gallery mat, preventing text from feeling trapped or clipped at frame boundaries.',
      application: 'Keep at least 6–8% outer margin on posters and generous container padding on websites.',
      related: ['Negative Space', 'Grid', 'Bleed']
    },
    {
      term: 'Mockup',
      category: 'Print & Production',
      diagram: 'composition',
      simple: 'A realistic contextual preview showing a flat design applied to a physical poster wall, device screen, or package.',
      detailed: 'Mockups help clients and students judge scale, lighting, and real-world proportions before investing in print or production.',
      application: 'Preview your finished Poster Lab composition on a studio showcase card.',
      related: ['Branding', 'Aspect Ratio', 'Raster']
    },
    {
      term: 'Monochrome',
      category: 'Color',
      diagram: 'color',
      simple: 'A visual scheme built strictly from shades, tints, and tones of a single hue (or pure grayscale).',
      detailed: 'Monochromatic palettes eliminate chromatic clashes and spotlight typography, texture, and value contrast.',
      application: 'Test logos in pure black-and-white monochrome before introducing brand accents.',
      related: ['Value', 'Contrast', 'Analogous']
    },
    {
      term: 'Negative Space',
      category: 'Composition',
      diagram: 'composition',
      simple: 'The open, unmarked space surrounding and separating visual elements (also called White Space).',
      detailed: 'Negative space is an active design material that improves readability, elevates perceived sophistication, and frames focal points.',
      application: 'Leave calm open space around your primary poster headline so it commands immediate focus.',
      related: ['Balance', 'Margin', 'Gestalt']
    },
    {
      term: 'Proximity',
      category: 'Layout & Grid',
      diagram: 'grid',
      simple: 'Placing related elements close together and separating unrelated groups with clear space.',
      detailed: 'Proximity lets viewers understand relationships instantly without heavy divider boxes—such as binding an event date tightly to its venue.',
      application: 'Group Date, Time, and Location tightly into one logistics block separated from the main headline.',
      related: ['Alignment', 'Gestalt', 'Negative Space']
    },
    {
      term: 'Raster',
      category: 'Print & Production',
      diagram: 'composition',
      simple: 'Pixel-based graphics (JPG, PNG, WebP) with a fixed grid of colored dots.',
      detailed: 'Raster images capture rich photography and 3D lighting (like the robotic hero render), but become blurry or pixelated if enlarged far beyond their original pixel dimensions.',
      application: 'Keep raster photos at high resolution (300 DPI for print, 2x Retina for web) and never stretch small thumbnails.',
      related: ['Vector', 'Mockup', 'Aspect Ratio']
    },
    {
      term: 'RGB',
      category: 'Color',
      diagram: 'color',
      simple: 'Red, Green, and Blue—the additive light color model used by digital monitors, phones, and projectors.',
      detailed: 'Combining Red, Green, and Blue light at full intensity yields pure white (#FFFFFF). Hex codes (#F5C928) are compact hexadecimal representations of RGB channels.',
      application: 'Color Lab converts every HEX swatch into exact RGB channels automatically.',
      related: ['CMYK', 'Hue', 'Value']
    },
    {
      term: 'Rhythm',
      category: 'Composition',
      diagram: 'composition',
      simple: 'Visual cadence created by repeating intervals of spacing, scale, or alternating contrast.',
      detailed: 'Rhythm guides the eye smoothly down long pages or across poster sequences, balancing dense content blocks with open visual rests.',
      application: 'Alternate dark studio sections with bright editorial surfaces for visual tempo.',
      related: ['Balance', 'Grid', 'Negative Space']
    },
    {
      term: 'Rule of Thirds',
      category: 'Composition',
      diagram: 'grid',
      simple: 'A 3x3 compositional guide placing focal subjects along third lines or intersections for natural dynamism.',
      detailed: 'Placing key subjects slightly off-center at a rule-of-thirds intersection creates livelier tension than dead-center placement.',
      application: 'Position primary illustrations near a 1/3 intersection while anchoring headlines in the complementary zone.',
      related: ['Composition', 'Golden Ratio', 'Balance']
    },
    {
      term: 'Sans-Serif',
      category: 'Typography',
      diagram: 'type',
      simple: 'Typefaces without projecting terminal strokes ("feet"), known for clean modern geometric clarity.',
      detailed: 'Sans-serifs like Inter and Manrope remain razor-sharp at tiny UI sizes, navigation bars, and mobile screens.',
      application: 'Use sans-serifs for UI controls, body lessons, and structured poster metadata.',
      related: ['Serif', 'Typography', 'Hierarchy']
    },
    {
      term: 'Saturation',
      category: 'Color',
      diagram: 'color',
      simple: 'The intensity or chromatic purity of a color, ranging from muted neutral gray to vivid pigment.',
      detailed: 'Overusing 100% saturation exhausts the eye. Professional palettes reserve high saturation for small accents while keeping backgrounds low-saturation.',
      application: 'Pair low-saturation Deep Navy with high-clarity Electric Cyan accents.',
      related: ['Hue', 'Value', 'Contrast']
    },
    {
      term: 'Scale',
      category: 'Composition',
      diagram: 'hierarchy',
      simple: 'Deliberate size relationships between elements to express priority, depth, and dramatic contrast.',
      detailed: 'Bold scale contrast (such as 64px headline vs. 13px label) establishes unmistakable hierarchy faster than color alone.',
      application: 'Increase headline scale decisively in Poster Composition Lab rather than making timid 2px tweaks.',
      related: ['Hierarchy', 'Contrast', 'Balance']
    },
    {
      term: 'Serif',
      category: 'Typography',
      diagram: 'type',
      simple: 'Typefaces featuring small finishing strokes at the ends of letterforms, evoking editorial elegance and heritage.',
      detailed: 'Serifs like Playfair Display create graceful literary rhythm in editorial titles, lookbooks, and luxury identities.',
      application: 'Pair Playfair Display editorial titles with clean Inter body text.',
      related: ['Sans-Serif', 'Typography', 'Tracking']
    },
    {
      term: 'Tracking',
      category: 'Typography',
      diagram: 'type',
      simple: 'Uniform spacing adjustment across all characters in a word, label, or line (CSS letter-spacing).',
      detailed: 'Slight positive tracking opens up small uppercase eyebrows for crisp legibility, while slight negative tracking tightens giant display headlines.',
      application: 'Add +0.12em tracking to uppercase category tags; avoid wide tracking on lowercase body text.',
      related: ['Kerning', 'Leading', 'Typography']
    },
    {
      term: 'Triadic',
      category: 'Color',
      diagram: 'color',
      simple: 'Three colors spaced equally (120 degrees apart) around the color wheel.',
      detailed: 'Triadic schemes feel energetic and balanced when one hue leads as the canvas and the other two appear in controlled proportions.',
      application: 'Test Triadic harmony in Color Lab and temper two hues with softer lightness.',
      related: ['Complementary', 'Analogous', 'Hue']
    },
    {
      term: 'Typography',
      category: 'Typography',
      diagram: 'type',
      simple: 'The craft of selecting, pairing, sizing, and spacing typefaces to make language both readable and expressive.',
      detailed: 'Typography carries voice, hierarchy, and rhythm simultaneously—often accounting for over 70% of an editorial or web interface.',
      application: 'Experiment live with fonts, weights, leading, and tracking in Typography Lab.',
      related: ['Serif', 'Sans-Serif', 'Hierarchy', 'Leading']
    },
    {
      term: 'Value',
      category: 'Color',
      diagram: 'color',
      simple: 'How light or dark a color appears independently of its hue.',
      detailed: 'Value contrast—not hue difference—drives text readability. Two completely different hues with identical value will blur together for color-blind readers and low-light screens.',
      application: 'Verify strong value separation between text ink and background surface.',
      related: ['Contrast', 'Hue', 'Saturation', 'Monochrome']
    },
    {
      term: 'Vector',
      category: 'Print & Production',
      diagram: 'composition',
      simple: 'Mathematically defined paths and shapes (SVG, AI, EPS) that scale infinitely without losing sharpness.',
      detailed: 'Because vector geometry stores anchor points and Bezier curves rather than pixels, logos, icons, and diagrams look razor-sharp on both tiny watches and giant banners.',
      application: 'Use SVG vectors for logos, UI icons, and educational diagrams.',
      related: ['Raster', 'Branding', 'Grid']
    }
  ];

  DC.dictionaryData = { TERMS };
})(window);
