import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  Upload,
  RotateCcw,
} from 'lucide-react';
import { Project } from '../types';
import { VeloraLockupArtboard } from './VeloraLockupArtboard';
import { CaseStudySingleImageSection } from './SoulmateSingleImageSection';
import { VeloraTwoGridSection } from './VeloraTwoGridSection';
import { RelatedProjectsSection } from './RelatedProjectsSection';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import { PROJECTS } from '../data/portfolioData';
import veloraLookbookEditorialImg from '../assets/images/regenerated_image_1789748480102.jpg';
import {
  saveImageToStorage,
  getImageFromStorage,
  removeImageFromStorage,
  getSynchronousImageFromStorage,
} from '../utils/caseStudyImageStorage';

interface VeloraCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
}

export const VeloraCaseStudy: React.FC<VeloraCaseStudyProps> = ({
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

  // Hero Background Image state (persisted in IndexedDB/localStorage/MEMORY_CACHE)
  const [customHeroImage, setCustomHeroImage] = useState<string | null>(() => {
    return getSynchronousImageFromStorage('velora_hero_cover_img');
  });

  useEffect(() => {
    let isMounted = true;
    getImageFromStorage('velora_hero_cover_img').then((stored) => {
      if (isMounted && stored) {
        setCustomHeroImage(stored);
      }
    });

    const handleStorageEvent = (e: CustomEvent<{ key: string; dataUrl: string | null }>) => {
      if (e.detail && e.detail.key === 'velora_hero_cover_img') {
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
    return getSynchronousImageFromStorage('velora_logo_variations_img');
  });

  useEffect(() => {
    let isMounted = true;
    getImageFromStorage('velora_logo_variations_img').then((stored) => {
      if (isMounted && stored) {
        setCustomImage(stored);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Use only the real decided image. The previously removed Cloudinary image is eliminated completely
  // so it never appears for a glance on initial load.
  const activeHeroImage = customHeroImage;
  const activeVariationsImage = customImage || null;

  const handleHeroFileSelect = (file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setCustomHeroImage(dataUrl);
      try {
        await saveImageToStorage('velora_hero_cover_img', dataUrl);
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
    await removeImageFromStorage('velora_hero_cover_img');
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
        await saveImageToStorage('velora_logo_variations_img', dataUrl);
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
    await removeImageFromStorage('velora_logo_variations_img');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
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
      id="velora-case-study-modal"
      data-no-inertial-scroll="true"
      onScroll={(e) => setScrollY(e.currentTarget.scrollTop)}
      className="fixed inset-0 z-50 bg-white overflow-y-auto overflow-x-hidden selection:bg-[#D0AF60]/30 selection:text-[#1A1A1A] text-[#1A1A1A] font-sans animate-in fade-in duration-300"
      style={{ fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
    >
      {/* Universal Page Header (identical on all subpages) */}
      <UniversalHeader
        onBack={onClose}
        currentPage="velora"
        scrollContainerRef={scrollContainerRef}
      />

      {/* =======================================================================
          SECTION 1: HERO COVER (CLEAN FULL-SCREEN SECTION MATCHING SPECIFICATION)
          - Single clear background image with parallax depth
          - Center logo mark showcase
          - Night & Day mode changer button in bottom-right corner
         ======================================================================= */}
      <section
        id="velora-hero-first-section"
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
          id="velora-hero-upload-input"
          accept="image/*,.jpg,.jpeg,.png,.webp,.svg,.avif,.bmp"
          className="hidden"
          onClick={(e) => {
            (e.target as HTMLInputElement).value = '';
          }}
          onChange={handleHeroInputChange}
        />

        {/* Drag Overlay on Hero */}
        {isHeroDragging && (
          <div className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center border-4 border-dashed border-[#D0AF60] pointer-events-none transition-all">
            <Upload className="w-14 h-14 text-[#D0AF60] mb-3 animate-bounce" />
            <p className="text-base sm:text-lg font-semibold tracking-wider text-[#FAF7F2] bg-[#1A1A1A]/90 px-6 py-3 rounded-full border border-[#D0AF60]/50 shadow-2xl">
              Drop image here to update Velora Hero background
            </p>
          </div>
        )}

        {/* Full-Screen Hero Background Image with Parallax Movement */}
        {activeHeroImage && (
          <div
            id="velora-hero-background-image"
            style={{
              backgroundImage: `url("${activeHeroImage}")`,
              backgroundPosition: 'center 40%',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              transform: `translate3d(0, ${parallaxOffset}px, 0)`,
              height: '120vh',
              top: '-10vh',
            }}
            className="absolute inset-x-0 w-full z-0 pointer-events-none will-change-transform transition-opacity duration-300"
            aria-hidden="true"
          />
        )}

        {/* Top spacer for clean breathing room under UniversalHeader */}
        <div className="relative z-10 w-full h-12" />

        {/* Middle Stage: Empty spacer so top & bottom bars remain spaced properly */}
        <div className="relative z-10 flex-1" />

        {/* Bottom Bar */}
        <div
          style={{
            transform: `translate3d(0, ${contentShift * 0.7}px, 0)`,
            opacity: contentFade,
          }}
          className="relative z-10 w-full flex items-end justify-between pt-6 will-change-transform transition-opacity duration-75"
        >
          {/* Bottom-left corner heading and subheading removed per user request */}
        </div>
      </section>

      {/* =======================================================================
          SECTION 2: BRANDING & PACKAGING OVERVIEW
          - Elevated z-index (z-20) with soft top elevation shadow & subtle overlap
          - Creates the physical sheet/curtain effect scrolling smoothly over the hero image
          - Background: Pure White (#FFFFFF) in default mode, Deep Charcoal (#141414) in dark mode
          - Primary Font: Modern Serif (Playfair Display)
          - Secondary Font: Clean Sans-Serif (Montserrat / Poppins)
         ======================================================================= */}
      <section
        id="velora-overview-section"
        className={`relative z-20 w-full transition-colors duration-300 rounded-t-[32px] sm:rounded-t-[44px] -mt-8 sm:-mt-12 shadow-[0_-25px_60px_rgba(0,0,0,0.20)] ${
          isDarkMode ? 'bg-[#141414] text-[#FAF7F2]' : 'bg-white text-[#1A1A1A]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 pt-16 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 lg:pb-14">
          {/* Main Section Heading */}
          <h2
            id="velora-section-heading"
            className={`text-3xl sm:text-4xl lg:text-[46px] tracking-tight mb-14 sm:mb-20 lg:mb-24 font-normal ${
              isDarkMode ? 'text-[#FAF7F2]' : 'text-[#1A1A1A]'
            }`}
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Branding &amp; Packaging
          </h2>

          {/* 2-Column Editorial Grid matching reference layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            {/* Left Column: THE PROJECT SUMMARY : */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <h3
                className={`text-xs sm:text-[13px] tracking-[0.2em] uppercase font-semibold ${
                  isDarkMode ? 'text-[#D0AF60]' : 'text-[#9A7D3C]'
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
                  Velora is a contemporary luxury womenswear and premium apparel label inspired by grace, poise, and transformation. The brand needed an iconic identity that feels like a quiet exhale: symmetrical, timeless, and effortlessly sophisticated across every touchpoint.
                </p>
                <p>
                  Inspired by the form of a deer and the organic symmetry of modern leaves, the mark subtly shapes the letter &ldquo;V&rdquo;&mdash;creating instant recognition. From bespoke runway collections to woven labels, embossed gift boxes, and architectural storefronts, Velora exemplifies modern couture refinement.
                </p>
              </div>
            </div>

            {/* Right Column: SEGMENT : & NICHE : */}
            <div className="lg:col-span-5 space-y-10 sm:space-y-14 lg:pl-4">
              {/* Segment */}
              <div className="space-y-3 sm:space-y-4">
                <h3
                  className={`text-xs sm:text-[13px] tracking-[0.2em] uppercase font-semibold ${
                    isDarkMode ? 'text-[#D0AF60]' : 'text-[#9A7D3C]'
                  }`}
                >
                  SEGMENT :
                </h3>
                <p
                  className={`text-base sm:text-lg lg:text-[18px] font-medium ${
                    isDarkMode ? 'text-[#FAF7F2]' : 'text-[#1A1A1A]'
                  }`}
                >
                  Logo &amp; Branding
                </p>
              </div>

              {/* Niche */}
              <div className="space-y-3 sm:space-y-4">
                <h3
                  className={`text-xs sm:text-[13px] tracking-[0.2em] uppercase font-semibold ${
                    isDarkMode ? 'text-[#D0AF60]' : 'text-[#9A7D3C]'
                  }`}
                >
                  NICHE :
                </h3>
                <p
                  className={`text-base sm:text-lg lg:text-[18px] font-medium uppercase tracking-wide ${
                    isDarkMode ? 'text-[#FAF7F2]' : 'text-[#1A1A1A]'
                  }`}
                >
                  HAUTE COUTURE, LUXURY APPAREL &amp; LIFESTYLE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          SECTION 3: LOGO VARIATIONS (EDITORIAL SHOWCASE SECTION WITH REFINED GAPS)
          - Generous breathing room: doesn't touch the screen walls
          - Soft rounded corners (rounded-2xl sm:rounded-3xl)
          - Full-width presence within safe gutters
          - Interactive upload / drag-and-drop support with persistence
         ======================================================================= */}
      <section
        id="velora-logo-variations-section"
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
        <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div
            className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-colors duration-300 group ${
              isDarkMode
                ? 'bg-[#181818] border-neutral-800'
                : 'bg-white border-neutral-200/80'
            }`}
          >
            {/* Display Custom Uploaded Image or Default Master Lockup Artboard */}
            {activeVariationsImage ? (
              <img
                src={activeVariationsImage}
                alt="Velora Logo Variations"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-contain"
              />
            ) : (
              <VeloraLockupArtboard className="w-full" />
            )}

            {/* Discreet Hover Control in top corner to change or reset section image */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <input
                ref={fileInputRef}
                type="file"
                id="velora-logo-upload-input"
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
                <Upload className="w-3.5 h-3.5 text-[#D0AF60]" />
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
              <div className="absolute inset-0 z-30 bg-[#D0AF60]/25 backdrop-blur-xs flex flex-col items-center justify-center border-4 border-dashed border-[#D0AF60] pointer-events-none rounded-2xl sm:rounded-3xl">
                <Upload className="w-12 h-12 text-[#D0AF60] mb-3 animate-bounce" />
                <p className="text-base font-bold tracking-widest uppercase text-[#1A1A1A] bg-white/95 px-6 py-2.5 rounded-full shadow-lg">
                  Drop image to update section
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =======================================================================
          SECTION 4: 2-IMAGE SHOWCASE SECTION (PACKAGING & APPAREL SUITE)
          - Two images side-by-side on desktop with generous gutters & rounded corners
          - Naturally expands to real image dimensions without cropping
          - Interactive upload & drag-and-drop support for both slots
         ======================================================================= */}
      <VeloraTwoGridSection
        id="velora-brand-application-section-packaging"
        isDarkMode={isDarkMode}
        storageKey1="velora_grid_image_0"
        storageKey2="velora_grid_image_1"
        defaultImageUrl1="https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop"
        defaultImageUrl2="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop"
        altText1="Velora Luxury Packaging Presentation Box"
        altText2="Velora Minimalist Hang Tags & Garment Details"
      />

      {/* =======================================================================
          SECTION 5: SINGLE IMAGE SHOWCASE SECTION (LOOKBOOK & EDITORIAL)
          - Single full-width image section with refined safe gutters & rounded corners
          - Behaves as a dedicated section, naturally adapting to the image's real size
          - Interactive upload & drag-and-drop support with independent storage
         ======================================================================= */}
      <CaseStudySingleImageSection
        id="velora-brand-application-section-1"
        storageKey="velora_brand_application_img_1_lookbook"
        isDarkMode={isDarkMode}
        altText="Velora Lookbook & Runway Presentation"
        title="VELORA Lookbook"
        subtitle="Autumn / Winter Runway & Editorial Campaign"
        defaultImageUrl={veloraLookbookEditorialImg}
      />

      {/* =======================================================================
          SECTION 6: SINGLE IMAGE SHOWCASE SECTION (PACKAGING & COLLATERAL)
          - Single full-width image section with refined safe gutters & rounded corners
          - Behaves as a dedicated section, naturally adapting to the image's real size
          - Interactive upload & drag-and-drop support with independent storage
         ======================================================================= */}
      <CaseStudySingleImageSection
        id="velora-brand-application-section-2"
        storageKey="velora_brand_application_img_2"
        isDarkMode={isDarkMode}
        altText="Velora Packaging, Stationery & Collateral"
        title="VELORA Collateral"
        subtitle="Luxury Stationery, Embossed Identity & Gold Foil Details"
        defaultImageUrl="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1600&auto=format&fit=crop"
      />

      {/* =======================================================================
          SECTION 7: SINGLE IMAGE SHOWCASE SECTION (ATELIER CRAFTSMANSHIP)
          - Single full-width image section with refined safe gutters & rounded corners
          - Naturally expands to real image dimensions without cropping
          - Interactive upload & drag-and-drop support with independent storage
         ======================================================================= */}
      <CaseStudySingleImageSection
        id="velora-brand-application-section-craft"
        storageKey="velora_two_grid_image_0"
        fallbackStorageKeys={['velora_two_grid_image_1', 'velora_brand_application_img_5']}
        isDarkMode={isDarkMode}
        altText="Velora Atelier & Craftsmanship Details"
        title="VELORA Atelier & Craftsmanship"
        subtitle="Bespoke Woven Labels, Fine Silk Lining & Gold Embossed Accents"
        defaultImageUrl="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600&auto=format&fit=crop"
      />

      {/* =======================================================================
          SECTION 8: SINGLE IMAGE SHOWCASE SECTION (FLAGSHIP EXPERIENCE)
          - Single full-width image section with refined safe gutters & rounded corners
          - Naturally expands to real image dimensions without cropping
          - Interactive upload & drag-and-drop support with independent storage
         ======================================================================= */}
      <CaseStudySingleImageSection
        id="velora-brand-application-section-3"
        storageKey="velora_brand_application_img_3"
        isDarkMode={isDarkMode}
        altText="Velora Flagship Boutique Experience"
        title="VELORA Experience"
        subtitle="Architectural Atmosphere, Spatial Signage & Brand World"
        defaultImageUrl="https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1600&auto=format&fit=crop"
      />

      {/* =======================================================================
          SECTION 9: SINGLE IMAGE SHOWCASE SECTION (BRAND ARCHITECTURE & SPATIAL IDENTITY)
          - Additional dedicated single-image section for remaining brand asset
          - Clean responsive gutters & rounded corners
          - Interactive upload, drag-and-drop & reset with independent storage
         ======================================================================= */}
      <CaseStudySingleImageSection
        id="velora-brand-application-section-4"
        storageKey="velora_brand_application_img_4"
        fallbackStorageKeys={['velora_brand_application_img_extra', 'velora_grid_image_2', 'velora_grid_image_3', 'velora_two_grid_image_1']}
        isDarkMode={isDarkMode}
        altText="Velora Brand Architecture & Spatial Presence"
        title="VELORA Spatial & Brand World"
        subtitle="Identity System, Environmental Graphics & Premium Brand Touchpoints"
        defaultImageUrl="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop"
      />

      {/* =======================================================================
          SECTION 10: RELATED PROJECTS SHOWCASE CAROUSEL
         ======================================================================= */}
      <RelatedProjectsSection
        onSelectProject={onSelectProject}
        allProjects={PROJECTS}
        currentProjectId={project.id}
        variant={isDarkMode ? 'dark' : 'light'}
      />

      {/* =======================================================================
          HOMEPAGE FOOTER (MATCHING DESIGN)
         ======================================================================= */}
      <Footer
        variant={isDarkMode ? 'dark' : 'light'}
        bgClassName={isDarkMode ? 'bg-[#0D0D0D]' : 'bg-white'}
        onScrollToTop={() => {
          const modalEl = document.getElementById('velora-case-study-modal');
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
