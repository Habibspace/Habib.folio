import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(1000);

  // Measure container for accurate centering of the active card
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  // Card dimensions for smooth sliding calculation
  const isMobile = containerWidth < 640;
  const isTablet = containerWidth >= 640 && containerWidth < 1024;
  const cardWidth = isMobile ? Math.min(containerWidth - 48, 340) : isTablet ? 460 : 540;
  const cardGap = isMobile ? 16 : 24;

  // Center the active card in the middle of the container
  const offsetX = (containerWidth / 2) - (cardWidth / 2) - (currentIndex * (cardWidth + cardGap));

  return (
    <section 
      id="testimonials" 
      className="relative w-full bg-[#050505] py-16 sm:py-24 overflow-hidden"
    >
      {/* Outer Charcoal Rounded Stage Container */}
      <div className="max-w-6xl mx-auto rounded-[18px] sm:rounded-[24px] lg:rounded-[28px] bg-[#232428] text-white py-12 sm:py-16 relative overflow-hidden border border-neutral-800 shadow-2xl">
        
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-orange-500/5 blur-[120px] pointer-events-none" />

        <div className="space-y-10 sm:space-y-14 relative z-10 text-center">
          
          {/* Centered Header with Creative Cheer Accent */}
          <div className="relative inline-block mx-auto px-6 space-y-3">
            <h2 className="font-display font-normal text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.2]">
              Testimonials{' '}
              <span className="relative inline-block">
                that
                {/* Hand-drawn cheer lines matching reference image */}
                <span className="absolute -top-2.5 sm:-top-3.5 md:-top-4.5 -right-3 sm:-right-4.5 md:-right-5.5 pointer-events-none select-none">
                  <svg
                    viewBox="0 0 56 46"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-6 sm:w-9 sm:h-8 md:w-11 md:h-9 text-white overflow-visible"
                  >
                    {/* Left hand-drawn stroke */}
                    <path
                      d="M9 9C6.8 16 6.8 23 9 29"
                      stroke="currentColor"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                    {/* Middle hand-drawn stroke */}
                    <path
                      d="M17 33C20.5 21 26 11 34 3"
                      stroke="currentColor"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                    {/* Right hand-drawn stroke */}
                    <path
                      d="M23 39C32.5 37 43 34 51 28"
                      stroke="currentColor"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
              <br />
              Speak to <span className="text-[#ff4500]">My Results</span>
            </h2>

            {/* Subtitle */}
            <p className="text-neutral-400 text-xs sm:text-sm font-normal max-w-lg mx-auto leading-relaxed pt-1">
              Real experiences and client feedback from visionary founders, design directors, and product leaders who scaled their products with our bespoke designs.
            </p>
          </div>

          {/* Long Horizontal Carousel Slider Track */}
          <div ref={containerRef} className="relative w-full overflow-hidden py-6 select-none">
            <motion.div
              className="flex items-center"
              style={{ gap: `${cardGap}px` }}
              animate={{ x: offsetX }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 25,
                mass: 0.85,
              }}
            >
              {TESTIMONIALS.map((testimonial, idx) => {
                const isActive = idx === currentIndex;

                return (
                  <motion.div
                    key={testimonial.id}
                    onClick={() => setCurrentIndex(idx)}
                    style={{ width: `${cardWidth}px`, flexShrink: 0 }}
                    animate={{
                      scale: isActive ? 1 : 0.86,
                      opacity: isActive ? 1 : 0.35,
                      y: isActive ? 0 : 0,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 220,
                      damping: 25,
                    }}
                    className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-[18px] sm:rounded-[20px] bg-[#2d2e34] border text-left cursor-pointer transition-colors duration-300 ${
                      isActive 
                        ? 'border-neutral-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20' 
                        : 'border-neutral-850 hover:opacity-60 z-10'
                    }`}
                  >
                    {/* Top Content: Star Rating + Testimonial Body */}
                    <div className="space-y-4">
                      {/* Rating Stars + Score */}
                      <div className="flex items-center gap-1.5 text-[#ff4500]">
                        {[1, 2, 3, 4, 5].map((starIndex) => {
                          const rating = testimonial.rating || 5;
                          if (rating >= starIndex) {
                            return <Star key={starIndex} className="w-4 h-4 fill-current text-[#ff4500]" />;
                          } else if (rating >= starIndex - 0.5) {
                            return (
                              <div key={starIndex} className="relative w-4 h-4">
                                <Star className="w-4 h-4 text-neutral-600" />
                                <div className="absolute inset-0 overflow-hidden w-1/2">
                                  <Star className="w-4 h-4 fill-current text-[#ff4500]" />
                                </div>
                              </div>
                            );
                          } else {
                            return <Star key={starIndex} className="w-4 h-4 text-neutral-600" />;
                          }
                        })}
                        <span className="text-sm font-bold text-white ml-2">
                          {(testimonial.rating || 5).toFixed(1)}
                        </span>
                      </div>

                      {/* Review Paragraph */}
                      <p className="text-xs sm:text-sm md:text-[15px] text-neutral-200 leading-relaxed font-normal">
                        {testimonial.quote}
                      </p>
                    </div>

                    {/* Bottom Author Row: Avatar + Name + Large Quote Symbol */}
                    <div className="pt-6 flex items-end justify-between mt-6 border-t border-neutral-700/40">
                      <div className="flex items-center gap-3.5">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.author}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-neutral-600 shadow-sm"
                        />
                        <div>
                          <h4 className="text-sm sm:text-[15px] font-normal text-white tracking-tight">
                            {testimonial.author}
                          </h4>
                          <p className="text-xs text-neutral-400">
                            {testimonial.role}, {testimonial.company}
                          </p>
                        </div>
                      </div>

                      {/* Stylized Double Quote Watermark on Bottom-Right */}
                      <div className="text-neutral-600/35 pointer-events-none select-none pb-1">
                        <Quote className="w-8 h-8 sm:w-10 sm:h-10 fill-current rotate-180" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Bottom Centered Navigation Controls */}
          <div className="flex items-center justify-center gap-3.5 pt-2">
            
            {/* Left Dark Arrow Button */}
            <button
              id="testimonial-prev-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full bg-[#3d3e44] hover:bg-[#4d4e56] text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-md cursor-pointer border border-white/10 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            {/* Right Orange Arrow Button */}
            <button
              id="testimonial-next-btn"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/30 cursor-pointer group"
            >
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};


