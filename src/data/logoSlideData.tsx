import allLogosCoverImg from '../assets/images/regenerated_image_1788202245970.jpg';
import logoSlide01Img from '../assets/images/logo_slide_01_soulmate.svg';

export interface LogoSlideItem {
  id: string;
  name: string;
  category: string;
  theme: 'light' | 'dark';
  slideNumber: string;
  imageUrl: string;
  cornerIconUrl?: string;
}

export const ALL_LOGOS_COVER = {
  title: 'ALL LOGOS',
  number: '00',
  category: 'Identity System Archive',
  imageUrl: allLogosCoverImg,
};

export const LOGO_SLIDES: LogoSlideItem[] = [
  {
    id: 'velora',
    name: 'SoulMate',
    category: 'Brand Identity',
    theme: 'dark',
    slideNumber: '01',
    imageUrl: logoSlide01Img,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80" fill="none"><text x="50" y="55" font-family="serif" font-style="italic" font-weight="900" font-size="48" text-anchor="middle" fill="%23FFFFFF">SM</text></svg>`,
  },
  {
    id: 'karcadan',
    name: 'KARCADAN',
    category: 'Tech Startup',
    theme: 'dark',
    slideNumber: '02',
    imageUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 130" fill="none"><path d="M35 90 L35 48 L68 14 L75 20 L62 55 L102 55 L115 82 L70 104 L56 90 Z" fill="%23FFFFFF"/><circle cx="56" cy="64" r="5" fill="%230E0F12"/><text x="135" y="85" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="54" letter-spacing="-0.03em" fill="%23FFFFFF">karcadan</text></svg>`,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path d="M20 70 L20 40 L45 15 L50 20 L40 45 L70 45 L80 65 L45 80 L35 70 Z" fill="%23FFFFFF"/></svg>`,
  },
  {
    id: 'naho-nails',
    name: 'naho nails',
    category: 'Nail Studio',
    theme: 'light',
    slideNumber: '03',
    imageUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 210" fill="none"><ellipse cx="170" cy="105" rx="140" ry="80" stroke="%23090909" stroke-width="3" transform="rotate(-6 170 105)"/><text x="170" y="90" font-family="Georgia, serif" font-style="italic" font-weight="900" font-size="46" text-anchor="middle" fill="%23090909">naho</text><text x="170" y="132" font-family="Georgia, serif" font-style="italic" font-weight="900" font-size="40" text-anchor="middle" fill="%23090909">nails</text><line x1="115" y1="148" x2="225" y2="148" stroke="%23090909" stroke-width="1.5"/><text x="170" y="165" font-family="monospace" font-weight="700" font-size="12" letter-spacing="0.22em" text-anchor="middle" fill="%23090909">STUDIO</text></svg>`,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none"><rect width="80" height="80" rx="18" fill="%23090909"/><text x="40" y="54" font-family="Georgia, serif" font-style="italic" font-weight="900" font-size="42" text-anchor="middle" fill="%23FFFFFF">n</text></svg>`,
  },
  {
    id: 'acida',
    name: 'acida',
    category: "Women's Footwear",
    theme: 'dark',
    slideNumber: '04',
    imageUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 130" fill="none"><text x="160" y="90" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="76" letter-spacing="-0.04em" text-anchor="middle" fill="%23FFFFFF">acida</text><text x="310" y="48" font-family="monospace" font-weight="700" font-size="20" fill="%23999999">®</text></svg>`,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><text x="50" y="70" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="52" text-anchor="middle" fill="%23FFFFFF">a.</text></svg>`,
  },
  {
    id: 'ciento6',
    name: 'Ciento6',
    category: 'Urban Apparel',
    theme: 'light',
    slideNumber: '05',
    imageUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 130" fill="none"><text x="50" y="90" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="64" letter-spacing="-0.05em" fill="%23090909">CIENT</text><circle cx="285" cy="68" r="36" fill="%23090909"/><text x="285" y="82" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="40" text-anchor="middle" fill="%23FFFFFF">6</text></svg>`,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" fill="%23090909"/><text x="40" y="52" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="34" text-anchor="middle" fill="%23FFFFFF">6</text></svg>`,
  },
  {
    id: 'nexa-core',
    name: 'nexa core',
    category: 'Artificial Intelligence',
    theme: 'dark',
    slideNumber: '06',
    imageUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 220" fill="none"><polygon points="170,18 218,46 218,102 170,130 122,102 122,46" fill="none" stroke="%23FFFFFF" stroke-width="5" stroke-linejoin="round"/><polygon points="170,36 204,56 204,94 170,113 136,94 136,56" fill="%23FFFFFF"/><circle cx="170" cy="74" r="16" fill="%230E0F12"/><text x="170" y="185" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="26" letter-spacing="0.22em" text-anchor="middle" fill="%23FFFFFF">NEXA CORE</text></svg>`,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><polygon points="50,15 85,35 85,75 50,95 15,75 15,35" fill="none" stroke="%23FFFFFF" stroke-width="8"/><circle cx="50" cy="55" r="14" fill="%23FFFFFF"/></svg>`,
  },
  {
    id: 'solaris',
    name: 'solaris',
    category: 'Haute Horlogerie',
    theme: 'light',
    slideNumber: '07',
    imageUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 220" fill="none"><circle cx="170" cy="72" r="48" fill="none" stroke="%23090909" stroke-width="3.5"/><polygon points="170,32 175,67 210,72 175,77 170,112 165,77 130,72 165,67" fill="%23090909"/><text x="170" y="180" font-family="system-ui, -apple-system, sans-serif" font-weight="300" font-size="30" letter-spacing="0.28em" text-anchor="middle" fill="%23090909">SOLARIS</text></svg>`,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="40" fill="none" stroke="%23090909" stroke-width="6"/><polygon points="50,20 53,47 80,50 53,53 50,80 47,53 20,50 47,47" fill="%23090909"/></svg>`,
  },
  {
    id: 'volt-pulse',
    name: 'volt pulse',
    category: 'Kinetic Mobility',
    theme: 'dark',
    slideNumber: '08',
    imageUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 210" fill="none"><path d="M130 35 L170 100 L210 35 L190 35 L170 70 L150 35 Z" fill="%23FFFFFF"/><text x="170" y="165" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="28" letter-spacing="0.18em" text-anchor="middle" fill="%23FFFFFF">VOLT PULSE</text></svg>`,
    cornerIconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path d="M20,30 L50,80 L80,30 L65,30 L50,60 L35,30 Z" fill="%23FFFFFF"/></svg>`,
  },
];
