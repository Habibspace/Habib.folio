import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { LogoShowcaseItem } from '../data/myWorkData';

interface LogoPreviewModalProps {
  logo: LogoShowcaseItem | null;
  allLogos: LogoShowcaseItem[];
  onClose: () => void;
  onSelectLogo: (item: LogoShowcaseItem) => void;
  isDarkMode?: boolean;
  currentImage: string;
}

export const LogoPreviewModal: React.FC<LogoPreviewModalProps> = ({
  logo,
  allLogos,
  onClose,
  onSelectLogo,
  currentImage,
}) => {
  // Close on Escape & Arrow keys for prev/next
  useEffect(() => {
    if (!logo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [logo, allLogos]);

  if (!logo) return null;

  const currentIndex = allLogos.findIndex((item) => item.id === logo.id);
  const prevLogo = currentIndex > 0 ? allLogos[currentIndex - 1] : allLogos[allLogos.length - 1];
  const nextLogo = currentIndex < allLogos.length - 1 ? allLogos[currentIndex + 1] : allLogos[0];

  const handlePrev = () => {
    onSelectLogo(prevLogo);
  };

  const handleNext = () => {
    onSelectLogo(nextLogo);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Floating Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all cursor-pointer backdrop-blur-md shadow-lg"
        >
          <X className="w-5 h-5 stroke-[2]" />
        </button>

        {/* Floating Previous Arrow */}
        {allLogos.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous"
            className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all cursor-pointer backdrop-blur-md shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2]" />
          </button>
        )}

        {/* Floating Next Arrow */}
        {allLogos.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next"
            className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all cursor-pointer backdrop-blur-md shadow-lg"
          >
            <ChevronRight className="w-6 h-6 stroke-[2]" />
          </button>
        )}

        {/* Clean Image Only Display */}
        <motion.div
          key={logo.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[92vw] max-h-[88vh] flex items-center justify-center select-none"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={currentImage}
            alt={logo.title}
            referrerPolicy="no-referrer"
            className="max-w-[92vw] max-h-[88vh] w-auto h-auto object-contain rounded-xl sm:rounded-2xl shadow-2xl"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
