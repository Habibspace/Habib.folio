export interface ColorToken {
  name: string;
  hex: string;
  rgb: string;
  pantone?: string;
  usage: string;
}

export interface TypographySpecimen {
  role: string;
  fontFamily: string;
  weight: string;
  sampleText: string;
  usage: string;
}

export interface BrandMockup {
  id: string;
  title: string;
  category: 'stationery' | 'signage' | 'packaging' | 'digital' | 'merchandise';
  image: string;
  caption: string;
}

export interface BrandIdentitySystem {
  id: string;
  name: string;
  client: string;
  year: string;
  industry: string;
  tagline: string;
  badge: string;
  summary: string;
  problem: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  gridSpecs: {
    ratio: string;
    constructionAngle: string;
    clearanceZone: string;
    concept: string;
  };
  symbolType: string;
  colors: ColorToken[];
  typography: TypographySpecimen[];
  mockups: BrandMockup[];
  deliverables: string[];
}

export const BRAND_IDENTITY_SYSTEMS: BrandIdentitySystem[] = [
  {
    id: 'velora-couture',
    name: 'VELORA',
    client: 'Velora Fashion Group',
    year: '2026',
    industry: 'Haute Couture & Luxury Apparel',
    tagline: 'Elevate Your Style with Timeless Grace and Minimalist Prestige',
    badge: 'Real Client Brand System',
    summary: 'A minimal and elegant symbol inspired by the form of a deer, representing grace, prestige, and the premium quality of the clothing. The structure subtly forms the letter "V", directly connecting the symbol to the first letter of the brand name and strengthening recognition as well.',
    problem: 'Velora required a distinctive brand identity and mark that could transition seamlessly across high-fashion e-commerce, physical garment hang tags, woven luxury labels, embossed shopping bags, and gold-foil stationery without losing geometric purity.',
    solution: 'Engineered a vector emblem uniting the graceful form of a deer silhouette with the letter "V". The upper elements evoke delicate leaf forms symbolizing growth and organic refinement, anchored by balanced proportions that command luxury prestige across both digital lookbooks and physical textiles.',
    impactMetrics: [
      { label: 'Brand Perceived Value Lift', value: '+64%' },
      { label: 'Lookbook E-Commerce CTR', value: '38.4%' },
      { label: 'Vector Trademark Precision', value: '100%' },
    ],
    gridSpecs: {
      ratio: '1.618 : 1 (Golden Section Harmony)',
      constructionAngle: '45°/60° Dual Leaf Tangents',
      clearanceZone: '2.0x Monogram Height Clearance',
      concept: 'Symmetrical gazelle & leaf arc converging into an architectural "V" monogram',
    },
    symbolType: 'Geometric Deer & "V" Monogram',
    colors: [
      {
        name: 'Obsidian Noir',
        hex: '#090909',
        rgb: '9, 9, 9',
        pantone: 'PMS Black 6 C',
        usage: 'Primary brand canvas, packaging background, and luxury label foundation',
      },
      {
        name: 'Royal Champagne Gold',
        hex: '#D0AF60',
        rgb: '208, 175, 96',
        pantone: 'Pantone 871 C Metallic',
        usage: 'Primary vector mark, gold hot-stamping, and luxury accents',
      },
      {
        name: 'Graphite Slate',
        hex: '#494444',
        rgb: '73, 68, 68',
        pantone: 'PMS Cool Gray 11 C',
        usage: 'Secondary typography, technical garment specs, and understated borders',
      },
      {
        name: 'Raw Silk Cream',
        hex: '#EFE4C1',
        rgb: '239, 228, 193',
        pantone: 'PMS 7527 C',
        usage: 'Eco-luxe paper shopping bags, soft contrast cards, and textile accents',
      },
      {
        name: 'Cashmere Whisper',
        hex: '#EDEDED',
        rgb: '237, 237, 237',
        pantone: 'PMS 663 C',
        usage: 'Clean editorial backgrounds, stitched hang tag cords, and high-contrast text',
      },
    ],
    typography: [
      {
        role: 'Primary Display Wordmark',
        fontFamily: 'Syne Display / Plus Jakarta Sans',
        weight: 'ExtraBold 800',
        sampleText: 'VELORA',
        usage: 'Logotypes, store facade signage, and e-commerce lookbook headlines',
      },
      {
        role: 'Brand Subtitle & Classification',
        fontFamily: 'Plus Jakarta Sans',
        weight: 'Medium 500 (Letter-spacing +300)',
        sampleText: 'PREMIUM CLOTHINGS • MODERN COUTURE',
        usage: 'Garment hang tags, packaging seals, and official certificates',
      },
      {
        role: 'Editorial & Storytelling',
        fontFamily: 'Plus Jakarta Sans / Cormorant',
        weight: 'Light 300 / Regular 400',
        sampleText: 'Elevate Your Style with timeless craftsmanship and modern silhouettes.',
        usage: 'Collection descriptions, lookbook narratives, and brand manifesto',
      },
    ],
    mockups: [
      {
        id: 'velora-lookbook-ui',
        title: 'Digital E-Commerce Lookbook UI',
        category: 'digital',
        image: 'https://res.cloudinary.com/ak702b4s/image/upload/v1788377287/Velora_cover_page.png',
        caption: 'Minimalist high-fashion digital storefront with editorial hero imagery, collection navigation, and champagne gold brand accents.',
      },
      {
        id: 'velora-business-cards',
        title: '600gsm Gold Foil Business Stationery',
        category: 'stationery',
        image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1200&auto=format&fit=crop',
        caption: 'Matte black double-thick cotton cardstock featuring precision beveled gold foil edges and embossed Velora monogram.',
      },
      {
        id: 'velora-shopping-bag',
        title: 'Eco-Luxe Paper Packaging & Shopping Bag',
        category: 'packaging',
        image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop',
        caption: 'Raw silk cream textured shopping bag with woven cotton rope handles and gold metallic hot-stamped branding.',
      },
      {
        id: 'velora-hang-tag',
        title: 'Garment Hang Tag & Embroidered Apparel',
        category: 'merchandise',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
        caption: 'Heavyweight graphite hang tag with blind debossed texture and minimal embroidered chest emblem on luxury black cotton tee.',
      },
    ],
    deliverables: [
      'Master Vector Identity (.SVG, .AI, .EPS)',
      '4-Way Lockup Suite (Gold, White, Black, Icon)',
      '100+ Design System Tokens & Figma Components',
      'Luxury Foil Print Specs & Packaging Templates',
      'Digital E-Commerce Lookbook Design System',
      'Comprehensive 80-Page Brand Manual',
    ],
  },
  {
    id: 'nexa-core-ai',
    name: 'Nexa Core AI',
    client: 'Nexa Systems Ltd.',
    year: '2025',
    industry: 'Artificial Intelligence & Neural Compute',
    tagline: 'Autonomous intelligence engineered with mathematical purity',
    badge: 'Flagship Brand System',
    summary: 'An advanced vector identity system for a deep-tech AI laboratory, constructed around precision hexagonal symmetry and optical dynamic energy flows.',
    problem: 'Nexa needed to transition from an experimental research lab into an enterprise AI leader. Their previous visual identity lacked authority and failed to communicate both mathematical precision and human scalability.',
    solution: 'We engineered an iconic vector monogram based on a 60° isometric construction matrix. The mark fuses three dynamic energy ribbons forming a continuous neural nucleus that scales seamlessly from a 16px favicon to a 10-meter architectural facade.',
    impactMetrics: [
      { label: 'Brand Recognition Lift', value: '+58%' },
      { label: 'Series A Capital Closed', value: '$18.5M' },
      { label: 'Design System Tokens', value: '140+' },
    ],
    gridSpecs: {
      ratio: '1.618 : 1 (Golden Section)',
      constructionAngle: '60° Isometric Vector Plane',
      clearanceZone: '1.5x Symbol Height (X-Radius)',
      concept: 'Isometric Tri-Fold Nucleus intersecting at unified golden coordinates',
    },
    symbolType: 'Hexagonal Kinetic Monogram',
    colors: [
      {
        name: 'Cyber Blaze Orange',
        hex: '#FF4500',
        rgb: '255, 69, 0',
        pantone: 'PMS 172 C',
        usage: 'Primary energetic accent, digital CTA triggers, and core nucleus focus',
      },
      {
        name: 'Obsidian Carbon',
        hex: '#0A0B0E',
        rgb: '10, 11, 14',
        pantone: 'PMS Black 6 C',
        usage: 'Dominant canvas backdrop, architectural materials, and dark mode UI',
      },
      {
        name: 'Studio Pure White',
        hex: '#FFFFFF',
        rgb: '255, 255, 255',
        pantone: 'Opaque White',
        usage: 'High-contrast typography, negative space, and laser-engraved stationery',
      },
      {
        name: 'Titanium Slate',
        hex: '#8E94A5',
        rgb: '142, 148, 165',
        pantone: 'PMS Cool Gray 7 C',
        usage: 'Secondary technical labels, wireframe grids, and subtext elements',
      },
    ],
    typography: [
      {
        role: 'Primary Display Wordmark',
        fontFamily: 'Plus Jakarta Sans / Syne Display',
        weight: 'ExtraBold 800',
        sampleText: 'NEXA CORE AI',
        usage: 'Headlines, logo lockups, billboard displays, and exhibition signage',
      },
      {
        role: 'Secondary Editorial & Headings',
        fontFamily: 'Inter / Plus Jakarta Sans',
        weight: 'SemiBold 600',
        sampleText: 'Autonomous Neural Infrastructure for Global Scale',
        usage: 'Section headers, case study abstracts, and pitch presentation slides',
      },
      {
        role: 'Technical Specs & Monospace System',
        fontFamily: 'JetBrains Mono / Fira Code',
        weight: 'Medium 500',
        sampleText: 'HEX: #FF4500 // MATRIX_GRID_v4.2',
        usage: 'Data readouts, code documentation, token keys, and specifications',
      },
    ],
    mockups: [
      {
        id: 'mockup-stationery',
        title: 'Tactile Executive Stationery Suite',
        category: 'stationery',
        image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1200&auto=format&fit=crop',
        caption: 'Letterpress 600gsm cotton business cards with blind debossed grid and cyber orange edge foil.',
      },
      {
        id: 'mockup-signage',
        title: 'Architectural Headquarters Signage',
        category: 'signage',
        image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186f5f7?q=80&w=1200&auto=format&fit=crop',
        caption: 'Precision CNC-machined matte black aluminum with back-lit warm halo illumination.',
      },
      {
        id: 'mockup-packaging',
        title: 'Developer Edition Hardware Box',
        category: 'packaging',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop',
        caption: 'Soft-touch matte black unboxing presentation with spot UV geometric grid overlays.',
      },
      {
        id: 'mockup-digital',
        title: 'iOS & macOS Super-App Icon Ecosystem',
        category: 'digital',
        image: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=1200&auto=format&fit=crop',
        caption: 'Ultra-high density vector squircle icon calibrated for retina displays and dark mode.',
      },
    ],
    deliverables: [
      'Master Vector Identity Kit (SVG, EPS, AI, PDF)',
      'Design Token Style Guide (Figma Variables & CSS/Tailwind Tokens)',
      '120-Page Comprehensive Brand Guidelines Manual',
      'Print CMYK & Spot Pantone Production Packages',
      'Digital Icon Suite (iOS, Android, PWA, Web Favicons)',
      '3D Animated Kinetic Logo Stinger (4K 60FPS Prores)',
    ],
  },
  {
    id: 'solaris-maison',
    name: 'Solaris Maison',
    client: 'Solaris Luxury Group Geneva',
    year: '2024',
    industry: 'Haute Horlogerie & Architectural Luxury',
    tagline: 'Timeless horological precision meeting avant-garde European minimalism',
    badge: 'Luxury Heritage Identity',
    summary: 'A bespoke visual identity and hallmark system crafted for a Swiss boutique watchmaker, featuring radial solar geometry and refined editorial Didone typography.',
    problem: 'Solaris Maison sought an identity that honoured centuries of Swiss watchmaking heritage while standing apart in modern digital luxury markets with confident, minimalist poise.',
    solution: 'We developed an optical radial emblem representing the sun’s equinox and balance wheel escapement. The symmetry is calibrated using 1.618 golden circles, paired with a custom bespoke high-contrast serif typeface.',
    impactMetrics: [
      { label: 'Direct Flagship Sales', value: '+42%' },
      { label: 'Press Editorial Features', value: '35+' },
      { label: 'Avg Order Value Growth', value: '+28%' },
    ],
    gridSpecs: {
      ratio: '1.618 (Golden Spiral Alignment)',
      constructionAngle: '12-Ray Radial Division',
      clearanceZone: '2.0x Radius Clearance Area',
      concept: 'Circular escapement gear balance with celestial solar flare geometry',
    },
    symbolType: 'Geometric Radial Solar Hallmark',
    colors: [
      {
        name: 'Solar Champagne Gold',
        hex: '#D4AF37',
        rgb: '212, 175, 55',
        pantone: 'PMS 871 C (Metallic)',
        usage: 'Foil stamping, watch dial signatures, and premium hallmark accents',
      },
      {
        name: 'Midnight Velvet Charcoal',
        hex: '#141416',
        rgb: '20, 20, 22',
        pantone: 'PMS Neutral Black C',
        usage: 'Packaging base, editorial spreads, and flagship boutique walls',
      },
      {
        name: 'Warm Alabaster Bone',
        hex: '#F9F8F5',
        rgb: '249, 248, 245',
        pantone: 'PMS 7527 C',
        usage: 'Handmade cotton archival paper, certificate of authenticity',
      },
      {
        name: 'Aged Bronze',
        hex: '#8C7853',
        rgb: '140, 120, 83',
        pantone: 'PMS 876 C',
        usage: 'Sub-tier badges, stitching threads, and warranty engraving cards',
      },
    ],
    typography: [
      {
        role: 'Master Luxury Serif Wordmark',
        fontFamily: 'Playfair Display / Bodoni Moda',
        weight: 'Bold 700 / Italic',
        sampleText: 'SOLARIS MAISON GENÈVE',
        usage: 'Brand logotype, boutique front facade, and timepiece casebacks',
      },
      {
        role: 'Secondary Editorial Typography',
        fontFamily: 'Cormorant Garamond / Outfit',
        weight: 'Medium 500',
        sampleText: 'The Art of Mechanical Transcendence Since 1892',
        usage: 'Collector lookbooks, horology journals, and brand manifestos',
      },
      {
        role: 'Technical Movement Index',
        fontFamily: 'Plus Jakarta Sans',
        weight: 'Regular 400 (Tracked 0.25em)',
        sampleText: 'CALIBRE 01-TOURBILLON // SWISS CHRONOMETER',
        usage: 'Dial typography, watch certificates, and warranty serial numbers',
      },
    ],
    mockups: [
      {
        id: 'solaris-box',
        title: 'Velvet-Lined Timepiece Presentation Box',
        category: 'packaging',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
        caption: 'Handcrafted walnut wooden case with brushed champagne gold inlay and laser-engraved crest.',
      },
      {
        id: 'solaris-print',
        title: 'Hardcover Haute Horlogerie Catalog',
        category: 'stationery',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop',
        caption: 'Cloth-bound exhibition volume with hot foil gilded page edges and custom typography.',
      },
      {
        id: 'solaris-boutique',
        title: 'Geneva Flagship Boutique Storefront',
        category: 'signage',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
        caption: 'Solid bronze dimensional lettering set into polished honed limestone architecture.',
      },
      {
        id: 'solaris-digital',
        title: 'Digital VIP Concierge & Warranty Pass',
        category: 'digital',
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1200&auto=format&fit=crop',
        caption: 'Cryptographic NFC digital passport with golden micro-interactions and dark luxury aesthetic.',
      },
    ],
    deliverables: [
      'Master High-Jewellery Hallmark Vector Files',
      'Watch Dial Micro-Vector Typography Set',
      'Hardbound Archival Brand Guidelines Volume (Print & PDF)',
      'Custom Foil & Die-Cut Packaging Blueprints',
      'Boutique Architectural Signage Specifications',
      'Digital NFT / NFC Certificate Visual Templates',
    ],
  },
  {
    id: 'volt-pulse-ev',
    name: 'Volt Pulse Mobility',
    client: 'Volt Pulse Energy Inc.',
    year: '2025',
    industry: 'Next-Gen Clean Tech & EV Charging Infrastructure',
    tagline: 'Electrifying the arteries of global autonomous transportation',
    badge: 'Clean-Tech & Mobility System',
    summary: 'A high-impact kinetic mobility brand crafted for an ultra-fast global EV charging network, designed with aerodynamic curvature and dynamic electric vibrancy.',
    problem: 'Volt Pulse faced stiff competition in the charging infrastructure space. Their existing brand looked like an ordinary utility company and did not inspire consumer trust or excitement.',
    solution: 'We engineered a dynamic ‘V’ and infinity-flux icon that suggests both rapid velocity and infinite sustainable power. The hyper-lime and electric cyan color tokens deliver instant visual prominence on highways and digital maps.',
    impactMetrics: [
      { label: 'Highway Station Visits', value: '+65%' },
      { label: 'Mobile App Store Rating', value: '4.9 ★' },
      { label: 'Network Grid Footprint', value: '1,400+ Hubs' },
    ],
    gridSpecs: {
      ratio: 'Continuous Curvature (G2 Continuity)',
      constructionAngle: '45° Dynamic Forward Velocity Vector',
      clearanceZone: '1.2x Symbol Width',
      concept: 'Infinity loop interwoven with high-voltage directional spark',
    },
    symbolType: 'Kinetic Continuous Curvature Ribbon',
    colors: [
      {
        name: 'Hyper Velocity Lime',
        hex: '#10B981',
        rgb: '16, 185, 129',
        pantone: 'PMS 802 C (Neon)',
        usage: 'Station canopy halos, charging status indicators, and prime actions',
      },
      {
        name: 'Electric Cyan Pulse',
        hex: '#06B6D4',
        rgb: '6, 182, 212',
        pantone: 'PMS 3115 C',
        usage: 'Energy transfer animations, mobile UI accents, and sub-systems',
      },
      {
        name: 'Deep Titanium Black',
        hex: '#090D14',
        rgb: '9, 13, 20',
        pantone: 'PMS Black 7 C',
        usage: 'Charging station hardware chassis, vehicle fleet wraps, and canvas',
      },
      {
        name: 'Pure Cloud Silver',
        hex: '#F1F5F9',
        rgb: '241, 245, 249',
        pantone: 'PMS Cool Gray 1 C',
        usage: 'Clear high-speed highway signage lettering and daytime screens',
      },
    ],
    typography: [
      {
        role: 'Dynamic Kinetic Wordmark',
        fontFamily: 'Plus Jakarta Sans',
        weight: 'Heavy 900 (Italicized 8°)',
        sampleText: 'VOLT PULSE MOBILITY',
        usage: 'Vehicle liveries, supercharger towers, and promotional media',
      },
      {
        role: 'Legible Highway & UI Typography',
        fontFamily: 'Inter / Plus Jakarta Sans',
        weight: 'Bold 700',
        sampleText: '350kW Ultra-Fast Autonomous Charging Hub',
        usage: 'Hardware touchscreen kiosks, station wayfinding, and app UI',
      },
      {
        role: 'Real-Time Telemetry Monospace',
        fontFamily: 'JetBrains Mono',
        weight: 'SemiBold 600',
        sampleText: '800V DC // 18 MIN TO 80% SOC',
        usage: 'Charging speed meters, vehicle telemetry, and billing screens',
      },
    ],
    mockups: [
      {
        id: 'volt-charger',
        title: '350kW Supercharger Station Kiosk',
        category: 'signage',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop',
        caption: 'Integrated hardware column with dynamic LED charging rings and hyper-legible wayfinding.',
      },
      {
        id: 'volt-fleet',
        title: 'Mobile Fleet Service Livery',
        category: 'merchandise',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop',
        caption: 'Full aerodynamic vehicle wrap featuring reflective lime gradient chevron graphics.',
      },
      {
        id: 'volt-app',
        title: 'Driver Companion App & RFID Keycard',
        category: 'digital',
        image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?q=80&w=1200&auto=format&fit=crop',
        caption: 'Matte composite NFC tap-to-charge card paired with real-time iOS Lock Screen live activity.',
      },
      {
        id: 'volt-apparel',
        title: 'Technician Performance Apparel Kit',
        category: 'merchandise',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
        caption: 'Weatherproof technical jacket with high-visibility reflective transfers and silicone chest badge.',
      },
    ],
    deliverables: [
      'Comprehensive Kinetic Master Vector Suite',
      'Industrial Hardware Decal & Screen Printing Specs',
      'EV Fleet Livery Application Manual',
      'Digital Wayfinding & Iconography System',
      'Mobile iOS/Android Design System Tokens',
      'Environmental Highway Signage Legibility Guidelines',
    ],
  },
];
