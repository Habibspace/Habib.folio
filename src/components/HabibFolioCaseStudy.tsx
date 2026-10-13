import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  ExternalLink,
  Laptop,
  Check,
  Eye,
  Layers,
  Sparkles,
  Zap,
  Code2,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { Project } from '../types';
import { RelatedProjectsSection } from './RelatedProjectsSection';
import { UniversalHeader } from './UniversalHeader';

// Static image assets
import habibFolioHeroShowcase from '../assets/images/habib_folio_hero_showcase.jpg';
import habibFolioDarkMode from '../assets/images/habib_folio_dark_mode.jpg';

interface HabibFolioCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const HabibFolioCaseStudy: React.FC<HabibFolioCaseStudyProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject,
  nextProject,
  isDarkMode: propIsDarkMode,
  onToggleTheme,
}) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof propIsDarkMode === 'boolean') return propIsDarkMode;
    if (typeof document !== 'undefined') {
      return (
        document.documentElement.classList.contains('dark') ||
        localStorage.getItem('portfolio_theme_dark') === 'true'
      );
    }
    return false;
  });

  useEffect(() => {
    if (typeof propIsDarkMode === 'boolean') {
      setIsDarkMode(propIsDarkMode);
    }
  }, [propIsDarkMode]);

  useEffect(() => {
    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ isDark: boolean }>;
      if (typeof customEvent.detail?.isDark === 'boolean') {
        setIsDarkMode(customEvent.detail.isDark);
      } else if (typeof document !== 'undefined') {
        setIsDarkMode(document.documentElement.classList.contains('dark'));
      }
    };
    window.addEventListener('portfolio-theme-change', handleThemeChange);
    return () => window.removeEventListener('portfolio-theme-change', handleThemeChange);
  }, []);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'engineering' | 'tokens'>('overview');
  const [activeViewMode, setActiveViewMode] = useState<'light' | 'dark'>('light');

  const handleReturnToHome = () => {
    onClose();
    if (typeof window !== 'undefined') {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTriggerLiveTheme = () => {
    if (onToggleTheme) {
      onToggleTheme();
    } else {
      window.dispatchEvent(new CustomEvent('portfolio-theme-toggle'));
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      id="habib-folio-case-study-modal"
      className={`fixed inset-0 z-50 overflow-y-auto overflow-x-hidden transition-colors duration-300 font-sans select-none ${
        isDarkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header */}
      <UniversalHeader
        onBack={onClose}
        currentPage="case-study"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Lightbox Modal for Gallery Images */}
      {selectedGalleryImg && (
        <div
          className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setSelectedGalleryImg(null)}
        >
          <button
            onClick={() => setSelectedGalleryImg(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10 cursor-pointer"
            aria-label="Close image preview"
          >
            ✕
          </button>
          <img
            src={selectedGalleryImg}
            alt="Enlarged gallery preview"
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}

      {/* Main Case Study Article Body */}
      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-24 space-y-12 sm:space-y-16">
        
        {/* ========================================================================= */}
        {/* 1. HERO HEADER WITH LIVE BADGE & EDITORIAL IMPACT                         */}
        {/* ========================================================================= */}
        <section className="space-y-6 pt-4">
          
          {/* Metadata unboxed text */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
            <span className="font-semibold text-[#ff4500]">01. Signature Studio Showcase</span>
            <span aria-hidden="true">·</span>
            <span>Website Design &amp; Full-Stack Building</span>
            <span aria-hidden="true">·</span>
            <span>2026</span>
          </div>

          {/* Large Title & Subtitle */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight leading-[1.05]">
              Habib.folio
            </h1>
            <p className="text-lg sm:text-2xl text-neutral-600 dark:text-neutral-300 font-normal max-w-3xl leading-snug">
              Interactive Designer Portfolio &amp; Engineering Showcase — Built from scratch with zero AI slop, silky inertial momentum scrolling, and dual-theme upward sweep transitions.
            </p>
          </div>

          {/* Live Website Interactive Banner */}
          <div className={`p-5 sm:p-7 rounded-2xl sm:rounded-3xl border transition-all ${
            isDarkMode 
              ? 'bg-[#121217] border-neutral-800 text-neutral-200 shadow-xl' 
              : 'bg-neutral-50 border-neutral-200 text-neutral-900 shadow-sm'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ff4500]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>You Are Exploring This Live Website Right Now</span>
                </div>
                <p className="text-sm sm:text-base font-normal text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed">
                  Every interaction across this portfolio—the home page hero cutout, the interactive case studies, smooth momentum deceleration, and theme animations—was conceived and coded by Habib.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleReturnToHome}
                  className="px-5 py-2.5 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md shadow-orange-500/20 active:scale-95 cursor-pointer flex items-center gap-1.5"
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore Live Home</span>
                </button>

                <button
                  type="button"
                  onClick={handleTriggerLiveTheme}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                    isDarkMode
                      ? 'bg-neutral-800 text-neutral-200 border-neutral-700 hover:bg-neutral-700'
                      : 'bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-100'
                  }`}
                  title="Test bottom-to-top theme sweep"
                >
                  {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-neutral-700" />}
                  <span>Test Theme Sweep</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Cover Image Showcase: Home Page Hero Section */}
          <div className={`relative w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden border shadow-2xl transition-all ${
            isDarkMode ? 'border-neutral-800 bg-[#0c0c0e]' : 'border-neutral-200 bg-neutral-100'
          }`}>
            <img
              src={activeViewMode === 'light' ? habibFolioHeroShowcase : habibFolioDarkMode}
              alt="Habib.folio Home Page Hero Showcase - Designed and Built by Habib"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />

            {/* Bottom floating bar */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3">
              <div className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white text-xs font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff4500]" />
                <span>{activeViewMode === 'light' ? 'Home Page Hero Section (Light Studio)' : 'Architecture & Dark Mode Canvas'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveViewMode(activeViewMode === 'light' ? 'dark' : 'light')}
                  className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-black text-xs font-semibold shadow-md transition-all cursor-pointer"
                >
                  Switch View: {activeViewMode === 'light' ? 'Dark View' : 'Light View'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGalleryImg(activeViewMode === 'light' ? habibFolioHeroShowcase : habibFolioDarkMode)}
                  className="px-3.5 py-1.5 rounded-full bg-black/80 hover:bg-black text-white text-xs font-medium border border-white/20 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Enlarge</span>
                </button>
              </div>
            </div>
          </div>

        </section>

        {/* ========================================================================= */}
        {/* 2. SPECIFICATION OVERVIEW (UNBOXED TEXT METADATA GRID)                   */}
        {/* ========================================================================= */}
        <section className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border transition-colors ${
          isDarkMode ? 'bg-[#111116] border-neutral-800' : 'bg-neutral-50/80 border-neutral-200'
        }`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-neutral-400 font-sans block">Client</span>
              <p className="text-sm sm:text-base font-semibold">Self / Habib Studio</p>
              <span className="text-xs text-neutral-500">Live Production Website</span>
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-neutral-400 font-sans block">Discipline</span>
              <p className="text-sm sm:text-base font-semibold">Product &amp; UI/UX Design</p>
              <span className="text-xs text-neutral-500">Full-Stack Frontend Eng.</span>
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-neutral-400 font-sans block">Tech Stack</span>
              <p className="text-sm sm:text-base font-semibold">React 19 · Vite 6 · TS</p>
              <span className="text-xs text-neutral-500">Tailwind CSS · Motion</span>
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-neutral-400 font-sans block">Performance</span>
              <p className="text-sm sm:text-base font-semibold text-emerald-500">60 FPS Hardware Render</p>
              <span className="text-xs text-neutral-500">Sub-100ms Interaction Latency</span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. NARRATIVE: CHALLENGE & STRATEGIC SOLUTION                             */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight mb-3">
              The Architecture Behind Habib.folio
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl font-normal">
              Most design portfolios are static brochure sites that fail to convey how a senior designer thinks about responsive engineering, latency budgets, state orchestration, and fluid micro-interactions. Habib.folio was created to demonstrate both immaculate visual taste and deep full-stack technical mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* The Challenge */}
            <div className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border space-y-3 ${
              isDarkMode ? 'bg-[#121217] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-rose-500">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>The Challenge</span>
              </div>
              <h3 className="text-xl font-normal">Eliminating AI Slop &amp; Static Templates</h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                How do you build a portfolio that instantly commands authority without falling into the generic traps of purple gradients, pill-badge clutter, dead buttons, or clumsy scroll lag? The site needed to balance brutalist typographic presence with editorial elegance.
              </p>
            </div>

            {/* Strategic Solution */}
            <div className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border space-y-3 ${
              isDarkMode ? 'bg-[#121217] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#ff4500]">
                <span className="w-2 h-2 rounded-full bg-[#ff4500]" />
                <span>The Solution</span>
              </div>
              <h3 className="text-xl font-normal">Custom Physics &amp; Native View Transitions</h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                Engineered a bespoke momentum scrolling engine with friction deceleration, implemented native CSS View Transitions for a bottom-to-top upward theme sweep, and designed responsive vector artboards for every case study.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. THREE CORE ENGINEERING HIGHLIGHTS                                     */}
        {/* ========================================================================= */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
            Key Architectural Innovations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. Inertial Scrolling */}
            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDarkMode ? 'bg-[#121217] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#ff4500] flex items-center justify-center font-bold">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-normal">Inertial Momentum Physics</h3>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Silky 60fps deceleration engine running via requestAnimationFrame with a customized 0.925 friction coefficient and touch/trackpad sensitivity compensation.
              </p>
            </div>

            {/* 2. View Transitions Upward Sweep */}
            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDarkMode ? 'bg-[#121217] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                <Sun className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-normal">Bottom-to-Top Theme Sweep</h3>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Uses the modern View Transitions API with keyframe clip-path interpolation. Clicking the theme button rolls the new mode smoothly from bottom to top like an architectural curtain.
              </p>
            </div>

            {/* 3. Deep Case Study Modals */}
            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDarkMode ? 'bg-[#121217] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
            }`}>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-normal">Dedicated Case Study Modals</h3>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Each project (Velora, Soulmate, Furnicom, Habib.folio) has its own specialized presentation engine with vector lockups, brand color palettes, and responsive layouts.
              </p>
            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. DESIGN SYSTEM TOKENS (COLOR & TYPOGRAPHY)                             */}
        {/* ========================================================================= */}
        <section className={`p-6 sm:p-10 rounded-2xl sm:rounded-3xl border space-y-8 ${
          isDarkMode ? 'bg-[#111116] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
        }`}>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#ff4500] block mb-1">
              Design System Tokens
            </span>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
              Color Architecture &amp; Typographic Discipline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Color Tokens */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                60-30-10 Palette Architecture
              </h3>
              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {[
                  { name: 'Tangerine Sunset', hex: '#FF4500', role: 'Accent 10%' },
                  { name: 'Obsidian Noir', hex: '#050505', role: 'Dark Canvas' },
                  { name: 'Studio White', hex: '#FFFFFF', role: 'Light Canvas' },
                  { name: 'Warm Charcoal', hex: '#18181B', role: '30% Structure' },
                  { name: 'Platinum Border', hex: '#E4E4E7', role: 'Hairline Lines' },
                ].map((col, idx) => (
                  <div key={idx} className="space-y-1.5 text-center">
                    <div
                      className="w-full h-14 sm:h-16 rounded-xl border border-black/10 shadow-xs"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span className="text-[10px] sm:text-xs font-mono font-bold block truncate">{col.hex}</span>
                    <span className="text-[9px] text-neutral-500 block truncate">{col.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography Tokens */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Typographic Hierarchy
              </h3>
              <div className="space-y-2">
                <div className={`p-3.5 rounded-xl border flex items-center justify-between ${
                  isDarkMode ? 'bg-[#18181f] border-neutral-800' : 'bg-white border-neutral-200'
                }`}>
                  <div>
                    <span className="font-normal text-sm block">Poppins (Headings &amp; Display)</span>
                    <span className="text-xs text-neutral-500">Weight: Regular 400 · Tight tracking (-0.04em)</span>
                  </div>
                  <span className="text-xs font-mono text-[#ff4500] font-bold">Primary</span>
                </div>

                <div className={`p-3.5 rounded-xl border flex items-center justify-between ${
                  isDarkMode ? 'bg-[#18181f] border-neutral-800' : 'bg-white border-neutral-200'
                }`}>
                  <div>
                    <span className="font-normal text-sm block">Caveat (Script &amp; Accents)</span>
                    <span className="text-xs text-neutral-500">Authentic human hand-drawn signature elements</span>
                  </div>
                  <span className="text-xs font-mono text-amber-500 font-bold">Accent</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. DELIVERABLES CHECKLIST                                                */}
        {/* ========================================================================= */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
            Key Scope &amp; Production Deliverables
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {[
              'Custom React 19 SPA Architecture with TypeScript & Vite 6',
              'Smooth Inertial Momentum Scrolling Engine with Friction Tuning',
              'Native Dual-Theme Upward Sweep Transitions (Light & Dark Mode)',
              'Home Page Hero Section with Custom Arch & Cutout Integration',
              'Four Dedicated Case Study Engines (Velora, Soulmate, Furnicom, Habib.folio)',
              'Interactive Category Filter System with Instant Client-Side Switching',
              'Touch-Friendly Mobile Drawer & Tablet Responsive Layouts',
              'Comprehensive SEO Meta Tags, OpenGraph Cards & PWA Compliance',
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex items-start gap-3 transition-colors ${
                  isDarkMode ? 'bg-[#121217] border-neutral-800 text-neutral-200' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                }`}
              >
                <div className="p-1 rounded-md bg-orange-500/10 text-[#ff4500] mt-0.5 shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span className="text-sm font-normal leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. PREVIOUS / NEXT PROJECT NAVIGATOR                                      */}
        {/* ========================================================================= */}
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className={`w-full sm:w-auto px-5 py-3 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer flex items-center justify-center gap-2 ${
              isDarkMode ? 'bg-neutral-900 text-neutral-200 border-neutral-800 hover:bg-neutral-800' : 'bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: {prevProject.title}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md shadow-orange-500/20 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </article>

      {/* Related Projects Section at bottom linking to other dedicated works */}
      <RelatedProjectsSection
        currentProjectId="habib-folio"
        onSelectProject={onSelectProject}
        variant={isDarkMode ? 'dark' : 'light'}
      />
    </div>
  );
};
