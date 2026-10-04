import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowUpRight, ArrowDown, ArrowRight, Sun, Moon } from 'lucide-react';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import logoDesignImg from '../assets/images/regenerated_image_1788657650492.png';
import posterGraphicsImg from '../assets/images/regenerated_image_1788659130727.png';
import webDesignImg from '../assets/images/regenerated_image_1788659840053.png';
import uiUxDesignImg from '../assets/images/regenerated_image_1788676271386.png';
import mobileAppDesignImg from '../assets/images/regenerated_image_1788676387437.png';

export interface ServiceItem {
  id: string; // e.g. '01'
  menuLabel: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
}

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: '01',
    menuLabel: 'LOGO DESIGN',
    title: 'LOGO DESIGN',
    description: "No matter the size of your brand, we design logos that are clear, distinctive and made to stand the test of time. Our process starts by understanding your brand, your audience and what makes you different. We turn those ideas into a visual mark that feels authentic and works beautifully across your website, packaging, social media and everything in between.",
    deliverables: [
      "BRAND DISCOVERY & POSITIONING",
      "PRIMARY & SECONDARY LOGO MARKS",
      "TYPOGRAPHY & COLOR SYSTEM MANUAL",
      "BRAND GUIDELINES & USAGE RULES",
      "FULL EXPORT SUITE (SVG, AI, PDF, PNG)"
    ],
    image: logoDesignImg,
  },
  {
    id: '02',
    menuLabel: 'POSTER & GRAPHICS',
    title: 'POSTER & GRAPHICS',
    description: "Whether it's a poster, social media graphic or promotional visual, we create designs that make your message easy to notice and understand. We combine strong layouts, typography and imagery to create visuals that fit your brand and communicate with purpose. Every design is made to look good, feel consistent and work wherever you need it.",
    deliverables: [
      "CAMPAIGN KEY VISUAL ART DIRECTION",
      "EVENT & PROMOTIONAL POSTERS",
      "SOCIAL MEDIA & DIGITAL MARKETING ASSETS",
      "EDITORIAL & MAGAZINE LAYOUT DESIGN",
      "PRINT-READY CMYK & SPOT COLOR FILES"
    ],
    image: posterGraphicsImg,
  },
  {
    id: '03',
    menuLabel: 'WEB DESIGN & DEVELOPMENT',
    title: 'WEB DESIGN & DEVELOPMENT',
    description: "We create websites that combine thoughtful design with smooth, reliable performance. Every site is shaped around your brand, your audience and what you want to achieve, from building credibility to generating more enquiries or sales. We focus on clean layouts, easy navigation and responsive development so your website works beautifully on every screen.",
    deliverables: [
      "UX STRATEGY & USER FLOW MAPPING",
      "CUSTOM UI/UX WIREFRAMING & DESIGN",
      "INTERACTIVE HIGH-FIDELITY PROTOTYPES",
      "CLEAN FRONTEND & RESPONSIVE CODE",
      "CMS INTEGRATION (WEBFLOW OR WORDPRESS)",
      "SPEED, SEO & LAUNCH SUPPORT"
    ],
    image: webDesignImg,
  },
  {
    id: '04',
    menuLabel: 'UI/UX DESIGN',
    title: 'UI/UX DESIGN',
    description: "We design digital experiences that are easy to understand, simple to navigate and enjoyable to use. We take time to understand your users and the problems they need to solve, then turn those insights into clear interfaces and meaningful interactions. From the first screen to the final detail, every part is designed with purpose.",
    deliverables: [
      "USER RESEARCH & JOURNEY MAPPING",
      "INFORMATION ARCHITECTURE & USER FLOWS",
      "INTERACTIVE WIREFRAMES & PROTOTYPES",
      "DESIGN SYSTEMS & ATOMIC COMPONENTS",
      "DEVELOPER HANDOFF SPECS IN FIGMA"
    ],
    image: uiUxDesignImg,
  },
  {
    id: '05',
    menuLabel: 'MOBILE APPLICATION DESIGN',
    title: 'MOBILE APPLICATION DESIGN',
    description: "We design mobile apps that feel simple, familiar and effortless to use. From planning the user flow to designing each screen, we focus on making every interaction clear while keeping the experience visually consistent with your brand. The result is an app that looks polished, feels natural and gives users a reason to keep coming back.",
    deliverables: [
      "MOBILE USER RESEARCH & APP ARCHITECTURE",
      "IOS & MATERIAL DESIGN INTERACTION FLOWS",
      "ONBOARDING & CORE USER EXPERIENCE",
      "HIGH-FIDELITY INTERACTIVE PROTOTYPES",
      "EXPORT-READY ASSETS (FLUTTER & REACT NATIVE)"
    ],
    image: mobileAppDesignImg,
  }
];

interface ServicePill {
  id: string;
  label: string;
  count: string;
}

const SERVICE_PILLS: ServicePill[] = [
  { id: 'ALL', label: 'ALL SERVICES', count: '05' },
  { id: '01', label: 'LOGO DESIGN', count: '01' },
  { id: '02', label: 'POSTER & GRAPHICS', count: '02' },
  { id: '03', label: 'WEB DESIGN & DEV', count: '03' },
  { id: '04', label: 'UI/UX DESIGN', count: '04' },
  { id: '05', label: 'MOBILE APP DESIGN', count: '05' },
];

interface MyServicesPageProps {
  onBack: () => void;
  onContactClick?: () => void;
  initialServiceId?: string;
  isDarkMode?: boolean;
}

export const MyServicesPage: React.FC<MyServicesPageProps> = ({ 
  onBack, 
  onContactClick, 
  initialServiceId,
  isDarkMode = false,
}) => {
  const [activePill, setActivePill] = useState<string>('ALL');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to initial service if passed, or scroll to top
  useEffect(() => {
    if (initialServiceId) {
      const timer = setTimeout(() => {
        const targetEl = document.getElementById(`service-section-${initialServiceId}`);
        if (targetEl && scrollContainerRef.current) {
          const top = targetEl.offsetTop - 80;
          scrollContainerRef.current.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          setActivePill(initialServiceId);
        }
      }, 150);
      return () => clearTimeout(timer);
    } else {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }
  }, [initialServiceId]);

  const scrollToService = (serviceId: string) => {
    setActivePill(serviceId);
    if (serviceId === 'ALL') {
      const targetEl = document.getElementById('service-section-01');
      if (targetEl && scrollContainerRef.current) {
        const top = targetEl.offsetTop - 80;
        scrollContainerRef.current.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
      return;
    }
    const targetEl = document.getElementById(`service-section-${serviceId}`);
    if (targetEl && scrollContainerRef.current) {
      const top = targetEl.offsetTop - 80;
      scrollContainerRef.current.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const scrollToServicesStart = () => {
    const targetEl = document.getElementById('services-showcase-container') || document.getElementById('service-section-01');
    if (targetEl && scrollContainerRef.current) {
      const top = targetEl.offsetTop - 80;
      scrollContainerRef.current.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const handleContact = () => {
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

  return (
    <div
      ref={scrollContainerRef}
      id="my-services-page-container"
      className={`fixed inset-0 z-40 overflow-y-auto overflow-x-hidden transition-colors duration-300 font-sans ${
        isDarkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header (Consistent across all subpages) */}
      <UniversalHeader
        onBack={onBack}
        currentPage="my-services"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Main Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-10 sm:pb-16 lg:pb-20">
        
        {/* ========================================================================= */}
        {/* SECTION 1: HERO & SERVICE FILTER PILLS (MATCHING MY WORK FIRST SECTION)    */}
        {/* ========================================================================= */}
        <section id="services-hero-section" className={`space-y-10 sm:space-y-14 lg:space-y-16 pb-12 sm:pb-16 border-b ${
          isDarkMode ? 'border-neutral-800' : 'border-neutral-200'
        }`}>
          
          {/* Top Row: Giant Title on Left, Coordinates & Meta on Right */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
            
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
                  { word: 'Services', chars: ['S', 'e', 'r', 'v', 'i', 'c', 'e', 's'] },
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

            {/* Right: Subtitle & Coordinates (matching image & My Work) */}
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
                  Where ideas turn into identities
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
                  className="leading-snug"
                >
                  we craft experice that resonates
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
                  className="flex items-center gap-4 pt-1 text-xs sm:text-sm font-sans tracking-wide"
                >
                  <span>Lat : 19.075983 Long : 72.877655</span>
                  
                  {/* Downward Arrow Icon Button with Smooth Scroll */}
                  <button
                    type="button"
                    onClick={scrollToServicesStart}
                    aria-label="Scroll to services showcase"
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer ${
                      isDarkMode ? 'bg-neutral-800 text-neutral-200 hover:bg-neutral-700' : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
                    }`}
                  >
                    <ArrowDown className="w-4 h-4 stroke-[2.2]" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Row: Service Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 lg:gap-3 py-1">
            {SERVICE_PILLS.map((pill) => {
              const isActive = activePill === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => scrollToService(pill.id)}
                  className={`inline-flex items-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? (isDarkMode 
                          ? 'bg-white text-black shadow-md scale-[1.01]' 
                          : 'bg-[#0d0d0f] text-white shadow-md scale-[1.01]')
                      : (isDarkMode
                          ? 'bg-neutral-900/90 text-neutral-300 border border-neutral-800 hover:border-neutral-600 hover:text-white'
                          : 'bg-white text-[#18181b] border border-neutral-300/90 hover:border-neutral-400 hover:bg-neutral-50/80')
                  }`}
                >
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Main Container rendering all 5 service sections as stacking cards */}
      <main id="services-showcase-container" className="relative w-full flex-1 pb-0 mb-0">
        {ALL_SERVICES.map((service, index) => {
          const zIndex = (index + 1) * 10;

          return (
            <section
              key={service.id}
              id={`service-section-${service.id}`}
              className={`sticky top-0 w-full border-t shadow-[0_-20px_50px_rgba(0,0,0,0.11)] rounded-t-[28px] sm:rounded-t-[40px] overflow-hidden scroll-mt-2 transition-colors duration-300 ${
                isDarkMode 
                  ? 'bg-[#111217] text-neutral-100 border-neutral-800' 
                  : 'bg-white text-neutral-900 border-neutral-200/90'
              }`}
              style={{
                zIndex,
                minHeight: '100vh',
              }}
            >
              <div 
                id={`service-card-inner-${service.id}`}
                className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-10 flex flex-col justify-between min-h-screen will-change-transform transform-gpu"
                style={{
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden',
                  WebkitFontSmoothing: 'subpixel-antialiased',
                }}
              >
                
                {/* Asymmetric Grid with Left Index & Table of Contents Column + Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start flex-1">
                  
                  {/* Left Column: Big Number & Full Table of Contents */}
                  <div className="lg:col-span-3 flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-3 sm:gap-5 pt-0">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className={`text-4xl sm:text-5xl lg:text-6xl font-sans font-light tracking-tight leading-none select-none ${
                        isDarkMode ? 'text-neutral-200' : 'text-neutral-800'
                      }`}>
                        {service.id}
                      </span>
                      {/* Mobile-only service identifier */}
                      <div className="sm:hidden flex flex-col">
                        <span className="text-[10px] font-sans text-neutral-400 uppercase tracking-widest">SERVICE {service.id} / 05</span>
                        <span className={`text-xs font-normal uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-black'}`}>
                          {service.menuLabel}
                        </span>
                      </div>
                    </div>

                    {/* Table of Contents of all services */}
                    <div className="hidden sm:flex flex-col space-y-1.5 pt-0 text-[11px] sm:text-xs font-sans tracking-wider uppercase">
                      {ALL_SERVICES.map((item) => {
                        const isActive = item.id === service.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToService(item.id)}
                            className={`text-left transition-colors cursor-pointer ${
                              isActive
                                ? (isDarkMode ? 'text-white font-normal underline underline-offset-4' : 'text-black font-normal underline underline-offset-4')
                                : (isDarkMode ? 'text-neutral-500 hover:text-neutral-300 font-light' : 'text-neutral-400 hover:text-neutral-700 font-light')
                            }`}
                          >
                            {item.menuLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Title, Description, Mockup Card & Deliverables */}
                  <div 
                    id={`service-content-col-${service.id}`}
                    className="lg:col-span-9 flex flex-col justify-between"
                  >
                    
                    <div>
                      {/* Main Service Title: clean, unified Poppins font-normal */}
                      <h2 className={`text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light uppercase tracking-tight leading-[1.08] -ml-1 sm:-ml-2 lg:-ml-3.5 xl:-ml-5 ${
                        isDarkMode ? 'text-white' : 'text-neutral-900'
                      }`}>
                        {service.title}
                      </h2>
                    </div>

                    {/* Split Row: Mockup Card on Left + Deliverables Stack on Right */}
                    <div className="mt-4 sm:mt-5 grid grid-cols-1 xl:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                      
                      {/* Left Showcase Mockup Column */}
                      <div className="xl:col-span-7 w-full flex flex-col justify-between -ml-1 sm:-ml-2 lg:-ml-3.5 xl:-ml-5">
                        
                        {/* Service Description */}
                        <p className={`w-full text-sm sm:text-[14px] lg:text-[15px] font-normal tracking-normal leading-[1.55] text-justify mb-3 sm:mb-3.5 ${
                          isDarkMode ? 'text-neutral-300' : 'text-neutral-600'
                        }`}>
                          {service.description}
                        </p>

                        {/* Image Box: clean standard image display */}
                        <div 
                          id={`service-mockup-frame-${service.id}`}
                          className="group relative w-full rounded-2xl sm:rounded-3xl bg-[#090b10] border border-neutral-800 shadow-lg overflow-hidden text-white"
                        >
                          <div className="w-full h-full min-h-[220px] sm:min-h-[260px] flex items-center justify-center p-0 bg-[#090b10] overflow-hidden">
                            <img 
                              src={service.image} 
                              alt={`${service.title} showcase`} 
                              className="w-full h-full min-h-[220px] sm:min-h-[260px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.01]"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Deliverables List & CTA Button */}
                      <div className={`xl:col-span-5 flex flex-col justify-end h-full ${
                        service.id === '02'
                          ? '-translate-y-1 sm:-translate-y-1.5 lg:-translate-y-2 xl:-translate-y-4'
                          : service.deliverables.length > 5
                            ? '-translate-y-3 sm:-translate-y-5 lg:-translate-y-8 xl:-translate-y-9'
                            : '-translate-y-4 sm:-translate-y-6 lg:-translate-y-10 xl:-translate-y-16'
                      }`}>
                        
                        {/* List of deliverables with thin horizontal borders */}
                        <div className={`divide-y border-t border-b ${
                          isDarkMode ? 'divide-neutral-800 border-neutral-800' : 'divide-neutral-200 border-neutral-200'
                        }`}>
                          {service.deliverables.map((item, idx) => (
                            <div 
                              key={idx} 
                              className={`py-2 sm:py-2.5 flex items-center justify-between text-xs sm:text-[13px] font-normal uppercase tracking-wider transition-all hover:translate-x-0.5 ${
                                isDarkMode 
                                  ? 'text-neutral-300 hover:text-white' 
                                  : 'text-neutral-700 hover:text-black'
                              }`}
                            >
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        {/* 'Let's talk' CTA Button */}
                        <div className="pt-3 sm:pt-3.5">
                          <button
                            type="button"
                            onClick={handleContact}
                            className={`w-full font-normal text-xs sm:text-sm py-3 px-6 tracking-wide transition-all cursor-pointer text-center active:scale-[0.99] shadow-sm flex items-center justify-center gap-2 group ${
                              isDarkMode 
                                ? 'bg-white hover:bg-neutral-200 text-black' 
                                : 'bg-black hover:bg-neutral-900 text-white'
                            }`}
                          >
                            <span>Let's talk</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Bottom Card Index Indicator */}
                <div className={`pt-2 mt-4 border-t flex items-center justify-between text-[10px] sm:text-[11px] font-sans ${
                  isDarkMode ? 'border-neutral-800 text-neutral-500' : 'border-neutral-100 text-neutral-400'
                }`}>
                  <span>CARD {service.id} OF 05 &bull; {service.menuLabel}</span>
                  <span className="hidden sm:inline">SCROLL DOWN FOR NEXT SERVICE &darr;</span>
                </div>

              </div>

            </section>
          );
        })}

        {/* Final Conclusion Card */}
        <section
          id="service-section-finish"
          className={`w-full py-16 sm:py-24 border-t transition-colors ${
            isDarkMode 
              ? 'bg-[#0a0a0c] text-white border-neutral-800' 
              : 'bg-neutral-50 text-neutral-900 border-neutral-200'
          } shadow-none rounded-none overflow-hidden scroll-mt-2`}
        >
          <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col items-center justify-center text-center rounded-none shadow-none">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-sans mb-5 uppercase tracking-widest ${
              isDarkMode
                ? 'bg-neutral-900 border border-neutral-800 text-orange-400'
                : 'bg-white border border-neutral-200 text-orange-600'
            }`}>
              <span>✦ ALL 5 SERVICES EXPLORED</span>
            </div>
            <h3 className={`text-2xl sm:text-4xl lg:text-5xl font-light uppercase tracking-tight max-w-2xl leading-tight ${
              isDarkMode ? 'text-white' : 'text-neutral-900'
            }`}>
              Ready to bring your vision to life?
            </h3>
            <p className={`text-xs sm:text-sm max-w-lg mt-3 leading-relaxed uppercase tracking-wider font-normal ${
              isDarkMode ? 'text-neutral-400' : 'text-neutral-600'
            }`}>
              Let's collaborate on your brand identity, product design systems, modern web architecture, or digital mobile experiences.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <button 
                type="button"
                onClick={handleContact} 
                className={`px-7 py-3 rounded-full font-normal text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95 ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-neutral-900 text-white hover:bg-neutral-800'
                }`}
              >
                Start a Project &rarr;
              </button>
              <button 
                type="button"
                onClick={() => scrollToService('01')} 
                className={`px-6 py-3 rounded-full font-normal text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer border ${
                  isDarkMode
                    ? 'bg-neutral-900 text-neutral-300 border-neutral-700 hover:text-white hover:border-neutral-500'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:text-neutral-950 hover:border-neutral-400'
                }`}
              >
                Back to First Card &uarr;
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Subpage Footer */}
      <Footer
        onScrollToTop={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigate={(section) => {
          onBack();
          setTimeout(() => {
            const el = document.getElementById(section);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }}
        onOpenMyWork={() => {
          onBack();
          window.dispatchEvent(new CustomEvent('app-navigate', { detail: { target: 'my-work' } }));
        }}
        onOpenMyServices={() => {
          scrollToService('01');
        }}
        onOpenAboutMe={() => {
          onBack();
          window.dispatchEvent(new CustomEvent('app-navigate', { detail: { target: 'about-me' } }));
        }}
        onOpenContact={handleContact}
        variant={isDarkMode ? 'dark' : 'light'}
        theme={isDarkMode ? 'dark' : 'light'}
        bgClassName={isDarkMode ? 'bg-[#0a0a0c]' : 'bg-white'}
      />
    </div>
  );
};
