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
  Play,
  Maximize2
} from 'lucide-react';
import { Project } from '../types';
import { RelatedProjectsSection } from './RelatedProjectsSection';
import { UniversalHeader } from './UniversalHeader';
import {
  saveImageToStorage,
  getImageFromStorage,
  removeImageFromStorage,
} from '../utils/caseStudyImageStorage';

// Generated Anti assets matching user's exact uploaded design
import furnicomCoverHero from '../assets/images/furnicom_cover_hero_1790193242791.jpg';
import furnicomHeroUi from '../assets/images/furnicom_hero_ui_1789935571737.jpg';
import furnicomMultiDevices from '../assets/images/furnicom_multi_devices_1790193962000.jpg';
import furnicomMobileScreens from '../assets/images/furnicom_mobile_screens_1790190229356.jpg';
import customSofaBanner from '../assets/images/custom_sofa_banner_1790192144337.jpg';
import elevateSpaceBanner from '../assets/images/elevate_space_banner_1790192480831.jpg';

export const ANTI_LIVE_SITE_URL = 'https://furnicom-beryl.vercel.app/';
export const FURNICOM_LIVE_SITE_URL = ANTI_LIVE_SITE_URL;

interface AntiCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
}

export const AntiCaseStudy: React.FC<AntiCaseStudyProps> = ({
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

  // View switchers
  const [coverShowcaseMode, setCoverShowcaseMode] = useState<'devices' | 'mobile'>('devices');
  const [isMobileModalOpen, setIsMobileModalOpen] = useState<boolean>(false);

  // Cover Hero, Showcase & Mobile Screenshot states with fallback and IndexedDB support
  const [coverHeroImage, setCoverHeroImage] = useState<string>(furnicomCoverHero);

  const [coverImage, setCoverImage] = useState<string>(() => {
    try {
      const stored = localStorage.getItem('anti_cover_showcase_img');
      if (stored && stored.startsWith('data:')) return stored;
      return furnicomMultiDevices;
    } catch {
      return furnicomMultiDevices;
    }
  });

  const [heroScreenshot, setHeroScreenshot] = useState<string>(() => {
    try {
      return localStorage.getItem('anti_hero_screenshot_img') || furnicomHeroUi;
    } catch {
      return furnicomHeroUi;
    }
  });

  const [mobileScreensImage, setMobileScreensImage] = useState<string>(() => {
    try {
      return localStorage.getItem('furnicom_mobile_screens_img') || furnicomMobileScreens;
    } catch {
      return furnicomMobileScreens;
    }
  });

  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const heroFileInputRef = useRef<HTMLInputElement>(null);
  const mobileFileInputRef = useRef<HTMLInputElement>(null);

  // Sync scroll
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

  // IndexedDB image loading & real-time sync
  useEffect(() => {
    getImageFromStorage('anti_cover_showcase_img').then((stored) => {
      if (stored) setCoverImage(stored);
    });
    getImageFromStorage('anti_hero_screenshot_img').then((stored) => {
      if (stored) setHeroScreenshot(stored);
    });

    // Check primary and fallback storage keys for mobile screens image
    const mobileKeys = [
      'furnicom_mobile_screens_img',
      'furnicom_mobile_ui',
      'anti_mobile_screens_img',
      'furnicom_mobile_img',
    ];
    (async () => {
      for (const key of mobileKeys) {
        const stored = await getImageFromStorage(key);
        if (stored) {
          setMobileScreensImage(stored);
          break;
        }
      }
    })();

    // Listen for real-time image updates across components
    const handleStorageEvent = (e: CustomEvent<{ key: string; dataUrl: string | null }>) => {
      if (e.detail) {
        if (e.detail.key === 'anti_cover_showcase_img' && e.detail.dataUrl) {
          setCoverImage(e.detail.dataUrl);
        } else if (e.detail.key === 'anti_hero_screenshot_img' && e.detail.dataUrl) {
          setHeroScreenshot(e.detail.dataUrl);
        } else if (mobileKeys.includes(e.detail.key)) {
          if (e.detail.dataUrl) {
            setMobileScreensImage(e.detail.dataUrl);
          } else {
            setMobileScreensImage(project.caseStudyMedia?.mobileImage || furnicomMobileScreens);
          }
        }
      }
    };
    window.addEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    return () => {
      window.removeEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    };
  }, [project]);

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
      ref={scrollContainerRef}
      id="anti-case-study-modal"
      data-no-inertial-scroll="true"
      className={`fixed inset-0 z-50 overflow-y-auto overflow-x-hidden font-sans transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0E1312] text-[#E7EBE9]' : 'bg-[#FFFFFF] text-[#1A1A1A]'
      }`}
    >
      {/* Universal Page Header (identical on all subpages) */}
      <UniversalHeader
        onBack={onClose}
        currentPage="furnicom"
        scrollContainerRef={scrollContainerRef}
      />

      {/* Main Scrollable Body */}
      <div
        id="anti-scroll-body"
        className="w-full selection:bg-[#0D3B36] selection:text-white"
      >
        {/* =======================================================================
            SECTION 00: CINEMATIC COVER HERO
            Only one good image of furniture, with "Furnicom" written in the middle
           ======================================================================= */}
        <section
          id="anti-section-cover"
          className="relative w-full h-[65vh] sm:h-[75vh] lg:h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-[#0A110F]"
        >
          {/* Main furniture image */}
          <div className="absolute inset-0 z-0">
            <img
              src={coverHeroImage}
              alt="Furnicom Luxury Furniture"
              className="w-full h-full object-cover object-center"
            />
            {/* Cinematic subtle dark gradient overlay for sharp contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/40" />
          </div>

          {/* Written in the middle: Furnicom */}
          <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center justify-center">
            <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[130px] font-extrabold tracking-tight text-white leading-none drop-shadow-2xl font-sans">
              Furnicom
            </h1>
            <p className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-xl text-white/90 font-medium max-w-2xl leading-relaxed drop-shadow">
              Modern Furniture Made For Comfort &amp; Style
            </p>
          </div>
        </section>

        {/* =======================================================================
            SECTION 01: PROJECT OVERVIEW & INTRODUCTION
           ======================================================================= */}
        <section
          id="anti-section-01"
          className={`relative border-b ${
            isDarkMode ? 'border-white/10 bg-[#0E1312]' : 'border-neutral-200 bg-white'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column (5 cols): Typography & Meta */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white">
                    01
                  </span>
                  <span className="h-0.5 w-8 bg-[#0D3B36] dark:bg-white/40" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#757575]">
                    E-Commerce Case Study
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-inherit leading-[1.1] mb-2">
                  Furnicom.
                </h1>

                <p className="text-xl sm:text-2xl font-medium text-[#757575] mb-6">
                  Modern Furniture Made For Comfort &amp; Style
                </p>

                {/* Left Green Bar Meta */}
                <div className="relative pl-5 border-l-2 border-[#0D3B36] dark:border-white/30 py-1 space-y-2 text-sm text-[#757575] leading-relaxed mb-8">
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Client:</strong> Furnicom Furniture Co.
                  </div>
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Role:</strong> Senior Web &amp; Product Designer (Full Stack UI/UX)
                  </div>
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Scope:</strong> Complete Storefront Design, Component Library, Mobile Responsive System
                  </div>
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Deliverables:</strong> 15+ Custom Web Sections, Interactive Customizer, Live Production Site
                  </div>
                  <div>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#1A1A1A]'}>Live Site:</strong>{' '}
                    <a
                      href={ANTI_LIVE_SITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0D3B36] dark:text-white font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity inline-flex items-center gap-1"
                    >
                      <span>furnicom-beryl.vercel.app</span>
                      <ExternalLink className="w-3.5 h-3.5 inline" />
                    </a>
                  </div>
                </div>

                {/* Quick Action Button for Live Site */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={ANTI_LIVE_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D3B36] text-white hover:bg-[#134e47] text-sm font-bold shadow-lg transition-all hover:scale-105"
                  >
                    <span>Explore Live Site</span>
                    <ExternalLink className="w-4 h-4 text-white/90" />
                  </a>
                  <a
                    href="#anti-section-05"
                    className="px-5 py-3 rounded-full border border-neutral-300 dark:border-white/20 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors"
                  >
                    Read Design Breakdown ↓
                  </a>
                </div>
              </div>

              {/* Right Column (7 cols): Showcase Devices */}
              <div className="lg:col-span-7">
                <div className="relative group rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-[#F8F9FA] dark:bg-[#121817]">
                  {coverShowcaseMode === 'devices' ? (
                    <img
                      id="anti-cover-showcase-image"
                      src={coverImage}
                      alt="Furnicom Furniture Multi-Device Ecosystem"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center cursor-pointer bg-white dark:bg-[#121817]"
                      onClick={() => setIsMobileModalOpen(true)}
                    >
                      <img
                        id="anti-cover-mobile-showcase-image"
                        src={mobileScreensImage}
                        alt="Furnicom Mobile Smartphone Screens"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  {/* Image swap controls */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-black/75 backdrop-blur-md p-1.5 rounded-lg border border-white/20 z-10">
                    {coverShowcaseMode === 'devices' ? (
                      <>
                        <input
                          ref={coverFileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e, 'anti_cover_showcase_img', setCoverImage)
                          }
                        />
                        <button
                          onClick={() => coverFileInputRef.current?.click()}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white bg-[#0D3B36] hover:bg-[#134e47] rounded transition-colors"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Change Image</span>
                        </button>
                        {coverImage !== furnicomMultiDevices && (
                          <button
                            onClick={() =>
                              handleResetImage(
                                furnicomMultiDevices,
                                'anti_cover_showcase_img',
                                setCoverImage,
                                coverFileInputRef
                              )
                            }
                            className="p-1.5 text-white/80 hover:text-white rounded transition-colors"
                            title="Reset to default image"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => setIsMobileModalOpen(true)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white bg-[#0D3B36] hover:bg-[#134e47] rounded transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Enlarge</span>
                        </button>
                        <input
                          ref={mobileFileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e, 'furnicom_mobile_screens_img', setMobileScreensImage)
                          }
                        />
                        <button
                          onClick={() => mobileFileInputRef.current?.click()}
                          className="p-1.5 text-white/80 hover:text-white rounded transition-colors"
                          title="Upload new mockup"
                        >
                          <Upload className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 02: THE CHALLENGE & STRATEGY
           ======================================================================= */}
        <section
          id="anti-section-02"
          className={`py-20 border-b ${
            isDarkMode ? 'bg-[#121817] border-white/10' : 'bg-[#F8F9FA] border-neutral-200'
          }`}
        >
          <div className="max-w-[900px] mx-auto px-6 text-center">
            <div className="inline-block text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white mb-2">
              02
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit mb-6">
              The Strategic Challenge
            </h2>

            <div className="text-base sm:text-lg leading-[1.8] text-inherit space-y-5 text-left sm:text-center">
              <p>
                <strong>Furnicom</strong> is a contemporary Scandinavian and Japandi furniture brand built
                on the philosophy of warm minimalism, honest materials, and residential tranquility.
                Most digital furniture stores alienate buyers with loud promotional popups, chaotic discount
                banners, and cluttered product tables.
              </p>
              <p className="text-[#757575]">
                Our challenge was to craft an e-commerce platform that mirrors the feeling of walking into a
                sunlit architectural showroom—calm, confident, and tactile—while delivering high-speed
                browsing, intuitive category discovery, and frictionless checkout paths.
              </p>
            </div>

            {/* 3 Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 mt-14 pt-10 border-t border-neutral-200 dark:border-white/10 text-left">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold tracking-widest text-[#0D3B36] dark:text-white/70 block">
                  01 / PALETTE
                </span>
                <h4 className="font-bold text-base sm:text-lg text-inherit tracking-tight">
                  Signature Spruce &amp; Neutrals
                </h4>
                <p className="text-sm text-[#757575] dark:text-neutral-400 leading-relaxed">
                  Deep architectural spruce dark green paired with warm gallery neutrals to evoke timeless Scandinavian luxury.
                </p>
              </div>

              <div className="space-y-3 sm:border-l sm:border-neutral-200 sm:dark:border-white/10 sm:pl-8">
                <span className="font-mono text-xs font-bold tracking-widest text-[#0D3B36] dark:text-white/70 block">
                  02 / MATERIALITY
                </span>
                <h4 className="font-bold text-base sm:text-lg text-inherit tracking-tight">
                  Tactile Visual Hierarchy
                </h4>
                <p className="text-sm text-[#757575] dark:text-neutral-400 leading-relaxed">
                  High-resolution textures of textured bouclé, velvet, and natural oak take center stage over visual clutter.
                </p>
              </div>

              <div className="space-y-3 sm:border-l sm:border-neutral-200 sm:dark:border-white/10 sm:pl-8">
                <span className="font-mono text-xs font-bold tracking-widest text-[#0D3B36] dark:text-white/70 block">
                  03 / TRUST
                </span>
                <h4 className="font-bold text-base sm:text-lg text-inherit tracking-tight">
                  Confidence in Craft
                </h4>
                <p className="text-sm text-[#757575] dark:text-neutral-400 leading-relaxed">
                  Transparent service assurances, 2,500+ verified customer ratings, and upfront delivery guarantees.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 03: VISUAL DIRECTION & COLOR SYSTEM
           ======================================================================= */}
        <section
          id="anti-section-03"
          className={`py-20 sm:py-24 border-b ${
            isDarkMode ? 'bg-[#0E1312] border-white/10' : 'bg-white border-neutral-200'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-[800px] mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white mb-2">
                03
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit mb-4">
                Visual System &amp; Color Palette
              </h2>
              <p className="text-base text-[#757575] leading-relaxed">
                The color system anchors around <strong>Deep Spruce Dark Green (#0D3B36)</strong>—the signature
                architectural color of Furnicom. Paired with gallery porcelain neutrals and high-contrast obsidian black typography,
                it establishes a tranquil, authoritative presence that gives bespoke furniture pieces center stage.
              </p>
            </div>

            {/* Color Swatches Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  role: 'Brand Primary',
                  name: 'Spruce Dark Green',
                  hex: '#0D3B36',
                  desc: 'Header active states, primary CTA buttons, trust badges, stats bar',
                  textLight: true,
                },
                {
                  role: 'Gallery Neutral',
                  name: 'Studio Porcelain',
                  hex: '#F8F9FA',
                  desc: 'Clean editorial card fills, high-end gallery whitespace, light sections',
                  textLight: false,
                },
                {
                  role: 'Text Primary',
                  name: 'Obsidian Black',
                  hex: '#1A1A1A',
                  desc: 'Headlines, product titles, high-contrast price tags',
                  textLight: true,
                },
                {
                  role: 'Warm Surface',
                  name: 'Warm Cream',
                  hex: '#F5F1ED',
                  desc: 'Promotional collection banners, warm living surfaces, and organic textiles',
                  textLight: false,
                },
              ].map((swatch) => (
                <div
                  key={swatch.hex}
                  onClick={() => copyToClipboard(swatch.hex)}
                  className="cursor-pointer group rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div
                    className="h-36 sm:h-44 w-full flex items-end p-4 transition-transform group-hover:scale-105"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full shadow-sm ${
                        swatch.textLight ? 'bg-black/40 text-white' : 'bg-white/80 text-black'
                      }`}
                    >
                      {swatch.hex}
                    </span>
                  </div>
                  <div className={`p-4 ${isDarkMode ? 'bg-[#151D1C]' : 'bg-white'}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D3B36] dark:text-white">
                        {swatch.role}
                      </span>
                      {copiedHex === swatch.hex ? (
                        <span className="text-xs text-[#0D3B36] dark:text-white font-bold flex items-center gap-1">
                          <Check className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#757575] group-hover:text-inherit">
                          Click to Copy
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-sm text-inherit mt-1">{swatch.name}</div>
                    <p className="text-xs text-[#757575] mt-1 leading-normal">{swatch.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 04: THE EXACT HERO EXPERIENCE (DETAILED ANATOMY)
           ======================================================================= */}
        <section
          id="anti-section-05"
          className={`py-20 sm:py-28 border-b ${
            isDarkMode ? 'border-white/10 bg-[#121817] text-white' : 'border-neutral-200 bg-[#F8F9FA] text-[#1A1A1A]'
          }`}
        >
          <div className="max-w-[1300px] mx-auto px-6 sm:px-10">
            <div className="text-center max-w-[800px] mx-auto mb-10">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white mb-2">
                04
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-inherit">
                Hero Section Anatomy
              </h2>
              <p className="text-[#757575] text-base mt-2">
                The centerpiece of Furnicom's conversion funnel: a high-contrast pairing of authentic
                upholstery, organic greenery, and confidence-instilling social proof.
              </p>
            </div>

            {/* 16:9 Hero Section Screenshot */}
            <div className="relative group rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-white mb-12">
              <img
                id="anti-hero-screenshot-img"
                src={heroScreenshot}
                alt="Furnicom Hero UI Screenshot"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-cover"
              />

              {/* Upload controls */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-black/80 backdrop-blur-md p-1.5 rounded-lg border border-white/20">
                <input
                  ref={heroFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e, 'anti_hero_screenshot_img', setHeroScreenshot)
                  }
                />
                <button
                  onClick={() => heroFileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white bg-[#0D3B36] hover:bg-[#134e47] rounded transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Update Hero Screenshot</span>
                </button>
                {heroScreenshot !== furnicomHeroUi && (
                  <button
                    onClick={() =>
                      handleResetImage(
                        furnicomHeroUi,
                        'anti_hero_screenshot_img',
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

            {/* 4 Anatomical Callouts */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className={`p-5 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-[#151D1C] border-white/10' : 'bg-white border-neutral-200'}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D3B36] dark:text-white mb-1">
                  1 • Asymmetrical Balance
                </div>
                <h5 className="font-semibold text-sm mb-1 text-inherit">Text Left, Hero Chair Right</h5>
                <p className="text-xs text-[#757575] leading-relaxed">
                  Balances high-impact 56px typography on the left with a calming 3D chair composition and architectural backdrop.
                </p>
              </div>

              <div className={`p-5 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-[#151D1C] border-white/10' : 'bg-white border-neutral-200'}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D3B36] dark:text-white mb-1">
                  2 • Dual Action Pathways
                </div>
                <h5 className="font-semibold text-sm mb-1 text-inherit">Primary vs Secondary CTA</h5>
                <p className="text-xs text-[#757575] leading-relaxed">
                  "Shop Now →" directs ready buyers immediately into checkout, while "Explore Collection" invites relaxed browsing.
                </p>
              </div>

              <div className={`p-5 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-[#151D1C] border-white/10' : 'bg-white border-neutral-200'}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D3B36] dark:text-white mb-1">
                  3 • Organic Social Proof
                </div>
                <h5 className="font-semibold text-sm mb-1 text-inherit">2,500+ Customers &amp; 4.8★</h5>
                <p className="text-xs text-[#757575] leading-relaxed">
                  Prominently anchors buyer confidence right beneath the primary buttons with real customer avatars.
                </p>
              </div>

              <div className={`p-5 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-[#151D1C] border-white/10' : 'bg-white border-neutral-200'}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D3B36] dark:text-white mb-1">
                  4 • Full-Width Perks Bar
                </div>
                <h5 className="font-semibold text-sm mb-1 text-inherit">Risk Reduction Above Fold</h5>
                <p className="text-xs text-[#757575] leading-relaxed">
                  Free Shipping, 30-Day Returns, Secure Payment, and 24/7 Support eliminate hesitation before scrolling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 05: CATEGORY & PRODUCT ARCHITECTURE
           ======================================================================= */}
        <section
          id="anti-section-06"
          className={`py-20 sm:py-24 border-b ${
            isDarkMode ? 'bg-[#0E1312] border-white/10' : 'bg-white border-neutral-200'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-[800px] mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white mb-2">
                05
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit mb-3">
                Curated Categories &amp; Product Cards
              </h2>
              <p className="text-base text-[#757575] leading-relaxed">
                Rather than an overwhelming generic catalogue, Furnicom groups items into 5 living spaces
                (Living Room, Bedroom, Dining Room, Office, Outdoor) paired with clean product cards.
              </p>
            </div>

            {/* 4 Interactive Featured Products Showcase */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: 'Modern Armchair',
                  cat: 'Living Room',
                  price: '$199.00',
                  badge: 'New',
                  badgeBg: 'bg-[#0D3B36]',
                  img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop',
                },
                {
                  name: 'Wooden Sideboard',
                  cat: 'Storage',
                  price: '$249.00',
                  badge: null,
                  badgeBg: '',
                  img: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=600&auto=format&fit=crop',
                },
                {
                  name: 'Dining Table Set',
                  cat: 'Dining Room',
                  price: '$599.00',
                  oldPrice: '$699.00',
                  badge: 'Sale',
                  badgeBg: 'bg-[#E15B5B]',
                  img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=600&auto=format&fit=crop',
                },
                {
                  name: 'Minimalist Sofa',
                  cat: 'Living Room',
                  price: '$499.00',
                  badge: 'New',
                  badgeBg: 'bg-[#0D3B36]',
                  img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop',
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className={`group rounded-2xl border p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative ${
                    isDarkMode ? 'bg-[#151D1C] border-white/10' : 'bg-white border-neutral-200'
                  }`}
                >
                  {card.badge && (
                    <span
                      className={`absolute top-6 left-6 z-10 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white ${card.badgeBg}`}
                    >
                      {card.badge}
                    </span>
                  )}
                  <div className="overflow-hidden rounded-xl h-48 bg-neutral-100 dark:bg-black/20 mb-4">
                    <img
                      src={card.img}
                      alt={card.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-base text-inherit">{card.name}</h4>
                    <p className="text-xs text-[#757575] mt-0.5">{card.cat}</p>
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-100 dark:border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-base text-inherit">{card.price}</span>
                        {card.oldPrice && (
                          <span className="text-xs line-through text-neutral-400">
                            {card.oldPrice}
                          </span>
                        )}
                      </div>
                      <div className="p-2 rounded-full bg-neutral-100 dark:bg-white/10 text-inherit">
                        <ShoppingBag className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 06: STRATEGIC PROMOTIONAL ENGINES
           ======================================================================= */}
        <section
          id="anti-section-06"
          className={`py-20 border-b ${
            isDarkMode ? 'bg-[#0E1312] border-white/10' : 'bg-white border-neutral-200'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-[800px] mb-12">
              <div className="text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white mb-2">
                06
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit mb-3">
                High-Conversion Promotional Banners
              </h2>
              <p className="text-base text-[#757575] leading-relaxed">
                Examining the two high-converting editorial banners designed for Furnicom: the "Customize Your Dream
                Furniture" configurator engine and the "Up To 30% Off" seasonal campaign.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {/* Banner 1: Customize Your Dream Furniture (Deep Green Fade) */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#08231F] min-h-[360px] sm:min-h-[420px] p-8 sm:p-14 flex items-center group w-full">
                {/* Background image covering right half with smooth, subtle color fade on the left */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={customSofaBanner}
                    alt="Customize Your Dream Furniture"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-right sm:object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle color fade gradient overlay - provides clean text contrast without washing out the photo */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#072420] via-[#072420]/80 via-25% sm:via-30% to-transparent to-55% sm:to-60%" />
                </div>

                <div className="relative z-10 max-w-[480px] space-y-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                    Customize Your<br />Dream Furniture
                  </h3>
                  <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                    Create furniture that fits your space, style, and comfort perfectly.
                  </p>
                  <div className="pt-2">
                    <a
                      href={ANTI_LIVE_SITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0D3B36] font-bold text-sm hover:bg-neutral-100 transition-all shadow-lg group-hover:shadow-xl"
                    >
                      <span>Customize Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Banner 2: Elevate Your Space Today (Warm Cream Fade) */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#F5F1ED] dark:bg-[#161A18] border border-[#E8E2DC] dark:border-white/10 min-h-[360px] sm:min-h-[420px] p-8 sm:p-14 flex items-center group w-full">
                {/* Background image covering right half with smooth, subtle color fade on the left */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={elevateSpaceBanner}
                    alt="Elevate Your Space Today"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-right sm:object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle color fade gradient overlay - warm cream in light mode, dark emerald in dark mode */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#F5F1ED] via-[#F5F1ED]/80 via-25% sm:via-30% to-transparent to-55% sm:to-60% dark:from-[#161A18] dark:via-[#161A18]/80" />
                </div>

                <div className="relative z-10 max-w-[480px] space-y-4">
                  <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#0D3B36] dark:text-white/90">
                    New Collection 2025
                  </span>
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A1A1A] dark:text-white leading-[1.15]">
                    Elevate Your<br />Space Today
                  </h3>
                  <p className="text-[#757575] dark:text-white/80 text-sm sm:text-base leading-relaxed">
                    Stylish. Comfortable. Timeless.
                  </p>
                  <div className="pt-2">
                    <a
                      href={ANTI_LIVE_SITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0D3B36] text-white font-bold text-sm hover:bg-[#134e47] transition-all shadow-lg group-hover:shadow-xl"
                    >
                      <span>Shop Collection</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 07: MOBILE-FIRST ARCHITECTURE & SMARTPHONE EXPERIENCE
           ======================================================================= */}
        <section
          id="anti-section-mobile-experience"
          className={`py-20 sm:py-28 border-b transition-colors duration-300 ${
            isDarkMode ? 'bg-[#0A0E0D] border-white/10' : 'bg-[#FAF9F7] border-neutral-200'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* LEFT HALF (6 cols): Texts, Highlights, Metrics & Actions */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <div className="text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white mb-2">
                    07 / MOBILE-FIRST ARCHITECTURE
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-inherit leading-[1.15]">
                    Mobile Responsive Architecture &amp; Smartphone Experience
                  </h2>
                  <p className="text-base sm:text-lg text-[#757575] mt-4 leading-relaxed">
                    Over 65% of modern furniture discovery occurs on mobile viewports. We engineered an ergonomic smartphone storefront prioritizing high-fidelity product imagery, tactile 2-column product browsing, and a single-thumb checkout flow.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={ANTI_LIVE_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#0D3B36] text-white hover:bg-[#134e47] text-xs font-bold transition-all shadow-md flex items-center gap-2"
                  >
                    <span>Test Mobile on Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => setIsMobileModalOpen(true)}
                    className="px-4 py-2.5 rounded-full border border-neutral-300 dark:border-white/20 bg-white/80 dark:bg-white/5 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Enlarge Preview</span>
                  </button>
                </div>
              </div>

              {/* RIGHT HALF (6 cols): Mobile View Image (Natural section presentation, not inside a box) */}
              <div className="lg:col-span-6 flex flex-col items-center justify-center">
                <div className="w-full relative group flex items-center justify-center">
                  <div
                    className="relative cursor-pointer transition-transform duration-500 group-hover:scale-[1.02] flex items-center justify-center"
                    onClick={() => setIsMobileModalOpen(true)}
                  >
                    <img
                      id="furnicom-mobile-screens-image"
                      src={mobileScreensImage}
                      alt="Furnicom Mobile Experience - Shopping Cart and Product Detail"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[560px] h-auto object-contain block mx-auto drop-shadow-2xl"
                    />

                    {/* Floating controls on hover */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-white z-10 shadow-xl">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsMobileModalOpen(true);
                        }}
                        className="flex items-center gap-1.5 text-xs text-white hover:text-white/80 transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Enlarge</span>
                      </button>
                      <span className="text-white/30 text-xs">•</span>
                      <input
                        ref={mobileFileInputRef}
                        type="file"
                        accept="image/*,.jpg,.jpeg,.png,.webp,.svg,.avif"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e, 'furnicom_mobile_screens_img', setMobileScreensImage)
                        }
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          mobileFileInputRef.current?.click();
                        }}
                        className="flex items-center gap-1.5 text-xs text-white/90 hover:text-white transition-colors"
                        title="Change mobile image"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Change</span>
                      </button>
                      {mobileScreensImage !== furnicomMobileScreens && (
                        <>
                          <span className="text-white/30 text-xs">•</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleResetImage(
                                furnicomMobileScreens,
                                'furnicom_mobile_screens_img',
                                setMobileScreensImage,
                                mobileFileInputRef
                              );
                            }}
                            className="text-white/70 hover:text-red-400 p-0.5 transition-colors"
                            title="Reset to default image"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-center mt-4 text-xs text-[#757575] flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Furnicom Mobile UI • Cart &amp; PDP • Click to enlarge</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================================
            SECTION 08: METRICS & OUTCOMES
           ======================================================================= */}
        <section
          id="anti-section-07"
          className={`py-20 sm:py-24 border-b ${
            isDarkMode ? 'bg-[#121817] border-white/10' : 'bg-[#F8F9FA] border-neutral-200'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-sm font-bold uppercase tracking-[1px] text-[#0D3B36] dark:text-white">
                  08
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-inherit">
                  Quantifiable Results &amp; Impact
                </h2>
                <p className="text-sm sm:text-base text-[#757575] leading-relaxed">
                  The Furnicom design system provided the client with a modular, high-speed digital flagship
                  that drove unprecedented engagement and reduced customer support inquiries through
                  transparent upfront service assurances.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-5">
                {[
                  { num: '10K+', label: 'Happy Customers Furnished' },
                  { num: '500+', label: 'Catalog Items Scaled' },
                  { num: '98%', label: 'Customer Satisfaction Score' },
                  { num: '2,500+', label: 'Verified 4.8★ Reviews' },
                  { num: '100%', label: 'Mobile Responsive Score' },
                  { num: '15+', label: 'Custom Production Modules' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-2xl border border-neutral-200 dark:border-white/10 ${
                      isDarkMode ? 'bg-[#151D1C]' : 'bg-white'
                    }`}
                  >
                    <div className="text-3xl font-bold text-[#0D3B36] dark:text-white">
                      {stat.num}
                    </div>
                    <div className="text-xs text-[#757575] mt-1 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* =======================================================================
            SECTION 10: CLOSING STATEMENT & CTA
           ======================================================================= */}
        <section
          id="anti-section-09"
          className="py-24 sm:py-32 bg-[#0D3B36] text-white"
        >
          <div className="max-w-[900px] mx-auto px-6 text-center">
            <div className="text-sm font-bold uppercase tracking-[1px] text-white/70 mb-2">
              10
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-6 text-white leading-tight">
              Ready to elevate your brand's digital presence?
            </h2>

            <p className="text-base sm:text-lg leading-[1.8] text-white/80 max-w-[700px] mx-auto mb-10">
              Whether you are launching a luxury e-commerce platform, rebuilding your web presence, or
              architecting an enterprise design system—let's create something extraordinary together.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => {
                  onClose();
                  const contactEl =
                    document.getElementById('contact') || document.getElementById('contact-form');
                  if (contactEl) {
                    contactEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-white text-[#0D3B36] font-bold text-base hover:scale-105 hover:shadow-2xl transition-all duration-200"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={ANTI_LIVE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/60 text-white font-bold text-base hover:bg-white hover:text-[#0D3B36] transition-all hover:scale-105"
              >
                <span>Explore Live Site</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        <RelatedProjectsSection
          onSelectProject={onSelectProject}
          currentProjectId={project.id}
          variant={isDarkMode ? 'dark' : 'light'}
        />

        {/* Footer */}
        <footer
          id="anti-section-footer"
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

            <div>Furnicom Modern Furniture E-Commerce Case Study • Habib Portfolio</div>

            <div className="text-xs text-neutral-500">
              © 2026 Habib. All rights reserved.
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Screens High-Res Zoom Lightbox Modal */}
      {isMobileModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          onClick={() => setIsMobileModalOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white/80 pb-3 border-b border-white/10 mb-4 text-xs font-mono">
              <span>Furnicom Mobile Storefront • Shopping Cart &amp; Product Detail</span>
              <button
                onClick={() => setIsMobileModalOpen(false)}
                className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white font-sans text-xs transition-colors flex items-center gap-1"
              >
                ✕ Close
              </button>
            </div>
            <img
              src={mobileScreensImage}
              alt="Furnicom Mobile Responsive View High Resolution"
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
            />
            <div className="mt-3 flex items-center gap-4 text-xs text-white/70">
              <span>Left: Shopping Cart ($21.00 Subtotal)</span>
              <span>•</span>
              <span>Right: Cloud Sofa ($19.00 Product Detail)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const FurnicomCaseStudy = AntiCaseStudy;
