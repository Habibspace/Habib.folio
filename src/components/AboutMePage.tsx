import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import { STATS, EXPERIENCES } from '../data/portfolioData';
import heroCutout from '../assets/images/habib_male_cutout_transparent.png';

interface AboutMePageProps {
  onBack: () => void;
  onOpenWork?: () => void;
  onOpenServices?: () => void;
  onContactClick?: () => void;
  isDarkMode?: boolean;
}

const CORE_PILLARS = [
  {
    num: '01',
    title: 'Clarity & Purpose',
    desc: 'Intuitive structural hierarchy and effortless utility before decorative layers.',
  },
  {
    num: '02',
    title: 'Typographic Balance',
    desc: 'Mathematical baseline grids and deliberate whitespace that guide the eye.',
  },
  {
    num: '03',
    title: 'Production Craft',
    desc: 'Engineered directly with production code for zero-latency performance.',
  },
];

export const AboutMePage: React.FC<AboutMePageProps> = ({
  onBack,
  onOpenWork,
  onOpenServices,
  onContactClick,
  isDarkMode = false,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [expandedMilestones, setExpandedMilestones] = useState<Record<string, boolean>>({});

  const toggleMilestone = (id: string) => {
    setExpandedMilestones((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Scroll to top on mount
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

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

  // Only take top 3 notable experiences to keep the page light and focused
  const curatedExperiences = EXPERIENCES.slice(0, 3);

  return (
    <div
      ref={scrollContainerRef}
      id="about-me-page-container"
      className={`fixed inset-0 z-40 overflow-y-auto overflow-x-hidden transition-colors duration-300 font-sans ${
        isDarkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header */}
      <UniversalHeader
        onBack={onBack}
        currentPage="about"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Main Page Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-24">
        
        {/* ========================================================================= */}
        {/* SECTION 1: SIGNATURE EDITORIAL HEADER (Consistent with other subpages)     */}
        {/* ========================================================================= */}
        <section id="about-hero-header" className="space-y-6 pb-10 sm:pb-14 border-b border-neutral-200 dark:border-neutral-800 mb-12 sm:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-4">
            
            {/* Left: Giant Display Heading */}
            <div className="space-y-3 pb-1">
              <motion.h1 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.35 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.032,
                      delayChildren: 0.04,
                    },
                  },
                }}
                className={`font-sans text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-normal tracking-[-0.04em] leading-[0.95] select-none ${
                  isDarkMode ? 'text-white' : 'text-[#050505]'
                }`}
              >
                {[
                  { word: 'About', chars: ['A', 'b', 'o', 'u', 't'] },
                  { word: 'Us', chars: ['U', 's'] },
                ].map((item, wordIdx) => (
                  <span
                    key={wordIdx}
                    className={`inline-block whitespace-nowrap ${wordIdx === 0 ? 'mr-[0.26em]' : ''}`}
                  >
                    {item.chars.map((char, charIdx) => (
                      <span key={charIdx} className="inline-block overflow-hidden pb-2 -mb-2 align-top">
                        <motion.span
                          className="inline-block"
                          variants={{
                            hidden: {
                              y: '108%',
                              opacity: 0,
                              transition: {
                                duration: 0.15,
                              },
                            },
                            visible: {
                              y: ['108%', '-2.8%', '0%'],
                              opacity: [0, 0.95, 1],
                              transition: {
                                duration: 0.82,
                                times: [0, 0.70, 1],
                                ease: ['easeOut', 'easeInOut'],
                              },
                            },
                          }}
                        >
                          {char}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                ))}
              </motion.h1>
            </div>

            {/* Right: Subtitle & Location Flank */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.35 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.09,
                    delayChildren: 0.12,
                  },
                },
              }}
              className={`space-y-1.5 text-sm sm:text-base font-normal max-w-sm lg:pb-3 ${
                isDarkMode ? 'text-neutral-300' : 'text-[#18181b]'
              }`}
            >
              <div className="overflow-hidden pb-1 -mb-1">
                <motion.div
                  variants={{
                    hidden: {
                      y: '115%',
                      opacity: 0,
                      transition: { duration: 0.15 },
                    },
                    visible: {
                      y: ['115%', '-2.8%', '0%'],
                      opacity: [0, 0.95, 1],
                      transition: {
                        duration: 0.82,
                        times: [0, 0.70, 1],
                        ease: ['easeOut', 'easeInOut'],
                      },
                    },
                  }}
                  className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-400 dark:text-neutral-500 pb-0.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-neutral-700 dark:text-neutral-300" />
                  <span>Kathmandu, Nepal · Global Remote</span>
                </motion.div>
              </div>

              <div className="overflow-hidden pb-1 -mb-1">
                <motion.p
                  variants={{
                    hidden: {
                      y: '115%',
                      opacity: 0,
                      transition: { duration: 0.15 },
                    },
                    visible: {
                      y: ['115%', '-2.8%', '0%'],
                      opacity: [0, 0.95, 1],
                      transition: {
                        duration: 0.82,
                        times: [0, 0.70, 1],
                        ease: ['easeOut', 'easeInOut'],
                      },
                    },
                  }}
                  className="leading-snug"
                >
                  Where ideas turn into identities,
                </motion.p>
              </div>

              <div className="overflow-hidden pb-1 -mb-1">
                <motion.p
                  variants={{
                    hidden: {
                      y: '115%',
                      opacity: 0,
                      transition: { duration: 0.15 },
                    },
                    visible: {
                      y: ['115%', '-2.8%', '0%'],
                      opacity: [0, 0.95, 1],
                      transition: {
                        duration: 0.82,
                        times: [0, 0.70, 1],
                        ease: ['easeOut', 'easeInOut'],
                      },
                    },
                  }}
                  className="leading-snug text-neutral-500 dark:text-neutral-400"
                >
                  crafting digital experiences that resonate.
                </motion.p>
              </div>
            </motion.div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 2: BIOGRAPHY & ARCHITECTURAL PORTRAIT                             */}
        {/* ========================================================================= */}
        <section id="about-biography" className="pb-14 sm:pb-18 border-b border-neutral-200 dark:border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left: Authentic Studio Portrait using Hero Cutout Image */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-[#f4f4f5] dark:bg-[#141518] flex items-end justify-center pt-4">
                <img
                  src={heroCutout}
                  alt="Habib - Product Designer & Frontend Engineer"
                  className="w-full h-full object-contain object-bottom select-none transition-transform duration-500 hover:scale-[1.02] filter contrast-[1.02]"
                />
              </div>
            </div>

            {/* Right: Editorial Narrative Story */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 pt-1 lg:pt-2">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block font-medium">
                Designer &amp; Software Engineer
              </span>

              <h2 className="font-sans font-normal text-xl sm:text-2xl lg:text-[28px] tracking-tight leading-[1.3] text-neutral-900 dark:text-white">
                Crafting clean brand identities &amp; digital experiences.
              </h2>

              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-normal leading-relaxed max-w-xl">
                Partnering with founders to build intuitive products and visual systems with clarity, mathematical balance, and engineering precision.
              </p>

              {/* Quiet Numeric Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-neutral-200 dark:border-neutral-800 my-4">
                {STATS.map((stat, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <span className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white block">
                      {stat.value}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 font-normal">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleContactAction}
                  className="inline-flex items-center gap-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 px-6 py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {onOpenWork && (
                  <button
                    type="button"
                    onClick={onOpenWork}
                    className="inline-flex items-center gap-2 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-white text-neutral-800 dark:text-neutral-200 px-6 py-2.5 rounded-lg font-medium text-sm transition-colors cursor-pointer"
                  >
                    <span>View Works</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 3: DESIGN PHILOSOPHY (CONCISE 3 PILLARS)                          */}
        {/* ========================================================================= */}
        <section id="about-philosophy" className="py-12 sm:py-16 border-b border-neutral-200 dark:border-neutral-800 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-medium">
                Foundations
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-neutral-900 dark:text-white">
                Design Philosophy
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Core principles guiding every identity and digital experience we craft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-1">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="p-5 sm:p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/30 dark:bg-[#0c0d10] space-y-2.5"
              >
                <span className="text-xs font-mono font-medium text-neutral-400 dark:text-neutral-500 tracking-wider">
                  {pillar.num}
                </span>
                <h3 className="font-sans text-base font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 4: SELECT EXPERIENCE HIGHLIGHTS (CLEAN & MINIMAL)                 */}
        {/* ========================================================================= */}
        <section id="about-experience" className="py-12 sm:py-16 border-b border-neutral-200 dark:border-neutral-800 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-medium">
                History
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-neutral-900 dark:text-white">
                Selected Milestones
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Track record leading design systems and engineering digital platforms.
            </p>
          </div>

          <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
            {curatedExperiences.map((exp, idx) => {
              const id = exp.id || `exp-${idx}`;
              const isExpanded = !!expandedMilestones[id];

              return (
                <div
                  key={id}
                  className="py-4 sm:py-5 group transition-colors px-3 -mx-3 rounded-xl hover:bg-neutral-50/60 dark:hover:bg-neutral-900/40"
                >
                  <button
                    type="button"
                    onClick={() => toggleMilestone(id)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 flex-1 min-w-0">
                      <h3 className="font-sans text-base sm:text-lg font-medium text-neutral-900 dark:text-white tracking-tight group-hover:text-neutral-950 dark:group-hover:text-white">
                        {exp.role}
                      </h3>
                      <span className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 truncate">
                        — {exp.company}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 tracking-wider hidden sm:inline-block">
                        {exp.period}
                      </span>
                      <div className="w-6 h-6 flex items-center justify-center">
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded
                            ? 'rotate-180 text-neutral-900 dark:text-white'
                            : 'text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-300'
                        }`} />
                      </div>
                    </div>
                  </button>

                  {/* Smoothly Revealed Content Paragraph */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed max-w-3xl space-y-2">
                          <p className="sm:hidden text-xs font-mono text-neutral-400 dark:text-neutral-500">
                            {exp.period}
                          </p>
                          <p>{exp.description}</p>
                          {exp.location && (
                            <p className="text-xs text-neutral-400 dark:text-neutral-500 font-mono pt-0.5">
                              Location: {exp.location}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* SECTION 5: MINIMAL CLOSING INVITATION                                     */}
        {/* ========================================================================= */}
        <section className="pt-12 sm:pt-16">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#0c0d10] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="space-y-1 text-center sm:text-left">
              <h2 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                Have a project in mind?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-normal">
                Let’s talk through your product goals, branding requirements, and timeline.
              </p>
            </div>

            <button
              type="button"
              onClick={handleContactAction}
              className="px-5 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            >
              Start a Conversation
            </button>
          </div>
        </section>

      </main>

      {/* Subpage Footer */}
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
        onOpenContact={handleContactAction}
        variant={isDarkMode ? 'dark' : 'light'}
        theme={isDarkMode ? 'dark' : 'light'}
        bgClassName={isDarkMode ? 'bg-[#0a0a0c]' : 'bg-white'}
      />
    </div>
  );
};
