import React, { useState, useEffect } from 'react';
import { getImageFromStorage } from '../utils/caseStudyImageStorage';
import { VeloraLogoMark } from './VeloraBrandKit';

interface TwoGridSlotProps {
  index: number;
  storageKey?: string;
  isDarkMode: boolean;
  defaultGraphic: React.ReactNode;
  defaultImageUrl?: string;
  altText?: string;
}

const TwoGridSlot: React.FC<TwoGridSlotProps> = ({
  index,
  storageKey: customStorageKey,
  isDarkMode,
  defaultGraphic,
  defaultImageUrl,
  altText = 'Velora Brand Showcase Asset',
}) => {
  const storageKey = customStorageKey || `velora_two_grid_image_${index}`;

  const [image, setImage] = useState<string | null>(() => {
    try {
      return localStorage.getItem(storageKey) || defaultImageUrl || null;
    } catch {
      return defaultImageUrl || null;
    }
  });

  useEffect(() => {
    let isMounted = true;
    getImageFromStorage(storageKey).then((stored) => {
      if (isMounted) {
        if (stored) {
          setImage(stored);
        } else if (defaultImageUrl) {
          setImage(defaultImageUrl);
        }
      }
    });

    const handleStorageEvent = (e: CustomEvent<{ key: string; dataUrl: string | null }>) => {
      if (e.detail && e.detail.key === storageKey) {
        setImage(e.detail.dataUrl || defaultImageUrl || null);
      }
    };

    window.addEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    return () => {
      isMounted = false;
      window.removeEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    };
  }, [storageKey, defaultImageUrl]);

  const activeImage = image || defaultImageUrl;

  return (
    <div
      id={`velora-twogrid-card-${index}`}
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
          id={`velora-twogrid-image-${index}`}
          src={activeImage}
          alt={altText || `Velora Presentation Showcase ${index + 1}`}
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

interface VeloraTwoGridSectionProps {
  id?: string;
  isDarkMode: boolean;
  storageKey1?: string;
  storageKey2?: string;
  defaultImageUrl1?: string;
  defaultImageUrl2?: string;
  altText1?: string;
  altText2?: string;
}

export const VeloraTwoGridSection: React.FC<VeloraTwoGridSectionProps> = ({
  id = 'velora-two-image-grid-section',
  isDarkMode,
  storageKey1,
  storageKey2,
  defaultImageUrl1 = 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop',
  defaultImageUrl2 = 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
  altText1 = 'Velora Luxury Packaging Presentation Box',
  altText2 = 'Velora Minimalist Hang Tags & Garment Details',
}) => {
  return (
    <section
      id={id}
      className={`w-full py-2 sm:py-3 lg:py-3.5 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#141414]' : 'bg-white'
      }`}
    >
      <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-start">
          <TwoGridSlot
            index={0}
            storageKey={storageKey1}
            isDarkMode={isDarkMode}
            defaultImageUrl={defaultImageUrl1}
            altText={altText1}
            defaultGraphic={
              <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#1D1B1A] rounded-xl text-white p-8 overflow-hidden">
                <VeloraLogoMark className="w-20 sm:w-24 md:w-32 h-auto" variant="gold" />
                <span className="mt-4 text-xs tracking-widest uppercase text-[#D0AF60]/80 font-mono">
                  Packaging System / Presentation Box
                </span>
              </div>
            }
          />
          <TwoGridSlot
            index={1}
            storageKey={storageKey2}
            isDarkMode={isDarkMode}
            defaultImageUrl={defaultImageUrl2}
            altText={altText2}
            defaultGraphic={
              <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#F9F7F4] rounded-xl text-neutral-800 p-8 overflow-hidden border border-neutral-200">
                <VeloraLogoMark className="w-16 sm:w-20 md:w-24 h-auto" variant="dark" />
                <span className="mt-4 text-xs tracking-widest uppercase text-neutral-600 font-serif">
                  Hang Tags &amp; Garment Details
                </span>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
};
