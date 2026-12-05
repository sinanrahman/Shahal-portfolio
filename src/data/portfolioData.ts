export type WorkCategory =
  | 'All'
  | 'Brand & Product Visuals'
  | 'Culinary & Food Ads'
  | 'Editorial & Streetwear';

export interface PortfolioWork {
  id: string;
  index: string;
  filename: string;
  imagePath: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  visualFormat: string;
  summary: string;
  craftElements: string[];
  aspectHint: 'tall' | 'standard';
}

export interface SkillItem {
  id: string;
  title: string;
  shortTag: string;
  description: string;
  focusArea: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  subtitle?: string;
  role: string;
  duration: string;
  status: 'Active' | 'Completed';
  summary: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  period: string;
  status?: string;
}

/**
 * Dedicated replaceable portrait asset path.
 * Points to Shahal's portrait image in `public/assets/profile/`.
 */
export const PORTRAIT_ASSET_PATH = '/assets/profile/shahal-portrait.png';

export const PROFILE_INFO = {
  name: 'SHAHAL',
  roles: ['Digital Marketer.', 'Creative Thinker.', 'Visual Storyteller.'],
  tagline:
    'I combine creativity, marketing strategy and visual storytelling to create meaningful digital experiences.',
  location: 'Calicut, Kerala',
  availability: 'Available for Internships & Creative Projects',
  aboutParagraphs: [
    'Shahal A is an aspiring Digital Marketing Professional currently pursuing a Diploma in Digital Marketing at Finprov Learning.',
    'He has practical knowledge of SEO, WordPress web designing, Google Ads and videography. He is currently gaining hands-on experience through an internship at Finprov, Calicut.',
    'He also has one year of experience in sales and distribution, with an understanding of customer behaviour, retail markets and business operations.',
  ],
  contact: {
    phoneDisplay: '7356702124',
    phoneHref: 'tel:+917356702124',
    email: 'sonushahal6003@gmail.com',
    emailHref: 'mailto:sonushahal6003@gmail.com',
    portfolioUrl: 'https://shahal.online',
  },
};

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Brand & Product Visuals',
  'Culinary & Food Ads',
  'Editorial & Streetwear',
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'work-nescafe-latte',
    index: '01',
    filename: 'IMG_6585.JPG.jpeg',
    imagePath: '/assets/works/IMG_6585.JPG.jpeg',
    title: 'Nescafé Latte — Chilled Stone Podium',
    category: 'Brand & Product Visuals',
    visualFormat: 'Product Key Visual',
    summary:
      'Studio-lit beverage composition featuring condensation-textured metallic packaging atop a raw marble plinth surrounded by suspended roasted coffee beans and atmospheric steam.',
    craftElements: ['Product Compositing', 'Condensation & Lighting', 'Depth Motion'],
    aspectHint: 'standard',
  },
  {
    id: 'work-coca-cola-magic',
    index: '02',
    filename: 'IMG_6586.JPG.jpeg',
    imagePath: '/assets/works/IMG_6586.JPG.jpeg',
    title: 'Coca-Cola — Real Magic Splash Key Visual',
    category: 'Brand & Product Visuals',
    visualFormat: 'Campaign Poster',
    summary:
      'High-energy beverage poster pairing crisp crimson typography and lifestyle iconography with a frosted can bursting through translucent ice and liquid splash.',
    craftElements: ['Liquid & Ice Splash', 'Hierarchy Typography', 'Color Grading'],
    aspectHint: 'tall',
  },
  {
    id: 'work-nike-vintage-editorial',
    index: '03',
    filename: 'IMG_6576.JPG.jpeg',
    imagePath: '/assets/works/IMG_6576.JPG.jpeg',
    title: 'Nike — Push Beyond Limits Editorial',
    category: 'Editorial & Streetwear',
    visualFormat: 'Print & Social Editorial',
    summary:
      'Retro-textured storytelling layout combining analog desert car photography, bold serif display lettering, and clean justified editorial copy on tactile paper grain.',
    craftElements: ['Editorial Layout', 'Paper Grain Texture', 'Serif Typography'],
    aspectHint: 'tall',
  },
  {
    id: 'work-neapolitan-pizza',
    index: '04',
    filename: 'IMG_6580.JPG.jpeg',
    imagePath: '/assets/works/IMG_6580.JPG.jpeg',
    title: 'Artisan Neapolitan — Deconstructed Visual',
    category: 'Culinary & Food Ads',
    visualFormat: 'Exploded Ingredient Poster',
    summary:
      'Floating ingredient breakdown showcasing San Marzano tomato sauce, buffalo mozzarella, serrano ham, basil, olives, and extra virgin olive oil with clean editorial callouts.',
    craftElements: ['Multi-Layer Compositing', 'Callout Infographics', 'Dark Studio Lighting'],
    aspectHint: 'tall',
  },
  {
    id: 'work-nike-motion-macha',
    index: '05',
    filename: 'IMG_6577.JPG.jpeg',
    imagePath: '/assets/works/IMG_6577.JPG.jpeg',
    title: 'Nike — Motion Macha Geometric Poster',
    category: 'Editorial & Streetwear',
    visualFormat: 'Streetwear Campaign Visual',
    summary:
      'Dynamic red-and-sky-blue poster framing floating red-and-cream sneakers against oversized cropped typography and distressed canvas texture.',
    craftElements: ['Color Contrast', 'Cropped Display Type', 'Visual Framing'],
    aspectHint: 'standard',
  },
  {
    id: 'work-heineken-botanical',
    index: '06',
    filename: 'IMG_6587.JPG.jpeg',
    imagePath: '/assets/works/IMG_6587.JPG.jpeg',
    title: 'Heineken — Pure Malt Vertical Key Visual',
    category: 'Brand & Product Visuals',
    visualFormat: 'Beverage Key Visual',
    summary:
      'Minimalist emerald composition centering an angled chilled bottle over stacked vertical lettering, accented with soft-focus floating leaves and directional rim light.',
    craftElements: ['Depth-of-Field Blur', 'Vertical Type Stack', 'Rim Lighting'],
    aspectHint: 'standard',
  },
  {
    id: 'work-beijing-cuisine',
    index: '07',
    filename: 'IMG_6579.JPG.jpeg',
    imagePath: '/assets/works/IMG_6579.JPG.jpeg',
    title: 'Beijing — Authentic Chinese Cuisine',
    category: 'Culinary & Food Ads',
    visualFormat: 'Brand & Poster Design',
    summary:
      'Deep emerald culinary poster pairing red chopsticks lifting a steaming dumpling with floating chili flakes, bilingual typography, and balanced vertical metadata columns.',
    craftElements: ['Editorial Grid', 'Steam & Particle FX', 'Cultural Typography'],
    aspectHint: 'standard',
  },
  {
    id: 'work-strawberry-jam',
    index: '08',
    filename: 'IMG_6584.JPG.jpeg',
    imagePath: '/assets/works/IMG_6584.JPG.jpeg',
    title: 'Strawberry Jam — Pure Essence Product Ad',
    category: 'Brand & Product Visuals',
    visualFormat: 'Packaging & Product Visual',
    summary:
      'Rich burgundy studio visual featuring a suspended glass jar pouring glossy preserve over fresh strawberries, layered behind crisp outlined "JAM" background typography.',
    craftElements: ['Outlined Display Type', 'Liquid Drip Matte', 'Studio Product Glow'],
    aspectHint: 'tall',
  },
  {
    id: 'work-gourmet-burger-exploded',
    index: '09',
    filename: 'IMG_6583.JPG.jpeg',
    imagePath: '/assets/works/IMG_6583.JPG.jpeg',
    title: 'Gourmet Burger — Suspended Layers',
    category: 'Culinary & Food Ads',
    visualFormat: 'Zero-Gravity Food Visual',
    summary:
      'High-speed dark-backdrop food photography composite suspending sesame bun, melted cheddar, seared patty, red onion, crisp lettuce, and ripe tomatoes in mid-air motion.',
    craftElements: ['Zero-Gravity Composite', 'Specular Highlights', 'Atmospheric Smoke'],
    aspectHint: 'standard',
  },
  {
    id: 'work-where-is-my-mind',
    index: '10',
    filename: 'IMG_6578.JPG.jpeg',
    imagePath: '/assets/works/IMG_6578.JPG.jpeg',
    title: 'Where Is My Mind? — Scream Collage',
    category: 'Editorial & Streetwear',
    visualFormat: 'Experimental Typography Poster',
    summary:
      'Raw zine-inspired poster blending halftone monochrome eye cutouts, crimson-and-black jagged geometric shards, and tactile distressed print texture.',
    craftElements: ['Halftone Print Grit', 'Zine Collage', 'Expressive Type'],
    aspectHint: 'tall',
  },
  {
    id: 'work-hot-noodles-promo',
    index: '11',
    filename: 'IMG_6581.JPG.jpeg',
    imagePath: '/assets/works/IMG_6581.JPG.jpeg',
    title: 'Hot Noodles — Promotional Food Poster',
    category: 'Culinary & Food Ads',
    visualFormat: 'Social Promo Ad',
    summary:
      'Conversion-focused crimson food ad integrating bold stacked background typography, flying ramen ingredients, promotional badge callout, and clear order CTA.',
    craftElements: ['Promo Conversion Layout', 'Food Styling Composite', 'Pattern Backdrop'],
    aspectHint: 'tall',
  },
  {
    id: 'work-super-burger-split',
    index: '12',
    filename: 'IMG_6582.JPG.jpeg',
    imagePath: '/assets/works/IMG_6582.JPG.jpeg',
    title: 'Super Delicious Burger — Split Ad Layout',
    category: 'Culinary & Food Ads',
    visualFormat: 'Retail Offer Graphic',
    summary:
      'Split cream-and-crimson social advertisement balancing script-and-block display lettering, hand-drawn arrow callouts, and an appetizing hero burger focal point.',
    craftElements: ['Split-Tone Grid', 'Offer Callout Design', 'Script + Sans Pairing'],
    aspectHint: 'standard',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'seo',
    title: 'Search Engine Optimisation (SEO)',
    shortTag: '01 / ORGANIC',
    description:
      'Structuring content, on-page elements, and search intent signals to improve organic visibility and sustainable search rankings.',
    focusArea: 'On-Page & Search Intent',
  },
  {
    id: 'wordpress',
    title: 'WordPress Web Designing',
    shortTag: '02 / WEB BUILD',
    description:
      'Designing clean, responsive, conversion-ready WordPress websites tailored for brand clarity and intuitive user journeys.',
    focusArea: 'Responsive CMS & UI',
  },
  {
    id: 'google-ads',
    title: 'Google Ads',
    shortTag: '03 / PAID SEARCH',
    description:
      'Planning targeted search and display campaigns with structured ad groups, compelling ad copy, and clear audience alignment.',
    focusArea: 'Campaign Strategy & Copy',
  },
  {
    id: 'smm',
    title: 'Social Media Marketing',
    shortTag: '04 / SOCIAL',
    description:
      'Building consistent visual feeds, audience-first storytelling, and platform-native creative assets that drive brand recall.',
    focusArea: 'Channel Growth & Visuals',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    shortTag: '05 / CREATIVE',
    description:
      'Crafting high-impact poster visuals, product compositions, and brand narratives built to stop the scroll.',
    focusArea: 'Art Direction & Design',
  },
  {
    id: 'videography',
    title: 'Videography',
    shortTag: '06 / MOTION',
    description:
      'Capturing and framing visual stories through dynamic camera work, lighting awareness, and engaging short-form pacing.',
    focusArea: 'Visual Storytelling',
  },
  {
    id: 'keyword-research',
    title: 'Keyword Research',
    shortTag: '07 / INSIGHTS',
    description:
      'Identifying high-relevance search terms, customer phrasing, and competitive gaps to anchor content and ad strategies.',
    focusArea: 'Search & Market Discovery',
  },
  {
    id: 'website-optimisation',
    title: 'Website Optimisation',
    shortTag: '08 / PERFORMANCE',
    description:
      'Refining page structure, asset weight, layout clarity, and user flow to boost speed, engagement, and conversion readiness.',
    focusArea: 'Speed & UX Refinement',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-finprov',
    organization: 'FINPROV, CALICUT',
    role: 'Digital Marketing Intern',
    duration: 'Currently Pursuing Internship',
    status: 'Active',
    summary:
      'Gaining hands-on agency-style practical exposure across SEO, WordPress web designing, Google Ads, content creation, and visual campaign execution.',
    responsibilities: [
      'Hands-on practice in Search Engine Optimisation (SEO) and keyword research.',
      'Designing and refining responsive WordPress web layouts.',
      'Assisting with Google Ads campaign planning and creative asset preparation.',
      'Producing visual creatives and videography-backed digital content.',
    ],
  },
  {
    id: 'exp-adam-traders',
    organization: 'ADAM TRADERS',
    subtitle: 'Cadbury Distributor (Mondelez India)',
    role: 'Sales Cum Supply Officer & Godown Keeper',
    duration: 'Duration: 1 Year',
    status: 'Completed',
    summary:
      'Managed frontline retail distribution, customer relationships, and inventory operations for Mondelez India products across retail outlets.',
    responsibilities: [
      'Product sales and distribution.',
      'Retail outlet visits.',
      'Customer interactions.',
      'Order booking.',
      'Monthly sales targets.',
      'Stock management.',
      'Daily business operations.',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-diploma',
    qualification: 'Diploma in Digital Marketing',
    institution: 'Finprov Learning',
    period: 'Currently Pursuing',
    status: 'In Progress',
  },
  {
    id: 'edu-hss',
    qualification: 'Higher Secondary – Commerce',
    institution: 'PTM Higher Secondary School',
    period: '2023–2025',
  },
  {
    id: 'edu-sslc',
    qualification: 'Secondary School Education',
    institution: 'Subulussalam Higher Secondary School',
    period: '2022',
  },
];
