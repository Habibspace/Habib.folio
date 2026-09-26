import React, { useState } from 'react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  Globe, 
  Smartphone, 
  Monitor, 
  Zap, 
  ShieldCheck, 
  Award, 
  Maximize2,
  Calendar,
  Layers,
  Dumbbell,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Flame,
  Clock,
  UserCheck
} from 'lucide-react';
import { Project } from '../types';

interface ShivShaktiCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
}

export const ShivShaktiCaseStudy: React.FC<ShivShaktiCaseStudyProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject,
  nextProject,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'live'>('preview');
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const liveUrl = project.liveUrl || 'https://shivshakti-the-gym.vercel.app/';

  // High quality fitness mockups as visual slots
  const heroMockup = project.image || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop';
  const mobileMockup = 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop';
  const plansMockup = 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop';
  const trainersMockup = 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop';

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 lg:p-6 bg-black/90 backdrop-blur-md overflow-hidden animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget && !lightboxImg) onClose();
      }}
    >
      {/* Lightbox Modal */}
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
            alt="ShivShakti Gym UI enlarged preview" 
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" 
          />
        </div>
      )}

      {/* Main Container */}
      <div
        id="project-modal-content"
        className="relative w-full max-w-6xl h-full md:h-[94vh] bg-[#0E0F12] text-[#F3F4F6] md:rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-[#23262F]"
        style={{
          fontFamily: `-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Roboto, sans-serif`,
        }}
      >
        {/* Top Sticky Header */}
        <header className="flex items-center justify-between px-6 sm:px-10 py-4 border-b border-[#23262F] bg-[#0E0F12]/95 backdrop-blur-md z-30 sticky top-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF3B30]/15 border border-[#FF3B30]/30 flex items-center justify-center text-[#FF3B30]">
              <Dumbbell className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#FF3B30] uppercase">
                Web Showcase
              </span>
              <span className="text-neutral-600">/</span>
              <span className="text-sm font-semibold text-white">
                ShivShakti The Gym
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Direct Link to Live Site */}
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 text-xs font-bold text-black bg-[#FF3B30] hover:bg-[#FF5500] rounded-full transition-all flex items-center gap-1.5 shadow-lg shadow-[#FF3B30]/20 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Visit Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {/* Quick Prev / Next Navigator */}
            <div className="flex items-center gap-1 bg-[#1A1C23] p-1 rounded-full border border-[#2B2F3D]">
              <button
                onClick={() => onSelectProject(prevProject)}
                className="px-3 py-1.5 text-xs font-medium text-neutral-400 hover:text-white hover:bg-[#252834] rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
                title={`Previous: ${prevProject.title}`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                onClick={() => onSelectProject(nextProject)}
                className="px-3 py-1.5 text-xs font-medium text-neutral-400 hover:text-white hover:bg-[#252834] rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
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
              className="p-2 rounded-full bg-[#1A1C23] text-neutral-300 hover:text-white hover:bg-[#2B2F3D] transition-colors border border-[#2B2F3D] cursor-pointer"
              aria-label="Close case study"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </header>

        {/* Scrollable Body Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 sm:p-10 lg:p-14 space-y-16 max-w-5xl mx-auto w-full">

          {/* ======================================================== */}
          {/* SECTION 1: HERO & INTERACTIVE BROWSER PREVIEW            */}
          {/* ======================================================== */}
          <section className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 text-[11px] font-mono tracking-wider font-bold uppercase rounded-md bg-[#FF3B30]/15 text-[#FF3B30] border border-[#FF3B30]/30 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" /> Production Web Application
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  Full-Stack UI/UX &amp; Frontend Engineering
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                ShivShakti The Gym
              </h1>
              
              <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
                A high-energy, modern fitness website engineered to drive local gym memberships, showcase state-of-the-art training facilities, and provide a seamless mobile experience for workout enthusiasts.
              </p>
            </div>

            {/* Quick Metadata Pill Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-[#14161C] border border-[#23262F]">
              <div>
                <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <UserCheck className="w-3.5 h-3.5 text-[#FF3B30]" /> Role
                </div>
                <div className="text-sm font-semibold text-white">Full-Stack Design &amp; Dev</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Layers className="w-3.5 h-3.5 text-[#FF3B30]" /> Tech Stack
                </div>
                <div className="text-sm font-semibold text-white">React · Tailwind · Vercel</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#FF3B30]" /> Year
                </div>
                <div className="text-sm font-semibold text-white">2026 (Active)</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Globe className="w-3.5 h-3.5 text-[#FF3B30]" /> Deployment
                </div>
                <a 
                  href={liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm font-semibold text-[#FF3B30] hover:underline flex items-center gap-1"
                >
                  Live on Vercel <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* ======================================================== */}
            {/* BROWSER FRAME SHOWCASE CONTAINER                        */}
            {/* ======================================================== */}
            <div className="rounded-2xl overflow-hidden border border-[#2B2F3D] bg-[#14161C] shadow-2xl flex flex-col">
              {/* Browser Window Header Chrome */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#1A1C23] border-b border-[#2B2F3D]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>

                {/* URL Bar */}
                <div className="flex-1 max-w-lg mx-4 flex items-center justify-center">
                  <div className="w-full bg-[#0E0F12] px-4 py-1.5 rounded-lg border border-[#2B2F3D] flex items-center justify-between text-xs font-mono text-neutral-400">
                    <span className="flex items-center gap-2 truncate text-neutral-300">
                      <span className="text-[#27C93F] font-bold">https://</span>
                      shivshakti-the-gym.vercel.app/
                    </span>
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 hover:text-white transition-colors"
                      title="Open in new window"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* View Mode Switcher */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab('preview')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      activeTab === 'preview'
                        ? 'bg-[#FF3B30] text-black shadow-sm'
                        : 'text-neutral-400 hover:text-white hover:bg-[#252834]'
                    }`}
                  >
                    Curated Preview
                  </button>
                  <button
                    onClick={() => setActiveTab('live')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                      activeTab === 'live'
                        ? 'bg-[#FF3B30] text-black shadow-sm'
                        : 'text-neutral-400 hover:text-white hover:bg-[#252834]'
                    }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    Live Iframe
                  </button>
                </div>
              </div>

              {/* Browser Body Area */}
              <div className="relative min-h-[460px] max-h-[580px] bg-[#0A0A0C] overflow-hidden flex items-center justify-center">
                {activeTab === 'preview' ? (
                  <div className="relative w-full h-[520px] group overflow-hidden">
                    <img
                      src={heroMockup}
                      alt="ShivShakti Gym Master Interface Showcase"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F12] via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-4 left-4">
                      <span className="text-[11px] font-mono font-medium text-white bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                        [Slot 1: High-Impact Master Hero Showcase]
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-xs font-mono text-[#FF3B30] uppercase font-bold tracking-wider">
                          Live Production
                        </div>
                        <h3 className="text-xl font-bold text-white">
                          Energetic Visuals &amp; Immediate Call to Action
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setLightboxImg(heroMockup)}
                          className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg shadow-md flex items-center gap-1.5 cursor-pointer backdrop-blur-md border border-white/15 transition-all"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-[#FF3B30]" />
                          <span>Enlarge</span>
                        </button>
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-[#FF3B30] hover:bg-[#FF5500] text-black text-xs font-bold rounded-lg shadow-lg shadow-[#FF3B30]/30 flex items-center gap-1.5 cursor-pointer transition-all"
                        >
                          <span>Open Live Site</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-[520px] relative bg-[#0E0F12]">
                    <iframe
                      src={liveUrl}
                      title="ShivShakti Gym Live Website"
                      className="w-full h-full border-0"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin allow-popups"
                    />
                    <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 text-[11px] font-mono text-neutral-300 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#27C93F] animate-pulse" />
                      Live Interactive Frame
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 2: THE UX CHALLENGE & STRATEGY                   */}
          {/* ======================================================== */}
          <section className="space-y-6 pt-4 border-t border-[#23262F]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#FF3B30] uppercase block">
                01 · Strategy &amp; Problem Solved
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Converting Visitors Into Active Members
              </h2>
            </div>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
              Gym seekers make quick decisions based on facility aesthetics, location convenience, and transparent pricing. The core objective for ShivShakti Gym was to replace outdated static brochures with a high-energy digital hub that instills confidence, simplifies plan selection, and enables immediate trial session booking.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <div className="p-6 rounded-xl bg-[#14161C] border border-[#23262F] space-y-2">
                <div className="text-xs font-mono font-bold text-[#FF3B30] uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#FF3B30]" /> 01. High-Impact Aesthetic
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Dark-mode interface with energetic crimson accents that mirrors the intensity and motivation of weight training.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#14161C] border border-[#23262F] space-y-2">
                <div className="text-xs font-mono font-bold text-[#FF3B30] uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF3B30]" /> 02. Sub-Second Performance
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Optimized assets and component-level code splitting ensuring lightning-fast load times even on mobile 4G connections.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#14161C] border border-[#23262F] space-y-2">
                <div className="text-xs font-mono font-bold text-[#FF3B30] uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF3B30]" /> 03. Transparent Pricing
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Clear, honest membership packages with feature breakdowns, eliminating friction and boosting direct inquiries.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 3: KEY SCREENS & RESPONSIVE SHOWCASE            */}
          {/* ======================================================== */}
          <section className="space-y-8 pt-4 border-t border-[#23262F]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#FF3B30] uppercase block">
                  02 · Responsive Architecture
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Desktop &amp; Mobile Experience
                </h2>
              </div>

              {/* Toggle Device View Preview */}
              <div className="flex items-center gap-1 bg-[#1A1C23] p-1 rounded-lg border border-[#2B2F3D] self-start sm:self-auto">
                <button
                  onClick={() => setDeviceView('desktop')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                    deviceView === 'desktop'
                      ? 'bg-[#FF3B30] text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" /> Desktop UI
                </button>
                <button
                  onClick={() => setDeviceView('mobile')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                    deviceView === 'mobile'
                      ? 'bg-[#FF3B30] text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Mobile UI
                </button>
              </div>
            </div>

            {/* SCREEN BREAKDOWN CARDS */}
            <div className="space-y-8">
              {/* SCREEN 1: FACILITY & TRAINING SHOWCASE [Slot 2] */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#14161C] border border-[#23262F] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#FF3B30] uppercase">
                      Screen 01 · Workout Zones &amp; Equipment
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      Modern Gym Facilities &amp; Heavy Iron Arena
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 bg-[#1E2028] px-2.5 py-1 rounded-md border border-[#2B2F3D] self-start sm:self-auto">
                    Grid Layout &amp; Card Modals
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-[#2B2F3D] bg-[#0A0A0C] aspect-[16/9] group max-h-[420px]">
                  <img
                    src={plansMockup}
                    alt="ShivShakti Gym Facilities"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-mono text-white bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                      [Slot 2: Facility &amp; Equipment Showcase Screen]
                    </span>
                  </div>
                  <button 
                    onClick={() => setLightboxImg(plansMockup)}
                    className="absolute bottom-4 right-4 p-2 bg-black/80 hover:bg-black text-white rounded-md shadow-md cursor-pointer transition-all border border-white/10"
                    title="Enlarge image"
                  >
                    <Maximize2 className="w-4 h-4 text-[#FF3B30]" />
                  </button>
                </div>
              </div>

              {/* SCREEN 2: MEMBERSHIP PLANS & PRICING [Slot 3] */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#14161C] border border-[#23262F] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#FF3B30] uppercase">
                      Screen 02 · Conversion Hub
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      Tiered Membership Plans &amp; Booking CTA
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 bg-[#1E2028] px-2.5 py-1 rounded-md border border-[#2B2F3D] self-start sm:self-auto">
                    Comparison Matrix &amp; Badges
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-[#2B2F3D] bg-[#0A0A0C] aspect-[16/9] group max-h-[420px]">
                  <img
                    src={mobileMockup}
                    alt="ShivShakti Gym Pricing Plans"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-mono text-white bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                      [Slot 3: Membership Tiers &amp; Pricing Screen]
                    </span>
                  </div>
                  <button 
                    onClick={() => setLightboxImg(mobileMockup)}
                    className="absolute bottom-4 right-4 p-2 bg-black/80 hover:bg-black text-white rounded-md shadow-md cursor-pointer transition-all border border-white/10"
                    title="Enlarge image"
                  >
                    <Maximize2 className="w-4 h-4 text-[#FF3B30]" />
                  </button>
                </div>
              </div>

              {/* SCREEN 3: TRAINERS & PERSONAL COACHING [Slot 4] */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#14161C] border border-[#23262F] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#FF3B30] uppercase">
                      Screen 03 · Social Proof &amp; Coaching
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      Certified Trainers &amp; Client Transformations
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 bg-[#1E2028] px-2.5 py-1 rounded-md border border-[#2B2F3D] self-start sm:self-auto">
                    Trainer Profiles &amp; Testimonials
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden border border-[#2B2F3D] bg-[#0A0A0C] aspect-[16/9] group max-h-[420px]">
                  <img
                    src={trainersMockup}
                    alt="ShivShakti Gym Trainers"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-mono text-white bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 shadow-sm">
                      [Slot 4: Certified Trainers &amp; Coaching Screen]
                    </span>
                  </div>
                  <button 
                    onClick={() => setLightboxImg(trainersMockup)}
                    className="absolute bottom-4 right-4 p-2 bg-black/80 hover:bg-black text-white rounded-md shadow-md cursor-pointer transition-all border border-white/10"
                    title="Enlarge image"
                  >
                    <Maximize2 className="w-4 h-4 text-[#FF3B30]" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 4: DESIGN TOKENS & TECH STACK                    */}
          {/* ======================================================== */}
          <section className="space-y-8 pt-4 border-t border-[#23262F]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#FF3B30] uppercase block">
                03 · Design Tokens &amp; Tech
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Design System &amp; Frontend Stack
              </h2>
            </div>

            {/* Color Palette */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider font-semibold">
                Color Architecture
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { name: 'Core Crimson', hex: '#FF3B30', role: 'Primary Action & Accents', dark: true },
                  { name: 'Pure Carbon', hex: '#0E0F12', role: 'Primary Canvas Dark', dark: true },
                  { name: 'Titanium Slate', hex: '#1E2028', role: 'Card & Surface Layers', dark: true },
                  { name: 'High-Impact White', hex: '#FFFFFF', role: 'Headings & Badges', dark: false },
                  { name: 'Energy Gold', hex: '#F59E0B', role: 'Star Ratings & Perks', dark: false },
                ].map((c, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-4 h-36 flex flex-col justify-between border border-white/5 shadow-sm"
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
            </div>

            {/* Tech Stack Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-[#14161C] border border-[#23262F] space-y-2">
                <div className="text-xs font-mono font-bold text-[#FF3B30] uppercase">Frontend Framework</div>
                <div className="text-base font-bold text-white">React 18 + Vite</div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Single-page responsive architecture with modular components and instant client routing.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#14161C] border border-[#23262F] space-y-2">
                <div className="text-xs font-mono font-bold text-[#FF3B30] uppercase">Styling Engine</div>
                <div className="text-base font-bold text-white">Tailwind CSS + Tokens</div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Utility-first design with responsive prefixes, custom dark-mode variables, and zero CSS bloat.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#14161C] border border-[#23262F] space-y-2">
                <div className="text-xs font-mono font-bold text-[#FF3B30] uppercase">Edge Deployment</div>
                <div className="text-base font-bold text-white">Vercel Global CDN</div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Automated CI/CD with global edge distribution, automated SSL, and sub-second asset caching.
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* SECTION 5: LIVE SITE LAUNCH CTA & NAVIGATION             */}
          {/* ======================================================== */}
          <section className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#14161C] to-[#1F1718] border border-[#FF3B30]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-mono font-bold text-[#FF3B30] uppercase tracking-wider">
                Experience It Live
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Explore the Complete Live Site
              </h3>
              <p className="text-sm text-neutral-400 max-w-md">
                Interact with the full responsive layouts, membership calculator, and training schedules directly on Vercel.
              </p>
            </div>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#FF3B30] hover:bg-[#FF5500] text-black font-extrabold text-sm rounded-xl transition-all shadow-xl shadow-[#FF3B30]/30 flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span>Launch shivshakti-the-gym.vercel.app</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </section>

          {/* Footer Navigator */}
          <footer className="pt-8 border-t border-[#23262F] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                Next Case Study
              </span>
              <span className="text-base font-bold text-white">
                {nextProject.title} ({nextProject.category})
              </span>
            </div>
            <button
              onClick={() => onSelectProject(nextProject)}
              className="px-6 py-3 bg-[#1A1C23] hover:bg-[#252834] text-white font-semibold text-xs rounded-xl transition-all border border-[#2B2F3D] flex items-center gap-2 cursor-pointer"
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
