export type ProjectCategory =
  | 'Living Rooms'
  | 'Bedrooms'
  | 'Kitchens'
  | 'Bathrooms'
  | 'Offices'
  | 'Commercial Spaces';

export type SpaceSector = 'Residential' | 'Commercial';

export interface MaterialSwatch {
  name: string;
  origin: string;
  hex: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  sector: SpaceSector;
  location: string;
  areaSqFt: string;
  year: string;
  duration: string;
  heroImage: string;
  gallery: {
    url: string;
    caption: string;
  }[];
  summary: string;
  brief: string;
  challenge: string;
  concept: string;
  outcomes: string[];
  materials: MaterialSwatch[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  idealFor: string;
  timeline: string;
  image: string;
  deliverables: string[];
}

export interface ProcessPhase {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  project: string;
  location: string;
}

export interface EngagementTier {
  name: string;
  tag: string;
  priceGuide: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: '1',
    code: 'DD—01',
    slug: 'solstice-limestone-residence',
    title: 'The Solstice Residence',
    subtitle: 'Sculptural serenity anchored in honed Roman travertine and warm oak.',
    category: 'Living Rooms',
    sector: 'Residential',
    location: 'Pacific Heights, San Francisco',
    areaSqFt: '4,200 sq. ft.',
    year: '2026',
    duration: '8 Months',
    heroImage: '/images/hero-living.jpg',
    gallery: [
      {
        url: '/images/hero-living.jpg',
        caption: 'Primary living pavilion framed by blackened bronze glazing and travertine hearth.',
      },
      {
        url: '/images/living-detail.jpg',
        caption: 'Custom fluted walnut millwork and hand-brushed brass architectural sconces.',
      },
      {
        url: '/images/after-finished.jpg',
        caption: 'Open-plan seating gallery balanced for morning light and evening entertaining.',
      },
    ],
    summary:
      'A full-floor residential transformation uniting a fragmented 1920s layout into an effortless sanctuary of natural daylight, tactile stone, and bespoke millwork.',
    brief:
      'A couple transitioning from New York sought an understated architectural home that felt gallery-calm during the day yet deeply intimate for evening gatherings.',
    challenge:
      'Two load-bearing partitions previously severed the living area from its southern exposure, leaving the center of the floorplan dim and disconnected.',
    concept:
      'We drafted a recessed steel portal that opens the sightline across 48 feet of continuous wide-plank oak flooring, anchored by a monolithic carved travertine hearth.',
    outcomes: [
      '42% increase in natural daylight penetration across the main living axis',
      'Custom concealed storage wall housing AV, barware, and acoustic baffling',
      'Bespoke furniture and lighting specification curated from 14 artisan workshops',
    ],
    materials: [
      { name: 'Honed Roman Travertine', origin: 'Tivoli, Italy', hex: '#DDD4C4' },
      { name: 'Rift-Cut White Oak', origin: 'Appalachian Mill', hex: '#B99B74' },
      { name: 'Raw Belgian Bouclé', origin: 'Antwerp Loom', hex: '#EFECE6' },
      { name: 'Burnished Architectural Brass', origin: 'Hand-Waxed', hex: '#C4912C' },
    ],
    featured: true,
  },
  {
    id: '2',
    code: 'DD—02',
    slug: 'vesper-culinary-atelier',
    title: 'Vesper Culinary Kitchen',
    subtitle: 'Fluted white oak joinery meets veined Taj Mahal quartzite.',
    category: 'Kitchens',
    sector: 'Residential',
    location: 'Tribeca, New York',
    areaSqFt: '1,150 sq. ft.',
    year: '2026',
    duration: '5 Months',
    heroImage: '/images/project-kitchen.jpg',
    gallery: [
      {
        url: '/images/project-kitchen.jpg',
        caption: 'Monolithic 12-foot fluted oak island with bookmatched quartzite waterfall edge.',
      },
      {
        url: '/images/kitchen-dining.jpg',
        caption: 'Adjacent dining alcove bathed in filtered afternoon light and smoked oak joinery.',
      },
      {
        url: '/images/living-detail.jpg',
        caption: 'Integrated pantry millwork with pocket doors and solid brass hardware.',
      },
    ],
    summary:
      'An architectural kitchen and dining wing engineered for serious home gastronomy while maintaining the calm visual restraint of a private gallery.',
    brief:
      'Create a chef-grade kitchen that reads as sculpted architectural furniture rather than an appliance showroom.',
    challenge:
      'Integrating commercial-output ventilation, dual refrigeration columns, and a butler pantry inside a compact historic loft footprint.',
    concept:
      'Every utility zone was drafted behind flush limewash-toned pocket cabinetry, allowing the fluted oak island and Taj Mahal stone slab to command center stage.',
    outcomes: [
      'Seamless concealed appliance wall with zero visible hardware clutter',
      'Custom 2700K linear brass luminaire engineered for shadow-free prep work',
      'Seamless flow between culinary island and 10-seat dining pavilion',
    ],
    materials: [
      { name: 'Taj Mahal Quartzite', origin: 'Brazil', hex: '#E6DEC8' },
      { name: 'Fluted Natural Oak', origin: 'Custom Millwork', hex: '#C4A57B' },
      { name: 'Mineral Limewash', origin: 'Hand-Troweled', hex: '#EAE5DC' },
      { name: 'Unlacquered Brass', origin: 'Living Finish', hex: '#B9872B' },
    ],
    featured: true,
  },
  {
    id: '3',
    code: 'DD—03',
    slug: 'kanso-primary-sanctuary',
    title: 'Kanso Primary Suite',
    subtitle: 'Quiet luxury rendered in mineral plaster, smoked walnut, and linen.',
    category: 'Bedrooms',
    sector: 'Residential',
    location: 'Montecito, California',
    areaSqFt: '920 sq. ft.',
    year: '2025',
    duration: '4 Months',
    heroImage: '/images/project-bedroom.jpg',
    gallery: [
      {
        url: '/images/project-bedroom.jpg',
        caption: 'Custom smoked walnut bed platform floating against hand-troweled mineral walls.',
      },
      {
        url: '/images/project-bathroom.jpg',
        caption: 'En-suite stone bath threshold continuing the suite’s tranquil material rhythm.',
      },
    ],
    summary:
      'A restorative primary bedroom sanctuary balancing acoustic stillness, circadian lighting control, and soft organic textures.',
    brief:
      'Design a screen-free, hotel-caliber retreat overlooking coastal gardens where natural materials age gracefully.',
    challenge:
      'Asymmetric ceiling slopes and high afternoon glare required disciplined window treatments and integrated indirect lighting.',
    concept:
      'We recessed motorized linen drapery pockets into the ceiling plane and paired custom walnut joinery with travertine plinths that ground the room.',
    outcomes: [
      'Automated circadian lighting scenes transitioning from crisp dawn to 2200K dusk',
      'Acoustic wall layering behind the headboard for library-level quiet',
      'Integrated dressing gallery concealed behind floor-to-ceiling walnut doors',
    ],
    materials: [
      { name: 'Smoked European Walnut', origin: 'Kiln-Finished', hex: '#5C4636' },
      { name: 'Sand Mineral Plaster', origin: 'Zero-VOC Clay', hex: '#DFD6C7' },
      { name: 'Washed Belgian Linen', origin: 'Ivory Weave', hex: '#F3EFE6' },
      { name: 'Fluted Travertine', origin: 'Honed Matte', hex: '#D6CCB9' },
    ],
    featured: true,
  },
  {
    id: '4',
    code: 'DD—04',
    slug: 'thermae-stone-bath',
    title: 'Thermae Stone Bath',
    subtitle: 'Monolithic travertine bathing architecture bathed in indirect cove light.',
    category: 'Bathrooms',
    sector: 'Residential',
    location: 'Aspen, Colorado',
    areaSqFt: '460 sq. ft.',
    year: '2025',
    duration: '4 Months',
    heroImage: '/images/project-bathroom.jpg',
    gallery: [
      {
        url: '/images/project-bathroom.jpg',
        caption: 'Carved monolithic soaking vessel beside fluted limestone double vanity.',
      },
      {
        url: '/images/living-detail.jpg',
        caption: 'Bespoke stone plinth detailing and warm architectural brass fittings.',
      },
    ],
    summary:
      'A private alpine spa sanctuary engineered around thermal stone mass, radiant hydronic flooring, and tranquil indirect illumination.',
    brief:
      'Transform a dated en-suite bath into a year-round private wellness spa celebrating tactile natural stone.',
    challenge:
      'Supporting a 1,400-pound carved stone soaking tub required structural joist reinforcement and precision waterproofing tolerances.',
    concept:
      'Working from detailed CAD sections, we concealed every drain channel, niche edge, and radiant manifold beneath honed limestone slabs.',
    outcomes: [
      'Curbless monolithic wet-room zoning with concealed linear drainage',
      'Integrated radiant stone bench and heated towel niches',
      'Zero harsh overhead spotlights—100% perimeter cove & sconce lighting',
    ],
    materials: [
      { name: 'Silver Vein Travertine', origin: 'Italy', hex: '#CEC5B6' },
      { name: 'Honed Jura Limestone', origin: 'Bavaria', hex: '#DED8CB' },
      { name: 'Brushed Satin Brass', origin: 'PVD Sealed', hex: '#C4912C' },
      { name: 'Teak Bath Duckboard', origin: 'FSC Certified', hex: '#8A6745' },
    ],
  },
  {
    id: '5',
    code: 'DD—05',
    slug: 'meridian-executive-study',
    title: 'Meridian Executive Study',
    subtitle: 'Disciplined architectural library crafted for deep focus and private counsel.',
    category: 'Offices',
    sector: 'Residential',
    location: 'Back Bay, Boston',
    areaSqFt: '680 sq. ft.',
    year: '2026',
    duration: '3.5 Months',
    heroImage: '/images/project-office.jpg',
    gallery: [
      {
        url: '/images/project-office.jpg',
        caption: 'Floor-to-ceiling smoked oak library shelving and cantilevered travertine desk.',
      },
      {
        url: '/images/about-studio.jpg',
        caption: 'Drafting study & hardware curation developed prior to millwork fabrication.',
      },
    ],
    summary:
      'A high-craft private study and executive video-conferencing suite combining library warmth with concealed commercial-grade acoustics.',
    brief:
      'Build an inspiring home workspace suitable for board meetings while harmonizing with a historic brownstone’s proportions.',
    challenge:
      'Accommodating power routing, fiber connectivity, and acoustic dampening without visible cables or corporate office tropes.',
    concept:
      'A hollow-core travertine desk channels all power through its monolithic leg, framed by custom smoked oak millwork with integrated warm shelf illumination.',
    outcomes: [
      'Concealed acoustic felt backing behind slatted oak paneling',
      'Glare-controlled architectural lighting calibrated for studio video calls',
      'Bespoke brass desk accessories and saddle-leather seating',
    ],
    materials: [
      { name: 'Smoked Fumed Oak', origin: 'Quarter-Sawn', hex: '#4B3A2C' },
      { name: 'Cognac Saddle Leather', origin: 'Vegetable Tanned', hex: '#8B542F' },
      { name: 'Honed Travertine Slab', origin: 'Resin-Filled', hex: '#DCD2C0' },
      { name: 'Aged Brass Hardware', origin: 'Hand-Turned', hex: '#B8892E' },
    ],
  },
  {
    id: '6',
    code: 'DD—06',
    slug: 'maison-aurelia-lounge',
    title: 'Maison Aurelia Lounge',
    subtitle: 'Hospitality reception and private members salon sculpted in plaster arches.',
    category: 'Commercial Spaces',
    sector: 'Commercial',
    location: 'Mayfair, London',
    areaSqFt: '5,400 sq. ft.',
    year: '2026',
    duration: '10 Months',
    heroImage: '/images/project-commercial.jpg',
    gallery: [
      {
        url: '/images/project-commercial.jpg',
        caption: 'Curved mineral plaster walls and monolithic stone concierge desk.',
      },
      {
        url: '/images/commercial-atelier.jpg',
        caption: 'Private gallery corridor leading to bespoke consultation suites.',
      },
    ],
    summary:
      'A flagship members hospitality salon and architectural lobby designed to command presence from the first step through the threshold.',
    brief:
      'Replace a rigid corporate reception floor with a tactile, sensory hospitality experience reflecting quiet international luxury.',
    challenge:
      'Balancing heavy daily commercial foot traffic and acoustic privacy with delicate-looking artisanal plaster and stone surfaces.',
    concept:
      'Curved architectural walls guide visitor circulation organically around a sculpted limestone centerpiece, softened by recessed velvet banquettes.',
    outcomes: [
      'Commercial-grade honed terrazzo floor mirroring natural stone warmth',
      'Custom acoustic plaster ceilings reducing ambient hall reverberation by 55%',
      'Modular salon seating zones reconfigurable for evening cultural events',
    ],
    materials: [
      { name: 'Venetian Lime Plaster', origin: 'Custom Pigment', hex: '#E5DDD0' },
      { name: 'Warm Venetian Terrazzo', origin: 'Poured In-Situ', hex: '#CFC5B4' },
      { name: 'Patinated Brass', origin: 'Hand-Brushed', hex: '#C4912C' },
      { name: 'Oatmeal Mohair Velvet', origin: 'Contract Rated', hex: '#B8AA96' },
    ],
    featured: true,
  },
  {
    id: '7',
    code: 'DD—07',
    slug: 'atelier-verre-showroom',
    title: 'Atelier Verre Flagship',
    subtitle: 'Minimalist commercial showroom built around arched plaster plinths.',
    category: 'Commercial Spaces',
    sector: 'Commercial',
    location: 'SoHo, New York',
    areaSqFt: '3,100 sq. ft.',
    year: '2025',
    duration: '6 Months',
    heroImage: '/images/commercial-atelier.jpg',
    gallery: [
      {
        url: '/images/commercial-atelier.jpg',
        caption: 'Gallery-grade display plinths framed beneath sculpted architectural arches.',
      },
      {
        url: '/images/project-commercial.jpg',
        caption: 'Private VIP client lounge tucked behind the main exhibition hall.',
      },
    ],
    summary:
      'A luxury retail atelier where architectural restraint turns every displayed object into a museum-caliber focal point.',
    brief:
      'Elevate an independent design house’s flagship store to double dwell time and support private trade appointments.',
    challenge:
      'Deep narrow floorplate with daylight only at the street facade required deliberate spatial rhythm and gallery lighting.',
    concept:
      'A sequence of repeating plaster portals draws visitors naturally from the bright street vitrine into the intimate back VIP salon.',
    outcomes: [
      '38% increase in average client appointment duration post-launch',
      'Museum-grade 97 CRI track lighting integrated cleanly into ceiling reveals',
      'Interchangeable travertine display risers for seasonal collection resets',
    ],
    materials: [
      { name: 'Sculpted Lime Plaster', origin: 'Matte Finish', hex: '#EBE5DA' },
      { name: 'Cross-Cut Travertine', origin: 'Honed', hex: '#D8CEBC' },
      { name: 'Limestone Floor Tiles', origin: 'Large Format', hex: '#DDD6CA' },
      { name: 'Matte Blackened Steel', origin: 'Waxed', hex: '#282623' },
    ],
  },
  {
    id: '8',
    code: 'DD—08',
    slug: 'pavilion-dining-gallery',
    title: 'Pavilion Dining Gallery',
    subtitle: 'Open-plan culinary and dining sanctuary flooded with golden daylight.',
    category: 'Living Rooms',
    sector: 'Residential',
    location: 'Beverly Hills, California',
    areaSqFt: '1,850 sq. ft.',
    year: '2025',
    duration: '5 Months',
    heroImage: '/images/kitchen-dining.jpg',
    gallery: [
      {
        url: '/images/kitchen-dining.jpg',
        caption: 'Custom smoked oak dining table anchored beneath a linear brass luminaire.',
      },
      {
        url: '/images/project-kitchen.jpg',
        caption: 'Continuous material palette connecting dining gallery to culinary island.',
      },
    ],
    summary:
      'An airy residential dining and entertaining pavilion linking garden terraces with custom oak cabinetry and sculptural lighting.',
    brief:
      'Unite an isolated dining room and dated galley kitchen into one luminous hospitality-inspired gathering space.',
    challenge:
      'Preserving structural shear walls while creating effortless flow between indoor dining and outdoor garden terraces.',
    concept:
      'Floor-to-ceiling sheer linen drapery softens steel-framed apertures while a bespoke 11-foot smoked oak dining table anchors the center axis.',
    outcomes: [
      'Seamless indoor-outdoor visual continuity across 32 feet of glazing',
      'Custom architectural credenza engineered for dinnerware and wine storage',
      'Layered dimmable lighting shifting effortlessly from brunch to formal dinner',
    ],
    materials: [
      { name: 'Smoked Oak Timber', origin: 'Hand-Oiled', hex: '#6E553E' },
      { name: 'Sheer Belgian Linen', origin: 'Drapery', hex: '#F2EEE5' },
      { name: 'Linear Brushed Brass', origin: 'Custom Fixture', hex: '#C4912C' },
      { name: 'Honed Limestone', origin: 'Matte Slab', hex: '#E1D9CB' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential Interior Design',
    tagline: 'Private residences, penthouses, and estates crafted around daily ritual.',
    description:
      'Comprehensive interior architecture and bespoke decoration from architectural concept through white-glove installation. Every millwork profile, lighting layer, and textile is tailored to how you actually live.',
    idealFor: 'Whole-home transformations, new builds, and architectural residences',
    timeline: '4 – 12 Months',
    image: '/images/hero-living.jpg',
    deliverables: [
      'Full architectural interior layout & elevation drawings',
      'Custom millwork, cabinetry & fireplace detailing',
      'Curated furniture, art, lighting & textile procurement',
      'Contractor coordination & white-glove final styling',
    ],
  },
  {
    id: 'commercial',
    index: '02',
    title: 'Commercial Interior Design',
    tagline: 'Hospitality lounges, executive offices, and flagship retail ateliers.',
    description:
      'Brand-defining physical environments engineered to elevate guest perception, support acoustic and operational flow, and endure commercial traffic with quiet architectural elegance.',
    idealFor: 'Boutique hotels, flagship retail, creative studios & executive suites',
    timeline: '3 – 10 Months',
    image: '/images/project-commercial.jpg',
    deliverables: [
      'Brand-aligned spatial narrative & customer journey mapping',
      'Commercial-grade durable material & acoustic specifications',
      'Reception desks, display plinths & custom banquette drafting',
      'Code-compliant lighting schedules & contractor handover packages',
    ],
  },
  {
    id: 'space-planning',
    index: '03',
    title: 'Space Planning & Optimization',
    tagline: 'Unlocking light, circulation, and hidden square footage before building.',
    description:
      'The drafting backbone of Dream Drafter. We re-engineer awkward floorplans into balanced, proportional rooms with intuitive circulation, generous sightlines, and concealed functional storage.',
    idealFor: 'Historic renovations, compact city apartments & pre-construction shells',
    timeline: '3 – 6 Weeks',
    image: '/images/about-studio.jpg',
    deliverables: [
      'As-built spatial audit & daylight orientation analysis',
      '2–3 scaled CAD floorplan options with furniture clearances',
      'Partition reconfiguration & built-in storage optimization',
      'Reflected ceiling, electrical & architectural lighting plans',
    ],
  },
  {
    id: '3d-visualization',
    index: '04',
    title: '3D Visualization & Design Concepts',
    tagline: 'Photoreal spatial clarity so you experience every room before construction.',
    description:
      'Eliminate guesswork and costly mid-build changes. Our studio produces architectural 3D models, daylight simulations, and camera-calibrated photoreal renders showing exact finishes, textures, and fixtures.',
    idealFor: 'Clients seeking total visual confidence before committing to build',
    timeline: '2 – 5 Weeks',
    image: '/images/project-kitchen.jpg',
    deliverables: [
      'Detailed 3D architectural modeling of custom joinery & walls',
      'Photorealistic daylight & evening mood renderings per key space',
      'Interactive material & lighting comparison variations',
      'Annotated concept deck ready for contractor bidding',
    ],
  },
  {
    id: 'furniture-materials',
    index: '05',
    title: 'Furniture & Material Selection',
    tagline: 'Tactile curation of stones, timbers, textiles, and collectible pieces.',
    description:
      'Access trade-only ateliers, European stone quarries, and independent furniture makers. We compose cohesive material palettes—balancing vein movement, wood grain, hardware patina, and upholstery.',
    idealFor: 'Turnkey furnishing refreshes, finishing upgrades & bespoke sourcing',
    timeline: '4 – 10 Weeks',
    image: '/images/living-detail.jpg',
    deliverables: [
      'Physical material sample boxes (stone, timber, brass, textiles)',
      'Room-by-room FF&E schedules with lead times & trade pricing',
      'Bespoke upholstery, rug & window drapery specifications',
      'Procurement tracking, warehousing & damage-free installation',
    ],
  },
  {
    id: 'renovation-consultation',
    index: '06',
    title: 'Renovation & Design Consultation',
    tagline: 'Strategic architectural direction at critical project crossroads.',
    description:
      'Focused senior advisory sessions for property acquisitions, layout second opinions, contractor bid reviews, or targeted room transformations—giving you studio-level clarity without a multi-month retainer.',
    idealFor: 'Pre-purchase walkthroughs, single-room pivots & design direction audits',
    timeline: '1 – 2 Weeks',
    image: '/images/project-office.jpg',
    deliverables: [
      '90-minute on-site or virtual architectural walkthrough',
      'Annotated floorplan markups & priority renovation roadmap',
      'Realistic budget allocation & phasing recommendations',
      'Curated directional palette & immediate action checklist',
    ],
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'Discovery & Architectural Brief',
    duration: 'Weeks 1–2',
    summary:
      'We begin by listening—studying your property’s natural light, architectural bones, daily rituals, functional frustrations, and investment parameters.',
    deliverables: ['Site measure & photo survey', 'Lifestyle & brand brief', 'Preliminary budget framework'],
  },
  {
    step: '02',
    title: 'Spatial Drafting & Concept',
    duration: 'Weeks 3–5',
    summary:
      'Every great room begins on the drafting board. We test circulation axes, sightlines, proportions, and architectural zoning to maximize spatial flow.',
    deliverables: ['Scaled CAD floorplan options', 'Furniture & millwork zoning', 'Initial material mood direction'],
  },
  {
    step: '03',
    title: '3D Visualization & Materiality',
    duration: 'Weeks 6–9',
    summary:
      'You see and touch the space before a single wall moves—combining photorealistic 3D renders with physical stone, timber, brass, and textile samples.',
    deliverables: ['Photoreal 3D room views', 'Physical material sample box', 'Custom millwork elevations'],
  },
  {
    step: '04',
    title: 'Technical Drafting & Procurement',
    duration: 'Weeks 10–14',
    summary:
      'We translate beauty into buildable precision: issuing construction drawings, electrical/lighting schedules, and placing bespoke trade orders.',
    deliverables: ['Construction & joinery drawing set', 'Lighting & plumbing schedules', 'FF&E purchasing & tracking'],
  },
  {
    step: '05',
    title: 'Site Stewardship & Styling',
    duration: 'Execution Phase',
    summary:
      'Our team conducts regular contractor site walks to protect design intent, followed by white-glove installation, art placement, and final styling.',
    deliverables: ['Bi-weekly site quality walks', 'White-glove furniture placement', 'Final architectural reveal'],
  },
];

export const DIFFERENTIATORS = [
  {
    index: '01',
    title: 'Drafting Precision First',
    description:
      'Unlike surface-level decorators, we start with architectural drafting—optimizing structural proportions, sightlines, millwork tolerances, and lighting layers.',
  },
  {
    index: '02',
    title: 'Photoreal Clarity Before Build',
    description:
      'Every bespoke kitchen, hearth, and room is modeled in calibrated 3D with physical material samples in hand before construction begins.',
  },
  {
    index: '03',
    title: 'Honest, Tactile Materiality',
    description:
      'We specify materials that deepen in character over decades—honed Roman travertine, kiln-fumed oak, mineral limewash, and living brass.',
  },
  {
    index: '04',
    title: 'Single-Point Accountability',
    description:
      'From initial concept and CAD sets to trade procurement and contractor walkthroughs, one dedicated senior team stewards your investment.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Dream Drafter saw spatial potential in our 1920s residence that two previous architects missed. Their 3D visualization and millwork drawings were so exact that our contractor built every detail without a single surprise.',
    author: 'Elena & Marcus Vance',
    role: 'Homeowners',
    project: 'The Solstice Residence',
    location: 'San Francisco, CA',
  },
  {
    quote:
      'They understood immediately that our members salon needed to feel quiet, tactile, and memorable rather than flashy. Client dwell time rose immediately after opening, and every material surface still looks timeless.',
    author: 'Julian Mercer',
    role: 'Managing Director, Aurelia Hospitality',
    project: 'Maison Aurelia Lounge',
    location: 'Mayfair, London',
  },
  {
    quote:
      'From the first spatial drafting session to the day the final brass pendant was hung, Dream Drafter brought calm discipline to a complex gut renovation. Our kitchen is now the soul of our home.',
    author: 'Claire & Arjun Patel',
    role: 'Private Clients',
    project: 'Vesper Culinary Kitchen',
    location: 'Tribeca, NY',
  },
];

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    name: 'Advisory & Spatial Audit',
    tag: 'Fixed-Fee Sprint',
    priceGuide: 'Starting at $2,400',
    description:
      'Ideal for homeowners or founders seeking authoritative spatial direction, floorplan optimization, or pre-purchase feasibility before committing to a renovation.',
    features: [
      '90-minute on-site or virtual architectural consultation',
      'Scaled layout markup & circulation recommendations',
      'Curated directional palette & key fixture shortlist',
      'Phased budget roadmap & contractor readiness checklist',
    ],
  },
  {
    name: 'Concept, Drafting & 3D Package',
    tag: 'Design-Only Blueprint',
    priceGuide: 'Starting at $8,500 / space',
    description:
      'A complete architectural design and visualization blueprint ready for your local builder or contractor to price and execute with confidence.',
    features: [
      'Full as-built drafting & optimized CAD floorplans',
      'Photorealistic 3D architectural renders (3 angles/room)',
      'Custom joinery elevations & lighting layout plans',
      'Complete clickable FF&E, stone & finish specification book',
    ],
    recommended: true,
  },
  {
    name: 'Full-Service Turnkey Architecture',
    tag: 'End-to-End Studio',
    priceGuide: 'Custom Retainer / Scope',
    description:
      'Our flagship white-glove service covering everything from architectural spatial restructuring and 3D visualization to trade procurement and final styling.',
    features: [
      'Complete residential or commercial interior architecture',
      'Permit-ready coordination & bespoke millwork engineering',
      'Trade-exclusive sourcing, warehousing & procurement',
      'Bi-weekly site supervision & white-glove installation',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'When is the ideal time to bring Dream Drafter onto a project?',
    answer:
      'Ideally before walls are framed or contractors finalize bids. Involving our studio early allows us to optimize floorplans, electrical/lighting rough-ins, and millwork dimensions—saving significant rework costs during construction.',
  },
  {
    question: 'Do you handle both residential and commercial interiors?',
    answer:
      'Yes. Roughly 65% of our studio commissions are private residences, penthouses, and multi-room renovations, while 35% are boutique commercial spaces including hospitality lounges, executive offices, and flagship retail ateliers.',
  },
  {
    question: 'Can you work with our existing architect or general contractor?',
    answer:
      'Seamless collaboration is core to our studio workflow. We regularly partner with architectural firms and general contractors, supplying precision CAD elevations, reflected ceiling plans, and finish schedules that integrate cleanly into build sets.',
  },
  {
    question: 'Do you work with clients outside your local studio cities?',
    answer:
      'Yes. Through structured virtual walkthroughs, physical shipped material sample boxes, and photorealistic 3D visualizations, we design residences and commercial interiors across North America, the UK, and Europe.',
  },
];
