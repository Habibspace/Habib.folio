import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Download,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import { EXPERIENCES } from '../data/portfolioData';

interface ResumePageProps {
  onBack: () => void;
  onOpenWork?: () => void;
  onOpenServices?: () => void;
  onContactClick?: () => void;
  isDarkMode?: boolean;
}

export const ResumePage: React.FC<ResumePageProps> = ({
  onBack,
  onOpenWork,
  onOpenServices,
  onContactClick,
  isDarkMode = false,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleContactAction = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      window.dispatchEvent(
        new CustomEvent('app-navigate', {
          detail: { target: 'contact' },
        })
      );
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      id="resume-page-container"
      className={`fixed inset-0 z-40 overflow-y-auto overflow-x-hidden font-sans transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header (Consistent across all subpages) */}
      <UniversalHeader
        onBack={onBack}
        currentPage="resume"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-24">
        
        {/* ========================================================================= */}
        {/* SECTION 1: EDITORIAL HEADER (MATCHING MY WORKS, ABOUT US, SERVICES)       */}
        {/* ========================================================================= */}
        <section id="resume-hero-header" className="space-y-6 pb-10 sm:pb-14 border-b border-neutral-200 dark:border-neutral-800 mb-10 sm:mb-12">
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
                  { word: 'Resume', chars: ['R', 'e', 's', 'u', 'm', 'e'] },
                ].map((item, wordIdx) => (
                  <span
                    key={wordIdx}
                    className="inline-block whitespace-nowrap"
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

            {/* Right: Subtitle & Actions Flank with synchronized reveal-up */}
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
              className={`space-y-2 text-sm sm:text-base font-normal max-w-sm lg:pb-3 ${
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
                  className="flex items-center gap-3 pt-1 text-xs"
                >
                  <button
                    type="button"
                    onClick={handlePrint}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer border ${
                      isDarkMode
                        ? 'border-neutral-700 bg-neutral-900 text-neutral-200 hover:bg-neutral-800'
                        : 'border-neutral-300 bg-neutral-50 text-neutral-800 hover:bg-neutral-100'
                    }`}
                    title="Print or Save PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Print / Save PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleContactAction}
                    className="inline-flex items-center gap-1 font-medium text-neutral-900 dark:text-white hover:underline cursor-pointer"
                  >
                    <span>Hire Me</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: METRICS / STATS (CLIENTS, WORKS, CLIENT SATISFACTION)          */}
        {/* ========================================================================= */}
        <section id="resume-stats-section" className="mb-12 sm:mb-16 pb-10 sm:pb-12 border-b border-neutral-200 dark:border-neutral-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-1.5">
              <span className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-neutral-950 dark:text-white block leading-none">
                10+
              </span>
              <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-medium tracking-normal block">
                Years in Practice
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-neutral-950 dark:text-white block leading-none">
                85+
              </span>
              <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-medium tracking-normal block">
                Featured Works
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-neutral-950 dark:text-white block leading-none">
                50+
              </span>
              <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-medium tracking-normal block">
                Worldwide Clients
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-neutral-950 dark:text-white block leading-none">
                100%
              </span>
              <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-medium tracking-normal block">
                Client Satisfaction
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3: WORK EXPERIENCE TIMELINE (CLEAN MONOCHROME, NO ORANGE)         */}
        {/* ========================================================================= */}
        <div className="relative py-4 sm:py-8">
          
          {/* Vertical dashed timeline connector line for Desktop (center-aligned) */}
          <div className="hidden md:block absolute left-1/2 top-7 bottom-7 -translate-x-1/2 w-0 border-r-[1.5px] border-dashed border-neutral-300 dark:border-neutral-700 z-0 pointer-events-none" />
          
          {/* Vertical dashed timeline connector line for Mobile (left-aligned) */}
          <div className="md:hidden absolute left-5 top-7 bottom-7 w-0 border-r-[1.5px] border-dashed border-neutral-300 dark:border-neutral-700 z-0 pointer-events-none" />

          {/* Timeline Experience Items */}
          <div className="space-y-12 sm:space-y-16">
            {EXPERIENCES.map((exp) => {
              const isExpanded = expandedId === exp.id;
              const isHovered = hoveredId === exp.id;

              return (
                <div
                  key={exp.id}
                  id={`resume-node-${exp.id}`}
                  onMouseEnter={() => setHoveredId(exp.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative group transition-all duration-300"
                >
                  {/* Desktop 3-Column Timeline Layout */}
                  <div className="hidden md:grid md:grid-cols-[1fr_80px_1fr] items-start gap-8">
                    
                    {/* Left Column: Company, Period & Type */}
                    <div className={`text-right space-y-2 pt-1 transition-transform duration-300 ${isHovered ? '-translate-x-1' : ''}`}>
                      <div className="inline-flex items-center gap-2 justify-end">
                        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-[4px] border ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-600'
                        }`}>
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="font-display font-normal text-2xl text-neutral-950 dark:text-white tracking-tight group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                        {exp.company}
                      </h3>
                      <div className="text-[11px] font-sans text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                        {exp.type}
                      </div>
                    </div>

                    {/* Center Column: Professional Timeline Node (All Black/Neutral, No Orange) */}
                    <div className="flex flex-col items-center justify-center relative z-10 pt-1.5">
                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        aria-label={`Toggle details for ${exp.company}`}
                        className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 ${
                          isHovered ? 'scale-110' : 'scale-100'
                        }`}
                      >
                        {/* Outer Dashed Ring */}
                        <div className={`absolute inset-0 rounded-full border-[1.5px] border-dashed transition-colors ${
                          isDarkMode
                            ? 'border-neutral-600 bg-[#0a0a0c]'
                            : 'border-neutral-400 bg-white'
                        }`} />

                        {/* Inner Solid Circle Point (Solid Black / White Neutral) */}
                        <div 
                          className={`relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full shadow-xs transition-colors duration-300 ${
                            isDarkMode ? 'bg-neutral-200' : 'bg-neutral-900'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Right Column: Role Title, Description & Expandable Achievements */}
                    <div className={`space-y-4 pt-1 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-4">
                          <h4 className="font-display font-normal text-2xl text-neutral-950 dark:text-white tracking-tight">
                            {exp.role}
                          </h4>
                          <button
                            type="button"
                            onClick={() => toggleExpand(exp.id)}
                            className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors px-3 py-1 rounded-[5px] border shadow-xs ${
                              isDarkMode
                                ? 'bg-neutral-900 border-neutral-700 text-neutral-200 hover:bg-neutral-800'
                                : 'bg-white border-neutral-900 text-neutral-900 hover:bg-neutral-50'
                            }`}
                          >
                            <span>{isExpanded ? 'Less' : 'Details'}</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5 stroke-[2]" /> : <ChevronDown className="w-3.5 h-3.5 stroke-[2]" />}
                          </button>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed font-normal transition-colors">
                          {exp.description}
                        </p>
                      </div>

                      {/* Competencies chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-md border transition-colors ${
                              isDarkMode
                                ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                                : 'bg-neutral-100 border-neutral-200 text-neutral-700'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Expandable High-Impact Achievements Panel (All Black / Neutral Monochrome, No Orange) */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className={`p-4 sm:p-5 rounded-xl border space-y-3 shadow-sm mt-2 transition-colors ${
                              isDarkMode
                                ? 'bg-neutral-900/90 border-neutral-800 text-neutral-200'
                                : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                            }`}>
                              <span className="text-[10px] font-sans uppercase tracking-widest text-neutral-950 dark:text-white font-semibold block">
                                Key Contributions &amp; Outcomes
                              </span>
                              <div className="space-y-2.5">
                                {exp.achievements.map((ach, achIdx) => (
                                  <div key={achIdx} className="flex items-start gap-2.5 text-xs text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950 dark:text-neutral-200 shrink-0 mt-0.5" />
                                    <span>{ach}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>

                  {/* Mobile Timeline Layout (Left-Track Style) */}
                  <div className="md:hidden flex gap-4 items-start pl-1">
                    
                    {/* Left Node & Connector */}
                    <div className="flex flex-col items-center shrink-0 relative z-10 pt-1">
                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        className="relative w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                      >
                        {/* Dashed outer ring */}
                        <div className={`absolute inset-0 rounded-full border-[1.5px] border-dashed transition-colors ${
                          isDarkMode
                            ? 'border-neutral-600 bg-[#0a0a0c]'
                            : 'border-neutral-400 bg-white'
                        }`} />
                        
                        {/* Core solid center (Solid Black / White Neutral) */}
                        <div 
                          className={`w-5 h-5 rounded-full shadow-xs transition-colors ${
                            isDarkMode ? 'bg-neutral-200' : 'bg-neutral-900'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Right Content Block for Mobile */}
                    <div className="flex-1 space-y-3 pb-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-[4px] border ${
                            isDarkMode
                              ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                              : 'bg-neutral-50 border-neutral-200 text-neutral-600'
                          }`}>
                            {exp.period}
                          </span>
                        </div>
                        <h3 className="font-display font-normal text-xl text-neutral-950 dark:text-white">
                          {exp.company}
                        </h3>
                        <h4 className="text-neutral-700 dark:text-neutral-300 font-normal text-sm">
                          {exp.role}
                        </h4>
                      </div>

                      <p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed font-normal">
                        {exp.description}
                      </p>

                      {/* Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.skills.slice(0, 3).map((skill, idx) => (
                          <span
                            key={idx}
                            className={`text-[10px] px-2 py-0.5 rounded border ${
                              isDarkMode
                                ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                                : 'bg-neutral-100 border-neutral-200 text-neutral-700'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Expand Button */}
                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-[5px] border transition-colors cursor-pointer mt-1 shadow-xs ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-700 text-neutral-200 hover:bg-neutral-800'
                            : 'bg-white border-neutral-900 text-neutral-900 hover:bg-neutral-50'
                        }`}
                      >
                        <span>{isExpanded ? 'Less' : 'Details'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5 stroke-[2]" /> : <ChevronDown className="w-3.5 h-3.5 stroke-[2]" />}
                      </button>

                      {/* Mobile Accordion (All Black / Neutral Monochrome, No Orange) */}
                      {isExpanded && (
                        <div className={`p-3.5 rounded-xl border space-y-2 mt-2 transition-colors ${
                          isDarkMode
                            ? 'bg-neutral-900/90 border-neutral-800 text-neutral-200'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                        }`}>
                          <span className="text-[10px] font-sans uppercase tracking-widest text-neutral-950 dark:text-white font-semibold block">
                            Key Contributions &amp; Outcomes
                          </span>
                          {exp.achievements.map((ach, achIdx) => (
                            <div key={achIdx} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950 dark:text-neutral-200 shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </main>

      {/* Universal Page Footer */}
      <Footer
        onServicesClick={onOpenServices}
        onWorkClick={onOpenWork}
        onAboutClick={onBack}
        onContactClick={handleContactAction}
        isDarkMode={isDarkMode}
      />
    </div>
  );
};
