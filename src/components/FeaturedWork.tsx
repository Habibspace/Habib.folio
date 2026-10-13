import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { getImageFromStorage, getSynchronousImageFromStorage } from '../utils/caseStudyImageStorage';

interface FeaturedWorkProps {
  onSelectProject: (project: Project) => void;
  onOpenMyWork?: (projectId?: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'UI/UX Design',
  'Logo & Branding',
];

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({ onSelectProject, onOpenMyWork }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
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
    };
    window.addEventListener('case-study-image-updated', handleUpdate);
    return () => window.removeEventListener('case-study-image-updated', handleUpdate);
  }, []);

  // Filter projects by category, prioritizing selected category with graceful matching
  const categoryMatched = PROJECTS.filter((p) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Logo & Branding' || activeCategory === 'Logo & Brandings' || activeCategory === 'Logo Design') {
      return p.category === 'Logo & Branding' || p.category === 'Logo Design' || p.category === 'Brand Identity';
    }
    if (activeCategory === 'Poster & Graphics' || activeCategory === 'Poster Design') {
      return p.category === 'Poster & Graphics' || p.category === 'Poster Design' || p.category === 'Posters & Exhibition' || p.category === 'Editorial & Print';
    }
    if (activeCategory === 'Web Design & Dev') {
      return p.category === 'Web Design & Dev' || p.category === 'UI/UX Design';
    }
    return p.category === activeCategory;
  });
  
  // If matched category has at least 2, show those; otherwise append other projects so 2 cards always display
  const displayProjects = categoryMatched.length >= 2 
    ? categoryMatched 
    : [...categoryMatched, ...PROJECTS.filter((p) => !categoryMatched.includes(p))];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? displayProjects.length - 2 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= displayProjects.length - 2 ? 0 : prev + 1));
  };

  // Get current 2 visible items safely
  const visibleProjects = [
    displayProjects[currentIndex % displayProjects.length],
    displayProjects[(currentIndex + 1) % displayProjects.length],
  ];

  return (
    <section 
      id="portfolio" 
      className="relative w-full bg-[#050505] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Light Ashy / Studio Wrapper Canvas */}
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12 relative z-10">
        
        {/* Top Header: Title on Left, See More Button on Right */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display font-normal text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.2]">
              My <span className="text-[#ff4500]">Works</span>
            </h2>
          </div>

          <div>
            <button
              id="portfolio-see-more-btn"
              onClick={() => {
                if (onOpenMyWork) {
                  onOpenMyWork();
                } else {
                  const first = visibleProjects[0] || PROJECTS[0];
                  if (first) onSelectProject(first);
                }
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              <span>See More</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Carousel Showcase Stage with Overlapping Left/Right Circular Arrows - centered on container edge */}
        <div className="relative">
          
          {/* Left Dark Floating Arrow Button - Centered on edge line (half inside, half outside) */}
          <button
            id="portfolio-prev-btn"
            onClick={handlePrev}
            aria-label="Previous portfolio projects"
            className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#232428] hover:bg-[#34353c] text-white border-[3.5px] sm:border-[4px] border-white shadow-[0_8px_25px_rgba(0,0,0,0.55)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer group"
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3.5] group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Orange Floating Arrow Button - Centered on edge line (half inside, half outside) */}
          <button
            id="portfolio-next-btn"
            onClick={handleNext}
            aria-label="Next portfolio projects"
            className="absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white border-[3.5px] sm:border-[4px] border-white shadow-[0_8px_25px_rgba(255,69,0,0.45)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer group"
          >
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3.5] group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Two Clean White Portfolio Cards Side by Side - Reduced border stroke */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            <AnimatePresence mode="wait">
              {visibleProjects.map((project, idx) => (
                <motion.div
                  key={`${project.id}-${currentIndex}-${idx}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  onClick={() => {
                    if (project.id === 'habib-folio') {
                      if (typeof window !== 'undefined') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        const heroEl = document.getElementById('hero');
                        if (heroEl) heroEl.scrollIntoView({ behavior: 'smooth' });
                      }
                      return;
                    }
                    onSelectProject(project);
                  }}
                  className="group relative cursor-pointer bg-white rounded-[16px] sm:rounded-[20px] overflow-hidden p-1.5 sm:p-2 shadow-[0_15px_45px_rgba(0,0,0,0.4)] border border-white/60 transition-all duration-500 hover:shadow-[0_25px_60px_rgba(255,69,0,0.2)] hover:-translate-y-1.5"
                >
                  {/* Card Screen Showcase Frame */}
                  <div className="relative w-full aspect-[4/3] sm:aspect-[14/10] rounded-[12px] sm:rounded-[15px] overflow-hidden bg-[#f4f5f8] flex items-center justify-center">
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
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out select-none"
                    />
                    
                    {/* Hover Card Subtle Glass Details */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center backdrop-blur-[2px]">
                      <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-950 font-semibold text-xs shadow-lg">
                          <span>See Full Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#ff4500]" />
                        </span>
                        <h4 className="text-white font-normal text-lg drop-shadow-md">{project.title}</h4>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom Pill Filter Categories as shown in reference */}
        <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                id={`filter-${cat.toLowerCase().replace(/[\s&/]+/g, '-')}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setCurrentIndex(0);
                }}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer active:scale-95 ${
                  isSelected
                    ? 'bg-[#e4e5eb] text-neutral-950 font-bold shadow-xs'
                    : 'bg-[#18181b]/80 text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};

