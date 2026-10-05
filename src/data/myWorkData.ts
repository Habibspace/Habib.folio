const soulmateCoverImg = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop';
import furnicomCoverImg from '../assets/images/furnicom_multi_devices_1790193962000.jpg';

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
}

export const WORK_PROJECTS: WorkProjectItem[] = [
  {
    id: 'velora-couture',
    title: 'Velora Couture',
    subtitle: 'Logo & Branding',
    category: 'ECOMMERCE',
    secondaryCategory: 'LOGO & BRANDING',
    image: 'https://res.cloudinary.com/ak702b4s/image/upload/v1788377287/Velora_cover_page.png',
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
    id: 'furnicom',
    title: 'Furnicom',
    subtitle: 'Website Design & Building',
    category: 'ECOMMERCE',
    secondaryCategory: 'UI/UX DESIGN',
    image: furnicomCoverImg,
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
  { id: 'ALL', label: 'ALL', count: 3 },
  { id: 'ECOMMERCE', label: 'ECOMMERCE', count: 2 },
  { id: 'LOGO & BRANDING', label: 'LOGO & BRANDING', count: 2 },
  { id: 'UI/UX DESIGN', label: 'UI/UX DESIGN', count: 1 },
];

export const MORE_CATEGORIES: { id: string; label: string; count: number }[] = [];
