import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  Upload,
  RotateCcw
} from 'lucide-react';
import { Project } from '../types';
import { LogoVariationsArtboard } from './LogoVariationsArtboard';
import { SoulmateFourGridSection } from './SoulmateFourGridSection';
import { SoulmateSingleImageSection } from './SoulmateSingleImageSection';
import { SoulmateTwoGridSection } from './SoulmateTwoGridSection';
import { RelatedProjectsSection } from './RelatedProjectsSection';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import { PROJECTS } from '../data/portfolioData';
import {
  saveImageToStorage,
  getImageFromStorage,
  removeImageFromStorage,
} from '../utils/caseStudyImageStorage';

// =========================================================================
// QUICK IMAGE SWAP (SIMPLE NORMAL IMAGES):
// To replace any section image later, just swap the imported file
// or paste any image URL string into these variables. Clean, direct, and simple!
// =========================================================================
import defaultSoulmateBg from '../assets/images/soulmate_wedding_house_1788801817749.jpg';
import defaultSoulmateLogo from '../assets/images/soulmate_logo.svg';

interface SoulmateCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
}

export const SoulmateCaseStudy: React.FC<SoulmateCaseStudyProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject,
  nextProject,
}) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isHeroDragging, setIsHeroDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const heroFileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState<number>(0);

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
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Hero Background Image state (persisted in IndexedDB/localStorage)
  const [customHeroImage, setCustomHeroImage] = useState<string | null>(() => {
    try {
      return localStorage.getItem('soulmate_hero_cover_img');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let isMounted = true;
    getImageFromStorage('soulmate_hero_cover_img').then((stored) => {
      if (isMounted && stored) {
        setCustomHeroImage(stored);
      }
    });

    const handleStorageEvent = (e: CustomEvent<{ key: string; dataUrl: string | null }>) => {
      if (e.detail && e.detail.key === 'soulmate_hero_cover_img') {
        setCustomHeroImage(e.detail.dataUrl || null);
      }
    };
    window.addEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    return () => {
      isMounted = false;
      window.removeEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    };
  }, []);

  // Logo variations image state (persisted locally so user uploads remain visible)
  const [customImage, setCustomImage] = useState<string | null>(() => {
    try {
      return localStorage.getItem('soulmate_logo_variations_img');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let isMounted = true;
    getImageFromStorage('soulmate_logo_variations_img').then((stored) => {
      if (isMounted && stored) {
        setCustomImage(stored);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Normal image references (easy to change anytime)
  const defaultHeroImageUrl = defaultSoulmateBg || 'https://i.pinimg.com/736x/5c/d8/35/5cd835b7fda7f4431f03ca29ad554026.jpg';
  const activeHeroImage = customHeroImage || defaultHeroImageUrl;
  const logoImage = defaultSoulmateLogo;
  // Optional direct URL for logo variations section (or upload via UI):
  const defaultVariationsImageUrl = '';
  const activeVariationsImage = customImage || defaultVariationsImageUrl;

  const handleHeroFileSelect = (file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setCustomHeroImage(dataUrl);
      try {
        await saveImageToStorage('soulmate_hero_cover_img', dataUrl);
      } catch (err) {
        console.warn('Hero image storage save failed:', err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleHeroInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      handleHeroFileSelect(file);
    }
    e.target.value = '';
  };

  const handleHeroDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsHeroDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleHeroFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleResetHeroImage = async () => {
    setCustomHeroImage(null);
    await removeImageFromStorage('soulmate_hero_cover_img');
    if (heroFileInputRef.current) {
      heroFileInputRef.current.value = '';
    }
  };

  const handleFileSelect = (file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setCustomImage(dataUrl);
      try {
        await saveImageToStorage('soulmate_logo_variations_img', dataUrl);
      } catch (err) {
        console.warn('Storage save failed:', err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleResetImage = async () => {
    setCustomImage(null);
    await removeImageFromStorage('soulmate_logo_variations_img');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const scrollToOverview = () => {
    const el = document.getElementById('soulmate-overview-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Dynamic Parallax calculations:
  // - Hero background translates downward at ~0.42x scroll rate inside Section 1,
  //   causing it to move upward on-screen at ~0.58x relative speed with subtle depth
  // - Center logo and brand text lift and gently fade
  // - Section 2 has higher z-index (z-20) with a rounded sheet top (-mt-8 sm:-mt-12) & soft elevation shadow,
  //   scrolling cleanly UP OVER the hero image like a smooth sheet reveal
  const parallaxOffset = scrollY * 0.42;
  const contentFade = Math.max(0, 1 - scrollY / 550);
  const contentShift = scrollY * 0.16;

  return (
    <div
      ref={scrollContainerRef}
      id="soulmate-case-study-modal"
      data-no-inertial-scroll="true"
      onScroll={(e) => setScrollY(e.currentTarget.scrollTop)}
      className="fixed inset-0 z-50 bg-white overflow-y-auto overflow-x-hidden selection:bg-[#E8C4C4]/40 selection:text-[#1A1A1A] text-[#1A1A1A] font-sans animate-in fade-in duration-300"
      style={{ fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
    >
      {/* Universal Page Header (identical on all subpages) */}
      <UniversalHeader
        onBack={onClose}
        currentPage="soulmate"
        scrollContainerRef={scrollContainerRef}
      />

      {/* =======================================================================
          SECTION 1: HERO COVER (CLEAN FULL-SCREEN SECTION MATCHING SPECIFICATION)
          - Single clear background image with parallax depth
          - Logo centered in middle
          - "Soulmate" name in bottom-left corner
          - Theme toggle icon in bottom-right corner
         ======================================================================= */}
      <section
        id="soulmate-hero-first-section"
        onDragEnter={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsHeroDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          e.dataTransfer.dropEffect = 'copy';
          setIsHeroDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsHeroDragging(false);
        }}
        onDrop={handleHeroDrop}
        className="relative w-full h-screen min-h-[640px] flex flex-col justify-between p-6 sm:p-10 lg:p-14 overflow-hidden select-none z-10 bg-[#090909]"
      >
        {/* Hidden file input for hero image upload */}
        <input
          ref={heroFileInputRef}
          type="file"
          id="soulmate-hero-upload-input"
          accept="image/*,.jpg,.jpeg,.png,.webp,.svg,.avif,.bmp"
          className="hidden"
          onClick={(e) => {
            (e.target as HTMLInputElement).value = '';
          }}
          onChange={handleHeroInputChange}
        />

        {/* Drag Overlay on Hero */}
        {isHeroDragging && (
          <div className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center border-4 border-dashed border-[#C9A96E] pointer-events-none transition-all">
            <Upload className="w-14 h-14 text-[#C9A96E] mb-3 animate-bounce" />
            <p className="text-base sm:text-lg font-semibold tracking-wider text-[#FDF8F0] bg-[#1A1A1A]/90 px-6 py-3 rounded-full border border-[#C9A96E]/50 shadow-2xl">
              Drop image here to update Hero background
            </p>
          </div>
        )}

        {/* Full-Screen Hero Background Image with Parallax Movement */}
        <div
          id="soulmate-hero-background-image"
          style={{
            backgroundImage: `url("${activeHeroImage}")`,
            backgroundPosition: 'center 40%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            transform: `translate3d(0, ${parallaxOffset}px, 0)`,
            height: '120vh',
            top: '-10vh',
          }}
          className="absolute inset-x-0 w-full z-0 pointer-events-none will-change-transform"
          aria-hidden="true"
        />

        {/* Top spacer for clean breathing room under UniversalHeader */}
        <div className="relative z-10 w-full h-12" />

        {/* Middle Stage: Showing the Logo in the Center */}
        <div 
          style={{
            transform: `translate3d(0, ${contentShift}px, 0)`,
            opacity: contentFade,
          }}
          className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto py-12 px-4 will-change-transform transition-opacity duration-75"
        >
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            {/* Normal Logo Image (Centered) */}
            <img
              id="soulmate-center-logo-image"
              src={logoImage}
              alt="Soulmate Logo"
              referrerPolicy="no-referrer"
              className="w-auto max-w-[85vw] max-h-28 sm:max-h-40 md:max-h-48 object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Bottom Bar: Name in Corner */}
        <div 
          style={{
            transform: `translate3d(0, ${contentShift * 0.7}px, 0)`,
            opacity: contentFade,
          }}
          className="relative z-10 w-full flex items-end justify-between pt-6 will-change-transform transition-opacity duration-75"
        >
          {/* Bottom-Left Corner: Showing the Name */}
          <div>
            <h1
              id="soulmate-corner-brand-name"
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] font-normal"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Soulmate
            </h1>
            <p className="text-white text-xs sm:text-sm tracking-[0.25em] uppercase mt-1.5 font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              Wedding House & Luxury Identity
            </p>
          </div>
        </div>
      </section>

      {/* =======================================================================
          SECTION 2: BRANDING & PACKAGING OVERVIEW
          - Elevated z-index (z-20) with soft top elevation shadow & subtle overlap
          - Creates the physical sheet/curtain effect scrolling smoothly over the hero image
          - Background: Pure White (#FFFFFF) in default mode, Deep Charcoal (#1A1A1A) in dark mode
          - Primary Font: Modern Serif (Playfair Display)
          - Secondary Font: Clean Sans-Serif (Montserrat / Poppins)
         ======================================================================= */}
      <section
        id="soulmate-overview-section"
        className={`relative z-20 w-full transition-colors duration-300 rounded-t-[32px] sm:rounded-t-[44px] -mt-8 sm:-mt-12 shadow-[0_-25px_60px_rgba(0,0,0,0.20)] ${
          isDarkMode ? 'bg-[#141414] text-[#FDF8F0]' : 'bg-white text-[#1A1A1A]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 pt-16 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 lg:pb-14">
          {/* Main Section Heading */}
          <h2
            id="soulmate-section-heading"
            className={`text-3xl sm:text-4xl lg:text-[46px] tracking-tight mb-14 sm:mb-20 lg:mb-24 font-normal ${
              isDarkMode ? 'text-[#FDF8F0]' : 'text-[#1A1A1A]'
            }`}
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Branding &amp; Packaging
          </h2>

          {/* 2-Column Editorial Grid matching screenshot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            {/* Left Column: THE PROJECT SUMMARY : */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <h3
                className={`text-xs sm:text-[13px] tracking-[0.2em] uppercase font-semibold ${
                  isDarkMode ? 'text-[#C9A96E]' : 'text-[#8C7A54]'
                }`}
              >
                THE PROJECT SUMMARY :
              </h3>

              <div
                className={`space-y-4 sm:space-y-6 text-base sm:text-lg lg:text-[18px] leading-[1.8] font-normal ${
                  isDarkMode ? 'text-[#E0DBD3]' : 'text-[#2E2E2E]'
                }`}
              >
                <p>
                  SoulMate is a premium wedding house that curates timeless, elegant celebrations for couples seeking a deeply personalized experience.
                </p>
                <p>
                  From intimate ceremonies to grand receptions, SoulMate brings together bespoke planning, exquisite design, and heartfelt storytelling—transforming wedding dreams into unforgettable realities.
                </p>
              </div>
            </div>

            {/* Right Column: SEGMENT : & NICHE : */}
            <div className="lg:col-span-5 space-y-10 sm:space-y-14 lg:pl-4">
              {/* Segment */}
              <div className="space-y-3 sm:space-y-4">
                <h3
                  className={`text-xs sm:text-[13px] tracking-[0.2em] uppercase font-semibold ${
                    isDarkMode ? 'text-[#C9A96E]' : 'text-[#8C7A54]'
                  }`}
                >
                  SEGMENT :
                </h3>
                <p
                  className={`text-base sm:text-lg lg:text-[18px] font-medium ${
                    isDarkMode ? 'text-[#FDF8F0]' : 'text-[#1A1A1A]'
                  }`}
                >
                  Logo &amp; Branding
                </p>
              </div>

              {/* Niche */}
              <div className="space-y-3 sm:space-y-4">
                <h3
                  className={`text-xs sm:text-[13px] tracking-[0.2em] uppercase font-semibold ${
                    isDarkMode ? 'text-[#C9A96E]' : 'text-[#8C7A54]'
                  }`}
                >
                  NICHE :
                </h3>
                <p
                  className={`text-base sm:text-lg lg:text-[18px] font-medium uppercase tracking-wide ${
                    isDarkMode ? 'text-[#FDF8F0]' : 'text-[#1A1A1A]'
                  }`}
                >
                  LIFESTYLE, HOSPITALITY &amp; LUXURY EVENTS
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          SECTION 3: LOGO VARIATIONS (EDITORIAL SHOWCASE SECTION WITH REFINED GAPS)
          - Generous breathing room: doesn't touch the screen walls
          - Soft rounded corners (rounded-2xl) matching modern portfolio case studies
          - Full-width presence within safe gutters
          - Interactive upload / drag-and-drop support
         ======================================================================= */}
      <section
        id="soulmate-logo-variations-section"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative w-full py-2 sm:py-3 lg:py-3.5 transition-colors duration-300 select-none ${
          isDarkMode ? 'bg-[#141414]' : 'bg-white'
        }`}
      >
        {/* Section Container with responsive gutters so it doesn't touch the wall */}
        <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div
            className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-colors duration-300 group ${
              isDarkMode
                ? 'bg-[#181818] border-neutral-800'
                : 'bg-white border-neutral-200/80'
            }`}
          >
            {/* Display Image or Default Artboard */}
            {activeVariationsImage ? (
              <img
                src={activeVariationsImage}
                alt="Soulmate Logo Variations"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-contain"
              />
            ) : (
              <LogoVariationsArtboard className="w-full" />
            )}

            {/* Discreet Hover Control in top corner to change or reset section image */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <input
                ref={fileInputRef}
                type="file"
                id="soulmate-logo-upload-input"
                accept="image/*,.jpg,.jpeg,.png,.webp,.svg,.avif,.bmp"
                className="hidden"
                onClick={(e) => {
                  (e.target as HTMLInputElement).value = '';
                }}
                onChange={handleInputChange}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/80 hover:bg-black text-white backdrop-blur-md transition-all shadow-lg cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span>Change Image</span>
              </button>

              {customImage && (
                <button
                  type="button"
                  onClick={handleResetImage}
                  title="Reset to default artboard"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-black/60 hover:bg-black/80 text-neutral-300 hover:text-white backdrop-blur-md transition-all shadow-lg cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}
            </div>

            {/* Drag & Drop Feedback Overlay */}
            {isDragging && (
              <div className="absolute inset-0 z-30 bg-[#C9A96E]/25 backdrop-blur-xs flex flex-col items-center justify-center border-4 border-dashed border-[#C9A96E] pointer-events-none rounded-2xl sm:rounded-3xl">
                <Upload className="w-12 h-12 text-[#C9A96E] mb-3 animate-bounce" />
                <p className="text-base font-bold tracking-widest uppercase text-[#1A1A1A] bg-white/95 px-6 py-2.5 rounded-full shadow-lg">
                  Drop image to update section
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =======================================================================
          SECTION 4: 4-IMAGE SHOWCASE GRID (2 ON TOP, 2 BENEATH)
          - Clean pure white background matching case study aesthetic
          - 2x2 layout: 2 side-by-side on top, 2 side-by-side beneath
          - Refined gaps and margins with rounded corners
          - Interactive upload & drag-and-drop support for all 4 slots
         ======================================================================= */}
      <SoulmateFourGridSection isDarkMode={isDarkMode} />

      {/* =======================================================================
          SECTION 5: SINGLE IMAGE SHOWCASE SECTION
          - Clean pure white background matching case study aesthetic
          - Single full-width image section with refined safe gutters & rounded corners
          - Behaves as a dedicated section, naturally adapting to the image's real size
          - Interactive upload & drag-and-drop support
         ======================================================================= */}
      <SoulmateSingleImageSection
        id="soulmate-brand-application-section-1"
        storageKey="soulmate_brand_application_img_1"
        isDarkMode={isDarkMode}
        altText="Soulmate Brand Application Showcase 1"
        title="SOL Mate Application"
        subtitle="Brand Identity & Editorial Presentation"
      />

      {/* =======================================================================
          SECTION 6: SINGLE IMAGE SHOWCASE SECTION (ADDITIONAL FULL SECTION)
          - Clean pure white background matching case study aesthetic
          - Single full-width image section with refined safe gutters & rounded corners
          - Behaves as a dedicated section, naturally adapting to the image's real size
          - Interactive upload & drag-and-drop support with independent storage
         ======================================================================= */}
      <SoulmateSingleImageSection
        id="soulmate-brand-application-section-2"
        storageKey="soulmate_brand_application_img_2"
        isDarkMode={isDarkMode}
        altText="Soulmate Brand Application Showcase 2"
        title="SOL Mate Collateral"
        subtitle="Signage, Packaging & Environmental Graphics"
      />

      {/* =======================================================================
          SECTION 7: 2-IMAGE SIDE-BY-SIDE SHOWCASE GRID
          - Clean pure white background matching case study aesthetic
          - Two images side-by-side on desktop with generous gutters & rounded corners
          - Naturally expands to real image dimensions without cropping
          - Interactive upload & drag-and-drop support for both slots
         ======================================================================= */}
      <SoulmateTwoGridSection isDarkMode={isDarkMode} />

      {/* =======================================================================
          SECTION 8: SINGLE IMAGE SHOWCASE SECTION
          - Clean pure white background matching case study aesthetic
          - Single full-width image section with refined safe gutters & rounded corners
          - Naturally expands to real image dimensions without cropping
          - Interactive upload & drag-and-drop support with independent storage
         ======================================================================= */}
      <SoulmateSingleImageSection
        id="soulmate-brand-application-section-3"
        storageKey="soulmate_brand_application_img_3"
        isDarkMode={isDarkMode}
        altText="Soulmate Brand Application Showcase 3"
        title="SOL Mate Experience"
        subtitle="Visual Identity, Packaging & Brand World"
      />

      {/* =======================================================================
          SECTION 9: RELATED PROJECTS SHOWCASE CAROUSEL (WHITE THEME)
         ======================================================================= */}
      <RelatedProjectsSection
        onSelectProject={onSelectProject}
        allProjects={PROJECTS}
        currentProjectId={project.id}
        variant={isDarkMode ? 'dark' : 'light'}
      />

      {/* =======================================================================
          HOMEPAGE FOOTER (WHITE THEME)
         ======================================================================= */}
      <Footer
        variant={isDarkMode ? 'dark' : 'light'}
        bgClassName={isDarkMode ? 'bg-[#0D0D0D]' : 'bg-white'}
        onScrollToTop={() => {
          const modalEl = document.getElementById('soulmate-case-study-modal');
          if (modalEl) {
            modalEl.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onNavigate={(targetId) => {
          onClose();
          setTimeout(() => {
            const el = document.getElementById(targetId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }}
      />
    </div>
  );
};
