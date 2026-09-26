import React from 'react';
import { VeloraLogoMark } from './VeloraBrandKit';

interface VeloraLockupArtboardProps {
  className?: string;
}

export const VeloraLockupArtboard: React.FC<VeloraLockupArtboardProps> = ({ className = '' }) => {
  return (
    <div
      id="velora-lockup-artboard"
      className={`w-full aspect-[3/2] grid grid-cols-3 grid-rows-2 select-none ${className}`}
    >
      {/* 1.1: Champagne Gold on Obsidian */}
      <div className="relative bg-[#0C0B0A] flex flex-col items-center justify-center p-6 border-r border-b border-white/10">
        <VeloraLogoMark className="w-20 sm:w-28 md:w-36 h-auto drop-shadow-md" color="#D0AF60" />
        <span className="mt-3 text-[10px] sm:text-xs tracking-[0.25em] text-[#D0AF60]/80 uppercase font-mono">
          Primary Gold Mark
        </span>
        <div className="absolute bottom-3 right-3 flex gap-1 opacity-30">
          <span className="w-1.5 h-1.5 bg-[#D0AF60] rounded-[1px]" />
          <span className="w-1.5 h-1.5 bg-[#D0AF60] rounded-[1px]" />
          <span className="w-1.5 h-1.5 bg-[#D0AF60] rounded-[1px]" />
        </div>
      </div>

      {/* 1.2: Deep Charcoal on Crisp Ivory */}
      <div className="relative bg-[#FAF7F2] flex flex-col items-center justify-center p-6 border-r border-b border-neutral-300">
        <VeloraLogoMark className="w-20 sm:w-28 md:w-36 h-auto" color="#1A1815" />
        <span className="mt-3 text-[10px] sm:text-xs tracking-[0.25em] text-neutral-600 uppercase font-mono">
          Obsidian Monogram
        </span>
        <div className="absolute bottom-3 right-3 flex gap-1 opacity-30">
          <span className="w-1.5 h-1.5 bg-black rounded-[1px]" />
          <span className="w-1.5 h-1.5 bg-black rounded-[1px]" />
          <span className="w-1.5 h-1.5 bg-black rounded-[1px]" />
        </div>
      </div>

      {/* 1.3: White on Warm Bronze */}
      <div className="relative bg-[#2C241E] flex flex-col items-center justify-center p-6 border-b border-white/10">
        <VeloraLogoMark className="w-20 sm:w-28 md:w-36 h-auto" color="#FDFBF7" />
        <span className="mt-3 text-[10px] sm:text-xs tracking-[0.25em] text-white/70 uppercase font-mono">
          Bronze Couture
        </span>
      </div>

      {/* 2.1: Full Horizontal Lockup (Gold on Black) */}
      <div className="relative bg-[#0C0B0A] flex flex-col items-center justify-center p-6 border-r border-white/10">
        <div className="flex items-center gap-3">
          <VeloraLogoMark className="w-10 sm:w-14 md:w-16 h-auto" color="#D0AF60" />
          <div className="flex flex-col">
            <span
              className="text-xl sm:text-2xl md:text-3xl tracking-[0.18em] text-[#D0AF60] font-normal"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              VELORA
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.3em] uppercase text-white/60 -mt-0.5">
              HAUTE COUTURE
            </span>
          </div>
        </div>
        <span className="mt-3 text-[10px] sm:text-xs tracking-[0.2em] text-[#D0AF60]/60 uppercase font-mono">
          Horizontal Lockup
        </span>
      </div>

      {/* 2.2: Full Vertical Lockup on Warm Alabaster */}
      <div className="relative bg-[#FFFFFF] flex flex-col items-center justify-center p-6 border-r border-neutral-300">
        <VeloraLogoMark className="w-12 sm:w-16 md:w-20 h-auto" color="#1A1815" />
        <span
          className="text-lg sm:text-xl md:text-2xl tracking-[0.22em] text-[#1A1815] font-normal mt-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          VELORA
        </span>
        <div className="w-12 h-[1px] bg-[#D0AF60] my-1" />
        <span className="text-[8px] sm:text-[9px] tracking-[0.28em] uppercase text-neutral-500 font-mono">
          PARIS • MILAN • TOKYO
        </span>
      </div>

      {/* 2.3: Inverted Gold Monogram on Forest Silk */}
      <div className="relative bg-[#171D1A] flex flex-col items-center justify-center p-6">
        <VeloraLogoMark className="w-16 sm:w-24 md:w-28 h-auto drop-shadow-md" color="#E2C785" />
        <span
          className="text-sm sm:text-base md:text-lg tracking-[0.2em] text-[#E2C785] font-light mt-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          ATELIER VELORA
        </span>
        <span className="text-[8px] sm:text-[9px] tracking-[0.25em] text-[#E2C785]/60 uppercase font-mono mt-0.5">
          Special Edition Seal
        </span>
      </div>
    </div>
  );
};
