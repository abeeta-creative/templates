import type { Article } from "./types";

/**
 * Sample editorial articles stored locally so the template works immediately
 * with no database, CMS, or external API keys required.
 *
 * To add a new article, append an entry below using an existing
 * `categorySlug` from `data/categories.ts` and `authorSlug` from `data/authors.ts`.
 */
export const articles: Article[] = [
  {
    slug: "quiet-future-of-adaptive-reuse",
    title: "The Quiet Future of Adaptive Reuse",
    subtitle:
      "How a new generation of European studios is turning nineteenth-century warehouses, mills, and civic halls into daylight-filled rooms built to last another century.",
    excerpt:
      "Rather than clearing old city blocks for glass towers, architects across Copenhagen, Lisbon, and Antwerp are discovering the structural generosity hidden inside existing masonry and timber.",
    categorySlug: "architecture",
    authorSlug: "clara-vance",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-20",
    readingTime: 7,
    featuredImage: "/images/article-adaptive-reuse.jpg",
    featuredImageAlt:
      "Sunlit restored brick and timber warehouse studio with tall arched windows",
    featuredImageCaption:
      "A former dockside grain warehouse converted into an open daylight studio in Refshaleøen, Copenhagen.",
    tags: ["adaptive reuse", "preservation", "european architecture", "sustainability"],
    featured: true,
    popular: true,
    content: [
      {
        type: "paragraph",
        text: "Walk through the former industrial quarters of almost any northern European port city and you can feel a subtle shift in ambition. Where the last decade celebrated the dramatic gesture of the brand-new icon, today's most compelling architectural work often hides behind a weathered brick facade that has stood untouched for a hundred and thirty years.",
      },
      {
        type: "paragraph",
        text: "Adaptive reuse is no longer treated as a sentimental footnote to preservation. It has become the defining design discipline of an era confronting embodied carbon, rising material costs, and a quiet exhaustion with disposable urbanism. Leaving the heavy bones of a building intact forces an architect to listen first—to daylight angles, load-bearing rhythms, and the patina accumulated by generations of labor.",
      },
      {
        type: "heading",
        text: "Reading the Existing Frame",
      },
      {
        type: "paragraph",
        text: "Every nineteenth-century warehouse was engineered with a clarity that contemporary floor plates rarely achieve. Generous ceiling heights, deep window reveals, and honest masonry walls allow rooms to change function without stripping away their dignity. A timber floor built to carry bales of flax adapts effortlessly to drafting tables, reading rooms, or neighborhood galleries.",
      },
      {
        type: "quote",
        text: "The greenest building is almost always the one already standing—and often the most humane one to inhabit.",
        attribution: "Clara Vance, notes from the Refshaleøen Symposium",
      },
      {
        type: "paragraph",
        text: "The best conversions resist over-polishing. Instead of erasing mortar repairs or boxing steel trusses behind gypsum drywall, studios increasingly pair rough limewashed brick with quiet new insertions: pale Douglas fir staircases, unlacquered brass hardware, and acoustically soft wool textiles that calm reverberant halls.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Retain primary masonry, concrete, or heavy timber frames to cut embodied carbon dramatically.",
          "Introduce reversible secondary partitions so future generations can reorganize the plan.",
          "Prioritize natural cross-ventilation and tall aperture daylighting over deep mechanical cores.",
          "Celebrate contrast between raw historic surfaces and finely milled contemporary joinery.",
        ],
      },
      {
        type: "heading",
        text: "Patina as a Form of Hospitality",
      },
      {
        type: "paragraph",
        text: "People behave differently in rooms that carry visible time. In a newly drywall-wrapped office, every scuff feels like a failure. In a restored mill with oiled pine boards and worn limestone thresholds, daily use simply adds another quiet layer to an ongoing biography. When cities learn to value repair over replacement, architecture becomes less about spectacle and more about stewardship.",
      },
    ],
  },
  {
    slug: "in-praise-of-quiet-stoneware",
    title: "In Praise of Quiet Stoneware",
    subtitle:
      "Inside three independent ceramic studios favoring unhurried wheel-throwing, local wild clays, and matte mineral glazes that soften under daily use.",
    excerpt:
      "Perfectly glossy factory tableware rarely ages well. A closer look at why hand-thrown stoneware—slightly asymmetrical, flecked with iron—feels so grounding at the morning table.",
    categorySlug: "design-craft",
    authorSlug: "julian-mercer",
    publishedAt: "2026-11-12",
    readingTime: 6,
    featuredImage: "/images/article-ceramics.jpg",
    featuredImageAlt:
      "Handmade matte stoneware bowls and terracotta-glazed vessels on a wooden studio table",
    featuredImageCaption:
      "Wood-ash and iron-flecked stoneware resting on a worktable prior to its second firing.",
    tags: ["ceramics", "stoneware", "craft", "objects"],
    popular: true,
    content: [
      {
        type: "paragraph",
        text: "You notice the difference before you even take a sip. A mass-produced porcelain mug arrives cold, slick, and uniform—designed so that every piece in a carton of ten thousand matches its neighbor to the millimeter. A hand-thrown stoneware cup feels immediately warmer in the palm, carrying the faint concentric ribs of the potter's fingers and a subtle variation in lip thickness that invites attention.",
      },
      {
        type: "paragraph",
        text: "Across small studios from Aarhus to Mashiko, a quiet return to wild local clays and matte ash glazes has reshaped how people think about everyday tableware. Instead of chasing bright decorative patterns, makers are letting geology speak: iron specks rising through pale cream slips, iron-red terracotta foot rings left unglazed, and rims darkened gently by kiln atmosphere.",
      },
      {
        type: "heading",
        text: "The Discipline of Repetition",
      },
      {
        type: "paragraph",
        text: "Throwing fifty identical soup bowls in a single morning looks effortless until you try it yourself. True quietness in form requires years of muscle memory—knowing the exact second to lift a wall, how much water softens the grog, and when to leave a slight wobble alone rather than overworking it into sterility.",
      },
      {
        type: "quote",
        text: "A bowl is only half finished when it leaves the kiln. The other half happens over ten years of broth, tea, and hands.",
        attribution: "Julian Mercer",
      },
      {
        type: "callout",
        title: "Caring for Matte Stoneware",
        text: "Rinse handmade matte vessels soon after coffee or tea, avoid sudden thermal shock from oven to cold marble, and allow minor surface seasoning to accumulate naturally over time.",
      },
      {
        type: "paragraph",
        text: "Perhaps that is why quiet ceramics resonate so strongly inside homes otherwise filled with glowing glass screens. A stoneware bowl makes no claim on your attention, never updates, and asks only to be washed, stacked on an open shelf, and reached for again tomorrow morning.",
      },
    ],
  },
  {
    slug: "rooms-built-for-listening",
    title: "Rooms Built for Listening",
    subtitle:
      "What contemporary designers can learn from Japan's decades-old jazz kissaten about acoustics, lighting, and the rare pleasure of doing one thing at a time.",
    excerpt:
      "Long before vinyl listening bars became a global trend, tiny timber-lined cafés in Tokyo and Kyoto perfected the art of turning recorded music into a shared architectural experience.",
    categorySlug: "culture",
    authorSlug: "naomi-okafor",
    publishedAt: "2026-11-05",
    readingTime: 6,
    featuredImage: "/images/article-listening-bar.jpg",
    featuredImageAlt:
      "Intimate walnut acoustic listening café counter with ceramic espresso cup and turntable",
    featuredImageCaption:
      "Warm timber shelving and diffused evening light soften the acoustics of an intimate listening room.",
    tags: ["music", "listening bars", "japan", "third places"],
    popular: true,
    content: [
      {
        type: "paragraph",
        text: "Step off a crowded avenue through an unmarked cedar door and the city disappears behind three inches of heavy felt curtain. Inside, there are perhaps fourteen seats, a dark walnut counter worn satin smooth, and a pair of horn speakers commanding the far wall with the calm authority of fireplace hearths.",
      },
      {
        type: "paragraph",
        text: "The Japanese jazz kissaten emerged in the postwar decades as a practical solution to an expensive passion: high-fidelity audio equipment and imported records were costly, and urban apartments were small. By pooling devotion into a single shared room, proprietors created sanctuaries where strangers could sit together in attentive silence while a full album played uninterrupted from side A to side B.",
      },
      {
        type: "heading",
        text: "Architecture Tuned by Ear",
      },
      {
        type: "paragraph",
        text: "Modern cafés are notoriously loud—designed around hard concrete floors, exposed ceilings, and high turnover. Listening rooms invert every rule. Bookshelves and vinyl jackets break up harsh reflections; wool seating absorbs upper-midrange glare; warm pendant lamps sit low enough that conversation naturally softens into a murmur.",
      },
      {
        type: "list",
        style: "ordered",
        items: [
          "Play albums whole rather than algorithmic playlists built for constant novelty.",
          "Layer sound-absorbing materials—timber slats, heavy linen curtains, and tightly shelved paper.",
          "Keep lighting low and localized to tables so eyes rest as effortlessly as ears.",
          "Design seating slightly angled toward the room's acoustic center rather than purely face-to-face.",
        ],
      },
      {
        type: "paragraph",
        text: "As global cities crave genuine third places that neither demand productivity nor encourage scrolling, the kissaten offers a remarkably timeless blueprint: give people good acoustics, a carefully poured cup of coffee, and permission to sit still for forty-two minutes.",
      },
    ],
  },
  {
    slug: "heritage-grain-and-patient-bread",
    title: "Heritage Grain and the Art of Patient Bread",
    subtitle:
      "Meet the small-scale millers and neighborhood bakers trading high-yield commodity flour for spelt, einkorn, and slow overnight fermentation.",
    excerpt:
      "When flour is stone-milled days before baking instead of bleached and stored for months, a loaf ceases to be a neutral carrier and becomes an expression of season and soil.",
    categorySlug: "food-table",
    authorSlug: "tomas-lindqvist",
    publishedAt: "2026-10-29",
    readingTime: 5,
    featuredImage: "/images/article-sourdough.jpg",
    featuredImageAlt:
      "Freshly baked crusty heritage grain sourdough boule on unbleached linen cloth",
    featuredImageCaption:
      "Country sourdough made with freshly stone-milled Öland wheat and thirty percent rye.",
    tags: ["sourdough", "baking", "heritage grains", "food craft"],
    popular: true,
    content: [
      {
        type: "paragraph",
        text: "Slice open a warm loaf made from freshly stone-milled wheat and the aroma hits before the knife finishes cutting through the heel: toasted hazelnut, faint meadow grass, dried apricot, and caramelized crust. For decades, modern roller milling stripped away precisely the oils and bran responsible for those flavors in order to maximize shelf life.",
      },
      {
        type: "paragraph",
        text: "Today, a quiet network of regional grain cooperatives across Scandinavia, France, and the Pacific Northwest is rebuilding the link between baker and farmer. Instead of ordering uniform sacks of white patent flour, neighborhood bakeries mill small batches of einkorn, rye, emmer, and Öland wheat right beside the mixing trough.",
      },
      {
        type: "heading",
        text: "Listening to Living Dough",
      },
      {
        type: "paragraph",
        text: "Heritage grains refuse strict industrial schedules. Their gluten networks are gentler and more extensible, asking bakers to rely on cool overnight proofing, hand folds, and sensory intuition—the bounce under a fingertip, the lactic sweetness of the levain—rather than rigid timers.",
      },
      {
        type: "quote",
        text: "Good bread asks only four ingredients and the courage not to hurry the third hour of fermentation.",
        attribution: "Tomas Lindqvist",
      },
      {
        type: "paragraph",
        text: "At the table, that patience pays off quietly. A single thick slice smeared with salted cultured butter turns an ordinary Tuesday breakfast into a ritual worth pausing for—proof that complexity rarely requires excess.",
      },
    ],
  },
  {
    slug: "mass-timber-and-warm-modernism",
    title: "Mass Timber and the Return of Warm Modernism",
    subtitle:
      "Cross-laminated fir and spruce are softening the skyline, proving structural ambition and emotional warmth belong in the same sentence.",
    excerpt:
      "From civic libraries to low-rise courtyard housing, engineered timber is reshaping architectural minimalism with acoustics, scent, and carbon-storing structure.",
    categorySlug: "architecture",
    authorSlug: "clara-vance",
    publishedAt: "2026-10-21",
    readingTime: 6,
    featuredImage: "/images/article-mass-timber.jpg",
    featuredImageAlt:
      "Contemporary Scandinavian mass timber pavilion interior with Douglas fir wood slats",
    featuredImageCaption:
      "Precision-cut Douglas fir beams filter late-afternoon daylight across a travertine reading hall.",
    tags: ["mass timber", "scandinavian design", "architecture", "materials"],
    content: [
      {
        type: "paragraph",
        text: "For most of the twentieth century, serious civic architecture spoke in concrete and steel. Wood was charming, domestic, perhaps reserved for summer cabins—rarely trusted with soaring cantilevers or multi-story public buildings. Cross-laminated timber quietly dissolved that boundary.",
      },
      {
        type: "paragraph",
        text: "By layering kiln-dried boards perpendicular to one another and bonding them under hydraulic pressure, engineers create structural panels rivaling concrete in strength at a fraction of the weight. Even more remarkably, timber buildings arrive on site milled to millimeter tolerances, turning loud wet construction sites into remarkably quiet, rapid assemblies.",
      },
      {
        type: "heading",
        text: "How a Room Feels at Four in the Afternoon",
      },
      {
        type: "paragraph",
        text: "What visitors remember about a timber pavilion is rarely the engineering spreadsheet. It is the softened acoustics, the gentle cedar warmth in winter light, and the unmistakable calm of living material left honest and visible overhead.",
      },
      {
        type: "paragraph",
        text: "When paired with breathable mineral plasters, honed travertine, and deep overhanging eaves that shelter facades from driving rain, mass timber points toward a modernism that finally remembers how human nervous systems actually respond to space.",
      },
    ],
  },
  {
    slug: "anatomy-of-an-unhurried-morning",
    title: "Anatomy of an Unhurried Morning",
    subtitle:
      "Why protecting the first forty-five minutes of the day from notifications quietly transforms how you read, think, and make creative work.",
    excerpt:
      "A small domestic study in replacing reactive mornings with analog rituals: boiling water, open daylight, paper notes, and the steady quiet before the inbox opens.",
    categorySlug: "slow-living",
    authorSlug: "tomas-lindqvist",
    publishedAt: "2026-10-14",
    readingTime: 5,
    featuredImage: "/images/article-morning-ritual.jpg",
    featuredImageAlt:
      "Calm morning pour-over coffee carafe and open cream notebook on a pale oak table",
    featuredImageCaption:
      "An analog first hour before checking news, messages, or calendars.",
    tags: ["slow living", "rituals", "focus", "daily life"],
    content: [
      {
        type: "paragraph",
        text: "Most mornings do not break loudly; they erode in twenty-second increments. A glance at a glowing rectangle before our feet touch the floor invites the entire world's urgency into the bedroom before we have even opened the curtains or heard our own thoughts.",
      },
      {
        type: "paragraph",
        text: "An unhurried morning rarely requires waking at five or following a rigid wellness spreadsheet. It requires only a modest boundary: keep the first forty-five minutes analog. Boil water by hand. Grind beans slowly. Sit near the brightest window in the apartment with a plain paper notebook.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Leave your phone charging outside the bedroom overnight.",
          "Open a window briefly to mark the transition from sleep to daylight.",
          "Write three unpolished lines on paper before reading anyone else's opinions.",
          "Keep one quiet object—a favorite cup, a fountain pen—reserved for this hour.",
        ],
      },
      {
        type: "paragraph",
        text: "When you meet the day on your own tempo first, the rest of the schedule still demands energy—emails still need replies, trains still run—but the posture underneath changes from defensive reaction to deliberate choice.",
      },
    ],
  },
  {
    slug: "why-independent-bookshops-endure",
    title: "Why Independent Bookshops Endure",
    subtitle:
      "In an age of instant delivery and endless recommendation engines, small neighborhood shops thrive by offering curation, serendipity, and human warmth.",
    excerpt:
      "Algorithms excel at showing you more of what you already know you like. A great independent bookseller introduces you to the book you didn't know to search for.",
    categorySlug: "culture",
    authorSlug: "naomi-okafor",
    publishedAt: "2026-10-06",
    readingTime: 6,
    featuredImage: "/images/article-bookshop.jpg",
    featuredImageAlt:
      "Quiet independent neighborhood bookshop with warm walnut shelves and afternoon light",
    featuredImageCaption:
      "Floor-to-ceiling walnut shelves and an oak reading table inviting unhurried browsing.",
    tags: ["bookshops", "print", "reading", "neighborhoods"],
    content: [
      {
        type: "paragraph",
        text: "For twenty years, retail analysts predicted the disappearance of the neighborhood bookshop. Yet stroll through London, Tokyo, Lisbon, or Brooklyn on a rainy Saturday afternoon and the smallest, most opinionated shops are often warmly crowded—people turning heavy paper covers, trading quiet remarks beside the poetry shelf, lingering over hand-written staff notes.",
      },
      {
        type: "paragraph",
        text: "What endures is not merely inventory. Any warehouse can ship a paperback overnight. What a physical bookshop sells is edited attention: a finite table of forty titles chosen by real readers who care deeply about prose, typography, translation, and small independent presses.",
      },
      {
        type: "quote",
        text: "A search bar only finds what you can already name. A good bookshop protects the pleasure of accidental discovery.",
        attribution: "Naomi Okafor",
      },
      {
        type: "paragraph",
        text: "In cities increasingly flattened by identical chain storefronts, independent bookshops remain quiet civic anchors—hosting evening readings, displaying local zines, and reminding us that a neighborhood is measured as much by its places to think as by its places to spend.",
      },
    ],
  },
  {
    slug: "lessons-from-traditional-joinery",
    title: "Lessons from Traditional Joinery",
    subtitle:
      "How interlocking timber joints made without screws or glue reveal a deeper philosophy of repairability, patience, and structural honesty.",
    excerpt:
      "When a wooden table is held together by geometry instead of hidden fasteners, it can breathe with the seasons—and be disassembled and repaired a hundred years later.",
    categorySlug: "design-craft",
    authorSlug: "julian-mercer",
    publishedAt: "2026-09-28",
    readingTime: 7,
    featuredImage: "/images/article-wood-joinery.jpg",
    featuredImageAlt:
      "Minimalist Japanese mortise-and-tenon oak wood joinery pieces and hand plane on workbench",
    featuredImageCaption:
      "Dry-fitted mortise-and-tenon oak joints before final planing.",
    tags: ["woodworking", "joinery", "craft", "japan"],
    content: [
      {
        type: "paragraph",
        text: "Lift a cheap flat-pack chair after two winters of dry indoor heat and you will hear the giveaway creak: particleboard loosening around metal cams that were never meant to survive a single move. Compare that with a century-old Kyoto merchant chest or a Danish Shaker bench held together purely by tapered wood joints.",
      },
      {
        type: "paragraph",
        text: "Wood is never truly static. It expands in humid August air and contracts gently beside January radiators. Traditional joinery accepts that movement as a fact of life rather than fighting it with brittle adhesives—allowing fibers to shift microscopically while keeping the overall structure lock-tight.",
      },
      {
        type: "heading",
        text: "Design for the Next Repair",
      },
      {
        type: "paragraph",
        text: "The sharpest lesson joinery offers contemporary product designers has little to do with nostalgia. It is an ethical stance on longevity: build things so the person who inherits them can understand how they go together, replace a single worn rung, and keep the object in service for decades.",
      },
      {
        type: "paragraph",
        text: "Running a tuned hand plane along quarter-sawn oak leaves behind translucent ribbons of wood and a surface so glassy it reflects light without a drop of synthetic varnish. Beauty, here, is simply the byproduct of disciplined care.",
      },
    ],
  },
  {
    slug: "living-with-northern-daylight",
    title: "Living with Northern Daylight",
    subtitle:
      "How coastal Nordic homes choreograph limewash walls, pale timber, and deep window reveals to make the most of low winter sun.",
    excerpt:
      "Where daylight turns precious for half the year, interior architecture shifts from pure decoration to a subtle instrument for catching and softening every pale beam.",
    categorySlug: "architecture",
    authorSlug: "tomas-lindqvist",
    publishedAt: "2026-09-19",
    readingTime: 5,
    featuredImage: "/images/article-coastal-daylight.jpg",
    featuredImageAlt:
      "Minimalist Nordic coastal living room with limewash ivory walls and linen sofa",
    featuredImageCaption:
      "Chalky limewash plaster scatters cool overcast sea light evenly across the room.",
    tags: ["daylight", "nordic homes", "interiors", "architecture"],
    content: [
      {
        type: "paragraph",
        text: "Visitors to coastal Scandinavia in late autumn often expect gloom, yet step inside a well-proportioned cottage and the room seems to hold an improbable quiet brightness. The secret rarely lies in vast sheets of glass. Instead, it lives in painted wood sills beveled to scoop angled rays deep inside, paired with breathable limewash walls that glow softly instead of glaring.",
      },
      {
        type: "paragraph",
        text: "Unlike flat acrylic paint, mineral limewash carries microscopic crystalline texture. As clouds pass over the Kattegat, the wall shifts subtly from warm ivory to pale stone gray—registering the weather like a quiet Sundial.",
      },
      {
        type: "paragraph",
        text: "Good daylighting teaches restraint. Fewer heavy drapes, lower silhouettes for oak tables, and warm wool throws keep the eye moving effortlessly toward the horizon while making short afternoons feel unexpectedly generous.",
      },
    ],
  },
  {
    slug: "tactile-beauty-of-natural-linen",
    title: "The Tactile Beauty of Natural Linen",
    subtitle:
      "Flax takes less water, softens with every wash, and wears its creases proudly—why unhurried interiors keep returning to the oldest woven textile.",
    excerpt:
      "From raw undyed oatmeal drapes to plant-dyed rust napkins, linen brings breathable honesty and quiet imperfection to the modern bedroom and table.",
    categorySlug: "design-craft",
    authorSlug: "julian-mercer",
    publishedAt: "2026-09-11",
    readingTime: 5,
    featuredImage: "/images/article-natural-linen.jpg",
    featuredImageAlt:
      "Softly draped undyed raw linen and muted rust textiles stacked on a pale stone plinth",
    featuredImageCaption:
      "Heavyweight Belgian flax dyed with iron-rich clay, walnut hull, and madder root.",
    tags: ["textiles", "linen", "natural dyes", "interiors"],
    content: [
      {
        type: "paragraph",
        text: "Unlike crisp cotton sateen that looks its best only on the day it leaves the packaging, flax linen improves unmistakably with neglect. Each cycle in cool water relaxes its hollow fibers; each summer breeze softens its drape; every subtle crease signals a room that is genuinely lived in rather than staged for a catalog.",
      },
      {
        type: "paragraph",
        text: "Historically cultivated across Belgium, Lithuania, and northern France, flax thrives largely on rainwater and enriches depleted soil between rotations. Left unbleached, it carries the quiet color of harvested straw—a warm neutral that anchors wood, stone, and muted terracotta effortlessly.",
      },
      {
        type: "paragraph",
        text: "Whether hung loosely as sheer window panels to temper afternoon glare or folded beside stoneware plates, natural linen replaces stiff formality with tactile ease.",
      },
    ],
  },
  {
    slug: "concrete-and-olive-trees",
    title: "When Concrete Meets the Garden",
    subtitle:
      "Inside contemplative courtyard homes where raw brutalist walls become quiet backdrops for shifting olive branches, rainwater, and dappled shadow.",
    excerpt:
      "Monolithic walls do not have to feel cold. Paired with gravel paths, terracotta pots, and patient planting, raw concrete transforms into a serene canvas for nature.",
    categorySlug: "slow-living",
    authorSlug: "clara-vance",
    publishedAt: "2026-09-02",
    readingTime: 6,
    featuredImage: "/images/article-brutalist-garden.jpg",
    featuredImageAlt:
      "Architectural courtyard where warm raw concrete meets olive trees and terracotta planters",
    featuredImageCaption:
      "A sheltered Mediterranean courtyard where shadow and foliage soften board-formed concrete.",
    tags: ["courtyards", "gardens", "concrete", "slow architecture"],
    content: [
      {
        type: "paragraph",
        text: "Board-formed concrete bears a harsh reputation until you see it framing a single silver-green olive tree in late September sun. Suddenly the stillness of the wall gives every trembling leaf crisp definition, turning ordinary wind into quiet theater.",
      },
      {
        type: "paragraph",
        text: "Across Mallorca, Oaxaca, and southern Portugal, architects increasingly treat the courtyard garden not as leftover exterior space, but as the calm emotional center of the house. Sliding cedar screens open living rooms directly onto crushed limestone, porous terracotta planters, and narrow basins that catch winter rain.",
      },
      {
        type: "paragraph",
        text: "In a noisy world, a walled garden offers an ancient luxury: privacy without isolation—a room with the sky as its ceiling.",
      },
    ],
  },
  {
    slug: "setting-an-autumn-table",
    title: "Setting an Unfussy Autumn Table",
    subtitle:
      "Wrinkled oatmeal linen, beeswax tapers, dried figs, and olive branches—simple principles for gathering friends warmly without perfectionism.",
    excerpt:
      "The most memorable dinners rarely involve matching crystal or elaborate centerpieces. They depend on low candlelight, generous bowls, and a host relaxed enough to sit down.",
    categorySlug: "food-table",
    authorSlug: "naomi-okafor",
    publishedAt: "2026-08-24",
    readingTime: 5,
    featuredImage: "/images/article-autumn-table.jpg",
    featuredImageAlt:
      "Intimate autumn dinner table with oatmeal linen, stoneware plates, figs, and taper candles",
    featuredImageCaption:
      "Evening light across unironed linen, stoneware dishes, and beeswax candles.",
    tags: ["hospitality", "autumn", "table", "gatherings"],
    content: [
      {
        type: "paragraph",
        text: "As evenings draw in earlier, the center of gravity inside a home naturally migrates toward the dining table. Good hospitality never demands formal etiquette or an exhausting afternoon of plating. In fact, stiffness is the quickest way to quiet good conversation.",
      },
      {
        type: "paragraph",
        text: "Start with tactile simplicity: an unironed linen cloth draped generously, mismatched stoneware warmed briefly in a low oven, two or three beeswax tapers whose honeyed flame drops the visual tempo of the entire room, and seasonal fruit left whole in a shallow ceramic bowl.",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Keep floral arrangements low—an olive branch or eucalyptus stem never blocks eye contact.",
          "Serve food family-style in generous vessels so guests naturally pass and talk.",
          "Prepare one comforting pot or roasted tray ahead of time so you stay at the table.",
          "Lower overhead lights completely and let candlelight do the quiet work.",
        ],
      },
      {
        type: "paragraph",
        text: "Nobody remembers whether the napkins were perfectly pressed. Everyone remembers the warmth of the room, the lingering glass poured after dessert, and the rare feeling of having nowhere else to be.",
      },
    ],
  },
];
