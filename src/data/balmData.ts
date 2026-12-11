import type { ImageStyleVariant } from '../components/SafeImage';

export const PRODUCT_IMAGE_URL = '/assets/aistudio/download__31__559eb422.png';

export const IMAGES = {
  attachedMain: '/assets/aistudio/download__31__559eb422.png',
  backLifestyle: '/assets/aistudio/image_008bbc09.png',
  neckLifestyle: '/assets/aistudio/image_9f58b7e8.png',
  kneeFocusLifestyle: '/assets/aistudio/image_7c744c3e.png',
  shoulderLifestyle: '/assets/aistudio/image_dc0713b3.png',
  ankleFootLifestyle: '/assets/aistudio/image_3e73e341.png',
  calmRecoveryLifestyle: '/assets/aistudio/image_a5dcbadc.png',
  jarWoodShowcase: '/assets/aistudio/Cosmetic_jar_on_wood_log_2K_20261015151916_a08bdba0.jpg',
  kneeLifestyle: '/src/assets/images/knee_massage_lifestyle_1796909450231.jpg',
  mentholMacro: '/src/assets/images/ingredient_menthol_macro_1796909451387.jpg',
  camphorMacro: '/src/assets/images/ingredient_camphor_macro_1796909451354.jpg',
  eucalyptusMacro: '/src/assets/images/ingredient_eucalyptus_macro_1796909451223.jpg',
} as const;

export const WHATSAPP_NUMBER = '923337237236';
export const WHATSAPP_URL = 'https://wa.me/923337237236';
export const SUPPORT_PHONE = '0333 7237236';
export const SUPPORT_EMAIL = 'support@japanesebalm.store';
export const SITE_URL = 'https://japanesebalm.store/';
export const ORDER_NOW_URL = 'https://japanesebalm.store/';

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/japanesebalm.store/',
  instagram: 'https://www.instagram.com/japanesebalm.store/',
  youtube: 'https://www.youtube.com/@japanesebalmstore',
  x: 'https://x.com/japanesebalm',
  pinterest: 'https://www.pinterest.com/japanesebalmstore/',
} as const;

export const UNIT_PRICE = 1000;

export const PRODUCT_DETAILS = {
  name: 'Japanese Balm — Soothing Massage Gel',
  shortName: 'Japanese Balm (50g)',
  weightLabel: '50g Sealed Jar',
  price: UNIT_PRICE,
  deliveryText: 'Free Cash on Delivery Across Pakistan · 3–4 Working Days',
  highlights: [
    '50g sealed gold-cap apothecary jar with outer packaging box',
    'Formulated with crystalline menthol, camphor & eucalyptus oil',
    'Fast-absorbing soothing massage gel texture without greasy residue',
    '100% Free Nationwide Cash on Delivery across Pakistan',
  ],
};

export const HERO_GALLERY: Array<{
  id: string;
  label: string;
  src: string;
  styleVariant: ImageStyleVariant;
  alt: string;
}> = [
  {
    id: 'jar-box',
    label: 'Original Jar & Box',
    src: IMAGES.attachedMain,
    styleVariant: 'full',
    alt: 'Japanese Balm Soothing Massage Gel gold-cap jar and red box',
  },
  {
    id: 'wood-showcase',
    label: 'Botanical Edition',
    src: IMAGES.jarWoodShowcase,
    styleVariant: 'full',
    alt: 'Japanese Balm 50g gold-cap soothing massage gel jar resting on natural wood bark',
  },
  {
    id: 'application',
    label: 'Topical Massage',
    src: IMAGES.kneeLifestyle,
    styleVariant: 'full',
    alt: 'Calm circular massage applying soothing massage gel onto knee in natural daylight',
  },
  {
    id: 'everyday-comfort',
    label: 'Everyday Calm',
    src: IMAGES.calmRecoveryLifestyle,
    styleVariant: 'full',
    alt: 'Relaxed woman enjoying everyday comfort at home after soothing massage gel application',
  },
];

export const PRODUCT_SPECS = [
  { label: 'Product Type', value: 'Japanese Instant Pain Relief Soothing Massage Gel' },
  { label: 'Net Weight', value: '50g Sealed Apothecary Jar' },
  { label: 'Key Botanicals', value: 'Menthol · Camphor · Eucalyptus Oil' },
  { label: 'Texture & Absorption', value: 'Non-greasy, fast-absorbing cooling balm-gel' },
  { label: 'Payment Method', value: 'Cash on Delivery (COD) Across Pakistan' },
  { label: 'Delivery Timeline', value: 'Free Shipping · 3–4 Working Days' },
];

export const BENTO_USES: Array<{
  id: string;
  area: string;
  kicker: string;
  description: string;
  tip: string;
  image: string;
  styleVariant?: ImageStyleVariant;
  alt: string;
}> = [
  {
    id: 'back',
    area: 'Lower & Upper Back',
    kicker: 'Posture & Daily Strain',
    description:
      'Designed for soothing topical massage along the lumbar and upper back after prolonged sitting, lifting, or long commutes.',
    tip: 'Apply in broad upward strokes along either side of the spine.',
    image: IMAGES.backLifestyle,
    styleVariant: 'full',
    alt: 'Woman holding her lower back experiencing lumbar discomfort before topical balm massage',
  },
  {
    id: 'neck-shoulders',
    area: 'Neck & Cervical Tension',
    kicker: 'Desk & Screen Strain',
    description:
      'A small fingertip amount melts quickly across the nape and base of the neck, delivering crisp cooling freshness after screen hours.',
    tip: 'Massage gently downward for 60 seconds; keep away from eyes and face.',
    image: IMAGES.neckLifestyle,
    styleVariant: 'full',
    alt: 'Woman gently soothing stiffness at the back of her neck in natural morning light',
  },
  {
    id: 'tired-muscles',
    area: 'Shoulders & Upper Muscles',
    kicker: 'Post-Activity Recovery',
    description:
      'Brings invigorating aromatic comfort to tight shoulder blades, upper traps, and tired arms after household chores or workouts.',
    tip: 'Apply after a warm shower once skin is completely dry.',
    image: IMAGES.shoulderLifestyle,
    styleVariant: 'full',
    alt: 'Woman resting hand on tense shoulder muscle ready for cooling topical massage',
  },
  {
    id: 'knees-legs',
    area: 'Knees & Joints',
    kicker: 'Stairs, Walks & Mobility',
    description:
      'Ideal for evening massage around tired knees, thighs, and hamstrings after climbing stairs or spending hours on your feet.',
    tip: 'Use smooth circular motions around the knee without pressing directly on sore bone.',
    image: IMAGES.kneeFocusLifestyle,
    styleVariant: 'full',
    alt: 'Person cupping their knee joint comfortably seated at home',
  },
  {
    id: 'feet-calves',
    area: 'Ankles, Feet & Calves',
    kicker: 'End-of-Day Rest',
    description:
      'Rub gently into ankles, heels, arches, and calf muscles before rest to leave heavy legs feeling refreshed, calm, and lightly scented.',
    tip: 'Wash hands thoroughly with soap after massaging ankles and feet.',
    image: IMAGES.ankleFootLifestyle,
    styleVariant: 'full',
    alt: 'Hands gently cradling and massaging an ankle and foot on soft carpet',
  },
];

export const KNEE_TIMELINE = [
  {
    step: '01',
    title: 'Cleanse & Dry Skin',
    detail: 'Ensure the skin around your knee is clean, dry, and free of sweat or lotions before opening the jar.',
  },
  {
    step: '02',
    title: 'Warm a Pea-Sized Portion',
    detail: 'Scoop a modest amount onto clean fingertips and soften it briefly between your hands for effortless glide.',
  },
  {
    step: '03',
    title: 'Gentle Circular Massage',
    detail: 'Glide in slow, unhurried circles around the sides, upper thigh attachment, and calf border for 1–2 minutes.',
  },
  {
    step: '04',
    title: 'Rest & Hand Hygiene',
    detail: 'Leave uncovered to breathe naturally—do not wrap tightly or apply heating pads. Wash hands thoroughly afterward.',
  },
];

export const BOTANICAL_INGREDIENTS: Array<{
  number: string;
  name: string;
  origin: string;
  role: string;
  description: string;
  highlights: string[];
  image: string;
  styleVariant: ImageStyleVariant;
  alt: string;
}> = [
  {
    number: '01',
    name: 'Menthol',
    origin: 'Crystalline Peppermint Extract',
    role: 'Immediate Cooling Sensation',
    description:
      'Naturally derived from peppermint botanicals, crystalline menthol activates skin cold-receptors on contact—creating a clean, brisk cooling wave that helps quiet everyday surface discomfort and leaves skin feeling refreshed.',
    highlights: ['Crisp, fast-acting cooling touch', 'Helps distract from minor localized tension', 'Clean peppermint aroma'],
    image: IMAGES.mentholMacro,
    styleVariant: 'full',
    alt: 'Translucent menthol crystals beside fresh peppermint leaves on travertine stone',
  },
  {
    number: '02',
    name: 'Camphor',
    origin: 'Traditional Aromatic Resin',
    role: 'Balanced Warming Depth',
    description:
      'Long valued in Japanese and Asian topical balms, camphor complements menthol’s initial chill with a gentle, comforting sense of warmth during massage—supporting relaxed skin feel without harsh chemical heat.',
    highlights: ['Pairs cooling menthol with soothing warmth', 'Encourages smooth massage glide', 'Traditional apothecary heritage'],
    image: IMAGES.camphorMacro,
    styleVariant: 'full',
    alt: 'Natural pale camphor resin crystals resting on Japanese cedar wood',
  },
  {
    number: '03',
    name: 'Eucalyptus Oil',
    origin: 'Steam-Distilled Leaf Essential Oil',
    role: 'Clarifying Herbal Finish',
    description:
      'Extracted from fresh eucalyptus foliage, this bright botanical oil adds restorative aromatic clarity while helping the balm absorb smoothly without leaving greasy residue on clothing or bedding.',
    highlights: ['Crisp, calming botanical scent', 'Lightweight non-sticky absorption', 'Supports soothing massage rituals'],
    image: IMAGES.eucalyptusMacro,
    styleVariant: 'full',
    alt: 'Silvery-green eucalyptus leaves beside amber essential oil dropper bottle',
  },
];

export const TRANSPARENCY_PANEL_DATA = {
  formulationSpecs: [
    { item: 'Active Aromatic Blend', detail: 'Menthol, Camphor & Eucalyptus Essential Oil' },
    { item: 'Base Carrier Texture', detail: 'Smooth botanical emollient gel matrix for controlled melt' },
    { item: 'Net Content', detail: '50g per jar (approx. 45–60 routine topical applications)' },
    { item: 'Color & Fragrance', detail: 'Natural amber tone; crisp herbal essential oil aroma' },
    { item: 'Usage Classification', detail: 'Cosmetic / topical comfort massage gel — external use only' },
  ],
  buyingChecklist: [
    'Verify the outer box & gold-cap jar seal upon parcel arrival.',
    'Confirm 50g net weight and legible batch / expiry markings on the jar.',
    'Pay only Rs. 1,000 per jar via Cash on Delivery (zero extra shipping fees).',
    'Perform a small inner-forearm patch test if you have sensitive skin.',
  ],
};

export const BENEFITS_VS_LIMITATIONS = {
  expect: [
    {
      title: 'Targeted Cooling Comfort',
      detail: 'Quickly delivers a clean cooling-then-gentle-warming sensation during massage.',
    },
    {
      title: 'Non-Greasy Everyday Absorption',
      detail: 'Melts cleanly into skin with light rubbing without staining cotton clothing.',
    },
    {
      title: 'Focused 50g Travel-Ready Jar',
      detail: 'Compact gold-capped jar fits easily on bedside tables, desks, or gym bags.',
    },
    {
      title: 'Transparent Cash on Delivery',
      detail: 'Inspect your sealed parcel at delivery across Pakistan with zero upfront card risk.',
    },
  ],
  limitations: [
    {
      title: 'Not a Medical Cure or Medicine',
      detail: 'Japanese Balm provides temporary topical comfort and does not treat underlying medical diseases, arthritis, or bone injuries.',
    },
    {
      title: 'External Unbroken Skin Only',
      detail: 'Never apply onto open cuts, wounds, rashes, irritated skin, or near eyes and mucous membranes.',
    },
    {
      title: 'Temporary Surface Relief',
      detail: 'Effects support daily relaxation and comfort for a few hours; persistent or severe pain requires a qualified doctor.',
    },
    {
      title: 'Avoid Heat Pads & Tight Bandages',
      detail: 'Covering treated areas tightly or adding electric heating pads can cause skin irritation.',
    },
  ],
};

export const BUYING_GUIDE_ROWS = [
  {
    feature: 'Key Botanicals',
    japaneseBalm: 'Menthol, Camphor & Eucalyptus Oil',
    genericBalm: 'Often synthetic fragrance or harsh methyl salicylate',
  },
  {
    feature: 'Skin Feel & Residue',
    japaneseBalm: 'Balanced smooth melt, non-greasy finish',
    genericBalm: 'Heavy wax layer that stains shirts and sheets',
  },
  {
    feature: 'Net Jar Size',
    japaneseBalm: 'Full 50g sealed jar',
    genericBalm: 'Small 10g–20g tins at similar cost',
  },
  {
    feature: 'Standard Price',
    japaneseBalm: 'Rs. 1,000 per 50g jar (Free COD)',
    genericBalm: 'Hidden delivery surcharges at checkout',
  },
  {
    feature: 'Pakistan Delivery & COD',
    japaneseBalm: 'Free Nationwide COD (3–4 working days)',
    genericBalm: 'Extra Rs. 200–350 courier charges',
  },
  {
    feature: 'Customer Support',
    japaneseBalm: 'Direct WhatsApp & phone support (0333 7237236)',
    genericBalm: 'Unresponsive automated forms',
  },
];

export const HOW_TO_USE_STEPS: Array<{
  step: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  styleVariant: ImageStyleVariant;
  alt: string;
}> = [
  {
    step: '01',
    title: 'Prepare',
    subtitle: 'Clean, dry skin',
    description:
      'Wash and pat dry the targeted area—such as shoulders, lower back, or knees. Ensure skin is unbroken and free of other creams or heating oils.',
    image: IMAGES.jarWoodShowcase,
    styleVariant: 'full',
    alt: 'Japanese Balm 50g gold-cap soothing massage gel jar ready for clean skin application',
  },
  {
    step: '02',
    title: 'Apply & Massage',
    subtitle: 'Circular fingertip glide',
    description:
      'Take a small pea-sized amount on clean fingertips. Gently massage into the area using calm circular strokes for 1–2 minutes until evenly absorbed.',
    image: IMAGES.kneeLifestyle,
    styleVariant: 'full',
    alt: 'Hands performing gentle circular massage onto skin',
  },
  {
    step: '03',
    title: 'Rest & Comfort',
    subtitle: 'Wash hands & unwind',
    description:
      'Allow the area to stay uncovered so the cooling botanical aroma settles naturally while you relax. Wash hands thoroughly with soap and water immediately after application.',
    image: IMAGES.calmRecoveryLifestyle,
    styleVariant: 'full',
    alt: 'Relaxed smiling woman resting comfortably at home after topical soothing massage',
  },
];

export const SAFETY_ROWS = [
  {
    level: 'critical',
    title: 'For External Use Only',
    detail: 'Do not ingest. Keep out of reach of children and pets at all times.',
  },
  {
    level: 'critical',
    title: 'Avoid Eyes & Sensitive Mucous Areas',
    detail: 'Keep away from eyes, nostrils, mouth, and intimate areas. Rinse immediately with cool water if accidental contact occurs.',
  },
  {
    level: 'warning',
    title: 'Never Apply on Broken or Irritated Skin',
    detail: 'Do not use over open cuts, scrapes, sunburns, rashes, or freshly shaved skin.',
  },
  {
    level: 'warning',
    title: 'Do Not Combine with Tight Wraps or Heat Pads',
    detail: 'Avoid tight bandages, hot water bottles, or electric heating pads over balm-treated skin to prevent burning or blistering.',
  },
  {
    level: 'info',
    title: 'Patch Test & Discontinue if Irritation Occurs',
    detail: 'If you experience excessive redness, itching, or discomfort, wash gently with mild soap and discontinue use.',
  },
  {
    level: 'info',
    title: 'Pregnancy, Nursing & Children Consultation',
    detail: 'Consult a qualified healthcare professional before use during pregnancy, breastfeeding, or for young children.',
  },
];

export const ORDERING_TIMELINE = [
  {
    step: '01',
    title: 'Click Order Now',
    detail: 'Proceed directly to japanesebalm.store or message our team on WhatsApp in one tap.',
  },
  {
    step: '02',
    title: 'Confirm Delivery Details',
    detail: 'Enter your name, mobile number, city, and address for Cash on Delivery dispatch.',
  },
  {
    step: '03',
    title: 'Free Dispatch Across Pakistan',
    detail: 'Your 50g jar is sealed, packed securely, and dispatched nationwide with zero delivery charges.',
  },
  {
    step: '04',
    title: 'Pay Cash on Delivery',
    detail: 'Receive your order at your doorstep within 3–4 working days and pay Rs. 1,000 per jar in cash.',
  },
];

export interface FaqItem {
  id: string;
  language: 'English' | 'Roman Urdu';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    language: 'English',
    question: 'What is Japanese Balm and what are its main ingredients?',
    answer:
      'Japanese Balm is a 50g external soothing massage gel formulated with crystalline menthol, natural camphor, and eucalyptus oil. It is crafted for calming topical massage on tired muscles, shoulders, neck, back, knees, and calves.',
  },
  {
    id: 'faq-2',
    language: 'English',
    question: 'What is the price of Japanese Balm and are there delivery charges?',
    answer:
      'Each sealed 50g jar is priced at Rs. 1,000. Nationwide delivery across Pakistan is 100% free via Cash on Delivery with zero hidden courier fees.',
  },
  {
    id: 'faq-3',
    language: 'English',
    question: 'How long does Cash on Delivery take across Pakistan?',
    answer:
      'Orders are typically delivered within 3 to 4 working days to major cities and towns across Pakistan. You pay in cash only when the sealed parcel arrives at your doorstep.',
  },
  {
    id: 'faq-4',
    language: 'English',
    question: 'Is Japanese Balm a medicine or painkiller?',
    answer:
      'No. Japanese Balm is a topical aromatic massage gel for everyday cooling and soothing comfort. It is not a medical cure or prescription medicine—please consult a doctor for severe, chronic, or injury-related pain.',
  },
  {
    id: 'faq-5',
    language: 'Roman Urdu',
    question: 'Japanese Balm kaise aur kitni baar lagana chahiye?',
    answer:
      'Saaf aur khushk jild par thori si miqdar (pea-sized) lagayen aur 1 se 2 minute tak halka circular massage karein. Rozana 2 se 3 baar sirf beroni istemal ke liye lagaya ja sakta hai, aur lagane ke baad haath saban se dho lein.',
  },
  {
    id: 'faq-6',
    language: 'Roman Urdu',
    question: 'Kya poore Pakistan mein delivery free hai aur payment kaise hogi?',
    answer:
      'Ji haan, poore Pakistan mein delivery bilkul free hai. Aapko pehle koi payment nahi karni—parcel 3 se 4 working days mein aapke ghar pohnchega aur aap Cash on Delivery (COD) ke zariye rider ko raqam ada karein ge.',
  },
  {
    id: 'faq-7',
    language: 'Roman Urdu',
    question: 'Kya yeh balm zakham ya kharab jild par laga sakte hain?',
    answer:
      'Nahi. Japanese Balm sirf saaf aur salim (unbroken) jild par lagayen. Kisi bhi zakham, kharash, aankhon ke qareeb, ya heating pad aur tight patti ke sath hargiz istemal na karein.',
  },
  {
    id: 'faq-8',
    language: 'English',
    question: 'How can I contact support or check my order?',
    answer:
      'You can reach our customer support team directly on WhatsApp or call 0333 7237236, or email support@japanesebalm.store. Sealed, unopened jars are covered by our 7-day support policy subject to standard terms.',
  },
];

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
