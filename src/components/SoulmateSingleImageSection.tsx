import React, { useState, useRef, useEffect } from 'react';
import { Upload, RotateCcw, Loader2 } from 'lucide-react';
import {
  saveImageToStorage,
  getImageFromStorage,
  removeImageFromStorage,
} from '../utils/caseStudyImageStorage';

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
  altText = 'Soulmate Brand Showcase',
  title = 'SOL Mate',
  subtitle = 'Wedding House & Brand Identity Showcase',
  defaultGraphic,
  defaultImageUrl,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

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

  // Asynchronously retrieve from IndexedDB (handles large multi-MB images where localStorage quota fails)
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
  }, [storageKey, defaultImageUrl]);

  const handleFileSelect = (file: File) => {
    if (!file) return;
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setImage(dataUrl);
      setIsProcessing(false);
      try {
        await saveImageToStorage(storageKey, dataUrl);
      } catch (err) {
        console.warn('Storage save failed:', err);
      }
    };
    reader.onerror = () => {
      setIsProcessing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
    // Crucial: reset input value so selecting the same file or re-uploading always fires onChange
    e.target.value = '';
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current += 1;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'copy';
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current -= 1;
    if (dragCounterRef.current <= 0) {
      dragCounterRef.current = 0;
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current = 0;
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleResetImage = async () => {
    setImage(defaultImageUrl || null);
    await removeImageFromStorage(storageKey);
    for (const fbKey of fallbackStorageKeys) {
      await removeImageFromStorage(fbKey);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section
      id={id}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full py-2 sm:py-3 lg:py-3.5 transition-colors duration-300 select-none ${
        isDarkMode ? 'bg-[#141414]' : 'bg-white'
      }`}
    >
      {/* Hidden File Input with guaranteed value reset on click */}
      <input
        ref={fileInputRef}
        type="file"
        id={`${id}-upload-input`}
        accept="image/*,.jpg,.jpeg,.png,.webp,.svg,.avif,.bmp"
        className="hidden"
        onClick={(e) => {
          (e.target as HTMLInputElement).value = '';
        }}
        onChange={handleInputChange}
      />

      {/* Section Container with responsive gutters so it doesn't touch the wall */}
      <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div
          className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-colors duration-300 group ${
            isDarkMode
              ? 'bg-[#181818] border-neutral-800'
              : 'bg-white border-neutral-200/80'
          }`}
        >
          {/* Display Custom Uploaded Image or Default Brand Artboard */}
          {image ? (
            <img
              id={`${id}-image`}
              src={image}
              alt={altText}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-auto block object-contain select-none"
            />
          ) : defaultGraphic ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer"
              title="Click to upload image"
            >
              {defaultGraphic}
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full aspect-[21/9] sm:aspect-[2.4/1] bg-gradient-to-br from-[#1C1816] via-[#141211] to-[#0D0B0A] flex flex-col items-center justify-center text-center p-8 text-white relative overflow-hidden cursor-pointer hover:brightness-105 transition-all"
              title="Click to upload image"
            >
              {/* Subtle background luxury glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,169,110,0.12)_0%,transparent_70%)] pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center max-w-xl">
                <svg viewBox="0 0 100 80" className="w-20 sm:w-28 h-auto mb-5 opacity-90" fill="none">
                  <path d="M 25 45 C 25 18, 75 18, 75 45" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                  <path d="M 45 35 C 45 62, 95 62, 95 35" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                </svg>
                <h3
                  className="text-2xl sm:text-4xl text-[#F5E6D3] font-light tracking-wide mb-2"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-[#C9A96E]/80 tracking-widest uppercase font-mono">
                  {subtitle}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-[#C9A96E]/30 text-xs text-[#EAE0D5] hover:bg-white/20 transition-colors">
                  <Upload className="w-3.5 h-3.5 text-[#C9A96E]" />
                  <span>Click anywhere to upload or drop your image here</span>
                </div>
              </div>
            </div>
          )}

          {/* Hover / Action Controls */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/85 hover:bg-black text-white backdrop-blur-md transition-all shadow-lg cursor-pointer active:scale-95"
            >
              <Upload className="w-3.5 h-3.5 text-[#C9A96E]" />
              <span>{image ? 'Change Image' : 'Upload Image'}</span>
            </button>

            {image && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetImage();
                }}
                title="Reset section image"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-black/60 hover:bg-black/85 text-neutral-300 hover:text-white backdrop-blur-md transition-all shadow-lg cursor-pointer active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>

          {/* Loading Processing Overlay */}
          {isProcessing && (
            <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white pointer-events-none rounded-2xl sm:rounded-3xl">
              <Loader2 className="w-10 h-10 text-[#C9A96E] animate-spin mb-3" />
              <p className="text-sm font-semibold tracking-wider text-[#F5E6D3]">
                Processing & Loading Image...
              </p>
            </div>
          )}

          {/* Drag & Drop Feedback Overlay */}
          {isDragging && (
            <div className="absolute inset-0 z-30 bg-[#C9A96E]/25 backdrop-blur-xs flex flex-col items-center justify-center border-4 border-dashed border-[#C9A96E] pointer-events-none rounded-2xl sm:rounded-3xl">
              <Upload className="w-12 h-12 text-[#C9A96E] mb-3 animate-bounce" />
              <p className="text-base font-bold tracking-widest uppercase text-[#1A1A1A] bg-white/95 px-6 py-2.5 rounded-full shadow-lg">
                Drop image to update section
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export const CaseStudySingleImageSection = SoulmateSingleImageSection;
