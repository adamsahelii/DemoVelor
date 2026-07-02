// ─────────────────────────────────────────────────────────────────────────
// BEAUTY VELOR — CENTRAL CONTENT & IMAGE CONFIG
// ─────────────────────────────────────────────────────────────────────────
// Every piece of copy, every link, and every image used on the homepage
// lives in this one file. Replace the placeholder image URLs (all served
// from picsum.photos as stable demo placeholders) with your own product
// photography, and edit any text fields below — the components will pick
// up your changes automatically.
//
// All product names, prices, and descriptions are PLACEHOLDER / DEMO DATA
// for layout purposes only — they are not real Beauty Velor products.
// ─────────────────────────────────────────────────────────────────────────

export const brand = {
  name: 'Beauty Velor',
  shortName: 'Velor',
  tagline: 'Your glow, carefully curated.',
  instagramHandle: '@beauty.velor',
};

// Replace with your real WhatsApp business number (international format, no + or spaces)
export const whatsappNumber = '9613000000';
export const whatsappLink = `https://wa.me/${whatsappNumber}`;

// ── Announcement bar ───────────────────────────────────────────────────
export const announcement =
  'Authentic skincare • Delivery across Lebanon • Need help? Chat with us on WhatsApp';

// ── Navigation ──────────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Shop', href: '#best-sellers' },
  { label: 'Skin Concerns', href: '#skin-concerns' },
  { label: 'Brands', href: '#brands' },
  { label: 'Build Your Routine', href: '#routine-quiz' },
  { label: 'About', href: '#trust' },
];

// ── Hero section ────────────────────────────────────────────────────────
export const hero = {
  eyebrow: 'Authentic K-Beauty, Curated for You',
  heading: 'Skincare that feels like a ritual.',
  text: 'Discover authentic Korean beauty, selected to bring out your healthiest-looking skin.',
  primaryCta: { label: 'Shop Best Sellers', href: '#best-sellers' },
  secondaryCta: { label: 'Find Your Routine', href: '#routine-quiz' },
  trustNote: '100% authentic • Delivery across Lebanon',
  // Replace with your own editorial lifestyle / skincare image
  image:
    'https://picsum.photos/seed/velor-hero/1800/2000',
};

// ── Category ribbon (looping marquee) ──────────────────────────────────
export const categoryRibbon = [
  'Cleansers',
  'Toners',
  'Serums',
  'Moisturizers',
  'Sunscreen',
  'Masks',
  'Lip Care',
  'Best Sellers',
];

// ── Shop by skin concern ────────────────────────────────────────────────
export const skinConcerns = [
  {
    id: 'acne',
    title: 'Acne & Breakouts',
    description: 'Calming, non-stripping formulas for clearer-looking skin.',
    image: 'https://picsum.photos/seed/velor-acne/900/1100',
  },
  {
    id: 'dryness',
    title: 'Dryness & Dehydration',
    description: 'Deep, lasting hydration for thirsty, tight-feeling skin.',
    image: 'https://picsum.photos/seed/velor-dryness/900/1100',
  },
  {
    id: 'dark-spots',
    title: 'Dark Spots & Uneven Tone',
    description: 'Brightening picks to even out and revive your complexion.',
    image: 'https://picsum.photos/seed/velor-darkspots/900/1100',
  },
  {
    id: 'sensitive',
    title: 'Sensitive Skin',
    description: 'Gentle, fragrance-conscious formulas for reactive skin.',
    image: 'https://picsum.photos/seed/velor-sensitive/900/1100',
  },
  {
    id: 'glass-skin',
    title: 'Glass Skin Glow',
    description: 'Layered hydration for that lit-from-within, dewy finish.',
    image: 'https://picsum.photos/seed/velor-glow/900/1100',
  },
  {
    id: 'fine-lines',
    title: 'Fine Lines & Texture',
    description: 'Smoothing, resurfacing formulas for visibly refined skin.',
    image: 'https://picsum.photos/seed/velor-finelines/900/1100',
  },
];

// ── Best sellers ("The Velor Edit") ────────────────────────────────────
// NOTE: product names, brands, prices, and benefits below are placeholder
// / demo content for layout purposes only — not real products or claims.
export const bestSellers = [
  {
    id: 'p1',
    brand: 'Anua',
    name: 'Heartleaf 77% Soothing Toner',
    benefit: 'Calms redness and balances skin in one gentle layer.',
    price: 24,
    badge: 'Best Seller',
    image: 'https://picsum.photos/seed/velor-product-1/700/900',
  },
  {
    id: 'p2',
    brand: 'COSRX',
    name: 'Advanced Snail Mucin Essence',
    benefit: 'Lightweight repair essence for a smoother, plumper feel.',
    price: 22,
    badge: 'Viral',
    image: 'https://picsum.photos/seed/velor-product-2/700/900',
  },
  {
    id: 'p3',
    brand: 'Beauty of Joseon',
    name: 'Relief Sun: Rice + Probiotics SPF50+',
    benefit: 'Featherlight daily SPF with a soft, dewy finish.',
    price: 19,
    badge: 'Best Seller',
    image: 'https://picsum.photos/seed/velor-product-3/700/900',
  },
  {
    id: 'p4',
    brand: 'SKIN1004',
    name: 'Centella Ampoule',
    benefit: 'Soothing, barrier-friendly ampoule for sensitive days.',
    price: 21,
    badge: 'Sensitive Skin',
    image: 'https://picsum.photos/seed/velor-product-4/700/900',
  },
  {
    id: 'p5',
    brand: 'Round Lab',
    name: 'Birch Juice Moisturizing Cream',
    benefit: 'Rich, fast-absorbing cream that locks in moisture.',
    price: 26,
    badge: 'New',
    image: 'https://picsum.photos/seed/velor-product-5/700/900',
  },
];

// ── Split campaign section ──────────────────────────────────────────────
export const splitCampaign = {
  heading: 'Your routine, made personal.',
  text:
    'Not sure where to start? Tell us your skin type and goals, and discover products that make sense for your skin.',
  cta: { label: 'Build My Routine', href: '#routine-quiz' },
  // Replace with your own lifestyle / skincare image
  image: 'https://picsum.photos/seed/velor-campaign/1200/1400',
};

// ── Routine quiz (lightweight, front-end only) ─────────────────────────
export const routineQuiz = {
  heading: 'Find your starting point.',
  text: 'Answer two quick questions and we will point you to the right first steps. This is a demo quiz — no data is saved.',
  skinTypes: ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'],
  goals: ['Hydration', 'Brightening', 'Acne Control', 'Anti-Aging', 'Soothing'],
};

// ── Routine steps ───────────────────────────────────────────────────────
export const routineSteps = [
  {
    number: '01',
    title: 'Cleanse',
    text: 'Remove impurities and SPF with a gentle, low-pH cleanser.',
    image: 'https://picsum.photos/seed/velor-step-cleanse/800/900',
  },
  {
    number: '02',
    title: 'Prep',
    text: 'Rebalance and soften skin with a hydrating toner.',
    image: 'https://picsum.photos/seed/velor-step-prep/800/900',
  },
  {
    number: '03',
    title: 'Treat',
    text: 'Target your concerns with a serum or ampoule.',
    image: 'https://picsum.photos/seed/velor-step-treat/800/900',
  },
  {
    number: '04',
    title: 'Moisturize',
    text: 'Seal everything in and reinforce your skin barrier.',
    image: 'https://picsum.photos/seed/velor-step-moisturize/800/900',
  },
  {
    number: '05',
    title: 'Protect',
    text: 'Finish every morning with broad-spectrum sunscreen.',
    image: 'https://picsum.photos/seed/velor-step-protect/800/900',
  },
];

// ── Trusted brands ──────────────────────────────────────────────────────
export const trustedBrands = [
  { id: 'anua', name: 'ANUA' },
  { id: 'cosrx', name: 'COSRX' },
  { id: 'medicube', name: 'Medicube' },
  { id: 'boj', name: 'Beauty of Joseon' },
  { id: 'skin1004', name: 'SKIN1004' },
  { id: 'roundlab', name: 'Round Lab' },
];

// ── Trust / reassurance section ─────────────────────────────────────────
export const trustFeatures = [
  {
    id: 'authentic',
    title: 'Authentic, always',
    text: 'Carefully sourced beauty products you can trust.',
  },
  {
    id: 'delivery',
    title: 'Delivered across Lebanon',
    text: 'Your skincare, packed with care and delivered to your door.',
  },
  {
    id: 'support',
    title: 'Real routine support',
    text: 'Need help choosing? Our team is here through WhatsApp.',
  },
  {
    id: 'curated',
    title: 'Curated, not crowded',
    text: 'Only products we believe deserve a place in your routine.',
  },
];

// ── Instagram-style gallery ──────────────────────────────────────────────
export const galleryImages = [
  { id: 'g1', image: 'https://picsum.photos/seed/velor-gallery-1/800/1000' },
  { id: 'g2', image: 'https://picsum.photos/seed/velor-gallery-2/800/800' },
  { id: 'g3', image: 'https://picsum.photos/seed/velor-gallery-3/800/1100' },
  { id: 'g4', image: 'https://picsum.photos/seed/velor-gallery-4/800/900' },
  { id: 'g5', image: 'https://picsum.photos/seed/velor-gallery-5/800/1000' },
  { id: 'g6', image: 'https://picsum.photos/seed/velor-gallery-6/800/800' },
  { id: 'g7', image: 'https://picsum.photos/seed/velor-gallery-7/800/1050' },
];

// ── Footer ───────────────────────────────────────────────────────────────
export const footer = {
  description:
    'Authentic Korean skincare and selected global beauty products, delivered across Lebanon.',
  shopLinks: [
    { label: 'Best Sellers', href: '#best-sellers' },
    { label: 'Skin Concerns', href: '#skin-concerns' },
    { label: 'Brands', href: '#brands' },
    { label: 'Build Your Routine', href: '#routine-quiz' },
  ],
  careLinks: [
    { label: 'Contact Us', href: whatsappLink },
    { label: 'Delivery Info', href: '#trust' },
    { label: 'FAQs', href: '#trust' },
    { label: 'About Beauty Velor', href: '#trust' },
  ],
  // Replace with your real social links
  social: {
    instagram: 'https://instagram.com/beauty.velor',
    tiktok: 'https://tiktok.com/@beauty.velor',
    whatsapp: whatsappLink,
  },
  copyright: `© ${new Date().getFullYear()} Beauty Velor. All rights reserved.`,
};
