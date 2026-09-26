import React, { useState, useRef, useEffect } from 'react';
import { Upload, RotateCcw, Loader2 } from 'lucide-react';
import {
  saveImageToStorage,
  getImageFromStorage,
  removeImageFromStorage,
} from '../utils/caseStudyImageStorage';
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
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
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

  const handleReset = async () => {
    setImage(defaultImageUrl || null);
    await removeImageFromStorage(storageKey);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div
      id={`velora-twogrid-card-${index}`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-all duration-300 group select-none ${
        image ? 'h-auto' : 'aspect-[4/3] sm:aspect-[16/10] min-h-[280px] sm:min-h-[360px]'
      } ${
        isDarkMode
          ? 'bg-[#181818] border-neutral-800'
          : 'bg-white border-neutral-200/80'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        id={`velora-twogrid-upload-input-${index}`}
        accept="image/*,.jpg,.jpeg,.png,.webp,.svg,.avif,.bmp"
        className="hidden"
        onClick={(e) => {
          (e.target as HTMLInputElement).value = '';
        }}
        onChange={handleInputChange}
      />

      {image ? (
        <img
          id={`velora-twogrid-image-${index}`}
          src={image}
          alt={altText || `Velora Presentation Showcase ${index + 1}`}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-auto block object-contain select-none"
        />
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="w-full h-full flex items-center justify-center p-4 cursor-pointer hover:brightness-105 transition-all"
          title="Click to upload custom image"
        >
          {defaultGraphic}
        </div>
      )}

      {/* Floating Action Controls */}
      <div className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 flex items-center gap-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider bg-black/85 hover:bg-black text-white backdrop-blur-md transition-all shadow-md cursor-pointer active:scale-95"
        >
          <Upload className="w-3.5 h-3.5 text-[#D0AF60]" />
          <span>Change</span>
        </button>

        {image && image !== defaultImageUrl && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            title="Reset to default graphic"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full text-[11px] sm:text-xs font-medium bg-black/60 hover:bg-black/85 text-neutral-300 hover:text-white backdrop-blur-md transition-all shadow-md cursor-pointer active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
      </div>

      {isProcessing && (
        <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white pointer-events-none rounded-2xl sm:rounded-3xl">
          <Loader2 className="w-8 h-8 text-[#D0AF60] animate-spin mb-2" />
          <p className="text-xs font-medium text-[#FAF7F2]">Processing image...</p>
        </div>
      )}

      {isDragging && (
        <div className="absolute inset-0 z-30 bg-[#D0AF60]/20 backdrop-blur-xs flex flex-col items-center justify-center border-4 border-dashed border-[#D0AF60] pointer-events-none rounded-2xl sm:rounded-3xl">
          <Upload className="w-10 h-10 text-[#D0AF60] mb-2 animate-bounce" />
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#1A1A1A] bg-white/95 px-4 py-2 rounded-full shadow-lg">
            Drop Image to Slot {index + 1}
          </p>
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
  defaultGraphic1?: React.ReactNode;
  defaultGraphic2?: React.ReactNode;
  altText1?: string;
  altText2?: string;
}

export const VeloraTwoGridSection: React.FC<VeloraTwoGridSectionProps> = ({
  id = 'velora-two-image-grid-section',
  isDarkMode,
  storageKey1,
  storageKey2,
  defaultImageUrl1 = 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop',
  defaultImageUrl2 = 'https://images.unsplash.com/photo-1513094735237-8f2714d57c13?q=80&w=1200&auto=format&fit=crop',
  defaultGraphic1,
  defaultGraphic2,
  altText1,
  altText2,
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
          {/* Slot 1: Left */}
          <TwoGridSlot
            index={0}
            storageKey={storageKey1}
            isDarkMode={isDarkMode}
            altText={altText1}
            defaultImageUrl={defaultImageUrl1}
            defaultGraphic={
              defaultGraphic1 || (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#0E0D0C] rounded-xl text-white p-8 overflow-hidden">
                  <VeloraLogoMark className="w-20 h-auto" color="#D0AF60" />
                  <span className="mt-4 text-xs tracking-widest uppercase text-[#D0AF60]/70 font-mono">
                    Woven Label &amp; Fabric Details
                  </span>
                </div>
              )
            }
          />

          {/* Slot 2: Right */}
          <TwoGridSlot
            index={1}
            storageKey={storageKey2}
            isDarkMode={isDarkMode}
            altText={altText2}
            defaultImageUrl={defaultImageUrl2}
            defaultGraphic={
              defaultGraphic2 || (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#FAF7F2] rounded-xl text-neutral-800 p-8 overflow-hidden border border-neutral-200">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-2xl sm:text-3xl font-normal text-[#1A1815]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      VELORA
                    </span>
                    <div className="w-2 h-2 rounded-full bg-[#D0AF60]" />
                    <span className="text-xs uppercase tracking-widest text-neutral-500 font-mono">COUTURE</span>
                  </div>
                  <div className="w-24 h-0.5 bg-[#D0AF60] mt-3 mb-1" />
                  <span className="text-xs tracking-widest uppercase text-neutral-500 font-serif">
                    Gold Embossed Gift Presentation
                  </span>
                </div>
              )
            }
          />
        </div>
      </div>
    </section>
  );
};
