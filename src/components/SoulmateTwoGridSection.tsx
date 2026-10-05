import React, { useState, useEffect } from 'react';
import { getImageFromStorage } from '../utils/caseStudyImageStorage';

interface TwoGridSlotProps {
  index: number;
  isDarkMode: boolean;
  defaultGraphic: React.ReactNode;
  defaultImageUrl?: string;
}

const DEFAULT_TWO_GRID_IMAGES = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
];

const TwoGridSlot: React.FC<TwoGridSlotProps> = ({ index, isDarkMode, defaultGraphic, defaultImageUrl }) => {
  const storageKey = `soulmate_two_grid_image_${index}`;
  const fallbackImg = defaultImageUrl || DEFAULT_TWO_GRID_IMAGES[index] || '';

  const [image, setImage] = useState<string | null>(() => {
    try {
      return localStorage.getItem(storageKey) || fallbackImg || null;
    } catch {
      return fallbackImg || null;
    }
  });

  useEffect(() => {
    let isMounted = true;
    getImageFromStorage(storageKey).then((stored) => {
      if (isMounted && stored) {
        setImage(stored);
      }
    });

    const handleStorageEvent = (e: CustomEvent<{ key: string; dataUrl: string | null }>) => {
      if (e.detail && e.detail.key === storageKey) {
        setImage(e.detail.dataUrl || fallbackImg || null);
      }
    };

    window.addEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    return () => {
      isMounted = false;
      window.removeEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    };
  }, [storageKey, fallbackImg]);

  const activeImage = image || fallbackImg;

  return (
    <div
      id={`soulmate-twogrid-card-${index}`}
      className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-all duration-300 select-none ${
        activeImage ? 'h-auto' : 'aspect-[4/3] sm:aspect-[16/10] min-h-[280px] sm:min-h-[360px]'
      } ${
        isDarkMode
          ? 'bg-[#181818] border-neutral-800'
          : 'bg-white border-neutral-200/80'
      }`}
    >
      {activeImage ? (
        <img
          id={`soulmate-twogrid-image-${index}`}
          src={activeImage}
          alt={`Soulmate Presentation ${index + 1}`}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-auto block object-contain select-none"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-4">
          {defaultGraphic}
        </div>
      )}
    </div>
  );
};

interface SoulmateTwoGridSectionProps {
  isDarkMode: boolean;
}

export const SoulmateTwoGridSection: React.FC<SoulmateTwoGridSectionProps> = ({ isDarkMode }) => {
  return (
    <section
      id="soulmate-two-image-grid-section"
      className={`w-full py-2 sm:py-3 lg:py-3.5 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#141414]' : 'bg-white'
      }`}
    >
      <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-start">
          <TwoGridSlot
            index={0}
            isDarkMode={isDarkMode}
            defaultGraphic={
              <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#1D1B1A] rounded-xl text-white p-8 overflow-hidden">
                <svg viewBox="0 0 100 80" className="w-20 sm:w-24 md:w-32 h-auto" fill="none">
                  <path d="M 25 45 C 25 18, 75 18, 75 45" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                  <path d="M 45 35 C 45 62, 95 62, 95 35" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                </svg>
                <span className="mt-4 text-xs tracking-widest uppercase text-[#C9A96E]/70 font-mono">
                  Brand Mark / Side Artboard 1
                </span>
              </div>
            }
          />
          <TwoGridSlot
            index={1}
            isDarkMode={isDarkMode}
            defaultGraphic={
              <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#F9F7F4] rounded-xl text-neutral-800 p-8 overflow-hidden border border-neutral-200">
                <div className="flex items-center gap-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#1A1A1A]">S</span>
                  <svg viewBox="0 0 100 80" className="w-8 sm:w-10 md:w-12 h-auto" fill="none">
                    <path d="M 25 45 C 25 18, 75 18, 75 45" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                    <path d="M 45 35 C 45 62, 95 62, 95 35" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                  </svg>
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#1A1A1A]">L</span>
                </div>
                <div className="w-28 h-0.5 bg-[#C9A96E] mt-3 mb-1" />
                <span className="text-xs tracking-widest uppercase text-neutral-500 font-serif">
                  Editorial Presentation / Side Artboard 2
                </span>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
};
