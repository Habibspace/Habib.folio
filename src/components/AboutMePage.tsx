import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Sun,
  Moon,
  CheckCircle2,
  Award,
  Sparkles,
  Compass,
  Code2,
  Palette,
  Layers,
  MapPin,
  Mail,
  FileText,
  Briefcase,
  Check,
  ExternalLink,
  ChevronRight,
  Eye,
  Sliders,
  Terminal,
} from 'lucide-react';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import { STATS, AWARDS, EXPERIENCES } from '../data/portfolioData';
import shabibPortrait from '../assets/images/shabib_portrait_1787952434381.jpg';
import habibCutout from '../assets/images/habib_male_cutout_transparent.png';

interface AboutMePageProps {
  onBack: () => void;
  onOpenWork?: () => void;
  onOpenServices?: () => void;
  onContactClick?: () => void;
  isDarkMode?: boolean;
}

export const AboutMePage: React.FC<AboutMePageProps> = ({
  onBack,
  onOpenWork,
  onOpenServices,
  onContactClick,
  isDarkMode = false,
}) => {
  const [activeTab, setActiveTab] = useState<'story' | 'philosophy' | 'skills' | 'experience' | 'awards'>('story');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to top on mount
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveTab(sectionId as any);
    const element = document.getElementById(`about-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactAction = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      onBack();
      setTimeout(() => {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  };

  const SKILL_CATEGORIES = [
    {
      title: 'Brand & Visual Identity',
      icon: Palette,
      tag: 'VISUAL',
      items: [
        'Vector Logo Design Systems',
        'Visual Identity Guidelines',
        'Typography & Grid Construction',
        'Poster & Editorial Art Direction',
        'Packaging & Tactile Print Specs',
        'Color Strategy & Palette Curation',
      ],
    },
    {
      title: 'Product & UI/UX Design',
      icon: Layers,
      tag: 'PRODUCT',
      items: [
        'Mobile & Web App Architecture',
        'Interactive Wireframing & UX Flows',
        'Figma Design Systems & Variables',
        'High-Fidelity Prototyping',
        'E-Commerce Storefront UX',
        'Accessibility & Usability Testing',
      ],
    },
    {
      title: 'Frontend Engineering',
      icon: Code2,
      tag: 'CODE',
      items: [
        'Modern React 19 & Next.js',
        'TypeScript Strict Architecture',
        'Tailwind CSS v4 & Precision Layouts',
        'Framer Motion & Kinetic Animations',
        'Responsive Mobile-First Systems',
        'Performance & Web Vitals Speed',
      ],
    },
    {
      title: 'Strategy & Delivery',
      icon: Compass,
      tag: 'STRATEGY',
      items: [
        'Design Thinking & Problem Framing',
        'Conversion & Funnel Optimization',
        'Cross-Functional Team Collaboration',
        'Interactive Product Demos',
        'Developer Handoff Documentation',
        'Continuous Design Iteration',
      ],
    },
  ];

  const CORE_PRINCIPLES = [
    {
      num: '01',
      title: 'Form Follows Feeling & Function',
      description:
        'Great design is neither purely decorative nor purely mechanical. It balances visceral visual emotion with friction-free usability so that customers remember how it felt and immediately understand how it works.',
    },
    {
      num: '02',
      title: 'Typographic Discipline & Geometry',
      description:
        'Rooted in modern Swiss proportions, mathematical baseline grids, and intentional whitespace. Every font weight, letter spacing, and line height is calibrated to create effortless hierarchy.',
    },
    {
      num: '03',
      title: 'Code as a First-Class Design Medium',
      description:
        'True design craft does not stop in Figma. By designing directly with interactive code (React, TypeScript, CSS), micro-interactions, responsive states, and fluidity are built with uncompromising integrity.',
    },
    {
      num: '04',
      title: 'Zero Slop, Pure Materiality',
      description:
        'Rejecting generic AI templates, purposeless gradient pills, and visual clutter. Instead, embracing authentic tactile textures, grounded contrast, and distinctive typography tailored to the client’s unique story.',
    },
  ];

  const PROCESS_STEPS = [
    {
      step: '01',
      title: 'Discovery & Vision',
      duration: 'Week 1',
      desc: 'Deep dive into your brand core, competitive landscape, target audience, and business goals to define the strategic creative trajectory.',
    },
    {
      step: '02',
      title: 'Architecture & Wireframes',
      duration: 'Week 2',
      desc: 'Mapping out user journeys, layout structures, and high-impact structural wireframes before applying visual skin.',
    },
    {
      step: '03',
      title: 'Visual Craft & Prototypes',
      duration: 'Week 3–4',
      desc: 'Developing bespoke identity assets, UI screens, micro-interactions, and high-fidelity interactive prototypes in Figma & code.',
    },
    {
      step: '04',
      title: 'Engineering & Launch',
      duration: 'Week 5',
      desc: 'Production-ready build, responsive testing across all device viewports, speed audits, and seamless deployment handoff.',
    },
  ];

  return (
    <div
      ref={scrollContainerRef}
      id="about-me-page-container"
      className={`fixed inset-0 z-40 overflow-y-auto overflow-x-hidden transition-colors duration-300 font-sans selection:bg-[#ff4500] selection:text-white ${
        isDarkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header (Consistent across all subpages) */}
      <UniversalHeader
        onBack={onBack}
        currentPage="about"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Main Page Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-12 sm:pb-20">
        
        {/* ========================================================================= */}
        {/* SECTION 1: HERO HEADER (Matching 'My Works' & 'My Services' layout)       */}
        {/* ========================================================================= */}
        <section id="about-hero-section" className="space-y-8 sm:space-y-12 pb-12 sm:pb-16 border-b border-neutral-200 dark:border-neutral-800">
          
          {/* Top Row: Giant Display Title on Left, Coordinates & Meta on Right */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
            
            {/* Left: Giant Display Heading */}
            <div className="space-y-3">
              <h1 className={`font-sans text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-normal tracking-[-0.04em] leading-[0.9] select-none ${
                isDarkMode ? 'text-white' : 'text-[#050505]'
              }`}>
                About Me
              </h1>
              <p className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#ff4500] pt-1">
                Design Director · Product Designer · Frontend Engineer
              </p>
            </div>

            {/* Right: Subtitle & Coordinates (matching exact portfolio layout) */}
            <div className={`space-y-2 text-sm sm:text-base font-normal max-w-sm lg:pb-3 ${
              isDarkMode ? 'text-neutral-300' : 'text-[#18181b]'
            }`}>
              <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-400">
                <MapPin className="w-3.5 h-3.5 text-[#ff4500]" />
                <span>Kathmandu, Nepal · Remote Worldwide</span>
              </div>
              <p className="leading-relaxed">
                Dedicated to shaping memorable digital experiences and monolithic identities through rigorous Swiss typography and production code.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available for Select Commissions 2026
                </span>
              </div>
            </div>
          </div>

          {/* Quick Jump Navigation Tabs + Theme Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {[
                { id: 'story', label: 'Story & Bio' },
                { id: 'philosophy', label: 'Philosophy' },
                { id: 'skills', label: 'Skills & Stack' },
                { id: 'experience', label: 'Experience' },
                { id: 'process', label: 'Process' },
                { id: 'awards', label: 'Awards' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium tracking-tight transition-all duration-200 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                      : isDarkMode
                      ? 'bg-neutral-900/80 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
                      : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200 border border-neutral-200/80'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 2: EDITORIAL STAGING HERO (PORTRAIT + NARRATIVE OVERVIEW)          */}
        {/* ========================================================================= */}
        <section id="about-story" className="py-14 sm:py-20 border-b border-neutral-200 dark:border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Designer Portrait Card with Signature Warm Arch Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[28px] overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-800 group bg-neutral-950">
                {/* Portrait Photo */}
                <img
                  src={shabibPortrait}
                  alt="Bibash Habib"
                  className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                {/* Bottom Overlay Badge with Name & Signature */}
                <div className="absolute bottom-5 inset-x-5 p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between text-white">
                  <div>
                    <span className="font-semibold text-sm sm:text-base block">Habib</span>
                    <span className="text-xs text-orange-400 font-mono">Principal Designer & Engineer</span>
                  </div>
                  <span className="font-serif italic text-2xl text-white/90">Habib.</span>
                </div>
              </div>
            </div>

            {/* Right: Narrative Story & Key Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#ff4500]">
                <span>01 // THE BIOGRAPHY</span>
              </div>

              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.15]">
                Bridging the gap between <span className="text-[#ff4500]">visionary design</span> and <span className="underline decoration-[#ff4500] decoration-2 underline-offset-4">production code</span>.
              </h2>

              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed">
                Hi, I’m Habib. For over eight years, I have worked at the intersection of brand identity, user interface systems, and frontend architecture. I partner with founders, venture studios, and scaling companies worldwide to turn ambiguous concepts into iconic, market-defining products.
              </p>

              <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
                My approach is rooted in rigorous Swiss typography, functional clarity, and mathematical grid balance. Rather than tossing static artboards over a fence to developers, I build directly with code—guaranteeing that every micro-interaction, responsive breakpoint, and state transition performs with zero compromise.
              </p>

              {/* Fast Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                {STATS.map((stat, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white block">
                      {stat.value}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={handleContactAction}
                  className="inline-flex items-center gap-2 bg-[#ff4500] hover:bg-[#e03d00] text-white px-6 py-3 rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {onOpenWork && (
                  <button
                    onClick={onOpenWork}
                    className="inline-flex items-center gap-2 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 px-6 py-3 rounded-full font-medium text-sm transition-colors cursor-pointer"
                  >
                    <span>View Selected Works</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 3: CREATIVE PHILOSOPHY & PRINCIPLES                               */}
        {/* ========================================================================= */}
        <section id="about-philosophy" className="py-14 sm:py-20 border-b border-neutral-200 dark:border-neutral-800 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest uppercase text-[#ff4500]">02 // PHILOSOPHY</span>
              <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight">
                Core <span className="text-[#ff4500]">Principles</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Every system I build adheres to four foundational rules that separate timeless craft from transient trends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CORE_PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className={`p-7 sm:p-8 rounded-[24px] border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                  isDarkMode
                    ? 'bg-[#111215] border-neutral-800/80 hover:border-neutral-700'
                    : 'bg-[#fafafa] border-neutral-200/90 hover:border-neutral-300 shadow-xs'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#ff4500] tracking-wider">
                      {principle.num}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#ff4500]" />
                  </div>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                    {principle.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 4: CAPABILITIES & SKILL MATRIX                                    */}
        {/* ========================================================================= */}
        <section id="about-skills" className="py-14 sm:py-20 border-b border-neutral-200 dark:border-neutral-800 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest uppercase text-[#ff4500]">03 // CAPABILITIES</span>
              <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight">
                Skills &amp; <span className="text-[#ff4500]">Stack</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Comprehensive end-to-end execution across brand discovery, product UX, and modern web application development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  className={`p-6 sm:p-7 rounded-[22px] border transition-all duration-300 hover:shadow-lg flex flex-col justify-between ${
                    isDarkMode
                      ? 'bg-[#111215] border-neutral-800/80 hover:border-neutral-700'
                      : 'bg-white border-neutral-200 hover:border-neutral-300 shadow-xs'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#ff4500]/10 text-[#ff4500] flex items-center justify-center">
                        <Icon className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                        {cat.tag}
                      </span>
                    </div>

                    <h3 className="font-sans text-lg font-bold text-neutral-900 dark:text-white tracking-tight">
                      {cat.title}
                    </h3>

                    <ul className="space-y-2.5 pt-1">
                      {cat.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-tight">
                          <Check className="w-3.5 h-3.5 text-[#ff4500] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 5: WORK EXPERIENCE TIMELINE                                       */}
        {/* ========================================================================= */}
        <section id="about-experience" className="py-14 sm:py-20 border-b border-neutral-200 dark:border-neutral-800 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest uppercase text-[#ff4500]">04 // TIMELINE</span>
              <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight">
                Work <span className="text-[#ff4500]">Experience</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
              A decade of leading creative teams, building brand equity, and scaling digital storefronts.
            </p>
          </div>

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={exp.id || idx}
                className={`p-6 sm:p-8 rounded-[22px] border transition-all duration-300 hover:border-[#ff4500]/50 ${
                  isDarkMode
                    ? 'bg-[#111215] border-neutral-800/80'
                    : 'bg-[#fafafa] border-neutral-200'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                  <div>
                    <span className="text-xs font-mono text-[#ff4500] uppercase tracking-wider block">
                      {exp.period}
                    </span>
                    <h3 className="font-sans text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight mt-1">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium self-start lg:self-center bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                    {exp.type}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed pt-4">
                  {exp.description}
                </p>

                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="pt-4 space-y-2">
                    <span className="text-xs font-mono uppercase text-neutral-400 tracking-wider">Key Milestones:</span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                      {exp.achievements.map((ach, achIdx) => (
                        <li key={achIdx} className="flex items-start gap-2">
                          <span className="text-[#ff4500] font-bold">›</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 6: 4-STEP COLLABORATION PROCESS                                   */}
        {/* ========================================================================= */}
        <section id="about-process" className="py-14 sm:py-20 border-b border-neutral-200 dark:border-neutral-800 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest uppercase text-[#ff4500]">05 // COLLABORATION</span>
              <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight">
                How We <span className="text-[#ff4500]">Work</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
              A transparent, phased delivery framework engineered to keep clients informed and projects on schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className={`p-6 sm:p-7 rounded-[22px] border relative flex flex-col justify-between ${
                  isDarkMode
                    ? 'bg-[#111215] border-neutral-800/80'
                    : 'bg-white border-neutral-200 shadow-xs'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold font-sans text-[#ff4500]/30 tracking-tight">
                      {step.step}
                    </span>
                    <span className="text-xs font-mono text-[#ff4500] font-semibold">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-bold text-neutral-900 dark:text-white tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 7: RECOGNITION & AWARDS                                           */}
        {/* ========================================================================= */}
        <section id="about-awards" className="py-14 sm:py-20 border-b border-neutral-200 dark:border-neutral-800 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest uppercase text-[#ff4500]">06 // HONORS</span>
              <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight">
                Selected <span className="text-[#ff4500]">Awards</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Global design recognitions honoring typographic excellence, brand identity, and interactive web architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AWARDS.map((award, idx) => (
              <div
                key={idx}
                className={`p-5 sm:p-6 rounded-[20px] border flex items-center justify-between gap-4 transition-all duration-200 hover:border-[#ff4500]/60 ${
                  isDarkMode
                    ? 'bg-[#111215] border-neutral-800/80'
                    : 'bg-white border-neutral-200 shadow-xs'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#ff4500]/10 text-[#ff4500] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-neutral-900 dark:text-white tracking-tight">
                      {award.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {award.organization} · <span className="text-[#ff4500] font-medium">{award.project}</span>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-neutral-400 dark:text-neutral-500 shrink-0">
                  {award.year}
                </span>
              </div>
            ))}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 8: BOTTOM CTA BANNER (HAVE AN AWESOME PROJECT IDEA?)               */}
        {/* ========================================================================= */}
        <section className="pt-14 sm:pt-20">
          <div className="relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#121316] via-[#1a1b20] to-[#0d0e11] text-white p-8 sm:p-14 lg:p-16 border border-neutral-800 shadow-2xl">
            {/* Subtle glow accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff4500]/15 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="text-xs font-mono tracking-widest uppercase text-[#ff4500]">
                NEXT STEPS // COLLABORATE
              </span>

              <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.08]">
                Have an awesome project in mind? <span className="text-[#ff4500]">Let’s build it.</span>
              </h2>

              <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
                Whether you need a full brand overhaul, high-converting e-commerce web platform, or a modern design system—let’s discuss your vision and make it a reality.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  type="button"
                  onClick={handleContactAction}
                  className="inline-flex items-center gap-2 bg-[#ff4500] hover:bg-[#e03d00] text-white px-7 py-3.5 rounded-full font-semibold text-sm shadow-xl transition-all hover:scale-102 cursor-pointer"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {onOpenServices && (
                  <button
                    type="button"
                    onClick={onOpenServices}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3.5 rounded-full font-medium text-sm transition-all cursor-pointer"
                  >
                    <span>Browse All Services</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}

                {onOpenWork && (
                  <button
                    type="button"
                    onClick={onOpenWork}
                    className="inline-flex items-center gap-2 bg-transparent hover:bg-white/5 border border-white/15 text-neutral-300 hover:text-white px-6 py-3.5 rounded-full font-medium text-sm transition-all cursor-pointer"
                  >
                    <span>View Portfolio</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Matching Subpage Footer */}
      <Footer
        onScrollToTop={() => {
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onNavigate={(section) => {
          onBack();
          setTimeout(() => {
            const el = document.getElementById(section);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }}
        onOpenMyWork={onOpenWork}
        onOpenMyServices={onOpenServices}
        variant={isDarkMode ? 'dark' : 'light'}
        bgClassName={isDarkMode ? 'bg-[#0a0a0c]' : 'bg-white'}
      />
    </div>
  );
};
