import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  Upload,
  RotateCcw,
  Check,
  ExternalLink,
  Laptop,
  Tablet,
  Smartphone,
  Eye,
  Sliders,
  Layers,
  Sparkles,
  ShoppingBag,
  Search,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { Project } from '../types';
import { RelatedProjectsSection } from './RelatedProjectsSection';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import {
  saveImageToStorage,
  getImageFromStorage,
  removeImageFromStorage,
} from '../utils/caseStudyImageStorage';

// Generated FURNICOM assets
import furnicomMultiDevices from '../assets/images/furnicom_multi_devices_1790193962000.jpg';
import furnicomHeroUi from '../assets/images/furnicom_hero_ui_1789935571737.jpg';
import furnicomMobileUi from '../assets/images/furnicom_mobile_ui_1789935621248.jpg';

interface FurnicomCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
}

export const FurnicomCaseStudy: React.FC<FurnicomCaseStudyProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject,
  nextProject,
}) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState<number>(0);
  const [activeBreakpoint, setActiveBreakpoint] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Micro-interaction states
  const [activeInteraction, setActiveInteraction] = useState<number>(0);
  const [buttonHovered, setButtonHovered] = useState<boolean>(false);
  const [cardHovered, setCardHovered] = useState<boolean>(false);
  const [inputFocused, setInputFocused] = useState<boolean>(false);
  const [linkHovered, setLinkHovered] = useState<boolean>(false);

  // Cover image customizable state
  const [coverImage, setCoverImage] = useState<string>(() => {
    try {
      return localStorage.getItem('furnicom_cover_showcase_img') || furnicomMultiDevices;
    } catch {
      return furnicomMultiDevices;
    }
  });

  // Hero section screenshot customizable state
  const [heroScreenshot, setHeroScreenshot] = useState<string>(() => {
    try {
      return localStorage.getItem('furnicom_hero_screenshot_img') || furnicomHeroUi;
    } catch {
      return furnicomHeroUi;
    }
  });

  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const heroFileInputRef = useRef<HTMLInputElement>(null);

  // Sync scroll position
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (container) {
            setScrollY(container.scrollTop);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // Load custom images from IndexedDB
  useEffect(() => {
    getImageFromStorage('furnicom_cover_showcase_img').then((stored) => {
      if (stored) setCoverImage(stored);
    });
    getImageFromStorage('furnicom_hero_screenshot_img').then((stored) => {
      if (stored) setHeroScreenshot(stored);
    });
  }, []);

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    storageKey: string,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setter(dataUrl);
        await saveImageToStorage(storageKey, dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetImage = async (
    defaultImg: string,
    storageKey: string,
    setter: (val: string) => void,
    inputRef: React.RefObject<HTMLInputElement>
  ) => {
    setter(defaultImg);
    await removeImageFromStorage(storageKey);
    if (inputRef.current) inputRef.current.value = '';
  };

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <div
      id="furnicom-case-study-modal"
      className={`fixed inset-0 z-50 overflow-hidden font-sans transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0F1110] text-[#EBECEB]' : 'bg-[#FFFFFF] text-[#1A1A1A]'
      }`}
    >
      {/* Universal Page Header (identical on all subpages) */}
      <UniversalHeader
        onBack={onClose}
        currentPage="furnicom"
        scrollContainerRef={scrollContainerRef}
      />

      {/* Main Scrollable Case Study Body */}
      <div
        ref={scrollContainerRef}
        id="furnicom-scroll-body"
        className="h-screen overflow-y-auto overflow-x-hidden scroll-smooth selection:bg-[#2D4940] selection:text-white pt-16 sm:pt-20"
      >
        {/* =======================================================================
            SECTION 01: PROJECT COVER / INTRODUCTION
           ======================================================================= */}
        <section
          id="furnicom-section-01"
          className={`relative border-b ${
            isDarkMode ? 'border-white/10 bg-[#0F1110]' : 'border-[#E0E0E0] bg-white'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left 40% (approx 5 cols): Typography Composition */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                {/* Section Number */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940]">
                    01
                  </span>
                  <span className="h-0.5 w-8 bg-[#2D4940]" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#757575]">
                    Project Overview
                  </span>
                </div>

                {/* Section Title */}
                <h1
                  id="furnicom-cover-heading"
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-3 text-inherit leading-[1.15]"
                >
                  FURNICOM
                </h1>

                {/* Tagline */}
                <p className="text-xl sm:text-2xl font-normal text-[#757575] mb-8 leading-snug">
                  Luxury Furniture E-Commerce Platform
                </p>

                {/* Project Metadata with green bar */}
                <div className="relative pl-5 border-l-2 border-[#2D4940] py-1 space-y-2 text-sm leading-[1.8] text-[#757575]">
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Role:</strong> Web Design &amp; UX
                  </div>
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Timeline:</strong> 8 weeks
                  </div>
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Scope:</strong> Full-site design, responsive system, product showcase
                  </div>
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Deliverable:</strong> Complete website design system
                  </div>
                </div>
              </div>

              {/* Right 60% (approx 7 cols): Large, Compelling Image */}
              <div className="lg:col-span-7">
                <div className="relative group rounded-xl overflow-hidden border border-[#E0E0E0] shadow-md bg-[#F9F9F9]">
                  <img
                    id="furnicom-cover-image"
                    src={coverImage}
                    alt="FURNICOM Device Showcase"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />

                  {/* Interactive Upload / Replace Toolbar */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-black/70 backdrop-blur-md p-1.5 rounded-lg border border-white/20">
                    <input
                      ref={coverFileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e, 'furnicom_cover_showcase_img', setCoverImage)
                      }
                    />
                    <button
                      onClick={() => coverFileInputRef.current?.click()}
                      className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-white bg-[#2D4940] hover:bg-[#385c51] rounded transition-colors"
                      title="Replace showcase image"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Change Image</span>
                    </button>
                    {coverImage !== furnicomMultiDevices && (
                      <button
                        onClick={() =>
                          handleResetImage(
                            furnicomMultiDevices,
                            'furnicom_cover_showcase_img',
                            setCoverImage,
                            coverFileInputRef
                          )
                        }
                        className="p-1 text-white/80 hover:text-white rounded transition-colors"
                        title="Reset to default image"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 02: THE CHALLENGE & DESIGN STRATEGY
           ======================================================================= */}
        <section
          id="furnicom-section-02"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#141615] border-white/10' : 'bg-[#F9F9F9] border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[900px] mx-auto px-6 text-center">
            {/* Section Number */}
            <div className="inline-block text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
              02
            </div>

            {/* Section Title */}
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-8 text-inherit">
              The Challenge
            </h2>

            {/* Body Copy (Exact Master Prompt Text) */}
            <div className="text-base sm:text-lg leading-[1.8] text-inherit space-y-6 text-left sm:text-center">
              <p>
                A luxury furniture brand needed to establish a credible online presence without feeling
                corporate or mass-market. The primary challenge: present high-end products through
                photography and lifestyle content, not aggressive sales tactics.
              </p>
              <p>
                The goal was to design an e-commerce platform that felt like browsing an editorial
                lifestyle magazine—curated, inspiring, and unhurried—while maintaining clear product
                discovery and conversion paths.
              </p>
            </div>

            {/* Subsection: Design Strategy */}
            <div className="mt-14 pt-10 border-t border-[#E0E0E0]/60 dark:border-white/10">
              <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-inherit">
                Design Strategy
              </h3>
              <ul className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm sm:text-base text-[#757575]">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2D4940]" />
                  <span>Restrained color system + premium photography</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2D4940]" />
                  <span>Clear information architecture + confident messaging</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2D4940]" />
                  <span>Trust in product, not aggressive selling</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 03: VISUAL DIRECTION / MOODBOARD
           ======================================================================= */}
        <section
          id="furnicom-section-03"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#0F1110] border-white/10' : 'bg-white border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            {/* Text Section (Top 30%) */}
            <div className="max-w-[800px] mb-12 sm:mb-16">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                03
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6 text-inherit">
                Visual Direction
              </h2>
              <div className="text-base leading-[1.8] space-y-4 text-inherit">
                <p>
                  Warm, grounded luxury. The color palette anchors around a deep forest green—sophisticated
                  without cold minimalism. The cream background provides breathing room. Photography is
                  authentic: natural light, lived-in spaces, real products in context.
                </p>
                <p className="text-[#757575]">
                  This is not sterile tech luxury. It's comfortable luxury—a place to find beautiful
                  things that feel attainable.
                </p>
              </div>
            </div>

            {/* Visual Section (Bottom 70%): Moodboard Composition */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Area (40% - 5 cols): Color Swatches */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                {[
                  { name: 'Forest Green', hex: '#2D4940', textLight: true, note: 'Brand Anchor' },
                  { name: 'Warm Cream', hex: '#F5F1ED', textLight: false, note: 'Surface Ground' },
                  { name: 'Carbon Black', hex: '#1A1A1A', textLight: true, note: 'High Emphasis' },
                  { name: 'Neutral Gray', hex: '#757575', textLight: true, note: 'Secondary Copy' },
                ].map((swatch) => (
                  <div
                    key={swatch.hex}
                    onClick={() => copyToClipboard(swatch.hex)}
                    className="cursor-pointer group relative rounded-lg border border-[#E0E0E0] overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div
                      className="h-32 sm:h-36 w-full flex items-end p-3"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      <span
                        className={`text-xs font-mono font-bold tracking-wider px-2 py-0.5 rounded ${
                          swatch.textLight ? 'text-white bg-black/30' : 'text-black bg-white/70'
                        }`}
                      >
                        {swatch.hex}
                      </span>
                    </div>
                    <div
                      className={`p-3 text-xs ${
                        isDarkMode ? 'bg-[#181A19]' : 'bg-white'
                      }`}
                    >
                      <div className="font-semibold text-inherit flex items-center justify-between">
                        <span>{swatch.name}</span>
                        {copiedHex === swatch.hex ? (
                          <span className="text-[#2D4940] flex items-center gap-1 text-[10px]">
                            <Check className="w-3 h-3" /> Copied
                          </span>
                        ) : (
                          <span className="text-[#757575] text-[10px] group-hover:text-[#2D4940]">
                            Copy
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#757575] mt-0.5">{swatch.note}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Area (60% - 7 cols): 3-4 Lifestyle Images from the Website */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                <div className="rounded-lg overflow-hidden border border-[#E0E0E0] group">
                  <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop"
                    alt="Green velvet sofa detail"
                    referrerPolicy="no-referrer"
                    className="w-full h-44 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`p-2.5 text-xs text-[#757575] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                    Tactile velvet &amp; natural timber
                  </div>
                </div>

                <div className="rounded-lg overflow-hidden border border-[#E0E0E0] group">
                  <img
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop"
                    alt="Minimalist lounge chair in sunlight"
                    referrerPolicy="no-referrer"
                    className="w-full h-44 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`p-2.5 text-xs text-[#757575] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                    Sculptural silhouette &amp; daylight
                  </div>
                </div>

                <div className="rounded-lg overflow-hidden border border-[#E0E0E0] group">
                  <img
                    src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop"
                    alt="Pendant lights in warm dining interior"
                    referrerPolicy="no-referrer"
                    className="w-full h-44 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`p-2.5 text-xs text-[#757575] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                    Architectural lighting ambiance
                  </div>
                </div>

                <div className="rounded-lg overflow-hidden border border-[#E0E0E0] group">
                  <img
                    src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=800&auto=format&fit=crop"
                    alt="Editorial ceramic and wooden coffee table"
                    referrerPolicy="no-referrer"
                    className="w-full h-44 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`p-2.5 text-xs text-[#757575] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                    Curated organic textures
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 04: DESIGN SYSTEM DEEP DIVE (Colors & Typography)
           ======================================================================= */}
        <section
          id="furnicom-section-04"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#141615] border-white/10' : 'bg-[#F9F9F9] border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="mb-14">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                04
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit">
                Design System
              </h2>
            </div>

            {/* Two-Column Grid: Colors Left, Typography Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left Column (50%): Color System */}
              <div className="lg:col-span-6 space-y-6">
                <h3 className="text-xl sm:text-2xl font-semibold text-inherit pb-2 border-b border-[#E0E0E0] dark:border-white/10">
                  Color Palette
                </h3>

                <div className="space-y-4">
                  {[
                    {
                      role: 'Primary',
                      name: 'Forest Green',
                      hex: '#2D4940',
                      desc: 'Logo, key UI elements, product cards, accents',
                      textLight: true,
                    },
                    {
                      role: 'Secondary',
                      name: 'Cream',
                      hex: '#F5F1ED',
                      desc: 'Main background, hero, surfaces',
                      textLight: false,
                    },
                    {
                      role: 'Accent',
                      name: 'Black',
                      hex: '#1A1A1A',
                      desc: 'Text, buttons, CTAs, strong emphasis',
                      textLight: true,
                    },
                    {
                      role: 'Neutral',
                      name: 'Gray',
                      hex: '#757575',
                      desc: 'Secondary text, captions, disabled states',
                      textLight: true,
                    },
                  ].map((color) => (
                    <div
                      key={color.hex}
                      className={`flex items-center gap-5 p-4 rounded-xl border border-[#E0E0E0] ${
                        isDarkMode ? 'bg-[#1A1C1B]' : 'bg-white'
                      }`}
                    >
                      <div
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg shadow-inner flex items-center justify-center font-mono font-bold text-xs"
                        style={{
                          backgroundColor: color.hex,
                          color: color.textLight ? '#FFFFFF' : '#1A1A1A',
                        }}
                      >
                        {color.hex}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                            {color.role}
                          </span>
                          <span className="text-sm font-semibold text-inherit">
                            {color.name}
                          </span>
                        </div>
                        <p className="text-sm text-[#757575] mt-1 leading-relaxed">
                          {color.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (50%): Typography System */}
              <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-[#E0E0E0] lg:dark:border-white/10 lg:pl-12">
                <h3 className="text-xl sm:text-2xl font-semibold text-inherit pb-2 border-b border-[#E0E0E0] dark:border-white/10">
                  Typography System
                </h3>

                {/* Headings */}
                <div className="space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                    Headings: Modern Sans-Serif, Bold (600–700)
                  </div>

                  <div className={`p-4 rounded-xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#1A1C1B]' : 'bg-white'} space-y-4`}>
                    <div>
                      <div className="text-xs text-[#757575] mb-1">Display: 48–72px</div>
                      <div className="text-3xl sm:text-4xl font-bold tracking-tight text-inherit leading-none">
                        Make you feel luxury
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#E0E0E0]/60 dark:border-white/10">
                      <div className="text-xs text-[#757575] mb-1">Section: 28–32px</div>
                      <div className="text-xl sm:text-2xl font-semibold tracking-tight text-inherit">
                        Curated Living &amp; Spatial Elegance
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#E0E0E0]/60 dark:border-white/10">
                      <div className="text-xs text-[#757575] mb-1">Card: 18–22px</div>
                      <div className="text-base sm:text-lg font-semibold text-inherit">
                        Outdoor Lounge Chair
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body Text */}
                <div className="space-y-4 pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                    Body: Regular Weight (400)
                  </div>

                  <div className={`p-4 rounded-xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#1A1C1B]' : 'bg-white'} space-y-4`}>
                    <div>
                      <div className="text-xs text-[#757575] mb-1">Primary: 16–18px (Line Height 1.7)</div>
                      <p className="text-base leading-[1.7] text-inherit">
                        Every piece is crafted with certified sustainable birch and deep-toned natural textiles designed to elevate everyday rituals.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E0E0E0]/60 dark:border-white/10">
                      <div className="text-xs text-[#757575] mb-1">Secondary: 14px</div>
                      <p className="text-sm leading-[1.6] text-[#757575]">
                        Complimentary white-glove assembly, 3-day delivery timeline, and lifetime structural warranty.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E0E0E0]/60 dark:border-white/10">
                      <div className="text-xs text-[#757575] mb-1">Caption: 12px</div>
                      <p className="text-xs leading-[1.5] text-[#757575]">
                        FIG. 04 — Asymmetric architectural sofa geometry anchored by forest green arc.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 05: HERO SECTION SHOWCASE
           ======================================================================= */}
        <section
          id="furnicom-section-05"
          className="py-20 sm:py-28 border-b border-[#E0E0E0] bg-[#F5F1ED] text-[#1A1A1A]"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
            {/* Header */}
            <div className="text-center max-w-[800px] mx-auto mb-10">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                05
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A1A1A]">
                Hero Experience
              </h2>
            </div>

            {/* Main Visual: 16:9 Hero Section Screenshot */}
            <div className="relative group rounded-2xl overflow-hidden border border-[#E0E0E0] shadow-xl bg-white mb-12">
              <img
                id="furnicom-hero-screenshot-image"
                src={heroScreenshot}
                alt="FURNICOM Hero Section Interface"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-cover"
              />

              {/* Upload / Replace Controls */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-black/75 backdrop-blur-md p-1.5 rounded-lg border border-white/20">
                <input
                  ref={heroFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e, 'furnicom_hero_screenshot_img', setHeroScreenshot)
                  }
                />
                <button
                  onClick={() => heroFileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white bg-[#2D4940] hover:bg-[#385c51] rounded transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Update Hero Screenshot</span>
                </button>
                {heroScreenshot !== furnicomHeroUi && (
                  <button
                    onClick={() =>
                      handleResetImage(
                        furnicomHeroUi,
                        'furnicom_hero_screenshot_img',
                        setHeroScreenshot,
                        heroFileInputRef
                      )
                    }
                    className="p-1.5 text-white/80 hover:text-white rounded transition-colors"
                    title="Reset to default screenshot"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Supporting Copy (Exact Master Prompt Copy) */}
            <div className="max-w-[800px] mx-auto text-base leading-[1.8] text-[#1A1A1A] space-y-4">
              <p>
                The hero section balances lifestyle photography with a clear value proposition. The
                asymmetrical layout—image on left, copy on right—creates visual interest while maintaining
                focus on the headline.
              </p>
              <div className="pt-2 font-medium">Key design decisions:</div>
              <ul className="space-y-2 pl-4 text-[#1A1A1A]/90">
                <li className="flex items-start gap-2">
                  <span className="text-[#2D4940] font-bold">•</span>
                  <span>Asymmetrical layout for visual dynamism</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2D4940] font-bold">•</span>
                  <span>Large, confident headline (64px bold)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2D4940] font-bold">•</span>
                  <span>Restrained CTA button (high confidence in the message)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2D4940] font-bold">•</span>
                  <span>Supporting copy provides context without overselling</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 06: RESPONSIVE DESIGN SHOWCASE
           ======================================================================= */}
        <section
          id="furnicom-section-06"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#0F1110] border-white/10' : 'bg-white border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="text-center max-w-[900px] mx-auto mb-14">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                06
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-inherit">
                Responsive Design
              </h2>
              <p className="text-base sm:text-lg leading-[1.8] text-[#757575]">
                The design system scales gracefully from desktop to mobile. Rather than simply stacking
                elements, the mobile experience restructures information hierarchy and emphasizes the most
                important conversion paths.
              </p>
              <p className="text-sm text-[#757575] mt-2">
                Each breakpoint maintains visual consistency while optimizing for the context and device capabilities.
              </p>

              {/* Interactive Breakpoint Simulation Bar */}
              <div className="inline-flex items-center gap-2 p-1.5 mt-8 rounded-full border border-[#E0E0E0] dark:border-white/10 bg-[#F9F9F9] dark:bg-[#181A19]">
                <button
                  onClick={() => setActiveBreakpoint('desktop')}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    activeBreakpoint === 'desktop'
                      ? 'bg-[#2D4940] text-white shadow-sm'
                      : 'text-[#757575] hover:text-inherit'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  <span>Desktop 1920px</span>
                </button>
                <button
                  onClick={() => setActiveBreakpoint('tablet')}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    activeBreakpoint === 'tablet'
                      ? 'bg-[#2D4940] text-white shadow-sm'
                      : 'text-[#757575] hover:text-inherit'
                  }`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                  <span>Tablet 768px</span>
                </button>
                <button
                  onClick={() => setActiveBreakpoint('mobile')}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    activeBreakpoint === 'mobile'
                      ? 'bg-[#2D4940] text-white shadow-sm'
                      : 'text-[#757575] hover:text-inherit'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile 375px</span>
                </button>
              </div>
            </div>

            {/* Main Visual: 3 Device Mockup Composition */}
            <div className="relative max-w-[1200px] mx-auto rounded-2xl overflow-hidden border border-[#E0E0E0] shadow-lg bg-[#F9F9F9] dark:bg-[#161817]">
              <img
                src={furnicomMultiDevices}
                alt="FURNICOM Responsive 3-device ecosystem"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>

            {/* Breakpoint Labels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[1100px] mx-auto mt-8 text-center">
              <div className="p-4 rounded-xl border border-[#E0E0E0] dark:border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                  Desktop 1920px
                </div>
                <p className="text-xs text-[#757575] mt-1">
                  Wide 12-column layout, horizontal social proof metrics, persistent navigation.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#E0E0E0] dark:border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                  Tablet 768px
                </div>
                <p className="text-xs text-[#757575] mt-1">
                  8-column proportional grid, stacked value props, simplified hamburger drawer.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#E0E0E0] dark:border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                  Mobile 375px
                </div>
                <p className="text-xs text-[#757575] mt-1">
                  Single-column touch flow, 48px thumb targets, sticky cart &amp; instant search.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 07: PRODUCT CARDS & UI COMPONENTS
           ======================================================================= */}
        <section
          id="furnicom-section-07"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#141615] border-white/10' : 'bg-[#F9F9F9] border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-[900px] mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                07
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-inherit">
                Product Card Design
              </h2>
              <div className="text-base leading-[1.8] text-inherit space-y-3">
                <p>
                  The product card is the core UI component. Each card needs to convey luxury through
                  photography and layout while remaining scannable and actionable.
                </p>
                <p className="text-[#757575]">
                  Dark forest green background creates a gallery-like frame. Rounded corners soften the
                  aesthetic. Overlaid text at the bottom ensures the product image dominates while
                  remaining accessible.
                </p>
              </div>
            </div>

            {/* 3-Column Product Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {[
                {
                  title: 'Outdoor Lounge Chair',
                  category: 'Patio & Garden',
                  price: '$840.00',
                  img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop',
                },
                {
                  title: 'Modern Couches',
                  category: 'Living Room',
                  price: '$2,190.00',
                  img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop',
                },
                {
                  title: 'Modern Chair',
                  category: 'Accent Furniture',
                  price: '$620.00',
                  img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=800&auto=format&fit=crop',
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-2xl overflow-hidden bg-[#2D4940] text-white p-5 flex flex-col justify-between h-[420px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="text-xs uppercase tracking-wider text-white/70">
                      {card.category}
                    </span>
                    <span className="text-sm font-mono font-bold text-white bg-black/30 px-2.5 py-1 rounded-full">
                      {card.price}
                    </span>
                  </div>

                  {/* Centered Product Image */}
                  <div className="my-auto overflow-hidden rounded-xl">
                    <img
                      src={card.img}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-52 object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Bottom Text & Button */}
                  <div className="z-10 pt-2 flex items-center justify-between border-t border-white/20">
                    <div>
                      <h4 className="font-semibold text-lg text-white">{card.title}</h4>
                      <p className="text-xs text-white/70">Solid hardwood frame</p>
                    </div>
                    <button className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-white text-[#1A1A1A] hover:bg-neutral-200 transition-colors">
                      <span>View more</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Annotated Detail Section */}
            <div className="border-t border-[#E0E0E0] dark:border-white/10 pt-14">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2D4940] mb-6">
                Component Architecture &amp; Annotation
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left: Annotated Card */}
                <div className="lg:col-span-6 relative rounded-2xl bg-[#2D4940] text-white p-6 shadow-xl">
                  {/* Annotation Badge 1 */}
                  <div className="absolute -top-3 left-8 bg-white dark:bg-[#1A1A1A] text-[#2D4940] text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-[#2D4940]">
                    01 • GALLERY-LIKE CONTAINER (#2D4940)
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs uppercase tracking-wider text-white/70">Living Room</span>
                    <span className="text-xs font-mono font-bold bg-white/10 px-2.5 py-1 rounded-full">In Stock</span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop"
                      alt="Modern Couches"
                      referrerPolicy="no-referrer"
                      className="w-full h-64 object-cover rounded-xl"
                    />
                    {/* Annotation Badge 2 */}
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded">
                      02 • HIGH-FIDELITY PRODUCT DOMINANCE
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/20">
                    <div>
                      <h4 className="font-semibold text-lg text-white">Modern Couches</h4>
                      <div className="text-xs text-white/70">Starting at $2,190.00</div>
                    </div>
                    {/* Annotation Badge 3 */}
                    <div className="flex items-center gap-1 px-4 py-2 rounded-full bg-white text-[#1A1A1A] font-semibold text-xs shadow-md">
                      <span>View more</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Right: Annotation Explanations */}
                <div className="lg:col-span-6 space-y-4">
                  {[
                    {
                      label: '01 • Container Tone (#2D4940)',
                      title: 'Forest Green Gallery Frame',
                      desc: 'Anchors the product visually on both light and dark backgrounds, establishing an immediate sense of quiet prestige.',
                    },
                    {
                      label: '02 • Photography Dominance',
                      title: 'Hero Product Focal Point',
                      desc: 'Over 65% of the card area is dedicated to texture-rich product photography with generous rounded corners (16px outer, 12px inner).',
                    },
                    {
                      label: '03 • Accessible Micro-Action',
                      title: 'High-Contrast Action Button',
                      desc: 'Tactile white pill button creates an unambiguous conversion target that passes WCAG AAA contrast standards.',
                    },
                  ].map((ann, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border border-[#E0E0E0] ${
                        isDarkMode ? 'bg-[#181A19]' : 'bg-white'
                      }`}
                    >
                      <span className="text-[11px] font-mono font-bold text-[#2D4940]">
                        {ann.label}
                      </span>
                      <h5 className="font-semibold text-sm text-inherit mt-0.5">{ann.title}</h5>
                      <p className="text-xs text-[#757575] mt-1 leading-relaxed">{ann.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 08: COLLECTIONS & VISUAL SYSTEM
           ======================================================================= */}
        <section
          id="furnicom-section-08"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#0F1110] border-white/10' : 'bg-white border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-[800px] mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                08
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-inherit">
                Collections Showcase
              </h2>
              <p className="text-sm sm:text-base leading-[1.8] text-[#757575]">
                Product category cards apply the design system consistently across the site. Color,
                typography, and spacing remain unified while product imagery provides visual variety.
              </p>
              <p className="text-xs text-[#757575] mt-1">
                This demonstrates a scalable design system: colors are applied intentionally, every component serves a function.
              </p>
            </div>

            {/* Collections UI Showcase Image */}
            <div className="rounded-2xl overflow-hidden border border-[#E0E0E0] shadow-xl mb-12 bg-[#2D4940]">
              <img
                src={furnicomHeroUi}
                alt="FURNICOM Collections Interface Showcase"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>

            {/* 6 Category Items Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: 'Outdoor Lounge', items: '24 pieces' },
                { name: 'Modern Couches', items: '18 pieces' },
                { name: 'Modern Chair', items: '32 pieces' },
                { name: 'Swing Chair', items: '12 pieces' },
                { name: 'Hanging Lights', items: '16 pieces' },
                { name: 'Credenzas', items: '14 pieces' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border border-[#E0E0E0] text-center transition-colors ${
                    isDarkMode ? 'bg-[#181A19] hover:bg-[#202322]' : 'bg-[#F9F9F9] hover:bg-[#F2EFEA]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#2D4940] mb-0.5">CAT. 0{idx + 1}</div>
                  <div className="font-semibold text-sm text-inherit">{item.name}</div>
                  <div className="text-xs text-[#757575] mt-0.5">{item.items}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 09: FULL-PAGE EXPERIENCE
           ======================================================================= */}
        <section
          id="furnicom-section-09"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#141615] border-white/10' : 'bg-[#F9F9F9] border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
            <div className="text-center max-w-[900px] mx-auto mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                09
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-inherit">
                Full-Page Experience
              </h2>
              <div className="text-base leading-[1.8] text-[#757575] space-y-2">
                <p>
                  A website is a journey, not a collection of sections. Scrolling from top to bottom
                  should feel natural, with each section building on the last.
                </p>
                <p>
                  Visual rhythm is maintained through consistent spacing, alternating content types, and
                  strategic color application. The forest green appears at key moments, never overwhelming.
                </p>
              </div>
            </div>

            {/* Main Visual: Composite Journey View with Annotations */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Full Page Composite Visual (10 cols) */}
              <div className="lg:col-span-9 rounded-2xl overflow-hidden border border-[#E0E0E0] shadow-xl bg-white space-y-0 divide-y divide-[#E0E0E0]">
                {/* Hero Section */}
                <div className="relative">
                  <img
                    src={furnicomHeroUi}
                    alt="Section: Hero"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded">
                    01 • Hero Experience
                  </div>
                </div>

                {/* Collections Section */}
                <div className="relative">
                  <img
                    src={furnicomHeroUi}
                    alt="Section: Collections"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded">
                    02 • Curated Collections
                  </div>
                </div>

                {/* Device Overview Section */}
                <div className="relative">
                  <img
                    src={furnicomMultiDevices}
                    alt="Section: Device Overview"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded">
                    03 • Spatial &amp; Social Proof
                  </div>
                </div>
              </div>

              {/* Sticky Annotations (Right 3 cols) */}
              <div className="lg:col-span-3 space-y-3 sticky top-20">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2D4940] pb-1">
                  Journey Architecture
                </div>
                {[
                  {
                    step: '01',
                    title: 'Hero & Value Prop',
                    desc: 'Instant emotional connection via asymmetrical layout and social proof badges.',
                  },
                  {
                    step: '02',
                    title: 'Social Proof Metrics',
                    desc: '1.3M+ reviews & 4.7M+ active members validate credibility before catalog exploration.',
                  },
                  {
                    step: '03',
                    title: 'Collections Grid',
                    desc: 'Direct conversion pathways framed in forest green cards with immediate CTA.',
                  },
                  {
                    step: '04',
                    title: 'About & Philosophy',
                    desc: 'Reinforces artisanal woodworking and certified sustainability.',
                  },
                  {
                    step: '05',
                    title: 'Conversion CTA',
                    desc: 'Uncluttered conclusion directing to concierge consultation or digital cart.',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border border-[#E0E0E0] ${
                      isDarkMode ? 'bg-[#1A1C1B]' : 'bg-white'
                    }`}
                  >
                    <div className="text-[11px] font-mono font-bold text-[#2D4940]">{item.step}</div>
                    <div className="font-semibold text-xs text-inherit mt-0.5">{item.title}</div>
                    <p className="text-[11px] text-[#757575] mt-1 leading-normal">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 10: MOBILE EXPERIENCE
           ======================================================================= */}
        <section
          id="furnicom-section-10"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#0F1110] border-white/10' : 'bg-white border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
            <div className="text-center max-w-[900px] mx-auto mb-14">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                10
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-inherit">
                Mobile Experience
              </h2>
              <div className="text-base leading-[1.8] text-[#757575] space-y-3">
                <p>
                  Mobile design is not "shrink desktop." It requires rethinking hierarchy, prioritizing
                  content, and optimizing for touch.
                </p>
                <p>
                  On mobile, the hero image takes full width. Product cards stack single-column for easy
                  scrolling. Each interaction is touch-optimized: buttons are at least 44px tall, spacing
                  is generous, primary CTAs are easily reachable.
                </p>
              </div>
            </div>

            {/* Two Realistic Smartphone Mockups Side-by-Side */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12 max-w-[800px] mx-auto">
              {/* Phone 1: Mobile Hero */}
              <div className="w-full sm:w-[320px] flex flex-col items-center">
                <div className="rounded-[36px] p-3 border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl w-full">
                  <div className="relative rounded-[28px] overflow-hidden bg-[#F5F1ED]">
                    {/* Simulated Notch / Dynamic Island */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-24 bg-black rounded-full z-20" />
                    <img
                      src={furnicomMobileUi}
                      alt="FURNICOM Mobile Hero View"
                      referrerPolicy="no-referrer"
                      className="w-full h-[520px] object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                    Mobile Hero
                  </span>
                  <p className="text-xs text-[#757575] mt-0.5">Image-first mobile header</p>
                </div>
              </div>

              {/* Phone 2: Mobile Grid */}
              <div className="w-full sm:w-[320px] flex flex-col items-center">
                <div className="rounded-[36px] p-3 border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl w-full">
                  <div className="relative rounded-[28px] overflow-hidden bg-[#2D4940] text-white p-4 h-[520px] flex flex-col justify-between">
                    {/* Simulated Notch */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-24 bg-black rounded-full z-20" />

                    <div className="pt-6">
                      <div className="text-xs uppercase tracking-wider text-white/70">Category</div>
                      <h4 className="text-xl font-bold mt-1">Our Collections</h4>
                    </div>

                    <div className="my-auto space-y-3">
                      <div className="rounded-xl overflow-hidden bg-black/20 p-2">
                        <img
                          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=400&auto=format&fit=crop"
                          alt="Lounge chair mobile"
                          referrerPolicy="no-referrer"
                          className="w-full h-36 object-cover rounded-lg"
                        />
                        <div className="flex justify-between items-center mt-2 px-1">
                          <span className="text-xs font-semibold">Outdoor Lounge Chair</span>
                          <span className="text-xs font-mono">$840</span>
                        </div>
                      </div>
                    </div>

                    <button className="w-full py-3 rounded-full bg-white text-[#1A1A1A] font-bold text-xs shadow-lg">
                      Explore All Pieces
                    </button>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2D4940]">
                    Mobile Grid
                  </span>
                  <p className="text-xs text-[#757575] mt-0.5">Single-column stacked catalog</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 11: INTERACTION & MICRO-INTERACTIONS
           ======================================================================= */}
        <section
          id="furnicom-section-11"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#141615] border-white/10' : 'bg-[#F9F9F9] border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-[900px] mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                11
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-inherit">
                Interaction Design
              </h2>
              <div className="text-base leading-[1.8] text-inherit space-y-2">
                <p>
                  Great design includes moments users don't consciously notice but feel. These
                  micro-interactions—subtle feedback mechanisms—make interfaces feel responsive and alive.
                </p>
                <p className="text-[#757575]">
                  Button hover states signal interactivity. Card hover brings focus. Form focus states
                  provide visual feedback. These small moments add up to a polished, considered experience.
                </p>
              </div>
            </div>

            {/* Interaction Pairs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Pair 1: Button State */}
              <div className={`p-6 rounded-2xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase text-[#2D4940]">01 • Primary CTA Button</span>
                  <span className="text-[11px] font-mono text-[#757575]">Scale: 1 → 1.05 | 200ms ease</span>
                </div>
                <div className="grid grid-cols-2 gap-4 items-center p-6 rounded-xl bg-[#F5F1ED] dark:bg-[#101211]">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono text-[#757575] mb-2">DEFAULT</span>
                    <button className="px-6 py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-semibold shadow-sm">
                      Shop now
                    </button>
                  </div>
                  <div className="flex flex-col items-center border-l border-[#E0E0E0] dark:border-white/10">
                    <span className="text-[10px] font-mono text-[#2D4940] mb-2 font-bold">HOVER / ACTIVE</span>
                    <button className="px-6 py-2.5 rounded-full bg-[#2D4940] text-white text-xs font-semibold scale-105 shadow-md">
                      Shop now →
                    </button>
                  </div>
                </div>
              </div>

              {/* Pair 2: Product Card Focus */}
              <div className={`p-6 rounded-2xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase text-[#2D4940]">02 • Product Card Elevation</span>
                  <span className="text-[11px] font-mono text-[#757575]">TranslateY: -6px | 300ms</span>
                </div>
                <div className="grid grid-cols-2 gap-4 items-center p-6 rounded-xl bg-[#F5F1ED] dark:bg-[#101211]">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono text-[#757575] mb-2">DEFAULT</span>
                    <div className="w-28 h-20 rounded-lg bg-[#2D4940] p-2 text-white text-[10px] shadow-sm">
                      Modern Chair
                    </div>
                  </div>
                  <div className="flex flex-col items-center border-l border-[#E0E0E0] dark:border-white/10">
                    <span className="text-[10px] font-mono text-[#2D4940] mb-2 font-bold">HOVER STATE</span>
                    <div className="w-28 h-20 rounded-lg bg-[#2D4940] p-2 text-white text-[10px] shadow-xl -translate-y-1.5 border border-white/30">
                      Modern Chair ✨
                    </div>
                  </div>
                </div>
              </div>

              {/* Pair 3: Search Input Focus */}
              <div className={`p-6 rounded-2xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase text-[#2D4940]">03 • Search Input Focus</span>
                  <span className="text-[11px] font-mono text-[#757575]">Ring: 2px #2D4940 | 150ms</span>
                </div>
                <div className="grid grid-cols-2 gap-4 items-center p-6 rounded-xl bg-[#F5F1ED] dark:bg-[#101211]">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono text-[#757575] mb-2">DEFAULT</span>
                    <div className="w-full flex items-center gap-1.5 px-3 py-2 rounded-full bg-white text-[#757575] text-[11px] border border-[#E0E0E0]">
                      <Search className="w-3 h-3" />
                      <span>Search...</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center border-l border-[#E0E0E0] dark:border-white/10">
                    <span className="text-[10px] font-mono text-[#2D4940] mb-2 font-bold">FOCUSED</span>
                    <div className="w-full flex items-center gap-1.5 px-3 py-2 rounded-full bg-white text-[#1A1A1A] text-[11px] border border-[#2D4940] shadow-[0_0_0_2px_rgba(45,73,64,0.2)]">
                      <Search className="w-3 h-3 text-[#2D4940]" />
                      <span>Velvet sofa|</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pair 4: Navigation Link */}
              <div className={`p-6 rounded-2xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#181A19]' : 'bg-white'}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase text-[#2D4940]">04 • Nav Link Underline</span>
                  <span className="text-[11px] font-mono text-[#757575]">Width: 0 → 100% | 200ms</span>
                </div>
                <div className="grid grid-cols-2 gap-4 items-center p-6 rounded-xl bg-[#F5F1ED] dark:bg-[#101211]">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono text-[#757575] mb-2">DEFAULT</span>
                    <span className="text-sm font-medium text-[#757575]">Products</span>
                  </div>
                  <div className="flex flex-col items-center border-l border-[#E0E0E0] dark:border-white/10">
                    <span className="text-[10px] font-mono text-[#2D4940] mb-2 font-bold">HOVER / ACTIVE</span>
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-bold text-[#2D4940]">Products</span>
                      <span className="h-0.5 w-6 bg-[#2D4940] rounded-full mt-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 12: DESIGN SYSTEM THINKING & SCALABILITY
           ======================================================================= */}
        <section
          id="furnicom-section-12"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#0F1110] border-white/10' : 'bg-white border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                12
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit">
                Design System Thinking
              </h2>
            </div>

            {/* Three-Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Column 1: Principles */}
              <div className={`p-6 rounded-2xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#181A19]' : 'bg-[#F9F9F9]'}`}>
                <h3 className="text-lg font-bold text-inherit mb-4">Principles</h3>
                <ul className="space-y-3 text-sm text-[#757575] leading-[1.8]">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D4940]" />
                    <span>Constraint-Based Design</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D4940]" />
                    <span>Scalable Components</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D4940]" />
                    <span>Systematic Thinking</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D4940]" />
                    <span>User-Centered Choices</span>
                  </li>
                </ul>
              </div>

              {/* Column 2: System Rules */}
              <div className={`p-6 rounded-2xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#181A19]' : 'bg-[#F9F9F9]'}`}>
                <h3 className="text-lg font-bold text-inherit mb-4">System Rules</h3>
                <ul className="space-y-3 text-sm text-[#757575] leading-[1.8]">
                  <li>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Color Palette:</strong> 5 core colors
                  </li>
                  <li>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Typography:</strong> 12px–72px scale
                  </li>
                  <li>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Spacing:</strong> 12, 24, 36, 48, 60px
                  </li>
                  <li>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Border Radius:</strong> 0, 6, 12, 16px
                  </li>
                  <li>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Components:</strong> Reusable, consistent
                  </li>
                </ul>
              </div>

              {/* Column 3: Scalability Variations */}
              <div className={`p-6 rounded-2xl border border-[#E0E0E0] ${isDarkMode ? 'bg-[#181A19]' : 'bg-[#F9F9F9]'}`}>
                <h3 className="text-lg font-bold text-inherit mb-4">Scalability</h3>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3 rounded-lg border border-[#E0E0E0] bg-white dark:bg-[#141615]">
                    <div className="h-8 flex items-center justify-center">
                      <span className="px-2 py-0.5 bg-[#2D4940] text-white text-[10px] rounded-full">Button Var.</span>
                    </div>
                    <span className="text-[11px] text-[#757575]">Buttons</span>
                  </div>
                  <div className="p-3 rounded-lg border border-[#E0E0E0] bg-white dark:bg-[#141615]">
                    <div className="h-8 flex items-center justify-center">
                      <div className="w-8 h-5 bg-[#F5F1ED] dark:bg-white/10 rounded" />
                    </div>
                    <span className="text-[11px] text-[#757575]">Cards</span>
                  </div>
                  <div className="p-3 rounded-lg border border-[#E0E0E0] bg-white dark:bg-[#141615]">
                    <div className="h-8 flex items-center justify-center">
                      <div className="w-12 h-4 border border-[#2D4940] rounded-full text-[9px] text-center">Input</div>
                    </div>
                    <span className="text-[11px] text-[#757575]">Form inputs</span>
                  </div>
                  <div className="p-3 rounded-lg border border-[#E0E0E0] bg-white dark:bg-[#141615]">
                    <div className="h-8 flex items-center justify-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#2D4940]" />
                      <span className="w-2 h-2 rounded-full bg-[#757575]" />
                    </div>
                    <span className="text-[11px] text-[#757575]">Nav states</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 13: DESIGN THINKING NARRATIVE
           ======================================================================= */}
        <section
          id="furnicom-section-13"
          className="py-20 sm:py-28 border-b border-[#E0E0E0] bg-[#F5F1ED] text-[#1A1A1A]"
        >
          <div className="max-w-[900px] mx-auto px-6 text-center">
            <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
              13
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-8">
              What This Project Demonstrates
            </h2>

            <div className="text-base sm:text-lg leading-[1.8] space-y-8 text-left sm:text-center">
              <p className="font-medium text-lg">
                This project showcases more than beautiful screenshots. It demonstrates:
              </p>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-[#2D4940]">Complete System Thinking</h4>
                <p className="text-neutral-700">
                  The design is not a collection of isolated components—it's a coherent system that
                  extends to every interaction, every page, every state.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-[#2D4940]">User-Centered Decision Making</h4>
                <p className="text-neutral-700">
                  Every color choice, layout decision, and interaction serves the user's goal: discovering
                  and purchasing beautiful furniture without friction.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-[#2D4940]">Responsive &amp; Accessible Excellence</h4>
                <p className="text-neutral-700">
                  The design works across all devices and screen sizes. Navigation is clear. CTAs are
                  obvious. The experience is unified.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-[#2D4940]">Strategic Communication</h4>
                <p className="text-neutral-700">
                  The website doesn't shout. It whispers. It trusts the product and the user's taste. This
                  restraint is a sign of professional maturity.
                </p>
              </div>

              <p className="pt-4 font-semibold text-lg text-neutral-900">
                This is the work of a designer who understands that great design solves problems—not just
                makes things look pretty.
              </p>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 14: OUTCOMES & RESULTS
           ======================================================================= */}
        <section
          id="furnicom-section-14"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'bg-[#0F1110] border-white/10' : 'bg-white border-[#E0E0E0]'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column (50%): Text */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="text-sm font-bold uppercase tracking-[1px] text-[#2D4940] mb-2">
                    14
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit">
                    Project Outcomes
                  </h2>
                </div>
                <div className="text-base leading-[1.8] text-[#757575] space-y-4">
                  <p>
                    This case study demonstrates the complete web design process—from understanding the
                    brand to systematic execution to attention to detail.
                  </p>
                  <p>
                    The website launched successfully and has served as a model for how to blend luxury
                    positioning with accessible e-commerce functionality. The design system is scalable,
                    maintainable, and extensible for future product additions.
                  </p>
                </div>
              </div>

              {/* Right Column (50%): 6 Key Project Statistics */}
              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6">
                {[
                  { num: '15+', label: 'Sections Designed' },
                  { num: '5', label: 'Color System Tokens' },
                  { num: '8-Wk', label: 'Timeline to Launch' },
                  { num: '100%', label: 'Responsive Viewports' },
                  { num: '100%', label: 'Custom Design System' },
                  { num: '0', label: 'Template Elements' },
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-2xl border border-[#E0E0E0] ${
                      isDarkMode ? 'bg-[#181A19]' : 'bg-[#F9F9F9]'
                    }`}
                  >
                    <div className="text-3xl sm:text-4xl font-bold text-[#2D4940] tracking-tight">
                      {stat.num}
                    </div>
                    <div className="text-xs sm:text-sm text-[#757575] mt-1.5 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 15: CLOSING STATEMENT & CTA
           ======================================================================= */}
        <section
          id="furnicom-section-15"
          className="py-24 sm:py-32 bg-[#2D4940] text-white"
        >
          <div className="max-w-[900px] mx-auto px-6 text-center">
            <div className="text-sm font-bold uppercase tracking-[1px] text-white/80 mb-2">
              15
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-6 text-white leading-tight">
              Ready to discuss your project?
            </h2>

            <div className="text-base sm:text-lg leading-[1.8] text-white/90 space-y-4 max-w-[800px] mx-auto mb-10">
              <p>
                If you're looking for a designer who can think systematically, design strategically, and
                execute beautifully—let's talk.
              </p>
              <p>
                I approach every project with the same rigor demonstrated here: thoughtful research,
                intentional design systems, and attention to the details that make experiences feel premium.
              </p>
            </div>

            <button
              onClick={() => {
                onClose();
                const contactEl = document.getElementById('contact') || document.getElementById('contact-form');
                if (contactEl) {
                  contactEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center gap-2 px-10 py-4 rounded-md bg-white text-[#1A1A1A] font-bold text-base hover:scale-105 hover:shadow-2xl transition-all duration-200"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Related Projects Showcase */}
        <RelatedProjectsSection
          onSelectProject={onSelectProject}
          currentProjectId="furnicom"
          variant={isDarkMode ? 'dark' : 'light'}
        />

        {/* =======================================================================
            SECTION 16: FOOTER
           ======================================================================= */}
        <footer
          id="furnicom-section-16"
          className={`py-8 border-t transition-colors ${
            isDarkMode 
              ? 'border-neutral-800 bg-[#1A1A1A] text-[#757575]' 
              : 'border-neutral-200 bg-white text-neutral-600'
          } text-sm`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </button>

            <div>FURNICOM Luxury Furniture Case Study • Shabib Portfolio</div>

            <div className="text-xs text-neutral-500">
              © 2026 Shabib. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
