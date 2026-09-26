import React, { useState } from 'react';
import { Sparkles, ShoppingBag, Eye, ArrowUpRight, Check, Copy } from 'lucide-react';

interface VeloraLogoProps {
  className?: string;
  color?: string;
  secondaryColor?: string;
}

export const VeloraLogoMark: React.FC<VeloraLogoProps> = ({
  className = 'w-24 h-24',
  color = '#D0AF60',
}) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Upper Symmetrical Deer Horns / Organic Leaf & 'V' Shape */}
      <path
        d="M100 102 C90 92 72 74 46 54 C34 44 26 50 30 68 C34 86 52 108 80 114 C92 116 98 108 100 102 Z"
        fill={color}
      />
      <path
        d="M100 102 C110 92 128 74 154 54 C166 44 174 50 170 68 C166 86 148 108 120 114 C108 116 102 108 100 102 Z"
        fill={color}
      />

      {/* Inner Leaf Eye Negative Space Cutouts */}
      <path
        d="M100 96 C86 78 64 62 48 58 C62 76 76 96 92 104 C96 102 98 98 100 96 Z"
        fill="#000000"
        opacity="0.25"
      />
      <path
        d="M100 96 C114 78 136 62 152 58 C138 76 124 96 108 104 C104 102 102 98 100 96 Z"
        fill="#000000"
        opacity="0.25"
      />

      {/* Central Upper Winged Arc */}
      <path
        d="M38 58 C62 52 86 74 100 92 C114 74 138 52 162 58 C176 62 174 84 158 98 C138 114 116 118 100 106 C84 118 62 114 42 98 C26 84 24 62 38 58 Z"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lower Deer Snout / Muzzle 'V' Silhouette */}
      <path
        d="M74 128 C80 144 90 162 100 164 C110 162 120 144 126 128 C120 126 112 134 100 148 C88 134 80 126 74 128 Z"
        fill={color}
      />
      <path
        d="M74 128 C82 146 92 164 100 164 C108 164 118 146 126 128"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const VeloraLockupMatrix: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const variations = [
    {
      title: 'Primary Logo',
      subtitle: 'Champagne Gold on Obsidian',
      bgColor: 'bg-[#090909]',
      textColor: 'text-[#D0AF60]',
      subTextColor: 'text-[#EFE4C1]',
      markColor: '#D0AF60',
      label: 'Brand Hero Standard',
    },
    {
      title: 'White Version',
      subtitle: 'Cashmere White on Obsidian',
      bgColor: 'bg-[#121214]',
      textColor: 'text-[#FFFFFF]',
      subTextColor: 'text-neutral-400',
      markColor: '#FFFFFF',
      label: 'High-Contrast Monochrome',
    },
    {
      title: 'Black Version',
      subtitle: 'Obsidian Noir on Silk Cream',
      bgColor: 'bg-[#FAF8F5]',
      textColor: 'text-[#090909]',
      subTextColor: 'text-neutral-600',
      markColor: '#090909',
      border: 'border border-neutral-200',
      label: 'Editorial & Print Document',
    },
    {
      title: 'Icon Only Version',
      subtitle: 'Stand-alone Gold Emblem',
      bgColor: 'bg-[#090909]',
      textColor: 'text-[#D0AF60]',
      subTextColor: 'text-[#D0AF60]/70',
      markColor: '#D0AF60',
      isIconOnly: true,
      label: 'Digital App & Favicon',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <h4 className="font-display font-bold text-lg sm:text-xl text-neutral-950">
          Official 4-Way Master Lockup Suite
        </h4>
        <span className="text-xs font-mono text-neutral-500">
          Standardized for Global Trademark & Multi-Surface Deployment
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {variations.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-2xl overflow-hidden ${item.bgColor} ${item.border || ''} p-6 flex flex-col items-center justify-between min-h-[220px] shadow-sm relative group hover:scale-[1.02] transition-all duration-300`}
          >
            <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider bg-black/40 text-white/80 backdrop-blur-xs">
              {item.title}
            </span>

            {/* Logo Mark & Wordmark */}
            <div className="flex-1 flex flex-col items-center justify-center my-4 space-y-2">
              <VeloraLogoMark className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-sm" color={item.markColor} />
              
              {!item.isIconOnly ? (
                <div className="text-center">
                  <h3 className={`font-display font-extrabold text-base tracking-[0.2em] uppercase ${item.textColor}`}>
                    VELORA
                  </h3>
                  <span className={`text-[8px] font-mono tracking-[0.25em] uppercase block ${item.subTextColor}`}>
                    MODERN COUTURE
                  </span>
                </div>
              ) : (
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest pt-2">
                  Emblem Mark
                </span>
              )}
            </div>

            <div className="w-full pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-400">
              <span>{item.label}</span>
              <span className="text-emerald-400">SVG Ready</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const VeloraInteractiveLookbook: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/70">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-mono text-neutral-500 ml-2">velora-couture.com/autumn-winter</span>
        </div>
        <span className="text-xs font-mono font-bold text-[#D0AF60] bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
          E-Commerce Lookbook UI
        </span>
      </div>

      {/* Lookbook Hero Mockup */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-[#090909] text-white flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
        {/* Editorial Background Photography Layer */}
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop"
            alt="Velora Editorial Lookbook"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

        {/* Minimalist Top Nav */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <VeloraLogoMark className="w-7 h-7" color="#D0AF60" />
            <div>
              <span className="font-display font-extrabold text-sm tracking-[0.2em]">VELORA</span>
              <span className="text-[7px] font-mono tracking-widest text-[#D0AF60] block">PREMIUM CLOTHINGS</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-6 text-xs font-medium text-neutral-300">
            <span className="text-white font-bold border-b border-[#D0AF60] pb-0.5">New Collection</span>
            <span className="hover:text-white cursor-pointer">Shop</span>
            <span className="hover:text-white cursor-pointer">About</span>
            <span className="hover:text-white cursor-pointer">Contact</span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-md space-y-3 my-auto">
          <span className="text-[10px] font-mono text-[#D0AF60] tracking-widest uppercase block font-semibold">
            AUTUMN / WINTER COUTURE
          </span>
          <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight leading-none text-white">
            Elevate Your Style
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-xs">
            Where sculpted geometry meets organic grace. Handcrafted silhouettes for discerning connoisseurs.
          </p>
          <div className="pt-2">
            <button className="px-5 py-2 rounded-full bg-[#090909] text-white border border-[#D0AF60] text-xs font-bold hover:bg-[#D0AF60] hover:text-black transition-colors cursor-pointer">
              Discover Now →
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-400 border-t border-white/10 pt-2">
          <span>WORLDWIDE COURIER DISPATCH</span>
          <span className="text-[#D0AF60]">PARIS • TOKYO • NEW YORK</span>
        </div>
      </div>
    </div>
  );
};
