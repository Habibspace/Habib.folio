import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { motion } from 'motion/react';
import heroCutout from '../assets/images/habib_male_cutout_transparent.png';

interface HeroSectionProps {
  onExploreClick?: () => void;
  onContactClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  onExploreClick, 
  onContactClick 
}) => {
  const handlePortfolioClick = () => {
    if (onExploreClick) {
      onExploreClick();
    } else {
      const portfolioEl = document.getElementById('portfolio');
      if (portfolioEl) {
        portfolioEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleHireMeClick = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section 
      id="hero" 
      className="relative w-full bg-white dark:bg-[#dedfe5] text-neutral-950 pt-20 sm:pt-24 lg:pt-26 pb-0 px-4 sm:px-6 lg:px-8 overflow-hidden select-none transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* 1. Top Speech Bubble "Hello!" with Spark */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative inline-block mb-2 sm:mb-3 z-0"
        >
          {/* Hand-drawn 3-line spark above speech bubble matching reference image */}
          <div className="absolute -top-4 sm:-top-5 -right-4 sm:-right-5 text-[#ff4500] pointer-events-none select-none">
            <svg
              viewBox="0 0 56 46"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-5 sm:w-7 sm:h-6 text-[#ff4500] overflow-visible"
            >
              {/* Left hand-drawn stroke */}
              <path
                d="M9 9C6.8 16 6.8 23 9 29"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Middle hand-drawn stroke */}
              <path
                d="M17 33C20.5 21 26 11 34 3"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Right hand-drawn stroke */}
              <path
                d="M23 39C32.5 37 43 34 51 28"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="px-4 py-1 sm:px-5 sm:py-1.5 rounded-full border border-neutral-800 bg-white text-neutral-900 font-medium text-xs sm:text-sm tracking-wide shadow-xs">
            Hello!
          </div>
        </motion.div>

        {/* 2. Main Large Headline (Shifted up so both lines are clear, with only middle lower letters subtly behind head) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative z-0 space-y-0 sm:space-y-0.5 -mb-6 sm:-mb-8 md:-mb-10 lg:-mb-12 max-w-5xl px-2"
        >
          <h1 className="font-display font-normal text-3xl sm:text-5xl md:text-6xl lg:text-[76px] xl:text-[84px] text-neutral-950 tracking-tight leading-[1.08]">
            I’m <span className="text-[#ff4500]">Habib,</span>
          </h1>
          <h2 className="font-display font-normal text-3xl sm:text-5xl md:text-6xl lg:text-[76px] xl:text-[84px] text-neutral-950 tracking-tighter lg:tracking-[-0.045em] xl:tracking-[-0.055em] leading-[1.08]">
            Designer & Developer
          </h2>
        </motion.div>

        {/* 3. Hero Visual Arena: Left Testimonial + Center Person & Arch + Right Metrics */}
        <div className="relative w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 lg:gap-4 z-10">
          
          {/* Left Flank on Desktop (Quote & 450+ Client Served) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex w-1/4 flex-col items-start text-left space-y-6 relative z-20 pb-32 xl:pb-36"
          >
            {/* Quote block */}
            <div className="space-y-1 max-w-xs">
              <span className="font-serif font-bold text-4xl sm:text-5xl text-neutral-900 leading-none block select-none">
                “
              </span>
              <p className="text-xs sm:text-sm text-neutral-700 font-normal leading-relaxed">
                Habib’s exceptional product design ensured our website’s success. Highly recommended!
              </p>
            </div>

            {/* 450+ Client Served */}
            <div className="space-y-0.5 pt-1">
              <div className="font-display font-bold text-3xl sm:text-4xl text-neutral-950 tracking-tight">
                450+
              </div>
              <div className="text-xs sm:text-sm text-neutral-600 font-medium">
                Client Served
              </div>
            </div>
          </motion.div>

          {/* Center Graphic: Attached directly to bottom beneath section */}
          <div className="relative w-full max-w-[320px] sm:max-w-[390px] md:max-w-[440px] flex flex-col items-center justify-end self-center lg:self-end z-10 shrink-0">
            
            {/* Staging Frame with locked aspect-ratio/height */}
            <div className="relative w-[280px] sm:w-[360px] md:w-[420px] h-[310px] sm:h-[390px] md:h-[450px] flex items-end justify-center overflow-visible">
              
              {/* 1. SEPARATE ELEMENT: Orange Half-Circle Arch Background */}
              {/* (Can be styled, resized, repositioned, or removed independently) */}
              <div 
                id="hero-orange-arch-bg" 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[310px] sm:w-[410px] md:w-[480px] lg:w-[510px] h-[175px] sm:h-[230px] md:h-[275px] lg:h-[295px] rounded-t-full bg-[#ff4500] shadow-2xl z-0 pointer-events-auto"
                aria-hidden="true"
              />

              {/* 2. SEPARATE ELEMENT: Person Cutout Portrait Image */}
              {/* (Can be swapped with any image URL or removed independently without affecting the arch) */}
              <div id="hero-person-cutout-container" className="relative z-10 flex items-end justify-center">
                <img 
                  id="hero-person-cutout-image"
                  src={heroCutout} 
                  alt="Habib - Senior Product Designer"
                  className="relative w-[270px] sm:w-[340px] md:w-[390px] max-h-[350px] sm:max-h-[430px] md:max-h-[490px] object-contain object-bottom select-none pointer-events-none filter contrast-[1.02] drop-shadow-sm"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* 4. Hand-drawn Curved Arrow pointing to the Portfolio button */}
              <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 -left-6 sm:-left-10 z-20 hidden sm:block text-neutral-900 pointer-events-none">
                <svg width="68" height="52" viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 48 C 15 18, 38 22, 66 36" />
                  <path d="M55 30 L 68 37 L 59 46" />
                </svg>
              </div>

              {/* 5. Floating Action Pill Bar: Portfolio ↗ | Hire Me (Pushed upward) */}
              <div 
                id="hero-floating-pill-bar"
                className="absolute bottom-10 sm:bottom-14 md:bottom-18 z-30 flex items-center justify-center p-1 sm:p-1.5 rounded-full bg-white dark:bg-neutral-900 shadow-[0_12px_35px_rgba(0,0,0,0.18)] border border-neutral-200/90 dark:border-neutral-700 whitespace-nowrap transition-colors duration-300"
              >
                <button
                  id="hero-portfolio-btn"
                  onClick={handlePortfolioClick}
                  type="button"
                  className="group px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-orange-500/30 transition-all duration-200 flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>Portfolio</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  id="hero-hireme-btn"
                  onClick={handleHireMeClick}
                  type="button"
                  className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white dark:bg-neutral-900 hover:bg-neutral-950 dark:hover:bg-white text-neutral-950 dark:text-white hover:text-white dark:hover:text-neutral-950 font-bold text-xs sm:text-sm tracking-wide border-[1.5px] border-neutral-950 dark:border-white transition-all duration-200 cursor-pointer active:scale-95 ml-1.5"
                >
                  <span>Hire Me</span>
                </button>
              </div>

            </div>

          </div>

          {/* Right Flank on Desktop (5 Stars + 10 Years Experts + Underline) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex w-1/4 flex-col items-end text-right space-y-3 relative z-20 pb-32 xl:pb-36"
          >
            {/* 5 Solid Orange Stars */}
            <div className="flex items-center gap-1 text-[#ff4500]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#ff4500] stroke-none" />
              ))}
            </div>

            {/* 10 Years Experts */}
            <div className="space-y-0.5">
              <div className="font-display font-bold text-3xl sm:text-4xl text-neutral-950 tracking-tight">
                10 Years
              </div>
              <div className="font-display font-bold text-xl sm:text-2xl text-neutral-800 tracking-tight">
                Experts
              </div>
            </div>

            {/* Dark Underline Bar */}
            <div className="w-28 sm:w-36 h-1 bg-neutral-900 rounded-full" />
          </motion.div>

          {/* Compact Unified Metrics Row for Mobile / Tablet Viewports (< lg) to prevent vertical elongation */}
          <div className="flex lg:hidden w-full max-w-md items-center justify-between gap-4 pt-3 pb-5 px-4 bg-white/90 rounded-2xl border border-neutral-300 shadow-xs mt-1">
            {/* Left Stat */}
            <div className="text-left space-y-0.5">
              <div className="font-display font-bold text-2xl text-neutral-950">
                450+
              </div>
              <div className="text-[11px] text-neutral-600 font-medium">
                Client Served
              </div>
            </div>

            {/* Center Divider */}
            <div className="w-px h-8 bg-neutral-300" />

            {/* Right Stat */}
            <div className="text-right space-y-0.5">
              <div className="flex items-center justify-end gap-0.5 text-[#ff4500] mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#ff4500] stroke-none" />
                ))}
              </div>
              <div className="font-display font-bold text-lg text-neutral-950">
                10 Yrs Experts
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
