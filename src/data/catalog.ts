import { AppRoute, Product, ProductCategory } from '../types';

export const STUDIO_IMAGES = {
  necklaceGold: '/src/assets/images/alba_necklace_gold_1796760042894.jpg',
  braceletCuff: '/src/assets/images/alba_bracelet_cuff_1796760042789.jpg',
  earringsHoops: '/src/assets/images/alba_accessory_earrings_hoops_1796762689433.jpg',
  bagTote: '/src/assets/images/alba_bag_tote_1796760043395.jpg',
  bagCrossbody: '/src/assets/images/alba_bag_crossbody_1796760044043.jpg',
  bagShoulder: '/src/assets/images/alba_bag_shoulder_bucket_1796762689863.jpg',
  perfumeReady: '/src/assets/images/alba_perfume_ready_1796760043879.jpg',
  perfumeCustom: '/src/assets/images/alba_perfume_custom_1796760043912.jpg',
  perfumeElixir: '/src/assets/images/alba_perfume_elixir_amber_1796762690928.jpg',
  giftboxMain: '/src/assets/images/alba_category_giftbox_1796762689479.jpg',
  giftboxBagSet: '/src/assets/images/alba_giftbox_bag_set_1796762689963.jpg',
} as const;

export const STUDIO_PRESET_OPTIONS = [
  { label: 'Gold Pendant & Chain', url: STUDIO_IMAGES.necklaceGold },
  { label: 'Brushed Cuff & Signet', url: STUDIO_IMAGES.braceletCuff },
  { label: 'Sculpted Hoops & Layered Chain', url: STUDIO_IMAGES.earringsHoops },
  { label: 'Sand Calfskin Tote', url: STUDIO_IMAGES.bagTote },
  { label: 'Espresso Leather Crossbody', url: STUDIO_IMAGES.bagCrossbody },
  { label: 'Caramel Bucket Shoulder Bag', url: STUDIO_IMAGES.bagShoulder },
  { label: 'Crystal Perfume Flacon', url: STUDIO_IMAGES.perfumeReady },
  { label: 'Amber Apothecary Blend', url: STUDIO_IMAGES.perfumeCustom },
  { label: 'Faceted Ambre d’Or Flacon', url: STUDIO_IMAGES.perfumeElixir },
  { label: 'Luxury Perfume & Necklace Gift Box', url: STUDIO_IMAGES.giftboxMain },
  { label: 'Luxury Bag & Scent Gift Box', url: STUDIO_IMAGES.giftboxBagSet },
];

export interface CategoryShowcaseItem {
  category: ProductCategory;
  route: Exclude<AppRoute, '/'>;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imagePosition?: string;
}

export const CATEGORY_SHOWCASE: CategoryShowcaseItem[] = [
  {
    category: 'Accessories',
    route: '/accessories',
    title: 'Accessories',
    subtitle: '18k Vermeil & Sterling Silver',
    description:
      'Sculptural necklaces, satin-brushed cuffs, signet rings, and fine everyday hoops crafted in lasting precious finishes.',
    image: STUDIO_IMAGES.necklaceGold,
    imagePosition: '50% 45%',
  },
  {
    category: 'Perfumes',
    route: '/perfumes',
    title: 'Perfumes',
    subtitle: 'Ready-to-Wear & Custom Blends',
    description:
      'House-bottled crystal editions alongside bespoke Cairo scent-lab compounds tailored in 50ml and 100ml concentrations.',
    image: STUDIO_IMAGES.perfumeElixir,
    imagePosition: '50% 45%',
  },
  {
    category: 'Bags',
    route: '/bags',
    title: 'Bags',
    subtitle: 'Architectural Italian Calfskin',
    description:
      'Structured totes, envelope crossbodies, bucket silhouettes, and convertible evening clutches with brushed brass clasps.',
    image: STUDIO_IMAGES.bagShoulder,
    imagePosition: '50% 50%',
  },
  {
    category: 'Gift Boxes',
    route: '/gift-boxes',
    title: 'Gift Boxes',
    subtitle: 'Curated Silk-Ribbon Sets',
    description:
      'Thoughtfully paired fragrance, jewelry, and leather keepsakes presented in linen-lined rigid boxes with bespoke wax-sealed cards.',
    image: STUDIO_IMAGES.giftboxMain,
    imagePosition: '50% 50%',
  },
];

export const FREE_SHIPPING_THRESHOLD_EGP = 3500;

export const EGYPTIAN_GOVERNORATES: Array<{
  name: string;
  shippingEgp: number;
  eta: string;
}> = [
  { name: 'Cairo', shippingEgp: 110, eta: '1–2 business days' },
  { name: 'Giza', shippingEgp: 110, eta: '1–2 business days' },
  { name: 'Alexandria', shippingEgp: 135, eta: '2–3 business days' },
  { name: 'New Cairo / Fifth Settlement', shippingEgp: 110, eta: '1–2 business days' },
  { name: '6th of October / Sheikh Zayed', shippingEgp: 110, eta: '1–2 business days' },
  { name: 'Qalyubia', shippingEgp: 130, eta: '2–3 business days' },
  { name: 'Dakahlia', shippingEgp: 145, eta: '2–4 business days' },
  { name: 'Sharqia', shippingEgp: 145, eta: '2–4 business days' },
  { name: 'Gharbia', shippingEgp: 145, eta: '2–4 business days' },
  { name: 'Monufia', shippingEgp: 145, eta: '2–4 business days' },
  { name: 'Beheira', shippingEgp: 145, eta: '2–4 business days' },
  { name: 'Kafr El Sheikh', shippingEgp: 150, eta: '3–4 business days' },
  { name: 'Damietta', shippingEgp: 150, eta: '3–4 business days' },
  { name: 'Port Said', shippingEgp: 145, eta: '2–3 business days' },
  { name: 'Ismailia', shippingEgp: 145, eta: '2–3 business days' },
  { name: 'Suez', shippingEgp: 145, eta: '2–3 business days' },
  { name: 'Fayoum', shippingEgp: 150, eta: '3–4 business days' },
  { name: 'Beni Suef', shippingEgp: 155, eta: '3–4 business days' },
  { name: 'Minya', shippingEgp: 165, eta: '3–5 business days' },
  { name: 'Assiut', shippingEgp: 170, eta: '3–5 business days' },
  { name: 'Sohag', shippingEgp: 175, eta: '4–5 business days' },
  { name: 'Qena', shippingEgp: 180, eta: '4–5 business days' },
  { name: 'Luxor', shippingEgp: 185, eta: '4–6 business days' },
  { name: 'Aswan', shippingEgp: 190, eta: '4–6 business days' },
  { name: 'Red Sea (Hurghada / El Gouna)', shippingEgp: 180, eta: '3–5 business days' },
  { name: 'Matrouh (North Coast)', shippingEgp: 180, eta: '3–5 business days' },
  { name: 'South Sinai (Sharm El Sheikh)', shippingEgp: 190, eta: '4–5 business days' },
];

export const INITIAL_PRODUCTS: Product[] = [
  // ================= ACCESSORIES (9) =================
  {
    id: 'alba-acc-lumiere-necklace',
    title: 'Lumière Sculpted Pendant Necklace',
    category: 'Accessories',
    subcategory: 'Necklaces',
    priceEgp: 2450,
    description:
      'Hand-finished organic molten medallion suspended on a fine cable chain. Designed to catch soft daylight along the collarbone.',
    materialOrCraft: '18k Vermeil over 925 Sterling Silver · 45cm',
    image: STUDIO_IMAGES.necklaceGold,
    imagePosition: '50% 35%',
    hoverPosition: '50% 55%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['42cm', '45cm', '50cm'],
  },
  {
    id: 'alba-acc-solis-cuff',
    title: 'Solis Brushed Open Cuff',
    category: 'Accessories',
    subcategory: 'Bracelets',
    priceEgp: 2150,
    description:
      'Architectural open cuff featuring a satin-brushed exterior and softly bevelled inner edge for effortless all-day comfort.',
    materialOrCraft: 'Satin-Brushed 18k Gold Plate · Hypoallergenic Core',
    image: STUDIO_IMAGES.braceletCuff,
    imagePosition: '32% 52%',
    hoverPosition: '42% 48%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['Small (15cm)', 'Medium (16.5cm)', 'Large (18cm)'],
  },
  {
    id: 'alba-acc-aurelia-signet',
    title: 'Aurelia Cushion Signet Ring',
    category: 'Accessories',
    subcategory: 'Rings',
    priceEgp: 1750,
    description:
      'Balanced cushion-face signet ring with a muted satin sheen, crafted to wear solo on the pinky or stacked on the index finger.',
    materialOrCraft: 'Solid 925 Silver with 2.5-Micron Gold Vermeil',
    image: STUDIO_IMAGES.braceletCuff,
    imagePosition: '82% 58%',
    imageScale: 1.35,
    hoverPosition: '78% 55%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['50', '52', '54', '56', '58'],
  },
  {
    id: 'alba-acc-celine-hoops',
    title: 'Celina Satin Wave Hoops',
    category: 'Accessories',
    subcategory: 'Earrings',
    priceEgp: 1950,
    description:
      'Hollow-form sculpted hoops with a soft fluid twist and secure click-latch closure, featherlight for morning-to-midnight wear.',
    materialOrCraft: '18k Champagne Gold Vermeil · Tarnish-Resistant',
    image: STUDIO_IMAGES.earringsHoops,
    imagePosition: '52% 42%',
    hoverPosition: '48% 50%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['22mm', '28mm'],
  },
  {
    id: 'alba-acc-layered-snake-chain',
    title: 'Amira Layered Herringbone Chain',
    category: 'Accessories',
    subcategory: 'Necklaces',
    priceEgp: 2650,
    description:
      'Triple-strand delicate curb and cable chains joined at an adjustable extender clasp for an effortless layered neckline.',
    materialOrCraft: '2.5-Micron 18k Gold over 925 Sterling Silver',
    image: STUDIO_IMAGES.earringsHoops,
    imagePosition: '62% 72%',
    imageScale: 1.2,
    hoverPosition: '55% 65%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['40cm + 5cm', '45cm + 5cm'],
  },
  {
    id: 'alba-acc-twist-solitaire-ring',
    title: 'Nile Twist Stone Band',
    category: 'Accessories',
    subcategory: 'Rings',
    priceEgp: 1620,
    description:
      'Fine sculpted rope-twist band set with a flush-mounted white topaz spark—crafted for delicate solo wear or stacking.',
    materialOrCraft: '18k Vermeil · Natural White Topaz Accent',
    image: STUDIO_IMAGES.necklaceGold,
    imagePosition: '56% 78%',
    imageScale: 1.45,
    hoverPosition: '55% 74%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['50', '52', '54', '56'],
  },
  {
    id: 'alba-acc-marquise-tennis-bracelet',
    title: 'Verona Fine Chain Bracelet',
    category: 'Accessories',
    subcategory: 'Bracelets',
    priceEgp: 1480,
    description:
      'Silk-smooth fine interlocking links with a custom lobster clasp and subtle Alba tag charm, built to resist water and daily wear.',
    materialOrCraft: 'Waterproof 18k PVD Gold over Surgical Steel',
    image: STUDIO_IMAGES.earringsHoops,
    imagePosition: '46% 78%',
    imageScale: 1.25,
    hoverPosition: '58% 72%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['16cm', '17.5cm', '19cm'],
  },
  {
    id: 'alba-acc-cleo-bar-earrings',
    title: 'Cleo Minimalist Arc Drops',
    category: 'Accessories',
    subcategory: 'Earrings',
    priceEgp: 1690,
    description:
      'Tapered gold ear cuffs and open-arc drops sculpted to frame the jawline with an understated brushed-satin glow.',
    materialOrCraft: 'Hypoallergenic 925 Silver Posts · 18k Vermeil',
    image: STUDIO_IMAGES.earringsHoops,
    imagePosition: '42% 38%',
    imageScale: 1.28,
    hoverPosition: '54% 46%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['One Size'],
  },
  {
    id: 'alba-acc-seraphina-locket',
    title: 'Seraphina Fine Satellite Chain',
    category: 'Accessories',
    subcategory: 'Necklaces',
    priceEgp: 1890,
    description:
      'Ultra-fine beaded satellite chain resting softly against the skin, perfect alongside the Lumière pendant or worn bare.',
    materialOrCraft: 'Solid 925 Sterling Silver · 18k Gold Finish',
    image: STUDIO_IMAGES.necklaceGold,
    imagePosition: '74% 58%',
    imageScale: 1.3,
    hoverPosition: '62% 50%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['40cm', '45cm'],
  },

  // ================= PERFUMES (9: 4 Ready-to-Wear + 5 Custom Blend) =================
  {
    id: 'alba-perf-eau-de-lumiere',
    title: 'Eau de Lumière — Signature Edition',
    category: 'Perfumes',
    subcategory: 'Ready-to-Wear',
    perfumeType: 'ready',
    priceEgp: 3650,
    description:
      'Our house signature bottled in heavy architectural crystal. Sun-warmed Calabrian bergamot settles into white iris and golden cashmere wood.',
    materialOrCraft: 'Ready-to-Wear House Formulation · 22% Parfum Oil',
    image: STUDIO_IMAGES.perfumeReady,
    imagePosition: '50% 50%',
    hoverPosition: '50% 42%',
    scentNotes: {
      top: 'Calabrian Bergamot, White Pear, Pink Pepper',
      heart: 'Florentine Iris, Orange Blossom, Jasmine',
      base: 'Cashmere Wood, White Amber, Clean Musk',
    },
  },
  {
    id: 'alba-perf-ambre-dor-ready',
    title: 'Ambre d’Or — Faceted Reserve',
    category: 'Perfumes',
    subcategory: 'Ready-to-Wear',
    perfumeType: 'ready',
    priceEgp: 3950,
    description:
      'Radiant golden labdanum and roasted tonka bean tempered with crisp mandarin peel inside a multi-faceted crystal flacon.',
    materialOrCraft: 'Ready-to-Wear Reserve · 24% Extrait Concentration',
    image: STUDIO_IMAGES.perfumeElixir,
    imagePosition: '50% 50%',
    hoverPosition: '50% 38%',
    scentNotes: {
      top: 'Blood Mandarin, Nutmeg, Cardamom',
      heart: 'Golden Labdanum, Turkish Rose, Cinnamon Bark',
      base: 'Roasted Tonka, Benzoin Tears, Warm Ambergris',
    },
  },
  {
    id: 'alba-perf-celeste-ready',
    title: 'Céleste — White Tea & Cashmere',
    category: 'Perfumes',
    subcategory: 'Ready-to-Wear',
    perfumeType: 'ready',
    priceEgp: 3350,
    description:
      'Crisp silver-needle white tea steeped with sheer cardamom and sunlit linen musk in our signature architectural crystal flacon.',
    materialOrCraft: 'Ready-to-Wear House Formulation · 20% Parfum Oil',
    image: STUDIO_IMAGES.perfumeReady,
    imagePosition: '46% 36%',
    imageScale: 1.18,
    hoverPosition: '54% 48%',
    scentNotes: {
      top: 'White Tea Leaf, Green Cardamom, Lemon Zest',
      heart: 'Mimosa Blossom, Jasmine Sambac, Soft Iris',
      base: 'Cashmere Musk, Blonde Cedar, Ambroxan',
    },
  },
  {
    id: 'alba-perf-soleil-neroli-ready',
    title: 'Soleil de Neroli — Daylight Edition',
    category: 'Perfumes',
    subcategory: 'Ready-to-Wear',
    perfumeType: 'ready',
    priceEgp: 3450,
    description:
      'Sun-drenched Tunisian orange blossom and golden honeyed fig lingering on warm travertine warmth—luminous and crisp.',
    materialOrCraft: 'Ready-to-Wear House Formulation · 20% Parfum Oil',
    image: STUDIO_IMAGES.perfumeElixir,
    imagePosition: '48% 58%',
    imageScale: 1.16,
    hoverPosition: '50% 42%',
    scentNotes: {
      top: 'Petitgrain, Bitter Orange, Green Fig',
      heart: 'Tunisian Neroli, White Tuberose, Honey',
      base: 'Vetiver Root, White Musk, Cedarwood',
    },
  },
  {
    id: 'alba-perf-oud-amber-custom',
    title: 'Atelier N° 07 — Smoked Oud & Amber',
    category: 'Perfumes',
    subcategory: 'Custom Blend',
    perfumeType: 'custom',
    priceEgp: 1850,
    description:
      'Compounded fresh to order in our Cairo scent lab. Rich aged agarwood wrapped in Damascus rose and resinous labdanum, tailored to your chosen concentration.',
    materialOrCraft: 'Inspired Bespoke Compound · Hand-Poured in Amber Glass',
    image: STUDIO_IMAGES.perfumeCustom,
    imagePosition: '50% 50%',
    hoverPosition: '55% 58%',
    scentNotes: {
      top: 'Saffron Thread, Cardamom, Bitter Bergamot',
      heart: 'Damascus Rose, Smoked Oud, Incense',
      base: 'Golden Amber, Benzoin, Madagascar Vanilla',
    },
    inspiredProfiles: [
      'Smoked Oud & Damascus Rose',
      'Velvet Amber & Warm Vanilla',
      'Saffron Leather & Sandalwood',
    ],
  },
  {
    id: 'alba-perf-neroli-musk-custom',
    title: 'Atelier N° 12 — Velvet Rose & White Musk',
    category: 'Perfumes',
    subcategory: 'Custom Blend',
    perfumeType: 'custom',
    priceEgp: 1650,
    description:
      'A luminous second-skin custom blend balancing crisp neroli petals with powdery musk and warm cedarwood. Select your bottle volume and oil strength.',
    materialOrCraft: 'Inspired Bespoke Compound · Small-Batch Maceration',
    image: STUDIO_IMAGES.perfumeCustom,
    imagePosition: '36% 62%',
    imageScale: 1.18,
    hoverPosition: '46% 54%',
    scentNotes: {
      top: 'Tunisian Neroli, Mandarin Zest, Aldehydes',
      heart: 'Centifolia Rose, Peony, Orris Butter',
      base: 'Skin Musk, Atlas Cedar, Tonka Bean',
    },
    inspiredProfiles: [
      'Velvet Rose & White Musk',
      'Neroli Linen & Cedarwood',
      'Fig Leaf & Cashmere Tea',
    ],
  },
  {
    id: 'alba-perf-saffron-leather-custom',
    title: 'Atelier N° 15 — Saffron & Suede Leather',
    category: 'Perfumes',
    subcategory: 'Custom Blend',
    perfumeType: 'custom',
    priceEgp: 1950,
    description:
      'Inspired niche blend marrying red saffron threads with supple suede, black raspberry, and smoky olibanum incense.',
    materialOrCraft: 'Inspired Bespoke Compound · 12-Week Macerated Base',
    image: STUDIO_IMAGES.perfumeCustom,
    imagePosition: '58% 48%',
    imageScale: 1.15,
    hoverPosition: '50% 55%',
    scentNotes: {
      top: 'Red Saffron, Thyme, Black Raspberry',
      heart: 'Olibanum, Night-Blooming Jasmine, Suede',
      base: 'Black Leather, Amberwood, Patchouli',
    },
    inspiredProfiles: [
      'Saffron Suede & Olibanum',
      'Spiced Amber & Smoked Birch',
      'Dark Plum & Cashmere Leather',
    ],
  },
  {
    id: 'alba-perf-vanilla-bourbon-custom',
    title: 'Atelier N° 19 — Vanilla Bourbon & Sandalwood',
    category: 'Perfumes',
    subcategory: 'Custom Blend',
    perfumeType: 'custom',
    priceEgp: 1750,
    description:
      'Warm roasted vanilla pods and creamy Mysore sandalwood layered over toasted pistachio and salted caramel amber.',
    materialOrCraft: 'Inspired Bespoke Compound · Hand-Poured in Amber Glass',
    image: STUDIO_IMAGES.perfumeElixir,
    imagePosition: '54% 48%',
    imageScale: 1.22,
    hoverPosition: '48% 42%',
    scentNotes: {
      top: 'Roasted Almond, Pink Pepper, Pear Blossom',
      heart: 'Bourbon Vanilla, Heliotrope, Rum Accord',
      base: 'Mysore Sandalwood, Salted Amber, White Musk',
    },
    inspiredProfiles: [
      'Vanilla Bourbon & Sandalwood',
      'Toasted Pistachio & Jasmine',
      'Warm Amber & Spiced Orchid',
    ],
  },
  {
    id: 'alba-perf-fig-cedar-custom',
    title: 'Atelier N° 24 — Mediterranean Fig & Cedar',
    category: 'Perfumes',
    subcategory: 'Custom Blend',
    perfumeType: 'custom',
    priceEgp: 1690,
    description:
      'Crisp crushed fig leaves, green coconut water, and sun-bleached Atlas cedarwood blended to order in EDP or high-oil Extrait.',
    materialOrCraft: 'Inspired Bespoke Compound · Small-Batch Maceration',
    image: STUDIO_IMAGES.perfumeReady,
    imagePosition: '52% 52%',
    imageScale: 1.2,
    hoverPosition: '46% 44%',
    scentNotes: {
      top: 'Crushed Fig Leaf, Green Bergamot, Cypress',
      heart: 'Ripe Black Fig, Coconut Milk, Iris Root',
      base: 'Atlas Cedarwood, Vetiver, Clean Skin Musk',
    },
    inspiredProfiles: [
      'Mediterranean Fig & Cedar',
      'Crushed Bergamot & Vetiver',
      'White Linen & Citrus Neroli',
    ],
  },

  // ================= BAGS (8) =================
  {
    id: 'alba-bag-paloma-tote',
    title: 'Paloma Architectural Tote',
    category: 'Bags',
    subcategory: 'Tote Bags',
    priceEgp: 6800,
    description:
      'Structured day-to-evening silhouette in supple pebbled calfskin with a recessed brushed brass turn-lock and suede-lined interior.',
    materialOrCraft: 'Full-Grain Italian Calfskin · Micro-Suede Lining',
    dimensions: '34cm W × 26cm H × 13cm D',
    image: STUDIO_IMAGES.bagTote,
    imagePosition: '50% 50%',
    hoverPosition: '50% 38%',
    colors: [
      { name: 'Warm Sand', hex: '#CBB99F' },
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Alabaster Cream', hex: '#EAE3D5' },
      { name: 'Charcoal Noir', hex: '#1C1917' },
    ],
  },
  {
    id: 'alba-bag-noemi-bucket',
    title: 'Noémi Ring Bucket Shoulder Bag',
    category: 'Bags',
    subcategory: 'Shoulder Bags',
    priceEgp: 5950,
    description:
      'Clean sculpted bucket bag secured with a brushed champagne-gold ring clasp and wide ergonomic shoulder strap.',
    materialOrCraft: 'Smooth Box Calfskin · Brushed Brass Ring Hardware',
    dimensions: '23cm W × 24cm H × 14cm D',
    image: STUDIO_IMAGES.bagShoulder,
    imagePosition: '50% 50%',
    hoverPosition: '50% 42%',
    colors: [
      { name: 'Caramel Taupe', hex: '#9E7856' },
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Warm Sand', hex: '#CBB99F' },
    ],
  },
  {
    id: 'alba-bag-sienna-crossbody',
    title: 'Sienna Flap Crossbody',
    category: 'Bags',
    subcategory: 'Crossbody',
    priceEgp: 5400,
    description:
      'Clean envelope proportions crafted in smooth vegetable-tanned leather with an adjustable strap and signature Alba push-clasp.',
    materialOrCraft: 'Smooth Box Calfskin · Brushed Brass Hardware',
    dimensions: '24cm W × 16cm H × 7cm D',
    image: STUDIO_IMAGES.bagCrossbody,
    imagePosition: '48% 55%',
    hoverPosition: '50% 62%',
    colors: [
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Warm Sand', hex: '#CBB99F' },
      { name: 'Muted Olive', hex: '#63614E' },
    ],
  },
  {
    id: 'alba-bag-vesper-clutch',
    title: 'Vesper Evening Clutch',
    category: 'Bags',
    subcategory: 'Clutches',
    priceEgp: 4350,
    description:
      'Convertible evening clutch featuring a detachable concealed strap, hand-painted edges, and dual internal card compartments.',
    materialOrCraft: 'Supple Nappa Leather · Solid Brass Clasp',
    dimensions: '23cm W × 13cm H × 5cm D',
    image: STUDIO_IMAGES.bagCrossbody,
    imagePosition: '52% 48%',
    imageScale: 1.24,
    hoverPosition: '48% 52%',
    colors: [
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Champagne Taupe', hex: '#B49F86' },
      { name: 'Charcoal Noir', hex: '#1C1917' },
    ],
  },
  {
    id: 'alba-bag-athena-work-tote',
    title: 'Athena East-West Day Tote',
    category: 'Bags',
    subcategory: 'Tote Bags',
    priceEgp: 7250,
    description:
      'Generously proportioned laptop-ready tote featuring elongated shoulder straps, internal zipped divider, and protective brass feet.',
    materialOrCraft: 'Pebbled Full-Grain Leather · Cotton Twill Interior',
    dimensions: '38cm W × 28cm H × 15cm D',
    image: STUDIO_IMAGES.bagTote,
    imagePosition: '48% 58%',
    imageScale: 1.18,
    hoverPosition: '52% 44%',
    colors: [
      { name: 'Warm Sand', hex: '#CBB99F' },
      { name: 'Charcoal Noir', hex: '#1C1917' },
      { name: 'Caramel Taupe', hex: '#9E7856' },
    ],
  },
  {
    id: 'alba-bag-milan-hobo',
    title: 'Lina Soft Crescent Shoulder Bag',
    category: 'Bags',
    subcategory: 'Shoulder Bags',
    priceEgp: 5650,
    description:
      'Architectural under-arm shoulder bag with tonal topstitching and sculpted metallic hardware that softens subtly with wear.',
    materialOrCraft: 'Vegetable-Tanned Calfskin · Suede-Lined Flap',
    dimensions: '26cm W × 19cm H × 9cm D',
    image: STUDIO_IMAGES.bagShoulder,
    imagePosition: '54% 46%',
    imageScale: 1.22,
    hoverPosition: '46% 52%',
    colors: [
      { name: 'Caramel Taupe', hex: '#9E7856' },
      { name: 'Alabaster Cream', hex: '#EAE3D5' },
      { name: 'Deep Espresso', hex: '#3B2B23' },
    ],
  },
  {
    id: 'alba-bag-solstice-crossbody',
    title: 'Solstice Mini Top-Handle Crossbody',
    category: 'Bags',
    subcategory: 'Crossbody',
    priceEgp: 4950,
    description:
      'Compact architectural box silhouette with rolled top handle and detachable chain-and-leather strap.',
    materialOrCraft: 'Structured Saddle Calfskin · Champagne Gold Clasp',
    dimensions: '20cm W × 14cm H × 8cm D',
    image: STUDIO_IMAGES.giftboxBagSet,
    imagePosition: '32% 52%',
    imageScale: 1.45,
    hoverPosition: '36% 48%',
    colors: [
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Warm Sand', hex: '#CBB99F' },
      { name: 'Charcoal Noir', hex: '#1C1917' },
    ],
  },
  {
    id: 'alba-bag-serene-envelope-clutch',
    title: 'Serene Satin-Edge Fold Clutch',
    category: 'Bags',
    subcategory: 'Clutches',
    priceEgp: 4100,
    description:
      'Razor-thin folded clutch tailored for evening occasions, secured by concealed magnetic snaps and lined in champagne suede.',
    materialOrCraft: 'Fine Box Leather · Hand-Burnished Edges',
    dimensions: '25cm W × 14cm H × 3.5cm D',
    image: STUDIO_IMAGES.bagCrossbody,
    imagePosition: '42% 48%',
    imageScale: 1.32,
    hoverPosition: '50% 56%',
    colors: [
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Alabaster Cream', hex: '#EAE3D5' },
    ],
  },

  // ================= GIFT BOXES (8) =================
  {
    id: 'alba-gift-perfume-necklace-set',
    title: 'Perfume + Necklace Gift Set',
    category: 'Gift Boxes',
    subcategory: 'Perfume + Jewelry',
    priceEgp: 5450,
    description:
      'Our most sought-after presentation coffret pairing a 50ml Ambre d’Or Eau de Parfum flacon with our Lumière 18k gold pendant necklace, tied in champagne satin ribbon.',
    materialOrCraft: 'Linen-Lined Rigid Box · Satin Ribbon & Wax-Sealed Card',
    image: STUDIO_IMAGES.giftboxMain,
    imagePosition: '50% 50%',
    hoverPosition: '56% 54%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    bundleIncludes: [
      '50ml House Eau de Parfum Flacon',
      'Lumière Sculpted Pendant Necklace (18k Vermeil)',
      'Linen-Lined Rigid Keepsake Box + Satin Ribbon',
      'Complimentary Handwritten Wax-Sealed Card',
    ],
  },
  {
    id: 'alba-gift-luxury-bag-scent-box',
    title: 'Luxury Bag & Scent Box',
    category: 'Gift Boxes',
    subcategory: 'Bag + Scent',
    priceEgp: 8200,
    description:
      'An unforgettable unboxing ritual uniting the Solstice Mini Espresso Handbag with a full-size 100ml bespoke perfume and embossed stationery.',
    materialOrCraft: 'Artisanal Presentation Chest · Calfskin & Fine Fragrance',
    image: STUDIO_IMAGES.giftboxBagSet,
    imagePosition: '50% 50%',
    hoverPosition: '46% 56%',
    colors: [
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Warm Sand', hex: '#CBB99F' },
    ],
    bundleIncludes: [
      'Solstice Mini Calfskin Top-Handle Bag',
      '100ml House Signature Eau de Parfum',
      'Embossed Cream Greeting Card with Gold Wax Seal',
      'Signature Rigid Collector Box',
    ],
  },
  {
    id: 'alba-gift-oud-signet-box',
    title: 'Smoked Oud & Signet Ring Coffret',
    category: 'Gift Boxes',
    subcategory: 'Perfume + Jewelry',
    priceEgp: 3650,
    description:
      'A refined pairing of our Atelier N° 07 Smoked Oud & Amber custom blend with the Aurelia Cushion Signet Ring in a padded velvet tray.',
    materialOrCraft: 'Custom Blend 50ml Extrait + 925 Gold Vermeil Ring',
    image: STUDIO_IMAGES.giftboxMain,
    imagePosition: '60% 55%',
    imageScale: 1.2,
    hoverPosition: '50% 50%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    sizes: ['52', '54', '56', '58'],
    bundleIncludes: [
      'Atelier N° 07 Smoked Oud & Amber (50ml Extrait)',
      'Aurelia Cushion Signet Ring',
      'Alba Satin-Ribbon Gift Box & Custom Card',
    ],
  },
  {
    id: 'alba-gift-hoops-elixir-set',
    title: 'Satin Hoops & Eau de Lumière Set',
    category: 'Gift Boxes',
    subcategory: 'Perfume + Jewelry',
    priceEgp: 5150,
    description:
      'Sunlight in a box: pairs our featherlight Celina Satin Wave Hoops with Eau de Lumière 50ml and a cream linen travel pouch.',
    materialOrCraft: 'Crystal Eau de Parfum + 18k Vermeil Hoops',
    image: STUDIO_IMAGES.giftboxMain,
    imagePosition: '42% 46%',
    imageScale: 1.15,
    hoverPosition: '54% 52%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    bundleIncludes: [
      'Eau de Lumière Signature Edition (50ml)',
      'Celina Satin Wave Hoops',
      'Cream Linen Travel Jewelry Pouch + Gift Card',
    ],
  },
  {
    id: 'alba-gift-clutch-extrait-box',
    title: 'Evening Clutch & Extrait Gift Box',
    category: 'Gift Boxes',
    subcategory: 'Bag + Scent',
    priceEgp: 6250,
    description:
      'Curated for milestone evenings—combines our Vesper Evening Clutch with a high-intensity 50ml Extrait custom blend.',
    materialOrCraft: 'Nappa Leather Clutch + 35% Pure Oil Extrait',
    image: STUDIO_IMAGES.giftboxBagSet,
    imagePosition: '42% 52%',
    imageScale: 1.18,
    hoverPosition: '52% 50%',
    colors: [
      { name: 'Deep Espresso', hex: '#3B2B23' },
      { name: 'Charcoal Noir', hex: '#1C1917' },
    ],
    bundleIncludes: [
      'Vesper Convertible Nappa Clutch',
      'Custom Blend 50ml Extrait de Parfum',
      'Ribbon-Tied Collector Box & Personalized Note',
    ],
  },
  {
    id: 'alba-gift-vermeil-trio-coffret',
    title: 'The Everyday Vermeil Trio Box',
    category: 'Gift Boxes',
    subcategory: 'Signature Coffrets',
    priceEgp: 5600,
    description:
      'Three foundational jewelry icons—Lumière Pendant, Solis Cuff, and Nile Twist Ring—presented together in a multi-slot suede jewelry box.',
    materialOrCraft: '18k Vermeil 3-Piece Suite · Suede Travel Case',
    image: STUDIO_IMAGES.necklaceGold,
    imagePosition: '50% 48%',
    imageScale: 1.08,
    hoverPosition: '50% 60%',
    finishes: ['Champagne Gold', 'Brushed Silver'],
    bundleIncludes: [
      'Lumière Sculpted Pendant Necklace',
      'Solis Brushed Open Cuff',
      'Nile Twist Stone Band Ring',
      'Custom Keepsake Box & Personalized Card',
    ],
  },
  {
    id: 'alba-gift-atelier-scent-duo',
    title: 'His & Hers Signature Scent Duo',
    category: 'Gift Boxes',
    subcategory: 'Signature Coffrets',
    priceEgp: 4950,
    description:
      'Two 50ml scents side by side: pair crisp Eau de Lumière with warm Smoked Oud & Amber inside an engraved cream presentation box.',
    materialOrCraft: 'Dual 50ml Flacons · Ready-to-Wear + Custom Blend',
    image: STUDIO_IMAGES.perfumeCustom,
    imagePosition: '50% 50%',
    imageScale: 1.08,
    hoverPosition: '46% 44%',
    bundleIncludes: [
      'Eau de Lumière (50ml Crystal Flacon)',
      'Atelier N° 07 Smoked Oud & Amber (50ml Amber Flacon)',
      'Two Scent Blotters + Handwritten Gift Note',
    ],
  },
  {
    id: 'alba-gift-grand-bridal-trousseau',
    title: 'The Grand Atelier Trousseau Box',
    category: 'Gift Boxes',
    subcategory: 'Bag + Scent',
    priceEgp: 9850,
    description:
      'Our pinnacle celebration box combining the Paloma Architectural Tote, 100ml Ambre d’Or Reserve, and the Lumière Gold Necklace.',
    materialOrCraft: 'Full-Size Tote + 100ml Reserve + 18k Gold Necklace',
    image: STUDIO_IMAGES.giftboxBagSet,
    imagePosition: '52% 48%',
    imageScale: 1.05,
    hoverPosition: '44% 52%',
    colors: [
      { name: 'Warm Sand', hex: '#CBB99F' },
      { name: 'Deep Espresso', hex: '#3B2B23' },
    ],
    bundleIncludes: [
      'Paloma Architectural Calfskin Tote',
      'Ambre d’Or Faceted Reserve (100ml)',
      'Lumière Sculpted Pendant Necklace',
      'Grand Silk-Ribbon Presentation Chest + Custom Card',
    ],
  },
];

export function calculateProductPrice(
  product: Product,
  perfumeSize?: '50ml' | '100ml',
  concentration?: 'Eau de Parfum' | 'Extrait de Parfum'
): number {
  let price = product.priceEgp;
  if (product.category === 'Perfumes') {
    if (perfumeSize === '100ml') {
      price = Math.round(price * 1.55);
    }
    if (product.perfumeType === 'custom' && concentration === 'Extrait de Parfum') {
      price = Math.round(price * 1.3);
    }
  }
  return price;
}

export function formatEgp(amount: number): string {
  return `${amount.toLocaleString('en-US')} EGP`;
}

export function categoryToRoute(category: ProductCategory): Exclude<AppRoute, '/'> {
  switch (category) {
    case 'Accessories':
      return '/accessories';
    case 'Perfumes':
      return '/perfumes';
    case 'Bags':
      return '/bags';
    case 'Gift Boxes':
      return '/gift-boxes';
  }
}

export function routeToCategory(route: AppRoute): ProductCategory | null {
  switch (route) {
    case '/accessories':
      return 'Accessories';
    case '/perfumes':
      return 'Perfumes';
    case '/bags':
      return 'Bags';
    case '/gift-boxes':
      return 'Gift Boxes';
    default:
      return null;
  }
}
