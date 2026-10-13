import { CASE_STUDY_ASSETS } from './caseStudyStaticAssets';
const soulmateCoverImg = CASE_STUDY_ASSETS.soulmate.heroCover;
import furnicomCoverImg from '../assets/images/furnicom_multi_devices.jpg';
import folioCardCoverImg from '../assets/images/folio_card_cover_p.png';
import logoKarcadanImg from '../assets/images/logo_showcase_01_karcadan.jpg';
import logoNahoImg from '../assets/images/logo_showcase_02_naho.jpg';
import logoAcidaImg from '../assets/images/logo_showcase_03_acida.jpg';
import logoCiento6Img from '../assets/images/logo_showcase_04_ciento6.jpg';
import logoNexaImg from '../assets/images/logo_showcase_05_nexa.jpg';
import logoSolarisImg from '../assets/images/logo_showcase_06_solaris.jpg';
import logoZenithImg from '../assets/images/logo_showcase_07_zenith.jpg';
import logoAuroraImg from '../assets/images/logo_showcase_08_aurora.jpg';
import logoVortexImg from '../assets/images/logo_showcase_09_vortex.jpg';
import logoPulseImg from '../assets/images/logo_showcase_10_pulse.jpg';
import allLogosGlanceImg from '../assets/images/all_logos_at_a_glance_overview.jpg';

export interface LogoShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  category?: string;
  year?: string;
  legacyStorageId?: string;
}

export const ALL_LOGOS_SHOWCASE_BANNER: LogoShowcaseItem = {
  id: 'all_logos_glance',
  title: 'All Logos At A Glance',
  subtitle: 'Complete Visual Identity & Emblem Showcase',
  image: allLogosGlanceImg,
  category: 'Full Archive',
  year: '2026',
};

export const LOGO_SHOWCASE_ITEMS: LogoShowcaseItem[] = [
  {
    id: 'velora',
    legacyStorageId: 'karcadan',
    title: 'Velora',
    subtitle: 'Premium Clothing Brand',
    image: logoKarcadanImg,
    category: 'Apparel & Fashion',
    year: '2026',
  },
  {
    id: 'unity',
    legacyStorageId: 'naho',
    title: 'Unity',
    subtitle: 'Futuristic E-Bike',
    image: logoNahoImg,
    category: 'Electric Mobility',
    year: '2026',
  },
  {
    id: 'joggy',
    legacyStorageId: 'acida',
    title: 'Joggy',
    subtitle: 'Running & Jogging Shoes',
    image: logoAcidaImg,
    category: 'Performance Footwear',
    year: '2026',
  },
  {
    id: 'soulmate',
    legacyStorageId: 'ciento6',
    title: 'Soulmate',
    subtitle: 'Wedding House',
    image: logoCiento6Img,
    category: 'Bridal & Wedding',
    year: '2026',
  },
  {
    id: 'monara',
    legacyStorageId: 'nexa',
    title: 'Monara',
    subtitle: 'Premium Clothing',
    image: logoNexaImg,
    category: 'Luxury Fashion',
    year: '2026',
  },
  {
    id: 'mauka',
    legacyStorageId: 'solaris',
    title: 'Mauka',
    subtitle: 'Band Studio',
    image: logoSolarisImg,
    category: 'Music & Production',
    year: '2026',
  },
  {
    id: 'musiwave',
    legacyStorageId: 'zenith',
    title: 'Musiwave',
    subtitle: 'Music Band Studio',
    image: logoZenithImg,
    category: 'Audio & Music',
    year: '2026',
  },
  {
    id: 'miaw',
    legacyStorageId: 'aurora',
    title: 'Miaw',
    subtitle: 'Delicious Chocolate Brand',
    image: logoAuroraImg,
    category: 'Artisanal Confectionery',
    year: '2026',
  },
  {
    id: 'slowmotion',
    legacyStorageId: 'vortex',
    title: 'SlowMotion',
    subtitle: 'Cinematography & Film Production',
    image: logoVortexImg,
    category: 'Cinematic Videography',
    year: '2026',
  },
  {
    id: 'go-green',
    legacyStorageId: 'pulse',
    title: 'Go Green',
    subtitle: 'Green Nursery',
    image: logoPulseImg,
    category: 'Botanical & Plants',
    year: '2026',
  },
];

export interface WorkProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  secondaryCategory?: string;
  image: string;
  client?: string;
  year?: string;
  description: string;
  deliverables?: string[];
  colorPalette?: { name: string; hex: string }[];
  tags?: string[];
  liveUrl?: string;
  isSelfMadeLiveSite?: boolean;
}

export const WORK_PROJECTS: WorkProjectItem[] = [
  {
    id: 'velora-couture',
    title: 'Velora Couture',
    subtitle: 'Logo & Branding',
    category: 'ECOMMERCE',
    secondaryCategory: 'LOGO & BRANDING',
    image: CASE_STUDY_ASSETS.velora.heroCover,
    client: 'Velora Fashion Group',
    year: '2026',
    description: 'Haute luxury apparel house with golden-ratio gazelle monogram, tactile foil packaging, and multi-channel digital lookbook e-commerce platform.',
    deliverables: [
      'Master Vector Identity (.SVG, .AI, .EPS)',
      '4-Way Lockup Suite (Gold, White, Black, Icon)',
      '100+ Design System Tokens & Figma Components',
      'Luxury Foil Print Specs & Packaging Templates',
      'Digital E-Commerce Lookbook Design System',
      'Comprehensive Brand Manual',
    ],
    colorPalette: [
      { name: 'Obsidian Noir', hex: '#090909' },
      { name: 'Royal Champagne Gold', hex: '#D0AF60' },
      { name: 'Graphite Slate', hex: '#494444' },
      { name: 'Raw Silk Cream', hex: '#EFE4C1' },
      { name: 'Cashmere Whisper', hex: '#EDEDED' },
    ],
    tags: ['Ecommerce', 'Fashion', 'Luxury', 'Logo & Branding'],
  },
  {
    id: 'soulmate',
    title: 'Soulmate',
    subtitle: 'Logo & Branding',
    category: 'LOGO & BRANDING',
    secondaryCategory: 'WEDDING & EVENTS',
    image: soulmateCoverImg,
    client: 'Soulmate Wedding House',
    year: '2026',
    description: 'Bespoke luxury brand identity, romantic monogram emblem, and stationery architecture for Soulmate Wedding House. Celebrating timeless unity and architectural elegance.',
    deliverables: [
      'Master Vector Logo Suite & Intertwined Monogram',
      'Gold Foil Embossed Stationery & Invitation Suite',
      'Wedding House Exterior & Interior Spatial Signage',
      'Social & Editorial Wedding Presentation Kit',
      'Brand Identity Guidelines Manual',
    ],
    colorPalette: [
      { name: 'Bridal Warm Cream', hex: '#FAF7F2' },
      { name: 'Royal Rose Gold', hex: '#D4AF37' },
      { name: 'Champagne Blush', hex: '#F3E8E1' },
      { name: 'Tuscan Charcoal', hex: '#1C1917' },
      { name: 'Subtle Slate', hex: '#9CA3AF' },
    ],
    tags: ['Logo Design', 'Wedding House', 'Luxury Branding'],
  },
  {
    id: 'habib-folio',
    title: 'Habib.folio',
    subtitle: 'Portfolio Website Design',
    category: 'UI/UX DESIGN',
    secondaryCategory: 'WEBSITE DESIGN',
    image: folioCardCoverImg || 'https://res.cloudinary.com/ak702b4s/image/upload/v1791473781/folio_card_cover_p.png',
    client: 'Self-Commissioned / Habib Studio',
    year: '2026',
    liveUrl: '#',
    description: 'Our personal interactive portfolio website designed and built from scratch. Features high-contrast typography, inertial momentum scrolling, dual light/dark upward sweep view transitions, deep case study artboards, and full mobile-to-desktop responsive architecture.',
    deliverables: [
      'Full Responsive Web App Architecture (React 19 + TypeScript + Vite)',
      'High-Performance Smooth Inertial Momentum Physics Scrolling Engine',
      'Native Dual-Theme Upward Sweep View Transitions',
      'Interactive Case Study Modal Architecture & Artboards',
      'Curated High-Contrast Typography & 60-30-10 Color Tokens',
      'SEO Metadata, Social Cards & PWA Compliance',
    ],
    colorPalette: [
      { name: 'Tangerine Sunset', hex: '#FF4500' },
      { name: 'Obsidian Noir', hex: '#050505' },
      { name: 'Studio Pure White', hex: '#FFFFFF' },
      { name: 'Graphite Slate', hex: '#18181B' },
      { name: 'Platinum Border', hex: '#E4E4E7' },
    ],
    tags: ['Website Design', 'UI/UX Design', 'Portfolio', 'Interactive', 'Live Site'],
  },
  {
    id: 'furnicom',
    title: 'Furnicom',
    subtitle: 'Website Design & Building',
    category: 'ECOMMERCE',
    secondaryCategory: 'UI/UX DESIGN',
    image: 'https://res.cloudinary.com/ak702b4s/image/upload/v1791726349/furnicom.cover.p2.png',
    client: 'Furnicom Furniture Co.',
    year: '2026',
    liveUrl: 'https://furnicom-beryl.vercel.app/',
    description: 'Complete modern furniture e-commerce website design showcasing comfortable, elegant living collections, 15+ custom store sections, interactive 3D customizer, and an intentional spruce dark green design system.',
    deliverables: [
      'Full Website Design System',
      'Interactive Live Demo Storefront',
      'Desktop, Tablet & Mobile Responsive Layouts',
      'Curated Living Space Categories (5 Spaces)',
      'Product Card Component Architecture',
      'Design Thinking & Conversion Strategy',
    ],
    colorPalette: [
      { name: 'Spruce Dark Green', hex: '#0D3B36' },
      { name: 'Studio Porcelain', hex: '#F8F9FA' },
      { name: 'Obsidian Black', hex: '#1A1A1A' },
      { name: 'Warm Cream', hex: '#F5F1ED' },
    ],
    tags: ['Ecommerce', 'Website Design', 'UI/UX', 'Furniture', 'Live Site'],
  },
];

export const CATEGORY_PILLS = [
  { id: 'ALL', label: 'ALL', count: 4 },
  { id: 'WEBSITE DESIGN', label: 'WEBSITE DESIGN', count: 2 },
  { id: 'UI/UX DESIGN', label: 'UI/UX DESIGN', count: 2 },
  { id: 'ECOMMERCE', label: 'ECOMMERCE', count: 2 },
  { id: 'LOGO & BRANDING', label: 'LOGO & BRANDING', count: 2 },
];

export const MORE_CATEGORIES: { id: string; label: string; count: number }[] = [];
