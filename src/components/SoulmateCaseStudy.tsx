import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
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
import defaultSoulmateLogo from '../assets/images/soulmate_logo.svg';

const defaultSoulmateBg = 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop';
const soulmateCoverImg = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop';

interface SoulmateCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const SoulmateCaseStudy: React.FC<SoulmateCaseStudyProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject,
  nextProject,
  isDarkMode: propIsDarkMode,
  onToggleTheme,
}) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof propIsDarkMode === 'boolean') return propIsDarkMode;
    if (typeof document !== 'undefined') {
      return (
        document.documentElement.classList.contains('dark') ||
        localStorage.getItem('portfolio_theme_dark') === 'true'
      );
    }
    return false;
  });

  useEffect(() => {
    if (typeof propIsDarkMode === 'boolean') {
      setIsDarkMode(propIsDarkMode);
    }
  }, [propIsDarkMode]);

  useEffect(() => {
    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ isDark: boolean }>;
      if (typeof customEvent.detail?.isDark === 'boolean') {
        setIsDarkMode(customEvent.detail.isDark);
      } else if (typeof document !== 'undefined') {
        setIsDarkMode(document.documentElement.classList.contains('dark'));
      }
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'portfolio_theme_dark') {
        setIsDarkMode(e.newValue === 'true');
      }
    };
    window.addEventListener('portfolio-theme-change', handleThemeChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('portfolio-theme-change', handleThemeChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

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

  // Always use the real Soulmate cover image for all users on launch
  const defaultHeroImageUrl = soulmateCoverImg;
  const activeHeroImage = customHeroImage || defaultHeroImageUrl;
  const logoImage = defaultSoulmateLogo;
  // Optional direct URL for logo variations section:
  const defaultVariationsImageUrl = '';
  const activeVariationsImage = customImage || defaultVariationsImageUrl;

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
      className={`fixed inset-0 z-50 overflow-y-auto overflow-x-hidden font-sans transition-colors duration-300 selection:bg-[#E8C4C4]/40 selection:text-[#1A1A1A] animate-in fade-in duration-300 ${
        isDarkMode ? 'bg-[#141414] text-[#FDF8F0]' : 'bg-white text-[#1A1A1A]'
      }`}
      style={{ fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
    >
      {/* Universal Page Header (identical on all subpages) */}
      <UniversalHeader
        onBack={onClose}
        currentPage="soulmate"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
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
        className="relative w-full h-screen min-h-[640px] flex flex-col justify-between p-6 sm:p-10 lg:p-14 overflow-hidden select-none bg-[#090909]"
      >
        {/* Full-Screen Hero Background Image (Scrolls naturally up with section) */}
        <div
          id="soulmate-hero-background-image"
          style={{
            backgroundImage: `url("${activeHeroImage}")`,
            backgroundPosition: 'center 40%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          aria-hidden="true"
        />

        {/* Top spacer for clean breathing room under UniversalHeader */}
        <div className="relative z-10 w-full h-12" />

        {/* Middle Stage: Showing the Logo in the Center */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto py-12 px-4">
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

        {/* Bottom Bar */}
        <div className="relative z-10 w-full flex items-end justify-between pt-6">
          {/* Bottom-left corner heading and subheading removed per user request */}
        </div>
      </section>

      {/* =======================================================================
          SECTION 2: BRANDING & PACKAGING OVERVIEW
          - Background: Pure White (#FFFFFF) in default mode, Deep Charcoal (#1A1A1A) in dark mode
          - Primary Font: Modern Serif (Playfair Display)
          - Secondary Font: Clean Sans-Serif (Montserrat / Poppins)
         ======================================================================= */}
      <section
        id="soulmate-overview-section"
        className={`relative z-20 w-full transition-colors duration-300 rounded-t-[32px] sm:rounded-t-[44px] ${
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
        className={`relative w-full py-2 sm:py-3 lg:py-3.5 transition-colors duration-300 select-none ${
          isDarkMode ? 'bg-[#141414]' : 'bg-white'
        }`}
      >
        {/* Section Container with responsive gutters so it doesn't touch the wall */}
        <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div
            className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-colors duration-300 ${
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
          </div>
        </div>
      </section>

      {/* =======================================================================
          SECTION 4: 4-IMAGE SHOWCASE GRID (2 ON TOP, 2 BENEATH)
          - Clean pure white background matching case study aesthetic
          - 2x2 layout: 2 side-by-side on top, 2 side-by-side beneath
          - Refined gaps and margins with rounded corners
         ======================================================================= */}
      <SoulmateFourGridSection isDarkMode={isDarkMode} />

      {/* =======================================================================
          SECTION 5: SINGLE IMAGE SHOWCASE SECTION
          - Clean pure white background matching case study aesthetic
          - Single full-width image section with refined safe gutters & rounded corners
          - Behaves as a dedicated section, naturally adapting to the image's real size
         ======================================================================= */}
      <SoulmateSingleImageSection
        id="soulmate-brand-application-section-1"
        storageKey="soulmate_brand_application_img_1"
        isDarkMode={isDarkMode}
        altText="Soulmate Brand Application Showcase 1"
        title="SOL Mate Application"
        subtitle="Brand Identity & Editorial Presentation"
        defaultImageUrl="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop"
      />

      {/* =======================================================================
          SECTION 6: SINGLE IMAGE SHOWCASE SECTION (ADDITIONAL FULL SECTION)
          - Clean pure white background matching case study aesthetic
          - Single full-width image section with refined safe gutters & rounded corners
          - Behaves as a dedicated section, naturally adapting to the image's real size
         ======================================================================= */}
      <SoulmateSingleImageSection
        id="soulmate-brand-application-section-2"
        storageKey="soulmate_brand_application_img_2"
        isDarkMode={isDarkMode}
        altText="Soulmate Brand Application Showcase 2"
        title="SOL Mate Collateral"
        subtitle="Signage, Packaging & Environmental Graphics"
        defaultImageUrl="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop"
      />

      {/* =======================================================================
          SECTION 7: 2-IMAGE SIDE-BY-SIDE SHOWCASE GRID
          - Clean pure white background matching case study aesthetic
          - Two images side-by-side on desktop with generous gutters & rounded corners
          - Naturally expands to real image dimensions without cropping
         ======================================================================= */}
      <SoulmateTwoGridSection isDarkMode={isDarkMode} />

      {/* =======================================================================
          SECTION 8: SINGLE IMAGE SHOWCASE SECTION
          - Clean pure white background matching case study aesthetic
          - Single full-width image section with refined safe gutters & rounded corners
          - Naturally expands to real image dimensions without cropping
         ======================================================================= */}
      <SoulmateSingleImageSection
        id="soulmate-brand-application-section-3"
        storageKey="soulmate_brand_application_img_3"
        isDarkMode={isDarkMode}
        altText="Soulmate Brand Application Showcase 3"
        title="SOL Mate Experience"
        subtitle="Visual Identity, Packaging & Brand World"
        defaultImageUrl="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1600&auto=format&fit=crop"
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
