import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Sparkles,
  ChevronDown,
  Wand2,
  Upload,
  RotateCcw,
  Check,
  Eye,
  Camera
} from 'lucide-react';
import { LOGO_SLIDES, ALL_LOGOS_COVER, LogoSlideItem } from '../data/logoSlideData';

interface BrandIdentityShowcaseProps {
  isOpen: boolean;
  onClose: () => void;
  onContactClick: () => void;
}

export const BrandIdentityShowcase: React.FC<BrandIdentityShowcaseProps> = ({
  isOpen,
  onClose,
  onContactClick,
}) => {
  // Local state for dynamic replacement from PC
  const [slides, setSlides] = useState<LogoSlideItem[]>(LOGO_SLIDES);
  const [coverImageUrl, setCoverImageUrl] = useState<string>(ALL_LOGOS_COVER.imageUrl);
  const [isEditMode, setIsEditMode] = useState<boolean>(true);

  // Hidden file inputs
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const slideInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const cornerInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  // Sync with ALL_LOGOS_COVER and LOGO_SLIDES when they change
  useEffect(() => {
    setCoverImageUrl(ALL_LOGOS_COVER.imageUrl);
  }, [ALL_LOGOS_COVER.imageUrl]);

  useEffect(() => {
    setSlides(LOGO_SLIDES);
  }, []);

  // ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // File upload handlers
  const handleCoverUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setCoverImageUrl(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleSlideImageUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setSlides((prev) =>
        prev.map((s) => (s.id === id ? { ...s, imageUrl: dataUrl } : s))
      );
    };
    reader.readAsDataURL(file);
  };

  const handleCornerIconUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setSlides((prev) =>
        prev.map((s) => (s.id === id ? { ...s, cornerIconUrl: dataUrl } : s))
      );
    };
    reader.readAsDataURL(file);
  };

  const handleResetSlide = (id: string) => {
    const original = LOGO_SLIDES.find((s) => s.id === id);
    if (original) {
      setSlides((prev) =>
        prev.map((s) => (s.id === id ? { ...s, imageUrl: original.imageUrl, cornerIconUrl: original.cornerIconUrl } : s))
      );
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        id="brand-identity-showcase-modal"
        data-no-inertial-scroll="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[120] bg-black text-white overflow-y-auto overflow-x-hidden selection:bg-neutral-800"
      >
        {/* Floating Minimal Exit & Action Bar */}
        <div 
          id="showcase-top-bar"
          className="fixed top-6 left-6 right-6 z-50 flex items-center justify-between pointer-events-none"
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="showcase-exit-btn"
              onClick={onClose}
              type="button"
              className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/90 hover:bg-neutral-800 text-white/90 text-xs font-mono tracking-wider backdrop-blur-md border border-white/10 transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>EXIT SHOWCASE (ESC)</span>
            </button>

            {/* Wand / Edit Mode Toggle Button */}
            <button
              id="showcase-edit-mode-toggle-btn"
              onClick={() => setIsEditMode(!isEditMode)}
              type="button"
              className={`pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono tracking-wider backdrop-blur-md border transition-all duration-200 cursor-pointer shadow-lg active:scale-95 ${
                isEditMode
                  ? 'bg-blue-600/90 hover:bg-blue-500 text-white border-blue-400/50 shadow-blue-500/20'
                  : 'bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 border-white/10'
              }`}
              title="Toggle wand image replace buttons"
            >
              <Wand2 className="w-3.5 h-3.5 text-blue-200" />
              <span className="hidden sm:inline">{isEditMode ? 'WAND / REPLACE: ON' : 'PREVIEW MODE'}</span>
              <span className="sm:hidden">{isEditMode ? 'WAND: ON' : 'PREVIEW'}</span>
            </button>
          </div>

          <button
            id="showcase-commission-btn"
            onClick={() => {
              onClose();
              onContactClick();
            }}
            type="button"
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff4500] hover:bg-[#e03d00] text-white text-xs font-mono font-bold tracking-wider backdrop-blur-md transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>COMMISSION LOGO</span>
          </button>
        </div>

        {/* Hidden File Input for All Logos Cover */}
        <input
          type="file"
          accept="image/*,.svg"
          ref={coverInputRef}
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleCoverUpload(e.target.files[0]);
            }
          }}
        />

        {/* ========================================================
            PAGE 1: ALL LOGOS SHOWN TOGETHER (HERO COVER)
           ======================================================== */}
        <section 
          id="showcase-cover-section"
          className="min-h-screen w-full relative bg-[#09090B] text-white flex flex-col justify-between p-8 sm:p-14 lg:p-20 border-b border-neutral-900 group/cover"
        >
          {/* Top metadata */}
          <div 
            id="cover-top-meta"
            className="w-full flex items-center justify-between text-xs sm:text-sm font-mono tracking-[0.25em] uppercase text-neutral-400"
          >
            <span id="cover-title-text">{ALL_LOGOS_COVER.title}</span>
            <span id="cover-number-badge">{ALL_LOGOS_COVER.number}</span>
          </div>

          {/* Center Stage: All Logos Together Image */}
          <div 
            id="all-logos-cover-container"
            className="flex-1 flex flex-col items-center justify-center my-8 sm:my-12 w-full max-w-6xl mx-auto relative"
          >
            <div className="relative group/coverimg flex items-center justify-center max-w-full">
              <img
                id="all-logos-cover-image"
                src={coverImageUrl}
                alt="All Logos Collection"
                className="w-full max-h-[68vh] object-contain rounded-2xl drop-shadow-2xl cursor-pointer hover:opacity-95 transition-opacity"
                onClick={() => isEditMode && coverInputRef.current?.click()}
                referrerPolicy="no-referrer"
              />

              {/* Floating Wand Button on Cover */}
              {isEditMode && (
                <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-neutral-900/90 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-xl">
                  <button
                    id="cover-replace-wand-btn"
                    onClick={() => coverInputRef.current?.click()}
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono tracking-wider cursor-pointer shadow-md transition-all active:scale-95"
                    title="Replace with an image from your PC"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Replace Image</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom metadata & Scroll hint */}
          <div 
            id="cover-bottom-meta"
            className="w-full flex items-end justify-between text-xs sm:text-sm font-mono tracking-[0.2em] uppercase text-neutral-400"
          >
            <span id="cover-category-text">{ALL_LOGOS_COVER.category}</span>
            <div className="flex items-center gap-2 text-neutral-500 animate-bounce">
              <span>SCROLL DOWN FOR SINGLE LOGOS</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </section>

        {/* ========================================================
            PAGE 2+: INDIVIDUAL LOGO SECTIONS (ALTERNATING WHITE / BLACK)
            Clean, high-impact presentation layout with selectable <img> tags
           ======================================================== */}
        {slides.map((slide) => {
          const isDark = slide.theme === 'dark';

          return (
            <section
              key={slide.id}
              id={`logo-slide-section-${slide.slideNumber}-${slide.id}`}
              className={`min-h-screen w-full relative flex flex-col justify-between p-8 sm:p-14 lg:p-20 transition-colors duration-300 border-b group/slide ${
                isDark
                  ? 'bg-[#0E0F12] text-white border-neutral-900'
                  : 'bg-[#FFFFFF] text-neutral-950 border-neutral-200'
              }`}
            >
              {/* Hidden file inputs for this slide */}
              <input
                type="file"
                accept="image/*,.svg"
                ref={(el) => (slideInputRefs.current[slide.id] = el)}
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleSlideImageUpload(slide.id, e.target.files[0]);
                  }
                }}
              />
              <input
                type="file"
                accept="image/*,.svg"
                ref={(el) => (cornerInputRefs.current[slide.id] = el)}
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleCornerIconUpload(slide.id, e.target.files[0]);
                  }
                }}
              />

              {/* Top Row: Brand Name & Slide Number */}
              <div 
                id={`slide-header-${slide.slideNumber}`}
                className="w-full flex items-center justify-between text-xs sm:text-sm font-mono tracking-[0.25em] uppercase"
              >
                <span 
                  id={`brand-name-text-${slide.slideNumber}`}
                  className={isDark ? 'text-neutral-400 font-medium' : 'text-neutral-500 font-medium'}
                >
                  {slide.name}
                </span>
                <span 
                  id={`slide-number-badge-${slide.slideNumber}`}
                  className={isDark ? 'text-neutral-400 font-medium' : 'text-neutral-500 font-medium'}
                >
                  {slide.slideNumber}
                </span>
              </div>

              {/* Center Stage: The Pure Logo Image Element with Wand Badge */}
              <div 
                id={`logo-stage-${slide.slideNumber}-${slide.id}`}
                className="flex-1 flex flex-col items-center justify-center my-auto py-12 px-4 relative w-full"
              >
                <div 
                  id={`logo-img-wrapper-${slide.slideNumber}-${slide.id}`}
                  className="relative flex flex-col items-center justify-center max-w-full group/mark"
                >
                  <img
                    id={`logo-image-${slide.slideNumber}-${slide.id}`}
                    src={slide.imageUrl}
                    alt={`${slide.name} logo`}
                    onClick={() => isEditMode && slideInputRefs.current[slide.id]?.click()}
                    className="max-w-[85vw] sm:max-w-[65vw] max-h-[55vh] object-contain drop-shadow-sm cursor-pointer hover:scale-[1.01] transition-transform"
                    referrerPolicy="no-referrer"
                  />

                  {/* Wand / Replace Floating Control Badge */}
                  {isEditMode && (
                    <div className="mt-6 flex items-center gap-2 transition-all">
                      <button
                        id={`logo-wand-btn-${slide.slideNumber}-${slide.id}`}
                        onClick={() => slideInputRefs.current[slide.id]?.click()}
                        type="button"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-medium tracking-wide shadow-md transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                          isDark
                            ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/30'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'
                        }`}
                        title="Click to select an image from your PC"
                      >
                        <Wand2 className="w-3.5 h-3.5 text-blue-200" />
                        <span>Replace with your logo (From PC)</span>
                      </button>

                      <button
                        onClick={() => handleResetSlide(slide.id)}
                        type="button"
                        className={`p-2 rounded-full text-xs font-mono transition-all cursor-pointer ${
                          isDark
                            ? 'bg-neutral-800/80 hover:bg-neutral-700 text-neutral-400 hover:text-white border border-white/10'
                            : 'bg-neutral-200/80 hover:bg-neutral-300 text-neutral-600 hover:text-neutral-950 border border-neutral-300'
                        }`}
                        title="Reset this logo"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Row: Category and Corner Sub-mark Image */}
              <div 
                id={`slide-footer-${slide.slideNumber}`}
                className="w-full flex items-end justify-between text-xs sm:text-sm font-mono tracking-[0.2em] uppercase"
              >
                <span 
                  id={`category-text-${slide.slideNumber}`}
                  className={isDark ? 'text-neutral-400 font-medium' : 'text-neutral-500 font-medium'}
                >
                  {slide.category}
                </span>

                {/* Bottom Right Corner Icon / Sub-mark as <img> */}
                {slide.cornerIconUrl && (
                  <div 
                    id={`corner-icon-wrapper-${slide.slideNumber}-${slide.id}`}
                    className="relative group/corner flex items-center justify-center"
                  >
                    <img
                      id={`corner-icon-${slide.slideNumber}-${slide.id}`}
                      src={slide.cornerIconUrl}
                      alt={`${slide.name} corner mark`}
                      onClick={() => isEditMode && cornerInputRefs.current[slide.id]?.click()}
                      className="w-8 h-8 object-contain cursor-pointer hover:opacity-80 transition-opacity"
                      referrerPolicy="no-referrer"
                    />

                    {isEditMode && (
                      <button
                        onClick={() => cornerInputRefs.current[slide.id]?.click()}
                        type="button"
                        className={`absolute -top-7 right-0 p-1 rounded-full text-[10px] opacity-0 group-hover/corner:opacity-100 transition-opacity cursor-pointer ${
                          isDark ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white shadow-xs'
                        }`}
                        title="Replace corner mark from PC"
                      >
                        <Wand2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
};
