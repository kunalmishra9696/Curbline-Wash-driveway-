export const MEDIA = {
  heroDriveway: '/src/assets/images/hero_driveway_wash_1797950995139.jpg',
  beforeDirty: '/src/assets/images/before_matched_driveway_1797952353706.jpg',
  afterClean: '/src/assets/images/after_clean_driveway_1797950996714.jpg',
  rotaryCleaner: '/src/assets/images/service_rotary_cleaner_1797950997438.jpg',
  paverSealing: '/src/assets/images/service_paver_sealing_1797950996762.jpg',
  oilDegrease: '/src/assets/images/service_oil_degrease_1797950998360.jpg',
} as const;

export const PROOF_METRICS = [
  {value: '1,420+', label: 'Driveways cleaned since 2019'},
  {value: '4.9 / 5', label: 'Across 318 local reviews'},
  {value: '200°F', label: 'Heated rotary extraction'},
  {value: '24 hrs', label: 'Free touch-up guarantee'},
] as const;

export const TICKER_ITEMS = [
  'Hot-Water Extraction',
  'Oil & Rust Removal',
  'Moss Eradication',
  'Polymeric Sanding',
  'Matte Siloxane Sealing',
  'Pet & Lawn Safe Runoff',
  'Zero Wand Striping',
  'Portland & Lake Oswego',
] as const;

export interface SurfacePricing {
  id: 'concrete' | 'pavers' | 'aggregate' | 'asphalt';
  label: string;
  shortDesc: string;
  ratePerSqFt: number;
  minCharge: number;
  pressureSpec: string;
  summary: string;
}

export const SURFACE_OPTIONS: SurfacePricing[] = [
  {
    id: 'concrete',
    label: 'Standard Concrete',
    shortDesc: 'Plain poured driveway',
    ratePerSqFt: 0.28,
    minCharge: 225,
    pressureSpec: '3,200 PSI · 195°F',
    summary: 'Deep hot-water wash removes moss, black grime, and tire marks evenly with zero stripes',
  },
  {
    id: 'pavers',
    label: 'Brick & Stone Pavers',
    shortDesc: 'Individual interlocking blocks',
    ratePerSqFt: 0.36,
    minCharge: 275,
    pressureSpec: '2,400 PSI · Low-Shear',
    summary: 'Clears moss and weeds from paver gaps cleanly without washing out base sand',
  },
  {
    id: 'aggregate',
    label: 'Pebble Concrete',
    shortDesc: 'Rough surface with tiny stones',
    ratePerSqFt: 0.32,
    minCharge: 250,
    pressureSpec: '2,600 PSI · Soft-Wash',
    summary: 'Gentle soak removes green buildup while keeping small pebbles locked in place',
  },
  {
    id: 'asphalt',
    label: 'Asphalt / Blacktop',
    shortDesc: 'Dark blacktop or stamped slab',
    ratePerSqFt: 0.24,
    minCharge: 210,
    pressureSpec: '1,800 PSI · Wide Fan',
    summary: 'Low-pressure warm rinse lifts dirt, moss, and pine stains without harming sealants',
  },
];

export interface QuoteAddon {
  id: 'degrease' | 'sealer' | 'sidewalk';
  label: string;
  description: string;
  flatFee?: number;
  perSqFt?: number;
}

export const QUOTE_ADDONS: QuoteAddon[] = [
  {
    id: 'degrease',
    label: 'Oil & Rust Stain Removal',
    description: 'Deep hot scrub for dark garage oil and rust spots',
    flatFee: 65,
  },
  {
    id: 'sealer',
    label: 'Protective Clear Sealer',
    description: 'Invisible matte coat that repels water, oil, and moss',
    perSqFt: 0.22,
  },
  {
    id: 'sidewalk',
    label: 'Walkway & Curb Wash',
    description: 'Cleans your front walkway and street curb strip too',
    flatFee: 75,
  },
];

export const STANDARD_INCLUDES = [
  'Full driveway hot-water wash',
  'Moss and dark algae treatment',
  'Plants and lawn watered for safety',
  'Clean rinse of garage door trim',
] as const;

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  spec: string;
  summary: string;
  details: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Walkthrough & Landscaping Shield',
    duration: '15 min',
    spec: 'Drain berms · Pre-wet beds',
    summary: 'We map slope drainage, wet down hedges and lawns, and place filter socks over nearby storm grates',
    details: [
      'Spot hairline cracks, flaking areas, and loose paver joints',
      'Pre-soak cedar hedges and garden borders with clean water',
      'Tape painted garage seals and exterior electrical outlets',
    ],
  },
  {
    number: '02',
    title: 'Targeted Pre-Treatment & Dwell',
    duration: '20 min',
    spec: 'Eco surfactant · Oil poultice',
    summary: 'Surface-safe cleanser breaks down moss roots and dark stains so less raw pressure is required',
    details: [
      'Spot-treat motor oil, fluid drips, and rust stains separately',
      '15 to 20 minute dwell time lifts grime from deep concrete pores',
      'Runoff stays away from lawns, ponds, and storm drains',
    ],
  },
  {
    number: '03',
    title: 'Heated Rotary Surface Extraction',
    duration: '60–110 min',
    spec: '195–200°F · 20-inch deck',
    summary: 'An enclosed dual-nozzle heated deck cleans edge to edge for uniform stone brightness',
    details: [
      'Constant nozzle height prevents wand marks and etching',
      'Crisp detail edging with a 25° brass lance along curbs',
      'Debris flushed steadily toward recovery filter mats',
    ],
  },
  {
    number: '04',
    title: 'Final Rinse & Optional Seal',
    duration: '25 min',
    spec: 'Clean rinse · Matte siloxane',
    summary: 'We rinse siding trim and doors, inspect the finished slab with you, and seal once cured dry',
    details: [
      'Downward rinse across lower garage panels and windows',
      'Dry-time card left for any sanded or sealed driveways',
      'Free touch-up within 24 hours if anything dries uneven',
    ],
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  neighborhood: string;
  surface: string;
  result: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Eight winters under Douglas firs turned our driveway nearly black. Curbline finished 1,400 sq ft in under three hours and left every joint sharp without hurting our ferns',
    author: 'Hannah Lindstrom',
    neighborhood: 'Lake Oswego, OR',
    surface: 'Standard Concrete · 1,400 sq ft',
    result: 'Moss cleared in 1 visit',
  },
  {
    quote:
      'A prior crew left tiger stripes across our garage apron. Their heated rotary deck pulled out two old transmission spots I assumed were permanent',
    author: 'David Okonkwo',
    neighborhood: 'West Hills, Portland',
    surface: 'Concrete & Garage Apron',
    result: 'Zero stripes · Oil lifted 95%',
  },
  {
    quote:
      'They washed our charcoal pavers, swept in fresh polymeric sand, and applied a matte sealer that still beads rain four months later without looking glossy',
    author: 'Claire & Ben Morales',
    neighborhood: 'Dunthorpe, OR',
    surface: 'Brick & Stone Pavers · 980 sq ft',
    result: 'Resanded & matte sealed',
  },
];

export const NEIGHBORHOODS = [
  'Lake Oswego',
  'West Hills',
  'Dunthorpe',
  'Laurelhurst',
  'Sellwood',
  'Beaverton',
  'Tigard',
  'Alameda',
] as const;

export const SURFACE_TO_LABEL: Record<SurfacePricing['id'], string> = {
  concrete: 'Standard Concrete',
  pavers: 'Brick & Stone Pavers',
  aggregate: 'Pebble Concrete',
  asphalt: 'Asphalt / Blacktop',
};

export interface RecentInquiry {
  name: string;
  area: string;
  action: string;
  timeAgo: string;
}

export const RECENT_INQUIRIES: RecentInquiry[] = [
  {name: 'Hannah Lindstrom', area: 'Lake Oswego', action: 'requested a concrete wash quote', timeAgo: '2m ago'},
  {name: 'Marcus Chen', area: 'Beaverton', action: 'submitted a driveway inquiry', timeAgo: '4m ago'},
  {name: 'Priya Patel', area: 'West Hills', action: 'booked oil & rust extraction', timeAgo: '6m ago'},
  {name: 'Tom Kowalski', area: 'Tigard', action: 'requested a paver sealing estimate', timeAgo: '9m ago'},
  {name: 'Maya Alvarez', area: 'Sellwood', action: 'submitted a concrete wash quote', timeAgo: '11m ago'},
  {name: 'Owen Gallagher', area: 'Laurelhurst', action: 'requested a sidewalk & curb add-on', timeAgo: '13m ago'},
  {name: 'Nadia Hassan', area: 'Dunthorpe', action: 'sent an estate driveway inquiry', timeAgo: '16m ago'},
  {name: 'Chloe Nguyen', area: 'Alameda', action: 'requested a hot-water wash quote', timeAgo: '19m ago'},
  {name: 'Sam Henderson', area: 'Lake Oswego', action: 'booked a Thursday morning wash', timeAgo: '22m ago'},
  {name: 'Keiko Tanaka', area: 'West Hills', action: 'requested a pebble concrete wash', timeAgo: '25m ago'},
  {name: 'Caleb Foster', area: 'Beaverton', action: 'submitted a quote inquiry', timeAgo: '28m ago'},
  {name: 'Elena Rossi', area: 'Dunthorpe', action: 'requested paver resanding & seal', timeAgo: '31m ago'},
  {name: 'Jordan Brooks', area: 'Tigard', action: 'requested a concrete wash quote', timeAgo: '34m ago'},
  {name: 'Tessa McAllister', area: 'Sellwood', action: 'booked a driveway degreasing slot', timeAgo: '37m ago'},
  {name: 'Devon Park', area: 'Laurelhurst', action: 'submitted a quote inquiry', timeAgo: '41m ago'},
  {name: 'Sofia Delgado', area: 'Alameda', action: 'requested a clear sealer quote', timeAgo: '44m ago'},
  {name: "Liam O'Connor", area: 'Lake Oswego', action: 'sent a double-wide driveway quote', timeAgo: '48m ago'},
  {name: 'Amara Osei', area: 'West Hills', action: 'requested a moss removal estimate', timeAgo: '51m ago'},
  {name: 'Grant Holloway', area: 'Beaverton', action: 'submitted a curb-to-garage inquiry', timeAgo: '55m ago'},
  {name: 'Leila Rahimi', area: 'Dunthorpe', action: 'booked a concrete rinse & seal', timeAgo: '58m ago'},
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  actionLabel?: string;
  actionHref?: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'pricing',
    label: 'Pricing & Estimates',
    items: [
      {
        id: 'p1',
        question: 'How is my price calculated?',
        answer:
          'We multiply your driveway square footage by the surface rate ($0.24–$0.36/sq ft, minimum $210–$275) and add any extras you select like oil & rust stain removal ($65), walkway & curb wash ($75), or clear sealer ($0.22/sq ft).',
        keywords: ['price', 'cost', 'calculate', 'rate', 'sq ft', 'how much'],
        actionLabel: 'Open Calculator',
        actionHref: '#calculator',
      },
      {
        id: 'p2',
        question: 'Is the online quote the final price?',
        answer:
          'It is a very close estimate based on standard buildup. We verify exact square footage via satellite view and confirm any unusual conditions—like heavy flaking or thick paint—before starting work.',
        keywords: ['online', 'final', 'accurate', 'estimate', 'exact'],
      },
      {
        id: 'p3',
        question: 'Do you offer discounts for weekly/monthly plans?',
        answer:
          'Yes! Quarterly maintenance plans save 12%, semi-annual plans save 10%, and recurring monthly commercial/HOA sweeps save 15% off standard rates.',
        keywords: ['discount', 'weekly', 'monthly', 'recurring', 'plan', 'save'],
      },
      {
        id: 'p4',
        question: 'Do I have to pay online right now?',
        answer:
          'No—you submit your quote request for $0 today. Payment is only collected directly with the owner after the job is approved and finished to your satisfaction.',
        keywords: ['pay', 'online', 'now', 'deposit', 'upfront', 'free'],
      },
      {
        id: 'p5',
        question: 'Are there any hidden fees or taxes?',
        answer:
          'No hidden fees, fuel surcharges, or trip charges inside our Portland & Lake Oswego service zone. Oregon has no sales tax, so the confirmed flat quote is the exact amount you pay. Paid downtown street parking (if needed) is quoted upfront.',
        keywords: ['hidden', 'fee', 'tax', 'extra', 'trip', 'parking'],
      },
    ],
  },
  {
    id: 'booking',
    label: 'Booking & Timing',
    items: [
      {
        id: 'b1',
        question: 'How do I book an appointment?',
        answer:
          'Step 1: Choose your driveway type in our Instant Estimator. Step 2: Pick your preferred time window. Step 3: Submit the quote form for $0—no card required.',
        keywords: ['book', 'appointment', 'schedule', 'reserve', 'how to'],
        actionLabel: 'Go to Quote Form',
        actionHref: '#quote',
      },
      {
        id: 'b2',
        question: 'What are your opening hours / days?',
        answer:
          'We operate Monday through Saturday, 7:30 AM to 6:00 PM. We are closed on Sundays and major holidays.',
        keywords: ['hours', 'open', 'days', 'sunday', 'saturday', 'weekend'],
      },
      {
        id: 'b3',
        question: 'How long will the service take?',
        answer:
          'Most standard 2-car driveways take 1.5 to 2.5 hours. Larger estate pours or jobs adding sanding and sealer typically take 3 to 4.5 hours.',
        keywords: ['long', 'time', 'duration', 'hours', 'take'],
      },
      {
        id: 'b4',
        question: 'Can I get a same-day or emergency booking?',
        answer:
          'Yes, when crew schedules allow (for oil spills or pre-listing cleanups). Call or text owner desk directly at (503) 555-0188 for same-day approval.',
        keywords: ['same-day', 'same day', 'emergency', 'urgent', 'today'],
      },
      {
        id: 'b5',
        question: 'What happens after I submit a request?',
        answer:
          'Our owner reviews your address and availability, emails your firm flat-rate confirmation within 2 business hours, and sends arrival notice plus payment options once booked.',
        keywords: ['after', 'submit', 'next', 'confirmation', 'email'],
      },
    ],
  },
  {
    id: 'details',
    label: 'Service Details & Prep',
    items: [
      {
        id: 'd1',
        question: 'What is included in a standard service?',
        answer:
          'Standard wash includes: curb walkthrough, pre-wetting adjacent plants, biodegradable moss/algae pre-treatment, heated rotary surface extraction, detail joint edging, and a clean downward rinse of garage trim.',
        keywords: ['included', 'standard', 'checklist', 'cover'],
      },
      {
        id: 'd2',
        question: 'What is NOT included / what costs extra?',
        answer:
          'Optional add-ons cost extra: oil & rust stain removal (+$65), walkway & curb wash (+$75), protective clear sealer (+$0.22/sq ft), and paver resanding (quoted by joint width).',
        keywords: ['not included', 'extra', 'add-on', 'excluded', 'sealer'],
      },
      {
        id: 'd3',
        question: 'Do I need to provide supplies or equipment?',
        answer:
          'We bring our own heated pressure rig, hoses, rotary decks, degreasers, and drain filter socks. We only connect to your outdoor garden spigot for clean water.',
        keywords: ['supplies', 'equipment', 'provide', 'bring', 'water', 'spigot'],
      },
      {
        id: 'd4',
        question: 'Do I need to be home/present during the service?',
        answer:
          'No! As long as cars are cleared off the driveway, exterior spigots are unlocked, and any gate code is shared in your notes, we can complete the wash and text you crisp before/after photos.',
        keywords: ['home', 'present', 'away', 'lockbox', 'gate'],
      },
      {
        id: 'd5',
        question: 'What areas/cities do you cover?',
        answer:
          'We cover a 20-mile radius around Portland including Lake Oswego (97034/97035), West Hills, Dunthorpe, Laurelhurst, Sellwood, Beaverton, Tigard, and Alameda.',
        keywords: ['area', 'city', 'zip', 'cover', 'where', 'portland', 'lake oswego'],
      },
    ],
  },
  {
    id: 'changes',
    label: 'Changes & Refunds',
    items: [
      {
        id: 'c1',
        question: 'How do I cancel or reschedule?',
        answer:
          'Simply reply to your booking confirmation email or call (503) 555-0188 at least 24 hours before your scheduled arrival window.',
        keywords: ['cancel', 'reschedule', 'change', 'move', 'delay'],
      },
      {
        id: 'c2',
        question: 'Is there a cancellation fee?',
        answer:
          'No fee when you give 24+ hours notice. Same-day cancellations after our truck is already dispatched carry a flat $45 dispatch fee.',
        keywords: ['fee', 'cancellation', 'charge', 'penalty'],
      },
      {
        id: 'c3',
        question: 'What if the owner needs to reschedule?',
        answer:
          'If severe lightning, freezing temps, or sealer-blocking rain hits, we move your slot free of charge to the very next dry opening that suits your schedule.',
        keywords: ['owner', 'weather', 'rain', 'freeze', 'reschedule'],
      },
      {
        id: 'c4',
        question: 'What is your satisfaction / redo guarantee?',
        answer:
          'Report any missed spot or dry shadow within 24 hours of completion and our crew returns promptly for a completely free touch-up rinse.',
        keywords: ['satisfaction', 'redo', 'guarantee', 'refund', 'touch-up', 'missed'],
      },
      {
        id: 'c5',
        question: 'What payment methods do you accept?',
        answer:
          'We accept all major Credit/Debit Cards, ACH Bank Transfer, Check, Cash, Zelle, and Venmo right upon job completion.',
        keywords: ['payment', 'method', 'card', 'cash', 'zelle', 'venmo', 'check'],
      },
    ],
  },
  {
    id: 'trust',
    label: 'Trust, Safety & Custom',
    items: [
      {
        id: 't1',
        question: 'Are you insured / background-checked?',
        answer:
          'Yes. Curbline Wash LLC is Oregon-licensed (CCB #248910), carries $2M general liability insurance, and every technician is fully vetted and background-checked.',
        keywords: ['insured', 'licensed', 'background', 'bond', 'ccb', 'liability'],
      },
      {
        id: 't2',
        question: 'Are your products safe for pets and kids?',
        answer:
          'Yes! We use biodegradable, citrus- and plant-derived cleansers and rinse thoroughly to neutral pH. Keep pets indoors during active washing; concrete is safe once dry (about 1–2 hours).',
        keywords: ['pet', 'dog', 'kid', 'child', 'safe', 'eco', 'plant', 'chemical'],
      },
      {
        id: 't3',
        question: 'Can you send the same person/team every time?',
        answer:
          'Yes. Recurring maintenance clients are assigned the same lead technician so they already know your drainage slopes, gate code, and surface quirks.',
        keywords: ['same', 'person', 'team', 'tech', 'technician', 'recurring'],
      },
      {
        id: 't4',
        question: 'Can I request something custom not listed?',
        answer:
          'Absolutely—stone retaining walls, pool decks, cedar walkways, or commercial lots. Add details in the notes box on our quote form for a custom written estimate.',
        keywords: ['custom', 'deck', 'patio', 'wall', 'commercial', 'other'],
        actionLabel: 'Write Custom Request',
        actionHref: '#quote',
      },
      {
        id: 't5',
        question: 'How do I contact a real person directly?',
        answer:
          'Call or text our owner desk directly at (503) 555-0188 or email quotes@curblinewash.com (Mon–Sat, 7:30 AM – 6:00 PM).',
        keywords: ['contact', 'human', 'person', 'owner', 'phone', 'email', 'call'],
      },
    ],
  },
];
