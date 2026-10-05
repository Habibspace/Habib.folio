import { Project, Service, Testimonial, Award, Experience } from '../types';
import regeneratedFoodWebImg from '../assets/images/regenerated_image_1788261947358.png';
import regeneratedMoodboardImg from '../assets/images/regenerated_image_1788280709229.png';
import regeneratedHeroImg from '../assets/images/regenerated_image_1788281572849.png';
const soulmateImg = 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop';
const soulmateCoverImg = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop';
import furnicomHeroUi from '../assets/images/furnicom_hero_ui_1789935571737.jpg';
import furnicomMultiDevices from '../assets/images/furnicom_multi_devices_1790193962000.jpg';
import furnicomMobileScreens from '../assets/images/furnicom_mobile_screens_1790190229356.jpg';

export const HERO_DATA = {
  tagline: "UI/UX & Product Design",
  title: "PORTFOLIO",
  signature: "Habib.",
  role: "Senior Product & UI/UX Designer",
  bio: "Specializing in high-converting web applications, intuitive mobile ecosystems, and monolithic brand design systems.",
  location: "Global / Remote",
  availability: "Accepting select product design commissions for 2026",
  email: "shabib240240@gmail.com",
};

export const PROJECTS: Project[] = [
  {
    id: 'furnicom',
    title: 'Furnicom',
    subtitle: 'Website Design & Building',
    category: 'UI/UX Design',
    client: 'Furnicom Furniture Co.',
    year: '2026',
    liveUrl: 'https://furnicom-beryl.vercel.app/',
    image: furnicomMultiDevices,
    gallery: [
      furnicomMultiDevices,
      furnicomHeroUi,
      furnicomMobileScreens,
    ],
    caseStudyMedia: {
      heroImage: furnicomHeroUi,
      moodboardImage: furnicomMultiDevices,
      lookbookImage: furnicomMultiDevices,
      digitalWebImage: furnicomHeroUi,
      mobileImage: furnicomMobileScreens,
    },
    description: 'A comprehensive modern furniture e-commerce website design showcasing comfortable, elegant living collections, 15+ custom store sections, interactive 3D customizer, and an intentional spruce dark green design system.',
    challenge: 'Furnicom needed to establish an architectural, calming online furniture shopping experience without aggressive discount popups or chaotic visual noise, giving bespoke pieces the breathing room of an art gallery.',
    solution: 'Designed an e-commerce platform with a grounded Scandinavian color palette (Spruce Dark Green #0D3B36, Studio Porcelain #F8F9FA), curated room-based category discovery, and an integrated interactive live storefront demo.',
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
    typography: ['Geometric Grotesque Bold (Display & Headings)', 'Inter/Geist Body Regular (16px)'],
    featured: true,
  },
  {
    id: 'soulmate',
    title: 'Soulmate',
    subtitle: 'Logo & Branding',
    category: 'Logo & Branding',
    client: 'Soulmate Wedding House',
    year: '2026',
    image: soulmateCoverImg,
    gallery: [
      soulmateCoverImg,
      soulmateImg,
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
    ],
    description: 'The Soulmate logo identity is an elegant, romantic emblem crafted for a luxury wedding house and destination bridal estate. Inspired by intertwined timeless rings, architectural archways, and graceful cursive flourishes, it embodies enduring love, heartfelt celebration, and bespoke wedding experiences.',
    challenge: 'Design an opulent yet modern monogram and brand ecosystem that reflects emotional depth, architectural grandeur, and exquisite wedding storytelling across digital, print, and physical spatial signage.',
    solution: 'Engineered a harmonious intertwining logo mark paired with refined serif and clean sans typography, accompanied by a romantic warm palette of bridal ivory, warm blush, rose gold, and deep charcoal.',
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
    typography: ['Soulmate Display Serif', 'Poppins', 'Playfair Display'],
    featured: true,
  },
  {
    id: 'velora-couture',
    title: 'VELORA',
    subtitle: 'Logo & Branding',
    category: 'Logo & Branding',
    client: 'Velora Fashion Group',
    year: '2026',
    image: 'https://res.cloudinary.com/ak702b4s/image/upload/v1788377287/Velora_cover_page.png',
    gallery: [
      'https://res.cloudinary.com/ak702b4s/image/upload/v1788377287/Velora_cover_page.png',
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
    ],
    caseStudyMedia: {
      heroImage: regeneratedHeroImg,
      moodboardImage: regeneratedMoodboardImg,
      garmentTagImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop',
      packagingImage: 'https://images.unsplash.com/photo-1589363360147-4f2d01e51240?q=80&w=1200&auto=format&fit=crop',
      shoppingBagImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop',
      storefrontImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
      lookbookImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      digitalWebImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
      digitalTiles: [
        'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1589363360147-4f2d01e51240?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=600&auto=format&fit=crop',
      ],
    },
    description: 'The Velora logo is a minimal and elegant symbol inspired by the form of a deer, representing grace, prestige, and the premium quality of the clothing. The structure subtly forms the letter "V," directly connecting the symbol to the first letter of the brand-name and strengthening recognition as well. The upper elements resemble leaf shapes, symbolizing growth, refinement, and the brand\'s modern and evolving nature. The clean lines and balanced proportions create a timeless and versatile mark, reflecting Velora\'s identity as a sophisticated premium fashion brand.',
    challenge: 'Architect a timeless luxury visual identity that unifies digital e-commerce lookbooks, tactile 600gsm gold foil stationery, sustainable packaging, and precision-embroidered garments.',
    solution: 'Designed a vector emblem based on a golden ratio geometry that fuses the gazelle silhouette with the letter "V" and organic leaf arcs. Developed a complete 5-tone color token architecture (#090909 Obsidian, #D0AF60 Gold, #494444 Graphite, #EFE4C1 Silk Cream, #EDEDED Cashmere) and multi-channel applications.',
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
    typography: ['VELORA Display Bold', 'Plus Jakarta Sans', 'Cormorant Garamond'],
    award: 'Brand Identity Design of the Year 2026',
    featured: true,
  },
];

export const SERVICES: Service[] = [
  {
    id: 'logo-design',
    number: '01',
    title: 'Logo Design & Brand Identity',
    tagline: 'Iconic vector marks and visual systems that command authority and recognition.',
    description: 'From foundational brand strategy to holistic vector identity systems: logotypes, custom geometric marks, brand guidelines, color harmony, and comprehensive design tokens.',
    capabilities: [
      'Custom Geometric Logomarks & Monograms',
      'Full Vector Brand Identity Systems',
      'Typography Selection & Pairing Rules',
      'Brand Guidelines & Asset Export Packages',
    ],
    deliverables: ['Vector Source Files (.AI, .SVG, .EPS)', 'Color Palette & Brand Bible', 'Social Media Identity Kit', 'Typography Licensing Guide'],
  },
  {
    id: 'web-design-dev',
    number: '02',
    title: 'Web Design & Development',
    tagline: 'High-converting, responsive web platforms built with precision code and clean UI.',
    description: 'End-to-end web experiences from Figma prototypes to full-stack production: modern responsive frontends (React, Tailwind, Next.js), interactive micro-animations, and fast load speeds.',
    capabilities: [
      'UI/UX Architecture & Figma Wireframes',
      'Full-Stack Frontend Development (React / TS)',
      'Responsive Mobile-First Implementations',
      'SEO Optimization & Performance Tuning',
    ],
    deliverables: ['Production-Ready Web Applications', 'Interactive Design Prototypes', 'Clean, Documented Source Code', 'Continuous Deployment Pipeline'],
  },
  {
    id: 'poster-design',
    number: '03',
    title: 'Poster & Graphic Design',
    tagline: 'High-impact visual compositions designed to command attention in print and digital.',
    description: 'Bold typographic layouts, exhibition posters, marketing key visuals, editorial publications, and silkscreen prints that marry Swiss modernist hierarchy with expressive graphic energy.',
    capabilities: [
      'Exhibition & Event Key Visual Posters',
      'Promotional & Marketing Graphic Assets',
      'Editorial & Magazine Publication Layouts',
      'Silkscreen & High-Resolution Print Ready Files',
    ],
    deliverables: ['B1 / A0 High-Res Print Masters', 'Color Separations & Print Vendor Specs', 'Digital Social Media Adapts', 'Layered PSD / InDesign Masters'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-priya',
    quote: 'The design precision and speed of delivery blew us away. The entire EV fintech dashboard feels effortless, ultra-modern, and seamlessly cohesive across both web and mobile platforms.',
    author: 'Priya Mukherjee',
    role: 'VP of Product',
    company: 'FinPulse Technologies',
    location: 'Mumbai, India',
    rating: 4.5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 't-aarav',
    quote: 'Shabib completely revamped our quick-commerce checkout and navigation flows. Our customer drop-off rate plunged by 38% and the visual polish received immense praise from our investors.',
    author: 'Aarav Sharma',
    role: 'Co-Founder & CEO',
    company: 'Nexus Mobility India',
    location: 'Bengaluru, India',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 't-rohit',
    quote: 'Working with Shabib felt like collaborating with a master design architect. His attention to typographic hierarchy, micro-interactions, and conversion psychology is truly world-class.',
    author: 'Rohit Verma',
    role: 'Head of Design',
    company: 'Zenith Health AI',
    location: 'Hyderabad, India',
    rating: 4.5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 't-eleonore',
    quote: 'Shabib brought an unprecedented level of visual gravitas to our luxury launch. The contrast, the typographic balance, and overall UX left our global partners in awe.',
    author: 'Eleonore Saint-Laurent',
    role: 'Creative Director',
    company: 'Solaris Maison',
    location: 'Paris, France',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 't-henry',
    quote: 'Bibash took our complex food delivery platform and turned it into an intuitive, conversion-focused powerhouse. User retention increased by 42% in the first quarter alone.',
    author: 'Henry Arthur',
    role: 'CEO',
    company: 'Food Express Inc',
    location: 'San Francisco, CA',
    rating: 4.5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
  },
];

export const AWARDS: Award[] = [
  {
    year: '2025',
    title: 'D&AD Wood Pencil',
    organization: 'D&AD Awards London',
    project: 'Solaris Lux Packaging System',
  },
  {
    year: '2025',
    title: 'Certificate of Typographic Excellence',
    organization: 'Type Directors Club New York',
    project: 'Monolith Construct Poster Series',
  },
  {
    year: '2024',
    title: 'European Design Awards — Gold',
    organization: 'ED Awards Europe',
    project: 'Aether Magazine Editorial Direction',
  },
  {
    year: '2024',
    title: 'Pentawards Gold',
    organization: 'Pentawards International',
    project: 'Nocturne Botanical Elixirs',
  },
  {
    year: '2023',
    title: 'Red Dot: Best of the Best',
    organization: 'Red Dot Design Award',
    project: 'Vortex Sound Lab Identity System',
  },
];

export const STATS = [
  { label: 'Years in Practice', value: '10+' },
  { label: 'Featured Projects', value: '85+' },
  { label: 'International Honors', value: '14' },
  { label: 'Client Satisfaction', value: '100%' },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    period: '2023 — Present',
    role: 'Principal Art Director & Brand Architect',
    company: 'Shabib Studio (Independent Practice)',
    location: 'New York & Berlin (Global Remote)',
    type: 'Studio Practice',
    description: 'Leading end-to-end creative direction, brand identity systems, monolithic packaging, and interactive 3D digital experiences for international luxury houses, cultural bienniales, and high-growth technology ventures.',
    achievements: [
      'Delivered 35+ comprehensive brand systems across 12 countries with 100% on-time delivery.',
      'Won D&AD Wood Pencil 2025 and European Design Gold 2024 for luxury packaging and editorial.',
      'Pioneered tactile unboxing architectures resulting in 40% higher direct-to-consumer retention.',
    ],
    skills: ['Creative Direction', 'Brand Strategy', 'Typography Grid Systems', '3D Motion', 'Packaging Engineering'],
  },
  {
    id: 'exp-2',
    period: '2020 — 2023',
    role: 'Lead Visual Designer & Design Systems Lead',
    company: 'AURA Creative Agency',
    location: 'London, UK',
    type: 'Full-time / Lead',
    description: 'Directed a cross-disciplinary team of 8 designers, 3D artists, and creative technologists. Governed visual hierarchy, typographic standards, and multi-channel campaign rollouts for Fortune 500 cultural and retail clients.',
    achievements: [
      'Spearheaded multi-platform brand revitalization for 6 tier-one cultural foundations.',
      'Built a modular design system scaling across 14 European markets and 8 languages.',
      'Earned 3 Red Dot & TDC awards for bespoke poster series and spatial environmental signage.',
    ],
    skills: ['Design Systems', 'Team Leadership', 'Art Direction', 'Editorial Direction', 'Figma & InDesign'],
  },
  {
    id: 'exp-3',
    period: '2017 — 2020',
    role: 'Senior Graphic & Brand Designer',
    company: 'Vanguard Design Group',
    location: 'Berlin, Germany',
    type: 'Studio Agency',
    description: 'Executed high-precision graphic identity programs, silkscreen poster series, book publications, and spatial wayfinding systems with strict Swiss modernist typography.',
    achievements: [
      'Designed 20+ award-winning limited-edition publications and museum exhibition catalogs.',
      'Collaborated directly with master printmakers in Germany and Switzerland on tactile foil and spot-UV techniques.',
    ],
    skills: ['Swiss Typography', 'Silkscreen & Print Production', 'Book Design', 'Wayfinding', 'Art Direction'],
  },
  {
    id: 'exp-4',
    period: '2015 — 2017',
    role: 'Visual & UI/UX Designer',
    company: 'Nexus Interactive Media',
    location: 'New York, USA',
    type: 'Agency',
    description: 'Crafted interactive digital experiences, motion graphics, and visual storytelling assets for digital campaigns and editorial publications.',
    achievements: [
      'Created custom kinetic typography sequences garnering over 2M+ digital impressions.',
      'Designed interactive microsites and digital brand guidelines for emerging tech brands.',
    ],
    skills: ['UI/UX Design', 'Motion Graphics', 'Adobe Creative Suite', 'Cinema 4D', 'HTML/CSS/JS'],
  },
];

