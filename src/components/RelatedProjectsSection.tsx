import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { CASE_STUDY_ASSETS } from '../data/caseStudyStaticAssets';
const soulmateCoverImg = CASE_STUDY_ASSETS.soulmate.heroCover;
import furnicomCoverImg from '../assets/images/furnicom_multi_devices.jpg';
import habibFolioHeroShowcase from '../assets/images/habib_folio_hero_showcase.jpg';
import folioCardCoverImg from '../assets/images/folio_card_cover_p.png';
import { getImageFromStorage, getSynchronousImageFromStorage } from '../utils/caseStudyImageStorage';
import { PROJECTS } from '../data/portfolioData';

interface RelatedProjectsSectionProps {
  onSelectProject?: (project: Project) => void;
  allProjects?: Project[];
  currentProjectId?: string;
  variant?: 'dark' | 'light';
}

interface RelatedItem {
  id: string;
  title: string;
  category: string;
  image: string;
  linkedProjectId: string;
}

export const RelatedProjectsSection: React.FC<RelatedProjectsSectionProps> = ({
  onSelectProject,
  allProjects = [],
  currentProjectId,
  variant = 'light',
}) => {
  const [customSoulmateHero, setCustomSoulmateHero] = useState<string | null>(() => {
    return getSynchronousImageFromStorage('soulmate_hero_cover_img');
  });
  const [customVeloraHero, setCustomVeloraHero] = useState<string | null>(() => {
    return getSynchronousImageFromStorage('velora_hero_cover_img');
  });
  const [customAntiCover, setCustomAntiCover] = useState<string | null>(() => {
    return getSynchronousImageFromStorage('anti_cover_showcase_img');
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

  // Four dedicated projects: Habib.folio, Velora, Soulmate, and Furnicom
  const allRelatedItems: RelatedItem[] = [
    {
      id: 'habib-folio-card',
      title: 'Habib.folio Interactive Portfolio',
      category: 'Website Design & Development',
      image: folioCardCoverImg || 'https://res.cloudinary.com/ak702b4s/image/upload/v1791473781/folio_card_cover_p.png',
      linkedProjectId: 'habib-folio',
    },
    {
      id: 'velora-card',
      title: 'VELORA Premium Couture',
      category: 'Luxury Fashion Monogram',
      image: customVeloraHero || CASE_STUDY_ASSETS.velora.heroCover,
      linkedProjectId: 'velora-couture',
    },
    {
      id: 'soulmate-card',
      title: 'Soulmate Wedding House',
      category: 'Luxury Identity & Monogram',
      image: customSoulmateHero || soulmateCoverImg,
      linkedProjectId: 'soulmate',
    },
    {
      id: 'furnicom-card',
      title: 'Furnicom Modern Furniture',
      category: 'E-Commerce & Design System',
      image: 'https://res.cloudinary.com/ak702b4s/image/upload/v1791726349/furnicom.cover.p2.png',
      linkedProjectId: 'furnicom',
    },
  ];

  // Filter out the active project so the other dedicated works are highlighted
  const displayItems = currentProjectId
    ? allRelatedItems.filter((item) => {
        if (currentProjectId === 'habib-folio' || currentProjectId.includes('habib')) {
          return item.linkedProjectId !== 'habib-folio';
        }
        if (currentProjectId === 'velora-couture' || currentProjectId === 'velora') {
          return item.linkedProjectId !== 'velora-couture';
        }
        if (currentProjectId === 'soulmate') {
          return item.linkedProjectId !== 'soulmate';
        }
        if (currentProjectId === 'furnicom' || currentProjectId === 'anti') {
          return item.linkedProjectId !== 'furnicom';
        }
        return true;
      })
    : allRelatedItems;

  const handleCardClick = (item: RelatedItem) => {
    if (item.linkedProjectId === 'habib-folio') {
      if (typeof window !== 'undefined') {
        window.location.hash = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const heroEl = document.getElementById('hero');
        if (heroEl) heroEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    if (!onSelectProject) return;
    const projectList = allProjects.length > 0 ? allProjects : PROJECTS;
    const targetProject = projectList.find(
      (p) =>
        p.id === item.linkedProjectId ||
        (item.linkedProjectId === 'velora-couture' && (p.id === 'velora' || p.id === 'velora-couture')) ||
        (item.linkedProjectId === 'furnicom' && (p.id === 'furnicom' || p.id === 'anti'))
    );
    if (targetProject) {
      onSelectProject(targetProject);
    }
  };

  const isLight = variant === 'light';

  return (
    <section
      id="related-projects-section"
      className={`w-full py-12 sm:py-16 lg:py-20 transition-colors duration-300 select-none ${
        isLight
          ? 'bg-white text-neutral-900 border-t border-neutral-200/80'
          : 'bg-[#0D0D0D] text-white'
      }`}
    >
      <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Header */}
        <div className="flex items-center justify-between mb-6 sm:mb-8 lg:mb-10">
          <h2
            id="related-projects-title"
            className={`text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight ${
              isLight ? 'text-neutral-950' : 'text-white'
            }`}
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            Explore More Work
          </h2>
          <span className="text-xs sm:text-sm text-neutral-400 uppercase tracking-wider font-sans">
            Dedicated Case Studies
          </span>
        </div>

        {/* Dedicated Related Project Cards Grid */}
        <div
          className={`grid grid-cols-1 ${
            displayItems.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          } gap-6 sm:gap-8`}
        >
          {displayItems.map((item) => (
            <div
              key={item.id}
              id={`related-project-${item.linkedProjectId}`}
              onClick={() => handleCardClick(item)}
              className={`group relative w-full aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                isLight
                  ? 'bg-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)] border border-neutral-200/80'
                  : 'bg-neutral-900 shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.7)] border border-neutral-800'
              }`}
            >
              {/* Main Project Card Image */}
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Hover shade with title overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-white tracking-wide truncate">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
