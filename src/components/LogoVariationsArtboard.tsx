import React from 'react';

interface LogoVariationsArtboardProps {
  className?: string;
}

export const LogoVariationsArtboard: React.FC<LogoVariationsArtboardProps> = ({ className = '' }) => {
  return (
    <div
      id="soulmate-logo-variations-artboard"
      className={`w-full aspect-[3/2] grid grid-cols-3 grid-rows-2 select-none ${className}`}
    >
      {/* ===================================================================
          ROW 1: MONOGRAM MARKS (3 VARIANTS)
         =================================================================== */}

      {/* 1.1: White on Charcoal */}
      <div className="relative bg-[#1A1A1A] flex flex-col items-center justify-center p-6 border-r border-b border-white/10">
        <svg viewBox="0 0 100 80" className="w-24 sm:w-32 md:w-40 h-auto" fill="none">
          {/* Top Arch */}
          <path
            d="M 25 45 C 25 18, 75 18, 75 45"
            stroke="#FFFFFF"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Bottom Arch (Interlocking) */}
          <path
            d="M 45 35 C 45 62, 95 62, 95 35"
            stroke="#FFFFFF"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </svg>

        {/* Small subtle matrix grid accent in corner */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-0.5 opacity-40">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
          </div>
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* 1.2: Charcoal on Pure White */}
      <div className="relative bg-[#FFFFFF] flex flex-col items-center justify-center p-6 border-r border-b border-neutral-200">
        <svg viewBox="0 0 100 80" className="w-24 sm:w-32 md:w-40 h-auto" fill="none">
          {/* Top Arch */}
          <path
            d="M 25 45 C 25 18, 75 18, 75 45"
            stroke="#1A1A1A"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Bottom Arch (Interlocking) */}
          <path
            d="M 45 35 C 45 62, 95 62, 95 35"
            stroke="#1A1A1A"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </svg>

        {/* Small subtle matrix grid accent in corner */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-0.5 opacity-40">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
          </div>
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* 1.3: Soft Gold on Ivory/Cream */}
      <div className="relative bg-[#FBF7F0] flex flex-col items-center justify-center p-6 border-b border-[#E0D8C8]">
        <svg viewBox="0 0 100 80" className="w-24 sm:w-32 md:w-40 h-auto" fill="none">
          {/* Top Arch */}
          <path
            d="M 25 45 C 25 18, 75 18, 75 45"
            stroke="#C9A96E"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Bottom Arch (Interlocking) */}
          <path
            d="M 45 35 C 45 62, 95 62, 95 35"
            stroke="#C9A96E"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </svg>

        {/* Small subtle matrix grid accent in corner */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-0.5 opacity-40">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
          </div>
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* ===================================================================
          ROW 2: FULL WORDMARK / LOGOTYPE "SOL Mate" (3 VARIANTS)
         =================================================================== */}

      {/* 2.1: Soft Gold on Ivory/Cream */}
      <div className="relative bg-[#FBF7F0] flex flex-col items-center justify-center p-6 border-r border-[#E0D8C8]">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 sm:gap-2">
            <span
              className="text-4xl sm:text-5xl md:text-6xl font-normal leading-none text-[#C9A96E]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              S
            </span>
            {/* Embedded Monogram as 'O' */}
            <svg viewBox="0 0 100 80" className="w-10 sm:w-14 md:w-16 h-auto" fill="none">
              <path
                d="M 25 45 C 25 18, 75 18, 75 45"
                stroke="#C9A96E"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <path
                d="M 45 35 C 45 62, 95 62, 95 35"
                stroke="#C9A96E"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </svg>
            <span
              className="text-4xl sm:text-5xl md:text-6xl font-normal leading-none text-[#C9A96E]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              L
            </span>
          </div>

          {/* Subscript 'Mate' & Double Underline */}
          <div className="w-full flex items-center justify-between mt-1">
            <div className="flex-1 flex flex-col gap-1 pr-2">
              <div className="w-full h-[1.5px] bg-[#C9A96E]" />
              <div className="w-full h-[1.5px] bg-[#C9A96E]" />
            </div>
            <span
              className="text-xs sm:text-sm font-normal text-[#C9A96E]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Mate
            </span>
          </div>
        </div>

        {/* Small subtle matrix grid accent in corner */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-0.5 opacity-40">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
          </div>
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#C9A96E]/40 rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* 2.2: Charcoal on Pure White */}
      <div className="relative bg-[#FFFFFF] flex flex-col items-center justify-center p-6 border-r border-neutral-200">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 sm:gap-2">
            <span
              className="text-4xl sm:text-5xl md:text-6xl font-normal leading-none text-[#1A1A1A]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              S
            </span>
            {/* Embedded Monogram as 'O' */}
            <svg viewBox="0 0 100 80" className="w-10 sm:w-14 md:w-16 h-auto" fill="none">
              <path
                d="M 25 45 C 25 18, 75 18, 75 45"
                stroke="#1A1A1A"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <path
                d="M 45 35 C 45 62, 95 62, 95 35"
                stroke="#1A1A1A"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </svg>
            <span
              className="text-4xl sm:text-5xl md:text-6xl font-normal leading-none text-[#1A1A1A]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              L
            </span>
          </div>

          {/* Subscript 'Mate' & Double Underline */}
          <div className="w-full flex items-center justify-between mt-1">
            <div className="flex-1 flex flex-col gap-1 pr-2">
              <div className="w-full h-[1.5px] bg-[#1A1A1A]" />
              <div className="w-full h-[1.5px] bg-[#1A1A1A]" />
            </div>
            <span
              className="text-xs sm:text-sm font-normal text-[#1A1A1A]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Mate
            </span>
          </div>
        </div>

        {/* Small subtle matrix grid accent in corner */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-0.5 opacity-40">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
          </div>
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-[#1A1A1A]/40 rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* 2.3: White on Charcoal */}
      <div className="relative bg-[#1A1A1A] flex flex-col items-center justify-center p-6">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 sm:gap-2">
            <span
              className="text-4xl sm:text-5xl md:text-6xl font-normal leading-none text-white"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              S
            </span>
            {/* Embedded Monogram as 'O' */}
            <svg viewBox="0 0 100 80" className="w-10 sm:w-14 md:w-16 h-auto" fill="none">
              <path
                d="M 25 45 C 25 18, 75 18, 75 45"
                stroke="#FFFFFF"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <path
                d="M 45 35 C 45 62, 95 62, 95 35"
                stroke="#FFFFFF"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </svg>
            <span
              className="text-4xl sm:text-5xl md:text-6xl font-normal leading-none text-white"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              L
            </span>
          </div>

          {/* Subscript 'Mate' & Double Underline */}
          <div className="w-full flex items-center justify-between mt-1">
            <div className="flex-1 flex flex-col gap-1 pr-2">
              <div className="w-full h-[1.5px] bg-white" />
              <div className="w-full h-[1.5px] bg-white" />
            </div>
            <span
              className="text-xs sm:text-sm font-normal text-white"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Mate
            </span>
          </div>
        </div>

        {/* Small subtle matrix grid accent in corner */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-0.5 opacity-40">
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
          </div>
          <div className="flex gap-0.5">
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-white/40 rounded-[1px]" />
          </div>
        </div>
      </div>
    </div>
  );
};
