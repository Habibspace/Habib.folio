import React, { useState, useRef, useEffect } from 'react';
import { Upload, RotateCcw, Loader2 } from 'lucide-react';
import {
  saveImageToStorage,
  getImageFromStorage,
  removeImageFromStorage,
} from '../utils/caseStudyImageStorage';

interface GridSlotProps {
  index: number;
  isDarkMode: boolean;
  defaultGraphic: React.ReactNode;
}

const GridSlot: React.FC<GridSlotProps> = ({ index, isDarkMode, defaultGraphic }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const storageKey = `soulmate_grid_image_${index}`;

  const [image, setImage] = useState<string | null>(() => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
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
        setImage(e.detail.dataUrl || null);
      }
    };

    window.addEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    return () => {
      isMounted = false;
      window.removeEventListener('case-study-image-updated', handleStorageEvent as EventListener);
    };
  }, [storageKey]);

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
    setImage(null);
    await removeImageFromStorage(storageKey);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div
      id={`soulmate-grid-card-${index}`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border transition-all duration-300 group select-none ${
        image ? 'h-auto' : 'aspect-[4/3] sm:aspect-[16/10] min-h-[260px] sm:min-h-[340px]'
      } ${
        isDarkMode
          ? 'bg-[#181818] border-neutral-800'
          : 'bg-white border-neutral-200/80'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        id={`soulmate-grid-upload-input-${index}`}
        accept="image/*,.jpg,.jpeg,.png,.webp,.svg,.avif,.bmp"
        className="hidden"
        onClick={(e) => {
          (e.target as HTMLInputElement).value = '';
        }}
        onChange={handleInputChange}
      />

      {/* Render Custom Uploaded Image at its real size without cropping, or Default Graphic */}
      {image ? (
        <img
          id={`soulmate-grid-image-${index}`}
          src={image}
          alt={`Soulmate Asset ${index + 1}`}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-auto block object-contain select-none"
        />
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="w-full h-full flex items-center justify-center p-4 cursor-pointer hover:brightness-105 transition-all"
          title="Click to upload image"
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
          <Upload className="w-3.5 h-3.5 text-[#C9A96E]" />
          <span>{image ? 'Change' : 'Upload'}</span>
        </button>

        {image && (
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

      {/* Loading Overlay */}
      {isProcessing && (
        <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white pointer-events-none rounded-2xl sm:rounded-3xl">
          <Loader2 className="w-8 h-8 text-[#C9A96E] animate-spin mb-2" />
          <p className="text-xs font-medium text-[#F5E6D3]">Processing...</p>
        </div>
      )}

      {/* Drag & Drop Feedback Overlay */}
      {isDragging && (
        <div className="absolute inset-0 z-30 bg-[#C9A96E]/20 backdrop-blur-xs flex flex-col items-center justify-center border-4 border-dashed border-[#C9A96E] pointer-events-none rounded-2xl sm:rounded-3xl">
          <Upload className="w-10 h-10 text-[#C9A96E] mb-2 animate-bounce" />
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#1A1A1A] bg-white/95 px-4 py-2 rounded-full shadow-lg">
            Drop Image to Slot {index + 1}
          </p>
        </div>
      )}
    </div>
  );
};

interface SoulmateFourGridSectionProps {
  isDarkMode: boolean;
}

export const SoulmateFourGridSection: React.FC<SoulmateFourGridSectionProps> = ({ isDarkMode }) => {
  return (
    <section
      id="soulmate-four-image-grid-section"
      className={`w-full py-2 sm:py-3 lg:py-3.5 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#141414]' : 'bg-white'
      }`}
    >
      <div className="w-full max-w-[1540px] xl:max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
          {/* Row 1: Top 2 Images Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-start">
            <GridSlot
              index={0}
              isDarkMode={isDarkMode}
              defaultGraphic={
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#1D1B1A] rounded-xl text-white p-8 overflow-hidden">
                  <svg viewBox="0 0 100 80" className="w-20 sm:w-24 md:w-32 h-auto" fill="none">
                    <path d="M 25 45 C 25 18, 75 18, 75 45" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                    <path d="M 45 35 C 45 62, 95 62, 95 35" stroke="#C9A96E" strokeWidth="11" strokeLinecap="round" />
                  </svg>
                  <span className="mt-4 text-xs tracking-widest uppercase text-[#C9A96E]/70 font-mono">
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
                    WEDDING HOUSE
                  </span>
                </div>
              }
            />
          </div>

          {/* Row 2: Bottom 2 Images Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-start">
            <GridSlot
              index={2}
              isDarkMode={isDarkMode}
              defaultGraphic={
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#191919] rounded-xl text-white p-8 overflow-hidden">
                  <div className="w-16 h-16 rounded-full border border-[#C9A96E]/40 flex items-center justify-center mb-3">
                    <span className="text-lg font-serif text-[#C9A96E]">SM</span>
                  </div>
                  <span className="text-xs tracking-widest uppercase text-neutral-400 font-mono">
                    Monogram Seal
                  </span>
                </div>
              }
            />
            <GridSlot
              index={3}
              isDarkMode={isDarkMode}
              defaultGraphic={
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#25221F] rounded-xl text-white p-8 overflow-hidden">
                  <div className="p-4 border border-[#C9A96E]/30 rounded-lg text-center max-w-[200px]">
                    <span className="block text-sm tracking-widest uppercase text-[#FDF8F0] font-serif font-bold">
                      SOL MATE
                    </span>
                    <span className="block text-[10px] tracking-wider text-[#C9A96E] mt-1">
                      EST. 2024
                    </span>
                  </div>
                  <span className="mt-3 text-xs tracking-widest uppercase text-neutral-400 font-mono">
                    Packaging Label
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
