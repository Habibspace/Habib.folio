import React, { useState } from 'react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Layers, 
  Calendar, 
  User, 
  Eye, 
  Maximize2,
  Sparkles,
  Sun,
  ShieldCheck,
  Award
} from 'lucide-react';
import { Project } from '../types';

interface SolarisLuxCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
}

export const SolarisLuxCaseStudy: React.FC<SolarisLuxCaseStudyProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject,
  nextProject,
}) => {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  // Fallback high-fidelity image slots for Solaris Lux
  const heroImg = project.caseStudyMedia?.heroImage || project.image;
  const bottleImg = project.caseStudyMedia?.garmentTagImage || 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop';
  const packagingImg = project.caseStudyMedia?.packagingImage || project.gallery?.[1] || 'https://images.unsplash.com/photo-1589363360147-4f2d01e51240?q=80&w=1200&auto=format&fit=crop';
  const stationeryImg = project.caseStudyMedia?.shoppingBagImage || 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop';
  const digitalUiImg = project.caseStudyMedia?.digitalWebImage || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop';

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 lg:p-6 bg-black/90 backdrop-blur-md overflow-hidden animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget && !lightboxImg) onClose();
      }}
    >
      {/* Lightbox Preview */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4 sm:p-8 animate-in fade-in"
          onClick={() => setLightboxImg(null)}
        >
          <button 
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10 cursor-pointer"
            aria-label="Close image preview"
          >
            <X className="w-6 h-6" />
          </button>
          <img 
            src={lightboxImg} 
            alt="Solaris Lux enlarged preview" 
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" 
          />
        </div>
      )}

      {/* SVG Vector Definition for the Solaris Lux Emblem */}
      <svg width="0" height="0" className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <symbol id="solaris-mark" viewBox="0 0 200 200" fill="none">
            {/* Outer Solar Flare Radiance */}
            <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 3" opacity="0.6" />
            <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="3" />
            {/* 8-Point Geometric Sun Flare Rays */}
            <path d="M100 12 L100 28 M100 172 L100 188 M12 100 L28 100 M172 100 L188 100" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M38 38 L49 49 M151 151 L162 162 M38 162 L49 151 M151 49 L162 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            {/* Interlocking S & L Monogram Geometry */}
            <path
              d="M74 72 C74 58, 126 58, 126 76 C126 94, 74 96, 74 118 C74 136, 126 136, 126 122"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M84 62 L84 140 L126 140"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
            />
            {/* Central Diamond Crystal Core */}
            <path d="M100 45 L106 55 L100 65 L94 55 Z" fill="currentColor" />
            <path d="M100 135 L106 145 L100 155 L94 145 Z" fill="currentColor" />
          </symbol>
        </defs>
      </svg>

      {/* Main Case Study Modal Canvas */}
      <div
        id="project-modal-content"
        className="relative w-full max-w-6xl h-full md:h-[94vh] bg-[#FBF9F5] text-[#191715] md:rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-[#E3DBD0]"
        style={{
          fontFamily: `-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Roboto, sans-serif`,
        }}
      >
        {/* Top Sticky Header */}
        <header className="flex items-center justify-between px-6 sm:px-10 py-4 border-b border-[#E7DFD3] bg-[#FBF9F5]/95 backdrop-blur-md z-30 sticky top-0">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-[#C5A059]">
              <use href="#solaris-mark" />
            </svg>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9C7A45] uppercase">
                Behance Feature
              </span>
              <span className="text-slate-400">/</span>
              <span className="text-sm font-semibold text-[#191715]">
                SOLARIS LUX — Visual Identity
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Quick Prev / Next Navigator */}
            <div className="flex items-center gap-1 bg-[#EFE9DC] p-1 rounded-full border border-[#DFD7C8]">
              <button
                onClick={() => onSelectProject(prevProject)}
                className="px-3 py-1.5 text-xs font-medium text-[#5A544A] hover:text-[#191715] hover:bg-[#FBF9F5] rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
                title={`Previous: ${prevProject.title}`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                onClick={() => onSelectProject(nextProject)}
                className="px-3 py-1.5 text-xs font-medium text-[#5A544A] hover:text-[#191715] hover:bg-[#FBF9F5] rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
                title={`Next: ${nextProject.title}`}
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Close Button */}
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-[#191715] text-[#FBF9F5] hover:bg-[#9C7A45] transition-colors shadow-sm cursor-pointer"
              aria-label="Close case study"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </header>

        {/* Scrollable Behance-Style Presentation Canvas */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 sm:p-12 lg:p-16 space-y-16 max-w-5xl mx-auto w-full">
          
          {/* ======================================================== */}
          {/* SECTION 1: MASTER COVER & IDENTITY HEADER               */}
          {/* ======================================================== */}
          <section className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider font-semibold uppercase rounded-md bg-[#9C7A45]/15 text-[#866530] border border-[#9C7A45]/25">
                  Brand Identity &amp; Monogram System
                </span>
                <span className="text-xs font-mono text-[#7A7367]">
                  2025 · Haute Parfumerie &amp; Luxury Goods
                </span>
              </div>
              <h1 
                className="text-4xl sm:text-6xl font-normal text-[#191715] tracking-tight leading-[1.08]"
                style={{ fontFamily: `'Iowan Old Style', 'Georgia', 'Playfair Display', serif` }}
              >
                SOLARIS LUX
              </h1>
              <p className="text-lg sm:text-xl text-[#524C43] max-w-3xl leading-relaxed font-normal">
                An opulent visual identity and geometric monogram mark for an artisanal Parisian perfume house, capturing the radiant heat of solar flares through obsidian stone, burnished gold foil, and precision geometry.
              </p>
            </div>

            {/* Project Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-[#F2EDE2] border border-[#E3DBD0]">
              <div>
                <div className="text-[11px] font-mono text-[#7A7367] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <User className="w-3.5 h-3.5 text-[#9C7A45]" /> Client
                </div>
                <div className="text-sm font-semibold text-[#191715]">{project.client}</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-[#7A7367] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Layers className="w-3.5 h-3.5 text-[#9C7A45]" /> Scope
                </div>
                <div className="text-sm font-semibold text-[#191715]">Logo, Packaging, Flacon 3D</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-[#7A7367] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#9C7A45]" /> Year / Duration
                </div>
                <div className="text-sm font-semibold text-[#191715]">{project.year} (8 Weeks)</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-[#7A7367] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Award className="w-3.5 h-3.5 text-[#9C7A45]" /> Recognition
                </div>
                <div className="text-sm font-semibold text-[#191715]">{project.award || 'D&AD Wood Pencil'}</div>
              </div>
            </div>

            {/* MASTER HERO IMAGE CONTAINER [Slot 1] */}
            <div className="relative rounded-xl overflow-hidden border border-[#DCD3C4] bg-[#0E0D0C] shadow-2xl group aspect-[16/9] max-h-[520px]">
              <img
                src={heroImg}
                alt="Solaris Lux Brand Identity Showcase"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-mono font-medium text-[#FBF9F5] bg-[#0E0D0C]/85 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                  [Slot 1: Master Brand Hero &amp; Monogram Cover]
                </span>
              </div>
              <button 
                onClick={() => setLightboxImg(heroImg)}
                className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#FBF9F5]/90 hover:bg-[#FBF9F5] text-[#191715] text-xs font-semibold rounded-lg shadow-md flex items-center gap-1.5 cursor-pointer backdrop-blur-sm transition-all"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#9C7A45]" />
                <span>Enlarge View</span>
              </button>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 2: THE BRAND STORY & PHILOSOPHY                  */}
          {/* ======================================================== */}
          <section className="space-y-6 pt-4 border-t border-[#E7DFD3]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9C7A45] uppercase block">
                01 · Brand Story &amp; Strategy
              </span>
              <h2 
                className="text-2xl sm:text-3xl font-normal text-[#191715]"
                style={{ fontFamily: `'Iowan Old Style', 'Georgia', serif` }}
              >
                Celestial Warmth &amp; Monolithic Luxury
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#443E36] leading-relaxed max-w-3xl">
              Solaris Lux bridges celestial solar energy with the tactile luxury of French perfumery. The challenge was to invent a distinct visual signature that feels monolithic, timeless, and instantly commanding when debossed on heavy perfume caps or gold-foiled across rigid unboxing vessels.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <div className="p-6 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-2">
                <div className="text-xs font-mono font-bold text-[#866530] uppercase tracking-wider flex items-center gap-2">
                  <Sun className="w-4 h-4 text-[#9C7A45]" /> Solar Radiance
                </div>
                <p className="text-sm text-[#5A544A] leading-relaxed">
                  Drawing inspiration from the sun's corona and optical refraction through crystal glass flacons.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-2">
                <div className="text-xs font-mono font-bold text-[#866530] uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#9C7A45]" /> Monolithic Purity
                </div>
                <p className="text-sm text-[#5A544A] leading-relaxed">
                  Engineered with geometric symmetry to maintain pristine legibility from 12mm micro-stamps to architectural signage.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-2">
                <div className="text-xs font-mono font-bold text-[#866530] uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9C7A45]" /> Tactile Alchemy
                </div>
                <p className="text-sm text-[#5A544A] leading-relaxed">
                  Rooted in rich physical materials: 600gsm uncout paper, hot gold stamping, and obsidian glass finishes.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 3: SYMBOL ANATOMY & GEOMETRIC GRID              */}
          {/* ======================================================== */}
          <section className="space-y-8 pt-4 border-t border-[#E7DFD3]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9C7A45] uppercase block">
                02 · Symbol Anatomy &amp; Grid
              </span>
              <h2 
                className="text-2xl sm:text-3xl font-normal text-[#191715]"
                style={{ fontFamily: `'Iowan Old Style', 'Georgia', serif` }}
              >
                Concept &amp; Precision Construction
              </h2>
            </div>

            {/* Concept triad cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-lg bg-[#FAF7F0] border border-[#E5DDD0] space-y-2">
                <div className="w-8 h-8 rounded-md bg-[#9C7A45]/15 flex items-center justify-center text-[#866530] font-mono text-xs font-bold">
                  01
                </div>
                <h3 className="font-semibold text-sm text-[#191715]">The Solar Corona Flare</h3>
                <p className="text-xs text-[#5A544A] leading-relaxed">
                  Radial burst lines evoking pure solar warmth, illumination, and olfactory diffusion.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#FAF7F0] border border-[#E5DDD0] space-y-2">
                <div className="w-8 h-8 rounded-md bg-[#9C7A45]/15 flex items-center justify-center text-[#866530] font-mono text-xs font-bold">
                  02
                </div>
                <h3 className="font-semibold text-sm text-[#191715]">The "S" &amp; "L" Monogram</h3>
                <p className="text-xs text-[#5A544A] leading-relaxed">
                  Interlocking fluid curves creating a regal insignia tailored for engraved caps and metal plaques.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#FAF7F0] border border-[#E5DDD0] space-y-2">
                <div className="w-8 h-8 rounded-md bg-[#9C7A45]/15 flex items-center justify-center text-[#866530] font-mono text-xs font-bold">
                  03
                </div>
                <h3 className="font-semibold text-sm text-[#191715]">Faceted Diamond Core</h3>
                <p className="text-xs text-[#5A544A] leading-relaxed">
                  Central geometric prisms representing master perfumery distillation and precision craftsmanship.
                </p>
              </div>
            </div>

            {/* Precision Grid Blueprint Canvas */}
            <div className="p-8 sm:p-12 rounded-xl bg-[#0E0D0C] text-[#FBF9F5] border border-[#2B2824] flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 flex items-center justify-center border border-dashed border-[#C5A059]/40 rounded-full">
                <div className="absolute inset-0 border border-neutral-800 rounded-full" />
                <div className="absolute w-full h-[1px] bg-neutral-800" />
                <div className="absolute h-full w-[1px] bg-neutral-800" />
                <div className="absolute inset-4 border border-dashed border-[#C5A059]/30 rounded-full" />
                <svg className="w-28 h-28 sm:w-36 sm:h-36 text-[#D4AF37] relative z-10">
                  <use href="#solaris-mark" />
                </svg>
                <span className="absolute top-2 right-2 text-[10px] font-mono text-[#D4AF37]/80">
                  Angle = 45°
                </span>
                <span className="absolute bottom-2 left-2 text-[10px] font-mono text-[#D4AF37]/80">
                  Ratio = 1.618
                </span>
              </div>

              <div className="space-y-4 max-w-md">
                <div className="border-l-2 border-[#C5A059] pl-4">
                  <h4 className="font-sans text-base sm:text-lg text-[#FBF9F5]">Concentric Tangent Geometry</h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Every curve and ray intersects precise circular radii to ensure absolute balance across both digital and etched surfaces.
                  </p>
                </div>
                <div className="border-l-2 border-[#C5A059] pl-4">
                  <h4 className="font-sans text-base sm:text-lg text-[#FBF9F5]">8-Point Solar Array</h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Symmetrical flare vectors calibrated to prevent line clogging when gold-foil stamped onto porous cotton stock.
                  </p>
                </div>
                <div className="border-l-2 border-[#C5A059] pl-4">
                  <h4 className="font-sans text-base sm:text-lg text-[#FBF9F5]">Optical Weight Compensation</h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Inner stroke terminals taper smoothly towards the center for a lighter optical focal point.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 4: COLOR ARCHITECTURE & MATERIAL PALETTE         */}
          {/* ======================================================== */}
          <section className="space-y-8 pt-4 border-t border-[#E7DFD3]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9C7A45] uppercase block">
                03 · Palette &amp; Materials
              </span>
              <h2 
                className="text-2xl sm:text-3xl font-normal text-[#191715]"
                style={{ fontFamily: `'Iowan Old Style', 'Georgia', serif` }}
              >
                Atmospheric Color System
              </h2>
            </div>

            {/* Color Swatch Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { name: 'Obsidian Noir', hex: '#0B0B0C', role: 'Primary Monolith Dark', dark: true },
                { name: 'Solar Warm Gold', hex: '#D4AF37', role: 'Hot Foil & Metallic Stamp', dark: false },
                { name: 'Imperial Wine', hex: '#5E121E', role: 'Velvet Packaging Liner', dark: true },
                { name: 'Alabaster Silk', hex: '#F8F5EE', role: 'Uncoated Cotton Paper', dark: false },
                { name: 'Burnished Amber', hex: '#C5A059', role: 'Secondary Linework & Accents', dark: false },
              ].map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4 h-36 flex flex-col justify-between border border-black/5 shadow-sm"
                  style={{ backgroundColor: c.hex }}
                >
                  <span className={`text-[10px] font-mono uppercase font-semibold ${c.dark ? 'text-white/80' : 'text-black/70'}`}>
                    0{i + 1}
                  </span>
                  <div>
                    <div className={`text-xs font-bold ${c.dark ? 'text-white' : 'text-black'}`}>{c.name}</div>
                    <div className={`text-[10px] font-mono ${c.dark ? 'text-white/70' : 'text-black/60'}`}>{c.hex}</div>
                    <div className={`text-[9px] mt-1 line-clamp-1 ${c.dark ? 'text-white/60' : 'text-black/50'}`}>{c.role}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Typography Pairing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-6 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-3">
                <span className="text-[11px] font-mono text-[#866530] uppercase tracking-wider font-bold block">
                  Primary Display Serif · Headings &amp; Flacon Deboss
                </span>
                <h3 
                  className="text-3xl text-[#191715] tracking-wider"
                  style={{ fontFamily: `'Iowan Old Style', 'Georgia', serif` }}
                >
                  SOLARIS LUX
                </h3>
                <p className="text-sm font-serif italic text-[#5A544A]">
                  Aa Bb Cc Dd Ee Ff Gg Hh 0123456789
                </p>
                <p className="text-xs text-[#7A7367] leading-relaxed pt-2 border-t border-[#E2D8C9]">
                  Architectural high-contrast serif with flared terminals, communicating prestige and timeless luxury.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-3">
                <span className="text-[11px] font-mono text-[#866530] uppercase tracking-wider font-bold block">
                  Secondary Humanist Sans · Product Specs &amp; Digital UI
                </span>
                <h3 className="text-2xl font-bold text-[#191715] tracking-tight">
                  Plus Jakarta Sans
                </h3>
                <p className="text-sm text-[#5A544A]">
                  Aa Bb Cc Dd Ee Ff Gg Hh 0123456789
                </p>
                <p className="text-xs text-[#7A7367] leading-relaxed pt-2 border-t border-[#E2D8C9]">
                  Clean geometric structure for fragrance pyramid notes, ingredient lists, and e-commerce shopping carts.
                </p>
              </div>
            </div>

            {/* Lockup Suitability Matrix */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-mono text-[#7A7367] uppercase tracking-wider font-semibold">
                Lockup System Versatility
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-5 rounded-lg bg-[#0B0B0C] flex flex-col items-center justify-center gap-3 text-center min-h-[140px] shadow-sm">
                  <svg className="w-10 h-10 text-[#D4AF37]">
                    <use href="#solaris-mark" />
                  </svg>
                  <span className="text-[11px] font-serif text-[#FBF9F5] tracking-widest uppercase">Gold on Obsidian</span>
                </div>
                <div className="p-5 rounded-lg bg-[#F8F5EE] border border-[#E4DDD0] flex flex-col items-center justify-center gap-3 text-center min-h-[140px] shadow-sm">
                  <svg className="w-10 h-10 text-[#0B0B0C]">
                    <use href="#solaris-mark" />
                  </svg>
                  <span className="text-[11px] font-serif text-[#0B0B0C] tracking-widest uppercase">Noir on Alabaster</span>
                </div>
                <div className="p-5 rounded-lg bg-[#5E121E] flex flex-col items-center justify-center gap-3 text-center min-h-[140px] shadow-sm">
                  <svg className="w-10 h-10 text-[#D4AF37]">
                    <use href="#solaris-mark" />
                  </svg>
                  <span className="text-[11px] font-serif text-[#FBF9F5] tracking-widest uppercase">Gold on Burgundy</span>
                </div>
                <div className="p-5 rounded-lg bg-[#C5A059] border border-[#B38D46] flex flex-col items-center justify-center gap-3 text-center min-h-[140px] shadow-sm">
                  <svg className="w-10 h-10 text-[#0B0B0C]">
                    <use href="#solaris-mark" />
                  </svg>
                  <span className="text-[11px] font-serif text-[#0B0B0C] tracking-widest uppercase">Noir on Amber Gold</span>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 5: ESSENTIAL DELIVERABLES & TOUCHPOINTS           */}
          {/* ======================================================== */}
          <section className="space-y-8 pt-4 border-t border-[#E7DFD3]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9C7A45] uppercase block">
                04 · Essential Deliverables
              </span>
              <h2 
                className="text-2xl sm:text-3xl font-normal text-[#191715]"
                style={{ fontFamily: `'Iowan Old Style', 'Georgia', serif` }}
              >
                Key Physical &amp; Digital Applications
              </h2>
              <p className="text-sm text-[#5A544A] max-w-2xl leading-relaxed">
                Curated into four core luxury touchpoints essential for the global rollout.
              </p>
            </div>

            <div className="space-y-8">
              {/* TOUCHPOINT 1: PERFUME FLACON & CAP DEBOSS [Slot 2] */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#866530] uppercase">
                      Touchpoint 01 · Artisanal Vessel
                    </span>
                    <h3 className="text-lg font-semibold text-[#191715]">
                      Heavy Glass Flacon &amp; Engraved Brass Cap
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#7A7367] bg-[#EAE2D3] px-2.5 py-1 rounded-md self-start sm:self-auto">
                    French Crystal &amp; Brushed Brass
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-[#D9D0BF] bg-[#0E0D0C] aspect-[16/9] group max-h-[420px]">
                  <img
                    src={bottleImg}
                    alt="Solaris Lux Flacon Application"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-mono text-[#FBF9F5] bg-[#0E0D0C]/85 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                      [Slot 2: Perfume Flacon &amp; Engraved Metal Cap]
                    </span>
                  </div>
                  <button 
                    onClick={() => setLightboxImg(bottleImg)}
                    className="absolute bottom-4 right-4 p-2 bg-[#FBF9F5]/90 hover:bg-[#FBF9F5] text-[#191715] rounded-md shadow-md cursor-pointer transition-all"
                    title="Enlarge image"
                  >
                    <Eye className="w-4 h-4 text-[#9C7A45]" />
                  </button>
                </div>
              </div>

              {/* TOUCHPOINT 2: RIGID UNBOXING & GOLD FOIL [Slot 3] */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#866530] uppercase">
                      Touchpoint 02 · Unboxing Experience
                    </span>
                    <h3 className="text-lg font-semibold text-[#191715]">
                      Rigid Presentation Box with Gold Hot-Foil Stamp
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#7A7367] bg-[#EAE2D3] px-2.5 py-1 rounded-md self-start sm:self-auto">
                    Matte Noir Board &amp; Burgundy Velvet
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-[#D9D0BF] bg-[#0E0D0C] aspect-[16/9] group max-h-[420px]">
                  <img
                    src={packagingImg}
                    alt="Solaris Lux Packaging Application"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-mono text-[#FBF9F5] bg-[#0E0D0C]/85 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                      [Slot 3: Packaging &amp; Unboxing Touchpoint]
                    </span>
                  </div>
                  <button 
                    onClick={() => setLightboxImg(packagingImg)}
                    className="absolute bottom-4 right-4 p-2 bg-[#FBF9F5]/90 hover:bg-[#FBF9F5] text-[#191715] rounded-md shadow-md cursor-pointer transition-all"
                    title="Enlarge image"
                  >
                    <Eye className="w-4 h-4 text-[#9C7A45]" />
                  </button>
                </div>
              </div>

              {/* TOUCHPOINT 3: STATIONERY & CERTIFICATE [Slot 4] */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#866530] uppercase">
                      Touchpoint 03 · Maison Stationery
                    </span>
                    <h3 className="text-lg font-semibold text-[#191715]">
                      Embossed Authenticity Certificate &amp; Wax Seal
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#7A7367] bg-[#EAE2D3] px-2.5 py-1 rounded-md self-start sm:self-auto">
                    600gsm Cotton Stock &amp; Edge Gilding
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-[#D9D0BF] bg-[#0E0D0C] aspect-[16/9] group max-h-[420px]">
                  <img
                    src={stationeryImg}
                    alt="Solaris Lux Stationery Application"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-mono text-[#FBF9F5] bg-[#0E0D0C]/85 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                      [Slot 4: Stationery, Certificate &amp; Bag Touchpoint]
                    </span>
                  </div>
                  <button 
                    onClick={() => setLightboxImg(stationeryImg)}
                    className="absolute bottom-4 right-4 p-2 bg-[#FBF9F5]/90 hover:bg-[#FBF9F5] text-[#191715] rounded-md shadow-md cursor-pointer transition-all"
                    title="Enlarge image"
                  >
                    <Eye className="w-4 h-4 text-[#9C7A45]" />
                  </button>
                </div>
              </div>

              {/* TOUCHPOINT 4: DIGITAL FLAGSHIP [Slot 5] */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#F5EFE4] border border-[#E2D8C9] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#866530] uppercase">
                      Touchpoint 04 · Digital Olfactory Storefront
                    </span>
                    <h3 className="text-lg font-semibold text-[#191715]">
                      E-Commerce Interface &amp; Scent Pyramid Explorer
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#7A7367] bg-[#EAE2D3] px-2.5 py-1 rounded-md self-start sm:self-auto">
                    Responsive Mobile &amp; Desktop UI
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-[#D9D0BF] bg-[#0E0D0C] aspect-[16/9] group max-h-[420px]">
                  <img
                    src={digitalUiImg}
                    alt="Solaris Lux Digital Flagship Application"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-mono text-[#FBF9F5] bg-[#0E0D0C]/85 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                      [Slot 5: Digital Flagship &amp; Lookbook Touchpoint]
                    </span>
                  </div>
                  <button 
                    onClick={() => setLightboxImg(digitalUiImg)}
                    className="absolute bottom-4 right-4 p-2 bg-[#FBF9F5]/90 hover:bg-[#FBF9F5] text-[#191715] rounded-md shadow-md cursor-pointer transition-all"
                    title="Enlarge image"
                  >
                    <Eye className="w-4 h-4 text-[#9C7A45]" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 6: STANDARDS & EXECUTION GUIDELINES              */}
          {/* ======================================================== */}
          <section className="space-y-6 pt-4 border-t border-[#E7DFD3]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#9C7A45] uppercase block">
                05 · Brand Standards
              </span>
              <h2 
                className="text-2xl sm:text-3xl font-normal text-[#191715]"
                style={{ fontFamily: `'Iowan Old Style', 'Georgia', serif` }}
              >
                Clear Space &amp; Reproduction Specs
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-lg bg-[#FAF7F0] border border-[#E5DDD0] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#866530] font-bold uppercase">
                  <Check className="w-4 h-4" /> Clear Space Rule (1.0X)
                </div>
                <p className="text-xs text-[#5A544A] leading-relaxed">
                  Minimum isolation zone equals 100% of the monogram's diamond core height on all four sides.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#FAF7F0] border border-[#E5DDD0] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#866530] font-bold uppercase">
                  <Check className="w-4 h-4" /> Minimum Print &amp; Emboss
                </div>
                <p className="text-xs text-[#5A544A] leading-relaxed">
                  12mm width for offset paper print; 16mm for deep blind debossing or metal cap casting.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#FAF7F0] border border-[#E5DDD0] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#866530] font-bold uppercase">
                  <Check className="w-4 h-4" /> Minimum Digital Viewport
                </div>
                <p className="text-xs text-[#5A544A] leading-relaxed">
                  24px × 24px for responsive web headers and app icons to maintain crisp vector rendering.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 7: NAVIGATION FOOTER                             */}
          {/* ======================================================== */}
          <footer className="pt-8 border-t border-[#E7DFD3] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-[#7A7367] uppercase tracking-wider block">
                Next Case Study
              </span>
              <span className="text-base font-bold text-[#191715]">
                {nextProject.title} ({nextProject.category})
              </span>
            </div>
            <button
              onClick={() => onSelectProject(nextProject)}
              className="px-6 py-3 bg-[#191715] hover:bg-[#9C7A45] text-[#FBF9F5] font-semibold text-xs rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>Continue to Next Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </footer>

        </div>
      </div>
    </div>
  );
};
