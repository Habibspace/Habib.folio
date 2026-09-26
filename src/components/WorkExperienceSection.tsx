import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp
} from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const WorkExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="relative w-full bg-white dark:bg-[#dedfe5] py-24 sm:py-32 border-t border-neutral-200/60 dark:border-neutral-300/80 overflow-hidden text-neutral-900 transition-colors duration-500">
      {/* Subtle ambient lighting */}
      <div className="absolute left-1/2 -top-24 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-orange-500/5 via-orange-500/2 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10 space-y-16 sm:space-y-24">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-display font-normal text-4xl sm:text-5xl md:text-6xl text-neutral-950 tracking-tight leading-tight">
            My Work <span className="text-[#ff4500]">Experience</span>
          </h2>
        </div>

        {/* Creative Timeline Layout */}
        <div className="relative">
          
          {/* Vertical dashed timeline connector line for Desktop (center-aligned) */}
          <div className="hidden md:block absolute left-1/2 top-7 bottom-7 -translate-x-1/2 w-0 border-r-[1.5px] border-dashed border-neutral-400/90 dark:border-neutral-500 z-0 pointer-events-none" />
          
          {/* Vertical dashed timeline connector line for Mobile (left-aligned) */}
          <div className="md:hidden absolute left-5 top-7 bottom-7 w-0 border-r-[1.5px] border-dashed border-neutral-400/90 dark:border-neutral-500 z-0 pointer-events-none" />

          {/* Timeline Experience Items */}
          <div className="space-y-12 sm:space-y-16">
            {EXPERIENCES.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              const isHovered = hoveredId === exp.id;
              const isPrimary = index % 2 === 0;

              return (
                <div
                  key={exp.id}
                  id={`experience-node-${exp.id}`}
                  onMouseEnter={() => setHoveredId(exp.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative group transition-all duration-300"
                >
                  {/* Desktop 3-Column Timeline Layout */}
                  <div className="hidden md:grid md:grid-cols-[1fr_80px_1fr] items-start gap-8">
                    
                    {/* Left Column: Company, Period & Type */}
                    <div className={`text-right space-y-2 pt-1 transition-transform duration-300 ${isHovered ? '-translate-x-1' : ''}`}>
                      <div className="inline-flex items-center gap-2 justify-end">
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-neutral-50 dark:bg-white/70 border border-neutral-200 dark:border-neutral-300 text-neutral-600 dark:text-neutral-800 tracking-normal transition-colors">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="font-display font-normal text-2xl text-neutral-950 tracking-tight group-hover:text-[#ff4500] transition-colors">
                        {exp.company}
                      </h3>
                      <div className="text-[11px] font-sans text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                        {exp.type}
                      </div>
                    </div>

                    {/* Center Column: Professional Timeline Node (Outer dashed circle + Solid Core) */}
                    <div className="flex flex-col items-center justify-center relative z-10 pt-1.5">
                      <button
                        onClick={() => toggleExpand(exp.id)}
                        aria-label={`Toggle details for ${exp.company}`}
                        className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 ${
                          isHovered ? 'scale-110' : 'scale-100'
                        }`}
                      >
                        {/* Outer Dashed Ring (Stationary, Clean & Professional) */}
                        <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-neutral-400 dark:border-neutral-500 bg-white dark:bg-[#dedfe5] transition-colors" />

                        {/* Inner Solid Circle Point (Alternating Orange & Dark Charcoal) */}
                        <div 
                          className={`relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full shadow-xs transition-colors duration-300 ${
                            isPrimary
                              ? 'bg-[#ff4500]'
                              : 'bg-[#38393f]'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Right Column: Role Title, Description & Expandable Achievements */}
                    <div className={`space-y-4 pt-1 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-4">
                          <h4 className="font-display font-normal text-2xl text-neutral-950 tracking-tight">
                            {exp.role}
                          </h4>
                          <button
                            onClick={() => toggleExpand(exp.id)}
                            className="inline-flex items-center gap-1.5 text-xs text-neutral-900 bg-white dark:bg-white/80 hover:bg-neutral-50 dark:hover:bg-white font-medium cursor-pointer transition-colors px-3 py-1 rounded-[5px] border border-neutral-900 shadow-xs"
                          >
                            <span>{isExpanded ? 'Less' : 'Details'}</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5 stroke-[2] text-neutral-900" /> : <ChevronDown className="w-3.5 h-3.5 stroke-[2] text-neutral-900" />}
                          </button>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-700 text-sm leading-relaxed font-normal transition-colors">
                          {exp.description}
                        </p>
                      </div>

                      {/* Competencies chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-white/60 border border-neutral-200 dark:border-neutral-300 text-neutral-700 dark:text-neutral-800 group-hover:border-neutral-300 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Expandable High-Impact Achievements Panel */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/80 border border-neutral-200 dark:border-neutral-300 space-y-2.5 shadow-sm mt-2 transition-colors">
                              <span className="text-[10px] font-sans uppercase tracking-widest text-[#ff4500] font-semibold block">
                                Key Contributions & Outcomes
                              </span>
                              <div className="space-y-2">
                                {exp.achievements.map((ach, achIdx) => (
                                  <div key={achIdx} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-800 font-normal leading-relaxed">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4500] shrink-0 mt-0.5" />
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
                        onClick={() => toggleExpand(exp.id)}
                        className="relative w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                      >
                        {/* Dashed outer ring */}
                        <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-neutral-400 dark:border-neutral-500 bg-white dark:bg-[#dedfe5] transition-colors" />
                        
                        {/* Core solid center */}
                        <div 
                          className={`w-5 h-5 rounded-full shadow-xs transition-colors ${
                            isPrimary
                              ? 'bg-[#ff4500]'
                              : 'bg-[#38393f]'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Right Content Block for Mobile */}
                    <div className="flex-1 space-y-3 pb-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-[4px] bg-neutral-50 dark:bg-white/70 border border-neutral-200 dark:border-neutral-300 text-neutral-600 dark:text-neutral-800">
                            {exp.period}
                          </span>
                        </div>
                        <h3 className="font-display font-normal text-xl text-neutral-950">
                          {exp.company}
                        </h3>
                        <h4 className="text-neutral-800 font-normal text-sm">
                          {exp.role}
                        </h4>
                      </div>

                      <p className="text-neutral-600 dark:text-neutral-700 text-xs leading-relaxed font-normal">
                        {exp.description}
                      </p>

                      {/* Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.skills.slice(0, 3).map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/60 border border-neutral-200 dark:border-neutral-300 text-neutral-700 dark:text-neutral-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Expand Button */}
                      <button
                        onClick={() => toggleExpand(exp.id)}
                        className="inline-flex items-center gap-1.5 text-xs text-neutral-900 bg-white dark:bg-white/80 hover:bg-neutral-50 dark:hover:bg-white font-medium px-2.5 py-1 rounded-[5px] border border-neutral-900 transition-colors cursor-pointer mt-1 shadow-xs"
                      >
                        <span>{isExpanded ? 'Less' : 'Details'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5 stroke-[2] text-neutral-900" /> : <ChevronDown className="w-3.5 h-3.5 stroke-[2] text-neutral-900" />}
                      </button>

                      {/* Mobile Accordion */}
                      {isExpanded && (
                        <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-white/80 border border-neutral-200 dark:border-neutral-300 space-y-2 mt-2 transition-colors">
                          {exp.achievements.map((ach, achIdx) => (
                            <div key={achIdx} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-800">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4500] shrink-0 mt-0.5" />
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

      </div>
    </section>
  );
};

