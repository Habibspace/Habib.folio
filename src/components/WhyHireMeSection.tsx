import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import designerCutout from '../assets/images/regenerated_image_1788091914063.png';

export const WhyHireMeSection: React.FC = () => {
  const scrollToContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="why-hire-me" 
      className="relative w-full bg-white dark:bg-[#dedfe5] -mt-6 sm:-mt-10 lg:-mt-12 z-20 transition-colors duration-500"
    >
      {/* Top Background Extension seamlessly continuing from Work Experience section */}
      <div className="absolute top-0 inset-x-0 h-32 sm:h-44 bg-white dark:bg-[#dedfe5] pointer-events-none -z-10 transition-colors duration-500" />

      {/* Main Rounded Card Section spanning full width */}
      <div className="relative w-full rounded-t-[20px] sm:rounded-t-[28px] lg:rounded-t-[32px] rounded-b-[20px] sm:rounded-b-[28px] lg:rounded-b-[32px] bg-[#f0f1f5] dark:bg-[#d6d8df] text-neutral-900 overflow-hidden shadow-[0_-10px_35px_rgba(0,0,0,0.06),0_20px_40px_rgba(0,0,0,0.18)] border-y border-neutral-300/70 dark:border-neutral-400/60 px-6 sm:px-12 lg:px-16 py-14 sm:py-18 lg:py-24 transition-colors duration-500">
        {/* Subtle decorative dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#d5d7e0_1px,transparent_1px)] dark:bg-[radial-gradient(#b8b9c4_1px,transparent_1px)] [background-size:20px_20px] opacity-60 pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
          
          {/* Left Column: Big Orange Circle with Cutout Photo breaking out of top & Hand-drawn Dash Marks */}
          <div className="lg:col-span-5 flex items-center justify-center relative pt-8 sm:pt-14">
            
            {/* Staging Frame with Pop-Out Portrait effect (Enlarged & Shifted upward) */}
            <div 
              id="why-hire-me-staging-frame"
              className="relative w-64 sm:w-80 md:w-96 lg:w-[410px] h-72 sm:h-92 md:h-[430px] lg:h-[460px] flex items-end justify-center -translate-y-4 sm:-translate-y-6 md:-translate-y-8"
            >
              {/* Playful Professional Watermelon-Seed / Sprinkle Accents hugging the top-right curve */}
              <div 
                id="why-hire-me-seed-accents"
                className="absolute top-2 sm:top-4 right-1 sm:right-3 md:right-4 z-20 pointer-events-none opacity-90 transition-transform duration-300"
              >
                <svg width="78" height="78" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <path 
                      id="seed-shape" 
                      d="M0 -9 C2.2 -5, 4.8 0, 4.8 4.8 C4.8 7.8, 2.6 9.8, 0 9.8 C-2.6 9.8, -4.8 7.8, -4.8 4.8 C-4.8 0, -2.2 -5, 0 -9 Z" 
                      fill="#18181b" 
                    />
                  </defs>
                  <g transform="translate(26, 18) rotate(-28) scale(0.95)">
                    <use href="#seed-shape" />
                  </g>
                  <g transform="translate(56, 16) rotate(12) scale(1.1)">
                    <use href="#seed-shape" />
                  </g>
                  <g transform="translate(80, 36) rotate(42) scale(0.9)">
                    <use href="#seed-shape" />
                  </g>
                  <g transform="translate(42, 40) rotate(-8) scale(0.85)">
                    <use href="#seed-shape" />
                  </g>
                  <g transform="translate(70, 60) rotate(32) scale(1.05)">
                    <use href="#seed-shape" />
                  </g>
                  <g transform="translate(22, 54) rotate(-38) scale(0.75)">
                    <use href="#seed-shape" />
                  </g>
                  <g transform="translate(48, 72) rotate(15) scale(0.8)">
                    <use href="#seed-shape" />
                  </g>
                </svg>
              </div>
              
              {/* 1. Behind: Solid Orange Circle */}
              <div 
                id="why-hire-me-orange-circle"
                className="absolute bottom-0 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[410px] lg:h-[410px] rounded-full bg-[#ff4500] z-0 shadow-md"
                aria-hidden="true"
              />

              {/* 2. In Front: Portrait Masking Wrapper (Pops out of the top, cleanly rounded to the circle at the bottom) */}
              <div className="absolute bottom-0 w-64 sm:w-80 md:w-96 lg:w-[410px] h-72 sm:h-92 md:h-[430px] lg:h-[460px] rounded-b-full overflow-hidden flex items-end justify-center z-10 pointer-events-none">
                <img
                  id="why-hire-me-portrait-image"
                  src={designerCutout}
                  alt="Habib — Creative Director"
                  referrerPolicy="no-referrer"
                  className="w-[90%] sm:w-[94%] md:w-[96%] max-h-[120%] sm:max-h-[125%] md:max-h-[130%] object-contain object-bottom filter contrast-[1.03] brightness-100 select-none transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* 3. Sleek Grounding Shadow Line under the circle */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 sm:w-64 md:w-80 h-3.5 bg-neutral-950/10 rounded-full blur-sm -z-10" />
            </div>
          </div>

          {/* Right Column: Clean, uncluttered typography, 2 stats, and Hire Me pill button */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Title */}
            <h2 className="font-display font-normal text-3xl sm:text-4xl md:text-5xl text-neutral-950 tracking-tight leading-[1.15]">
              Why You <span className="text-[#ff4500]">Hire Me</span> for <br className="hidden sm:block" />
              Your Next Projects?
            </h2>

            {/* Concise, clean copy */}
            <p className="text-neutral-700 text-sm sm:text-base font-normal leading-relaxed max-w-lg">
              Specialized in turning complex design challenges into market-defining digital experiences, high-converting interfaces, and memorable brand identities built to scale.
            </p>

            {/* 2 Clean Stats */}
            <div className="flex items-center gap-12 sm:gap-16 pt-2">
              <div className="space-y-1">
                <span className="font-display font-bold text-3xl sm:text-4xl text-neutral-950 block tracking-tight">
                  600+
                </span>
                <span className="text-xs sm:text-sm text-neutral-600 font-medium block">
                  Project Completed
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-display font-bold text-3xl sm:text-4xl text-neutral-950 block tracking-tight">
                  50+
                </span>
                <span className="text-xs sm:text-sm text-neutral-600 font-medium block">
                  Industry Covered
                </span>
              </div>
            </div>

            {/* Clean Rounded Pill "Hire Me" Button */}
            <div className="pt-2">
              <button
                id="why-hire-me-btn"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-[#ff4500] text-[#ff4500] font-semibold text-sm sm:text-base hover:bg-[#ff4500] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-orange-500/20 cursor-pointer active:scale-95"
              >
                Hire Me
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};


