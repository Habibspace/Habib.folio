import React, { useState, useEffect } from 'react';
import { getImageFromStorage } from '../utils/caseStudyImageStorage';
import { CASE_STUDY_ASSETS } from '../data/caseStudyStaticAssets';

interface SoulmateSingleImageSectionProps {
  id?: string;
  storageKey?: string;
  fallbackStorageKeys?: string[];
  isDarkMode: boolean;
  altText?: string;
  title?: string;
  subtitle?: string;
  defaultGraphic?: React.ReactNode;
  defaultImageUrl?: string;
}

export const SoulmateSingleImageSection: React.FC<SoulmateSingleImageSectionProps> = ({
  id = 'soulmate-single-image-section',
  storageKey = 'soulmate_single_image_section_img',
  fallbackStorageKeys = [],
  isDarkMode,
  altText = 'Brand Showcase',
  defaultGraphic,
  defaultImageUrl = CASE_STUDY_ASSETS.soulmate.estateBg,
}) => {
  // Synchronous initial fallback from localStorage
  const [image, setImage] = useState<string | null>(() => {
    try {
      const directVal = localStorage.getItem(storageKey);
      if (directVal) return directVal;
      for (const fallbackKey of fallbackStorageKeys) {
        const fb = localStorage.getItem(fallbackKey);
        if (fb) return fb;
      }
      return defaultImageUrl || null;
    } catch {
      return defaultImageUrl || null;
    }
  });

  // Asynchronously retrieve from IndexedDB (handles multi-MB stored assets)
  useEffect(() => {
    let isMounted = true;
    (async () => {
      let stored = await getImageFromStorage(storageKey);
      if (!stored && fallbackStorageKeys.length > 0) {
        for (const fbKey of fallbackStorageKeys) {
          const fbStored = await getImageFromStorage(fbKey);
          if (fbStored) {
            stored = fbStored;
            break;
          }
        }
      }
      if (isMounted) {
        if (stored) {
          setImage(stored);
        } else if (defaultImageUrl) {
          setImage(defaultImageUrl);
        }
      }
    })();

    const handleStorageEvent = (e: CustomEvent<{ key: string; dataUrl: string | null }>) => {
      if (e.detail) {
        if (e.detail.key === storageKey || fallbackStorageKeys.includes(e.detail.key)) {
          setImage(e.detail.dataUrl || defaultImageUrl || null);
        }
      }
    };

    window.addEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    return () => {
      isMounted = false;
      window.removeEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    };
  }, [storageKey, defaultImageUrl, fallbackStorageKeys]);

  const activeDisplayImage = image || defaultImageUrl;

  return (
    <section
      id={id}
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
          {activeDisplayImage ? (
            <img
              id={`${id}-image`}
              src={activeDisplayImage}
              alt={altText}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-auto block object-contain select-none"
            />
          ) : defaultGraphic ? (
            <div className="w-full">
              {defaultGraphic}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export const CaseStudySingleImageSection = SoulmateSingleImageSection;
