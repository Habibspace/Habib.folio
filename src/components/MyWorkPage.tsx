import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowUpRight, ArrowDown, ChevronDown, Sun, Moon, SlidersHorizontal } from 'lucide-react';
import { WORK_PROJECTS, CATEGORY_PILLS, MORE_CATEGORIES, WorkProjectItem, LOGO_SHOWCASE_ITEMS, LogoShowcaseItem, ALL_LOGOS_SHOWCASE_BANNER } from '../data/myWorkData';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { LogoPreviewModal } from './LogoPreviewModal';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import { getImageFromStorage, getSynchronousImageFromStorage } from '../utils/caseStudyImageStorage';

interface MyWorkPageProps {
  onBack: () => void;
  onContactClick?: () => void;
  initialProjectId?: string;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const MyWorkPage: React.FC<MyWorkPageProps> = ({ 
  onBack, 
  onContactClick, 
  initialProjectId,
  isDarkMode = false,
  onToggleTheme,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedWorkItem, setSelectedWorkItem] = useState<WorkProjectItem | null>(null);
  const [selectedCaseStudyProject, setSelectedCaseStudyProject] = useState<Project | null>(null);
  const [isSeeMoreOpen, setIsSeeMoreOpen] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);
  const [customSoulmateHero, setCustomSoulmateHero] = useState<string | null>(() => {
    return getSynchronousImageFromStorage('soulmate_hero_cover_img');
  });
  const [customVeloraHero, setCustomVeloraHero] = useState<string | null>(() => {
    return getSynchronousImageFromStorage('velora_hero_cover_img');
  });
  const [customAntiCover, setCustomAntiCover] = useState<string | null>(() => {
    const stored = getSynchronousImageFromStorage('anti_cover_showcase_img');
    if (stored && stored.startsWith('data:')) return stored;
    return null;
  });
  const [selectedLogoItem, setSelectedLogoItem] = useState<LogoShowcaseItem | null>(null);
  const [customLogoImages, setCustomLogoImages] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    LOGO_SHOWCASE_ITEMS.forEach((item) => {
      const stored = getSynchronousImageFromStorage(`logo_showcase_custom_${item.id}`) ||
                     (item.legacyStorageId ? getSynchronousImageFromStorage(`logo_showcase_custom_${item.legacyStorageId}`) : null);
      if (stored) initial[item.id] = stored;
    });
    const storedBanner = getSynchronousImageFromStorage(`logo_showcase_custom_${ALL_LOGOS_SHOWCASE_BANNER.id}`);
    if (storedBanner) initial[ALL_LOGOS_SHOWCASE_BANNER.id] = storedBanner;
    return initial;
  });

  useEffect(() => {
    getImageFromStorage('soulmate_hero_cover_img').then((stored) => {
      if (stored) setCustomSoulmateHero(stored);
    });
    getImageFromStorage('velora_hero_cover_img').then((stored) => {
      if (stored) setCustomVeloraHero(stored);
    });
    getImageFromStorage('anti_cover_showcase_img').then((stored) => {
      if (stored) setCustomAntiCover(stored);
    });
    LOGO_SHOWCASE_ITEMS.forEach((item) => {
      getImageFromStorage(`logo_showcase_custom_${item.id}`).then((stored) => {
        if (stored) {
          setCustomLogoImages((prev) => ({ ...prev, [item.id]: stored }));
        } else if (item.legacyStorageId) {
          getImageFromStorage(`logo_showcase_custom_${item.legacyStorageId}`).then((legacy) => {
            if (legacy) setCustomLogoImages((prev) => ({ ...prev, [item.id]: legacy }));
          });
        }
      });
    });
    getImageFromStorage(`logo_showcase_custom_${ALL_LOGOS_SHOWCASE_BANNER.id}`).then((stored) => {
      if (stored) {
        setCustomLogoImages((prev) => ({ ...prev, [ALL_LOGOS_SHOWCASE_BANNER.id]: stored }));
      }
    });

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ key: string; dataUrl: string | null }>;
      if (customEvent.detail?.key === 'soulmate_hero_cover_img') {
        setCustomSoulmateHero(customEvent.detail.dataUrl || null);
      }
      if (customEvent.detail?.key === 'velora_hero_cover_img') {
        setCustomVeloraHero(customEvent.detail.dataUrl || null);
      }
      if (customEvent.detail?.key === 'anti_cover_showcase_img') {
        setCustomAntiCover(customEvent.detail.dataUrl || null);
      }
      if (customEvent.detail?.key && customEvent.detail.key.startsWith('logo_showcase_custom_')) {
        const logoId = customEvent.detail.key.replace('logo_showcase_custom_', '');
        const match = LOGO_SHOWCASE_ITEMS.find((it) => it.id === logoId || it.legacyStorageId === logoId);
        const resolvedId = match ? match.id : logoId;
        if (customEvent.detail.dataUrl) {
          setCustomLogoImages((prev) => ({ ...prev, [resolvedId]: customEvent.detail.dataUrl! }));
        } else {
          setCustomLogoImages((prev) => {
            const copy = { ...prev };
            delete copy[resolvedId];
            return copy;
          });
        }
      }
    };
    window.addEventListener('case-study-image-updated', handleUpdate);
    return () => window.removeEventListener('case-study-image-updated', handleUpdate);
  }, []);



  // Scroll to top on mount or scroll to the selected project
  useEffect(() => {
    if (initialProjectId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(`work-card-${initialProjectId}`) || document.getElementById('work-showcase-grid');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [initialProjectId]);

  // Filter projects by active category
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') {
      return WORK_PROJECTS;
    }
    return WORK_PROJECTS.filter((p) => {
      if (p.category === activeCategory) return true;
      if (p.secondaryCategory === activeCategory) return true;
      if (p.tags?.some(t => t.toUpperCase() === activeCategory)) return true;
      return false;
    });
  }, [activeCategory]);

  const scrollToGrid = () => {
    const gridEl = document.getElementById('work-showcase-grid');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Convert WorkProjectItem to Project format for the modal
  const handleOpenCaseStudy = (item: WorkProjectItem) => {
    // If user clicks our portfolio website project, redirect directly to the home page
    if (item.id === 'habib-folio') {
      onBack();
      if (typeof window !== 'undefined') {
        window.location.hash = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const heroEl = document.getElementById('hero');
        if (heroEl) {
          heroEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }

    // Check if there's a corresponding project in PROJECTS
    const existing = PROJECTS.find((p) => p.id === item.id);
    if (existing) {
      setSelectedCaseStudyProject(existing);
    } else {
      // Synthesize compatible project object
      const synthesized: Project = {
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        category: (item.secondaryCategory || item.category || 'Logo & Branding') as any,
        client: item.client || 'Private Client',
        year: item.year || '2026',
        image: item.image,
        gallery: [item.image],
        description: item.description,
        challenge: 'Architecting a cohesive visual language and high-converting touchpoints tailored for modern multi-device distribution.',
        solution: 'Developed a custom design system, refined typography hierarchy, and production-ready vector assets that deliver instant memorability.',
        deliverables: item.deliverables || ['Brand Identity System', 'Digital Guidelines', 'Production Assets'],
        colorPalette: [
          { name: 'Core Accent', hex: '#FF4500' },
          { name: 'Midnight Charcoal', hex: '#111827' },
          { name: 'Pure White', hex: '#FFFFFF' },
          { name: 'Subtle Slate', hex: '#9CA3AF' },
        ],
        typography: ['Plus Jakarta Sans', 'Inter', 'Playfair Display'],
        featured: true,
      };
      setSelectedCaseStudyProject(synthesized);
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      id="my-work-page-container"
      className={`fixed inset-0 z-40 overflow-y-auto overflow-x-hidden transition-colors duration-300 font-sans ${
        isDarkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header (Consistent across all subpages) */}
      <UniversalHeader
        onBack={onBack}
        currentPage="my-work"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Main Page Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-10 sm:pb-16 lg:pb-20">
        
        {/* ========================================================================= */}
        {/* SECTION 1: HERO & CATEGORY FILTERS (MATCHING IMAGE 1)                     */}
        {/* ========================================================================= */}
        <section id="work-hero-section" className="space-y-10 sm:space-y-14 lg:space-y-16 pb-12 sm:pb-16 border-b border-neutral-200 dark:border-neutral-800">
          
          {/* Top Row: Giant Title on Left, Coordinates & Meta on Right */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
            
            {/* Left: Giant Display Heading */}
            <div className="space-y-3 pb-1">
              <motion.h1
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.35 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.032,
                      delayChildren: 0.04,
                    },
                  },
                }}
                className={`font-sans text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-normal tracking-[-0.04em] leading-[0.95] select-none ${
                  isDarkMode ? 'text-white' : 'text-[#050505]'
                }`}
              >
                {[
                  { word: 'My', chars: ['M', 'y'] },
                  { word: 'Works', chars: ['W', 'o', 'r', 'k', 's'] },
                ].map((item, wordIdx) => (
                  <span
                    key={wordIdx}
                    className={`inline-block whitespace-nowrap ${wordIdx === 0 ? 'mr-[0.26em]' : ''}`}
                  >
                    {item.chars.map((char, charIdx) => (
                      <span key={charIdx} className="inline-block overflow-hidden pb-2 -mb-2 align-top">
                        <motion.span
                          className="inline-block"
                          variants={{
                            hidden: {
                              y: '108%',
                              opacity: 0,
                              transition: {
                                duration: 0.15,
                              },
                            },
                            visible: {
                              y: ['108%', '-2.8%', '0%'],
                              opacity: [0, 0.95, 1],
                              transition: {
                                duration: 0.82,
                                times: [0, 0.70, 1],
                                ease: ['easeOut', 'easeInOut'],
                              },
                            },
                          }}
                        >
                          {char}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                ))}
              </motion.h1>
            </div>

            {/* Right: Subtitle & Coordinates (matching image exactly) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.35 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.09,
                    delayChildren: 0.12,
                  },
                },
              }}
              className={`space-y-2 text-sm sm:text-base font-normal max-w-sm lg:pb-3 ${
                isDarkMode ? 'text-neutral-300' : 'text-[#18181b]'
              }`}
            >
              <div className="overflow-hidden pb-1 -mb-1">
                <motion.p
                  variants={{
                    hidden: {
                      y: '115%',
                      opacity: 0,
                      transition: { duration: 0.15 },
                    },
                    visible: {
                      y: ['115%', '-2.8%', '0%'],
                      opacity: [0, 0.95, 1],
                      transition: {
                        duration: 0.82,
                        times: [0, 0.70, 1],
                        ease: ['easeOut', 'easeInOut'],
                      },
                    },
                  }}
                  className="leading-snug"
                >
                  Where ideas turn into identities
                </motion.p>
              </div>

              <div className="overflow-hidden pb-1 -mb-1">
                <motion.p
                  variants={{
                    hidden: {
                      y: '115%',
                      opacity: 0,
                      transition: { duration: 0.15 },
                    },
                    visible: {
                      y: ['115%', '-2.8%', '0%'],
                      opacity: [0, 0.95, 1],
                      transition: {
                        duration: 0.82,
                        times: [0, 0.70, 1],
                        ease: ['easeOut', 'easeInOut'],
                      },
                    },
                  }}
                  className="leading-snug"
                >
                  crafting experiences that resonate
                </motion.p>
              </div>
              
              <div className="overflow-hidden pb-1 -mb-1">
                <motion.div
                  variants={{
                    hidden: {
                      y: '115%',
                      opacity: 0,
                      transition: { duration: 0.15 },
                    },
                    visible: {
                      y: ['115%', '-2.8%', '0%'],
                      opacity: [0, 0.95, 1],
                      transition: {
                        duration: 0.82,
                        times: [0, 0.70, 1],
                        ease: ['easeOut', 'easeInOut'],
                      },
                    },
                  }}
                  className="flex items-center gap-4 pt-1 text-xs sm:text-sm font-sans tracking-wide"
                >
                  <span>Lat : 19.075983 Long : 72.877655</span>
                  
                  {/* Downward Arrow Icon Button with Smooth Scroll */}
                  <button
                    type="button"
                    onClick={scrollToGrid}
                    aria-label="Scroll to work showcase"
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer ${
                      isDarkMode ? 'bg-neutral-800 text-neutral-200 hover:bg-neutral-700' : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
                    }`}
                  >
                    <ArrowDown className="w-4 h-4 stroke-[2.2]" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Row: Category Filter Pills (matching image 1) */}
          <div className="relative">
            <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar py-2">
              
              {CATEGORY_PILLS.map((pill) => {
                const isActive = activeCategory === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setActiveCategory(pill.id)}
                    className={`shrink-0 inline-flex items-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? (isDarkMode 
                            ? 'bg-white text-black shadow-lg scale-[1.02]' 
                            : 'bg-[#0d0d0f] text-white shadow-md scale-[1.02]')
                        : (isDarkMode
                            ? 'bg-neutral-900/90 text-neutral-300 border border-neutral-800 hover:border-neutral-600 hover:text-white'
                            : 'bg-white text-[#18181b] border border-neutral-300/90 hover:border-neutral-400 hover:bg-neutral-50/80')
                    }`}
                  >
                    <span>{pill.label}</span>
                  </button>
                );
              })}

              {/* SEE MORE Dropdown Pill (matching image 1) */}
              {MORE_CATEGORIES.length > 0 && (
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsSeeMoreOpen(!isSeeMoreOpen)}
                    className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                      isSeeMoreOpen || MORE_CATEGORIES.some(c => c.id === activeCategory)
                        ? (isDarkMode ? 'bg-neutral-800 text-white border border-neutral-700' : 'bg-neutral-100 text-black border border-neutral-400')
                        : (isDarkMode
                            ? 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-neutral-600'
                            : 'bg-white text-[#18181b] border border-neutral-300/90 hover:border-neutral-400 hover:bg-neutral-50')
                    }`}
                  >
                    <span>SEE MORE</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isSeeMoreOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu for Additional Categories */}
                  <AnimatePresence>
                    {isSeeMoreOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className={`absolute left-0 sm:right-0 sm:left-auto top-full mt-2 w-64 p-2 rounded-2xl shadow-xl z-50 border backdrop-blur-lg ${
                          isDarkMode 
                            ? 'bg-[#141519] border-neutral-800 text-neutral-200' 
                            : 'bg-white border-neutral-200 text-neutral-900'
                        }`}
                      >
                        <div className="text-[10px] font-sans uppercase tracking-wider text-neutral-400 px-3 py-1.5 border-b border-neutral-200 dark:border-neutral-800 mb-1">
                          Extended Categories
                        </div>
                        <div className="space-y-1">
                          {MORE_CATEGORIES.map((cat) => {
                            const isCatActive = activeCategory === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => {
                                  setActiveCategory(cat.id);
                                  setIsSeeMoreOpen(false);
                                }}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs uppercase font-medium tracking-wide transition-colors ${
                                  isCatActive
                                    ? 'bg-[#ff4500] text-white'
                                    : isDarkMode
                                      ? 'hover:bg-neutral-800 text-neutral-300'
                                      : 'hover:bg-neutral-100 text-neutral-800'
                                }`}
                              >
                                <span>{cat.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

            </div>
          </div>

        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: CASE STUDIES SHOWCASE GRID                                     */}
        {/* ========================================================================= */}
        <section id="work-showcase-grid" className="pt-8 sm:pt-10 lg:pt-12 space-y-6 sm:space-y-8">
          
          {/* Case Studies Section Heading (Centered, clean typography, refined distance from boxes) */}
          <div className="flex flex-col items-center justify-center text-center gap-2.5 pb-2 sm:pb-3">
            <h2
              className={`font-sans text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.03em] leading-tight select-none ${
                isDarkMode ? 'text-white' : 'text-[#050505]'
              }`}
            >
              Case Studies
            </h2>
            <span
              className={`text-xs sm:text-sm font-sans tracking-wide px-3.5 py-1 rounded-full border ${
                isDarkMode
                  ? 'border-neutral-800 text-neutral-400 bg-neutral-900/60'
                  : 'border-neutral-200 text-neutral-600 bg-neutral-50'
              }`}
            >
              {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>

          {/* 2-Column Responsive Card Grid (matching image 2) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-x-10 sm:gap-y-16 lg:gap-x-12 lg:gap-y-20">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                id={`work-card-${project.id}`}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                className="group flex flex-col space-y-4 sm:space-y-5 cursor-pointer"
                onClick={() => handleOpenCaseStudy(project)}
              >
                {/* 1. Project Image Container (Clean image with smooth hover zoom, no shadow on hover) */}
                <div className={`relative w-full aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-500 shadow-none ${
                  isDarkMode 
                    ? 'bg-neutral-900 border-neutral-800 group-hover:border-neutral-700' 
                    : 'bg-neutral-100 border-neutral-200/90 group-hover:border-neutral-300'
                }`}>
                  <img
                    src={
                      project.id === 'habib-folio'
                        ? (project.image || 'https://res.cloudinary.com/ak702b4s/image/upload/v1791473781/folio_card_cover_p.png')
                        : (project.id === 'furnicom' || project.id === 'anti')
                        ? 'https://res.cloudinary.com/ak702b4s/image/upload/v1791726349/furnicom.cover.p2.png'
                        : project.id === 'soulmate' && customSoulmateHero
                        ? customSoulmateHero
                        : (project.id === 'velora-couture' || project.id === 'velora') && customVeloraHero
                        ? customVeloraHero
                        : project.image
                    }
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* 2. Metadata Bar Below Image (matching image 2: Title, Subtitle on Left; Arrow Circle on Right) */}
                <div className="flex items-center justify-between gap-4 px-1">
                  
                  {/* Left: Title & Subtitle */}
                  <div className="space-y-1 flex-1 min-w-0">
                    <h3 className={`font-sans font-normal text-xl sm:text-2xl lg:text-[26px] tracking-tight truncate transition-colors ${
                      isDarkMode ? 'text-white group-hover:text-orange-400' : 'text-[#111827] group-hover:text-[#ff4500]'
                    }`}>
                      {project.title}
                    </h3>
                    
                    <p className={`text-sm sm:text-base font-normal truncate ${
                      isDarkMode ? 'text-neutral-400' : 'text-neutral-500'
                    }`}>
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Right: Circular Arrow Action Button (matching image 2) */}
                  <div className="shrink-0">
                    <button
                      type="button"
                      aria-label={`View ${project.title}`}
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 active:scale-95 cursor-pointer ${
                        isDarkMode 
                          ? 'bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-800' 
                          : 'bg-[#f1f1f1] hover:bg-[#e4e4e4] text-[#111827]'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5 stroke-[2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                </div>
              </motion.article>
            ))}
          </div>

          {/* Empty State if filter yields zero items */}
          {filteredProjects.length === 0 && (
            <div className="py-20 text-center space-y-4">
              <p className="text-lg text-neutral-400">No projects found for category "{activeCategory}".</p>
              <button
                type="button"
                onClick={() => setActiveCategory('ALL')}
                className="px-6 py-2.5 rounded-full bg-[#ff4500] text-white text-sm font-medium"
              >
                Show All Projects
              </button>
            </div>
          )}

        </section>

        {/* ========================================================================= */}
        {/* SEPARATOR LINE (MATCHING TOP HEADER DIVIDER)                              */}
        {/* ========================================================================= */}
        {(activeCategory === 'ALL' || activeCategory === 'LOGO & BRANDING') && (
          <div className="border-t border-neutral-200 dark:border-neutral-800 mt-14 sm:mt-18 lg:mt-20 mb-6 sm:mb-8" />
        )}

        {/* ========================================================================= */}
        {/* SECTION 3: LOGOS SHOWCASE (MATCHING CASE STUDY 2-COLUMN STRUCTURE)        */}
        {/* ========================================================================= */}
        {(activeCategory === 'ALL' || activeCategory === 'LOGO & BRANDING') && (
          <section id="work-logos-section" className="space-y-6 sm:space-y-8">
            
            {/* Logos Section Heading (Centered, clean typography, refined distance from boxes) */}
            <div className="flex flex-col items-center justify-center text-center gap-2.5 pb-2 sm:pb-3">
              <h2
                className={`font-sans text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.03em] leading-tight select-none ${
                  isDarkMode ? 'text-white' : 'text-[#050505]'
                }`}
              >
                All Logos
              </h2>
              <span
                className={`text-xs sm:text-sm font-sans tracking-wide px-3.5 py-1 rounded-full border ${
                  isDarkMode
                    ? 'border-neutral-800 text-neutral-400 bg-neutral-900/60'
                    : 'border-neutral-200 text-neutral-600 bg-neutral-50'
                }`}
              >
                {LOGO_SHOWCASE_ITEMS.length} Selected Marks
              </span>
            </div>

            {/* FULL-WIDTH SECTION: ONE IMAGE IN ONE LINE (ALL LOGOS AT A GLANCE) */}
            <motion.article
              id="work-all-logos-glance-section"
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="group cursor-pointer w-full"
              onClick={() => setSelectedLogoItem(ALL_LOGOS_SHOWCASE_BANNER)}
            >
              {/* Full-Width Flexible Image Container */}
              <div
                className={`relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-500 shadow-none ${
                  isDarkMode
                    ? 'bg-neutral-900 border-neutral-800 group-hover:border-neutral-700'
                    : 'bg-neutral-100 border-neutral-200/90 group-hover:border-neutral-300'
                }`}
              >
                <img
                  src={customLogoImages[ALL_LOGOS_SHOWCASE_BANNER.id] || ALL_LOGOS_SHOWCASE_BANNER.image}
                  alt={ALL_LOGOS_SHOWCASE_BANNER.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-auto block object-contain transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                />
              </div>
            </motion.article>

            {/* 10 Logo Boxes in Same Structure (2 in one line on desktop / tablet) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-x-10 sm:gap-y-16 lg:gap-x-12 lg:gap-y-20">
              {LOGO_SHOWCASE_ITEMS.map((logo, idx) => {
                const currentImg = customLogoImages[logo.id] || logo.image;
                return (
                  <motion.article
                    key={logo.id}
                    id={`work-logo-card-${logo.id}`}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                    className="group flex flex-col space-y-4 sm:space-y-5 cursor-pointer"
                    onClick={() => setSelectedLogoItem(logo)}
                  >
                    {/* 1. Logo Image Container (16:10 aspect ratio, smooth hover scale, NO shadow on hover) */}
                    <div
                      className={`relative w-full aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-500 shadow-none ${
                        isDarkMode
                          ? 'bg-neutral-900 border-neutral-800 group-hover:border-neutral-700'
                          : 'bg-neutral-100 border-neutral-200/90 group-hover:border-neutral-300'
                      }`}
                    >
                      <img
                        src={currentImg}
                        alt={logo.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* 2. Metadata Below Image (Title & Subtitle only) */}
                    <div className="px-1 space-y-1">
                      <h3
                        className={`font-sans font-normal text-xl sm:text-2xl lg:text-[26px] tracking-tight truncate transition-colors ${
                          isDarkMode
                            ? 'text-white group-hover:text-orange-400'
                            : 'text-[#111827] group-hover:text-[#ff4500]'
                        }`}
                      >
                        {logo.title}
                      </h3>

                      <p
                        className={`text-sm sm:text-base font-normal truncate ${
                          isDarkMode ? 'text-neutral-400' : 'text-neutral-500'
                        }`}
                      >
                        {logo.subtitle}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom Callout Section */}
        <section className={`mt-24 sm:mt-32 p-8 sm:p-14 rounded-3xl text-center space-y-6 border transition-colors ${
          isDarkMode 
            ? 'bg-neutral-900/60 border-neutral-800' 
            : 'bg-neutral-50 border-neutral-200'
        }`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight max-w-2xl mx-auto leading-tight">
            Have an ambitious concept in mind? Let's engineer something iconic.
          </h2>

          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
            From complete brand systems to custom high-converting web apps and mobile interfaces, I partner with forward-thinking leaders worldwide.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                onBack();
                setTimeout(() => {
                  const contactEl = document.getElementById('contact');
                  if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
                }, 150);
              }}
              className="px-8 py-3.5 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white font-semibold text-sm tracking-wide transition-all shadow-lg shadow-orange-500/25 cursor-pointer active:scale-95"
            >
              Start Your Project &rarr;
            </button>
            
            <button
              type="button"
              onClick={onBack}
              className={`px-7 py-3.5 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                isDarkMode 
                  ? 'bg-neutral-800 text-neutral-200 border-neutral-700 hover:bg-neutral-700' 
                  : 'bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-100'
              }`}
            >
              Return to Overview
            </button>
          </div>
        </section>

      </main>

      {/* Subpage Footer */}
      <Footer
        onScrollToTop={() => {
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onNavigate={(section) => {
          onBack();
          setTimeout(() => {
            const el = document.getElementById(section);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }}
        onOpenMyWork={() => {
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onOpenMyServices={() => {
          onBack();
          window.dispatchEvent(new CustomEvent('app-navigate', { detail: { target: 'my-services' } }));
        }}
        onOpenAboutMe={() => {
          onBack();
          window.dispatchEvent(new CustomEvent('app-navigate', { detail: { target: 'about-me' } }));
        }}
        onOpenContact={onContactClick || (() => {
          onBack();
          const contactEl = document.getElementById('contact');
          if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
        })}
        variant={isDarkMode ? 'dark' : 'light'}
        theme={isDarkMode ? 'dark' : 'light'}
        bgClassName={isDarkMode ? 'bg-[#0a0a0c]' : 'bg-white'}
      />

      {/* Case Study Modal (when any project card is clicked) */}
      {selectedCaseStudyProject && (
        <ProjectModal
          project={selectedCaseStudyProject}
          onClose={() => setSelectedCaseStudyProject(null)}
          onSelectProject={(p) => setSelectedCaseStudyProject(p)}
          allProjects={PROJECTS}
          isDarkMode={isDarkMode}
          onToggleTheme={onToggleTheme || (() => {
            window.dispatchEvent(new CustomEvent('portfolio-theme-toggle'));
          })}
        />
      )}

      {/* Single Logo Preview Lightbox */}
      {selectedLogoItem && (
        <LogoPreviewModal
          logo={selectedLogoItem}
          allLogos={[ALL_LOGOS_SHOWCASE_BANNER, ...LOGO_SHOWCASE_ITEMS]}
          onClose={() => setSelectedLogoItem(null)}
          onSelectLogo={(item) => setSelectedLogoItem(item)}
          isDarkMode={isDarkMode}
          currentImage={customLogoImages[selectedLogoItem.id] || selectedLogoItem.image}
        />
      )}
    </div>
  );
};
