import React, { useState, useEffect } from 'react';
import { getImageFromStorage } from '../utils/caseStudyImageStorage';
import { VeloraLogoMark } from './VeloraBrandKit';

interface GridSlotProps {
  index: number;
  isDarkMode: boolean;
  defaultGraphic: React.ReactNode;
  defaultImageUrl?: string;
}

const DEFAULT_VELORA_SLOTS = [
  'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1200&auto=format&fit=crop',
];

const GridSlot: React.FC<GridSlotProps> = ({ index, isDarkMode, defaultGraphic, defaultImageUrl }) => {
  const storageKey = `velora_grid_image_${index}`;
  const fallbackImg = defaultImageUrl || DEFAULT_VELORA_SLOTS[index] || '';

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
      id={`velora-grid-card-${index}`}
      className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-all duration-300 select-none ${
        activeImage ? 'h-auto' : 'aspect-[4/3] sm:aspect-[16/10] min-h-[260px] sm:min-h-[340px]'
      } ${
        isDarkMode
          ? 'bg-[#181818] border-neutral-800'
          : 'bg-white border-neutral-200/80'
      }`}
    >
      {activeImage ? (
        <img
          id={`velora-grid-image-${index}`}
          src={activeImage}
          alt={`Velora Asset ${index + 1}`}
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

interface VeloraFourGridSectionProps {
  isDarkMode: boolean;
}

export const VeloraFourGridSection: React.FC<VeloraFourGridSectionProps> = ({ isDarkMode }) => {
  return (
    <section
      id="velora-four-image-grid-section"
      className={`w-full py-2 sm:py-3 lg:py-3.5 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#141414]' : 'bg-white'
      }`}
    >
      <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-start">
            <GridSlot
              index={0}
              isDarkMode={isDarkMode}
              defaultGraphic={
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#1D1B1A] rounded-xl text-white p-8 overflow-hidden">
                  <VeloraLogoMark className="w-20 sm:w-24 md:w-32 h-auto" variant="gold" />
                  <span className="mt-4 text-xs tracking-widest uppercase text-[#D0AF60]/80 font-mono">
                    Brand Mark / Primary Symbol
                  </span>
                </div>
              }
            />
            <GridSlot
              index={1}
              isDarkMode={isDarkMode}
              defaultGraphic={
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#F9F7F4] rounded-xl text-neutral-800 p-8 overflow-hidden border border-neutral-200">
                  <VeloraLogoMark className="w-16 sm:w-20 md:w-24 h-auto" variant="dark" />
                  <span className="mt-4 text-xs tracking-widest uppercase text-neutral-600 font-serif">
                    Editorial Monogram
                  </span>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};
