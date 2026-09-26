import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import logoDesignImg from '../assets/images/regenerated_image_1788657650492.png';
import posterGraphicsImg from '../assets/images/regenerated_image_1788659130727.png';
import webDesignImg from '../assets/images/regenerated_image_1788659840053.png';
import uiUxDesignImg from '../assets/images/regenerated_image_1788676271386.png';
import mobileAppDesignImg from '../assets/images/regenerated_image_1788676387437.png';

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

// Reusable bottom-right cutout notch with circular arrow button (inspired by reference design)
const CornerCutoutButton: React.FC<{
  bgTheme: 'dark' | 'orange';
  title?: string;
  onClick?: (e: React.MouseEvent) => void;
}> = ({ bgTheme, title, onClick }) => {
  const isOrange = bgTheme === 'orange';
  // Cutout background and fillets match the section background (#18191d) seamlessly
  const cutoutBg = 'bg-[#18191d]';
  const filletColor = 'text-[#18191d]';
  
  // Arrow buttons:
  // Orange card: vibrant orange (#ff4500)
  // Dark cards: "more white - little ashy" (#eceef1, hover pure white) for prominent visual impact
  const buttonBg = isOrange 
    ? 'bg-[#ff4500] hover:bg-[#ff571a] active:bg-[#e03d00]' 
    : 'bg-[#eceef1] hover:bg-white active:bg-[#d8dbdf]';
  const arrowColor = isOrange ? 'text-white' : 'text-[#18191d]';
  const buttonBorder = isOrange ? 'border-2 border-white/20' : 'border border-neutral-300';

  return (
    <div 
      className="absolute bottom-0 right-0 z-30 pointer-events-auto"
      onClick={onClick}
    >
      <div className={`relative w-[76px] h-[76px] sm:w-[90px] sm:h-[90px] lg:w-[94px] lg:h-[94px] ${cutoutBg} rounded-tl-[34px] sm:rounded-tl-[40px] lg:rounded-tl-[44px] flex items-end justify-end p-0`}>
        {/* Top Fillet Curve */}
        <svg
          className={`absolute -top-5 sm:-top-6 lg:-top-6 right-0 w-5 sm:w-6 lg:w-6 h-5 sm:h-6 lg:h-6 ${filletColor} pointer-events-none`}
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <path d="M16 0 V16 H0 C8.836 16 16 8.836 16 0 Z" />
        </svg>

        {/* Left Fillet Curve */}
        <svg
          className={`absolute bottom-0 -left-5 sm:-left-6 lg:-left-6 w-5 sm:w-6 lg:w-6 h-5 sm:h-6 lg:h-6 ${filletColor} pointer-events-none`}
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <path d="M0 16 H16 V0 C16 8.836 8.836 16 0 16 Z" />
        </svg>

        {/* Prominent Circular Action Button (Generously scaled, flush against the corner walls) */}
        <button
          type="button"
          aria-label={title || "Service Details"}
          className={`w-16 h-16 sm:w-20 sm:h-20 lg:w-[82px] lg:h-[82px] rounded-full ${buttonBg} ${arrowColor} flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-[1.02] active:scale-95 cursor-pointer ${buttonBorder}`}
          title={title}
        >
          <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 stroke-[2.7] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </button>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section 
      id="services" 
      className="relative w-full bg-[#18191d] text-white pt-14 sm:pt-18 pb-12 sm:pb-14 rounded-t-[20px] sm:rounded-t-[28px] lg:rounded-t-[32px] -mt-6 sm:-mt-8 z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8 sm:space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                My <span className="text-[#ff4500]">Services</span>
              </h2>
            </div>
            <p className="max-w-lg text-sm sm:text-base text-neutral-300 font-normal leading-relaxed">
              Specialized end-to-end design & development: from iconic vector logos and high-performance websites to museum-grade poster graphics.
            </p>
          </div>

          {/* Professional Horizontal Divider Line */}
          <div className="relative w-full pt-2">
            <div className="w-full h-[1px] bg-white/20" />
            <div className="absolute left-0 top-2 w-24 h-[2px] bg-[#ff4500] rounded-full" />
          </div>
        </div>

        {/* 3 Core Services Row (Inspired by Reference Design with White Layouts and Cutout Corners) */}
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 justify-center">
          
          {/* ========================================================================= */}
          {/* Card 1: Logo Design (White Layout + Blank Card) */}
          {/* ========================================================================= */}
          <div 
            id="service-card-logo"
            onClick={() => onSelectService?.('01')}
            className="group relative w-full max-w-[360px] mx-auto min-h-[445px] sm:min-h-[470px] rounded-[22px] bg-[#25272e] text-white flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
          >
            {/* Header: Clean Title */}
            <div className="relative z-20 p-5 sm:p-6 pb-2.5">
              <h3 className="font-sans font-normal text-xl sm:text-2xl text-white tracking-tight">
                Logo Design
              </h3>
            </div>

            {/* Visual Mockup Stage - Layered Tabs + White Canvas */}
            <div className="relative w-full pt-8 sm:pt-9 flex-1 flex flex-col justify-end">
              <div className="relative w-full h-[315px] sm:h-[335px] flex items-end justify-center">
                {/* Backmost Tab Layers (Clean White Tabs peeking behind) */}
                <div className="absolute -top-6 sm:-top-7 w-[76%] h-12 bg-white/70 rounded-t-[20px] sm:rounded-t-[24px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5 pointer-events-none" />
                <div className="absolute -top-3 sm:-top-3.5 w-[88%] h-10 bg-white/90 rounded-t-[20px] sm:rounded-t-[22px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 pointer-events-none" />

                {/* Main Front White Card */}
                <div className="relative w-full h-full bg-white rounded-t-[22px] sm:rounded-t-[26px] shadow-2xl overflow-hidden z-10 border-t border-neutral-100">
                  <img
                    src={logoDesignImg}
                    alt="Logo Design Preview"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Signature Cutout Notch with Circular Arrow Button */}
                  <CornerCutoutButton 
                    bgTheme="dark" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService?.('01');
                    }}
                    title="Logo Design & Brand Identity"
                  />
                </div>
              </div>
            </div>
          </div>


          {/* ========================================================================= */}
          {/* Card 2: Web Design & Dev (Vibrant Orange Container + Blank Card) */}
          {/* ========================================================================= */}
          <div 
            id="service-card-web"
            onClick={() => onSelectService?.('03')}
            className="group relative w-full max-w-[360px] mx-auto min-h-[445px] sm:min-h-[470px] rounded-[22px] bg-[#ff4500] text-white flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
          >
            {/* Header: Clean Title */}
            <div className="relative z-20 p-5 sm:p-6 pb-2.5">
              <h3 className="font-sans font-normal text-xl sm:text-2xl text-white tracking-tight">
                Web Design & Dev
              </h3>
            </div>

            {/* Visual Mockup Stage - Layered Tabs + White Canvas */}
            <div className="relative w-full pt-8 sm:pt-9 flex-1 flex flex-col justify-end">
              <div className="relative w-full h-[315px] sm:h-[335px] flex items-end justify-center">
                {/* Backmost Tab Layers (Clean White Tabs peeking behind) */}
                <div className="absolute -top-6 sm:-top-7 w-[76%] h-12 bg-white/70 rounded-t-[20px] sm:rounded-t-[24px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5 pointer-events-none" />
                <div className="absolute -top-3 sm:-top-3.5 w-[88%] h-10 bg-white/90 rounded-t-[20px] sm:rounded-t-[22px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 pointer-events-none" />

                {/* Main Front White Card */}
                <div className="relative w-full h-full bg-white rounded-t-[22px] sm:rounded-t-[26px] shadow-2xl overflow-hidden z-10 border-t border-neutral-100">
                  <img
                    src={webDesignImg}
                    alt="Web Design & Development Preview"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Signature Cutout Notch with Circular Arrow Button */}
                  <CornerCutoutButton 
                    bgTheme="orange" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService?.('03');
                    }}
                    title="Web Design & Development"
                  />
                </div>
              </div>
            </div>
          </div>


          {/* ========================================================================= */}
          {/* Card 3: Poster & Graphics (White Layout + Blank Card) */}
          {/* ========================================================================= */}
          <div 
            id="service-card-poster"
            onClick={() => onSelectService?.('02')}
            className="group relative w-full max-w-[360px] mx-auto min-h-[445px] sm:min-h-[470px] rounded-[22px] bg-[#25272e] text-white flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
          >
            {/* Header: Clean Title */}
            <div className="relative z-20 p-5 sm:p-6 pb-2.5">
              <h3 className="font-sans font-normal text-xl sm:text-2xl text-white tracking-tight">
                Poster & Graphics
              </h3>
            </div>

            {/* Visual Mockup Stage - Layered Tabs + White Canvas */}
            <div className="relative w-full pt-8 sm:pt-9 flex-1 flex flex-col justify-end">
              <div className="relative w-full h-[315px] sm:h-[335px] flex items-end justify-center">
                {/* Backmost Tab Layers (Clean White Tabs peeking behind) */}
                <div className="absolute -top-6 sm:-top-7 w-[76%] h-12 bg-white/70 rounded-t-[20px] sm:rounded-t-[24px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5 pointer-events-none" />
                <div className="absolute -top-3 sm:-top-3.5 w-[88%] h-10 bg-white/90 rounded-t-[20px] sm:rounded-t-[22px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 pointer-events-none" />

                {/* Main Front White Card */}
                <div className="relative w-full h-full bg-white rounded-t-[22px] sm:rounded-t-[26px] shadow-2xl overflow-hidden z-10 border-t border-neutral-100">
                  <img
                    src={posterGraphicsImg}
                    alt="Poster & Graphics Preview"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Signature Cutout Notch with Circular Arrow Button */}
                  <CornerCutoutButton 
                    bgTheme="dark" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService?.('02');
                    }}
                    title="Poster & Graphics"
                  />
                </div>
              </div>
            </div>
          </div>

            {/* ========================================================================= */}
            {/* Card 4: UI/UX Design (Matching Card Box) */}
            {/* ========================================================================= */}
            <div 
              id="service-card-uiux"
              onClick={() => onSelectService?.('04')}
              className="group relative w-full max-w-[360px] mx-auto mt-2 sm:mt-3 lg:mt-5 min-h-[445px] sm:min-h-[470px] rounded-[22px] bg-[#25272e] text-white flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
            >
              {/* Header: Clean Title */}
              <div className="relative z-20 p-5 sm:p-6 pb-2.5">
                <h3 className="font-sans font-normal text-xl sm:text-2xl text-white tracking-tight">
                  UI/UX Design
                </h3>
              </div>

              {/* Visual Mockup Stage - Layered Tabs + White Canvas */}
              <div className="relative w-full pt-8 sm:pt-9 flex-1 flex flex-col justify-end">
                <div className="relative w-full h-[315px] sm:h-[335px] flex items-end justify-center">
                  {/* Backmost Tab Layers */}
                  <div className="absolute -top-6 sm:-top-7 w-[76%] h-12 bg-white/70 rounded-t-[20px] sm:rounded-t-[24px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5 pointer-events-none" />
                  <div className="absolute -top-3 sm:-top-3.5 w-[88%] h-10 bg-white/90 rounded-t-[20px] sm:rounded-t-[22px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 pointer-events-none" />

                  {/* Main Front White Card */}
                  <div className="relative w-full h-full bg-white rounded-t-[22px] sm:rounded-t-[26px] shadow-2xl overflow-hidden z-10 border-t border-neutral-100">
                    <img
                      src={uiUxDesignImg}
                      alt="UI/UX Design Preview"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {/* Signature Cutout Notch with Circular Arrow Button */}
                    <CornerCutoutButton 
                      bgTheme="dark" 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService?.('04');
                      }}
                      title="UI/UX Design"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================================================= */}
            {/* Card 5: Application Design (Matching Card Box) */}
            {/* ========================================================================= */}
            <div 
              id="service-card-app"
              onClick={() => onSelectService?.('05')}
              className="group relative w-full max-w-[360px] mx-auto mt-2 sm:mt-3 lg:mt-5 min-h-[445px] sm:min-h-[470px] rounded-[22px] bg-[#25272e] text-white flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
            >
              {/* Header: Clean Title */}
              <div className="relative z-20 p-5 sm:p-6 pb-2.5">
                <h3 className="font-sans font-normal text-xl sm:text-2xl text-white tracking-tight">
                  Application Design
                </h3>
              </div>

              {/* Visual Mockup Stage - Layered Tabs + White Canvas */}
              <div className="relative w-full pt-8 sm:pt-9 flex-1 flex flex-col justify-end">
                <div className="relative w-full h-[315px] sm:h-[335px] flex items-end justify-center">
                  {/* Backmost Tab Layers */}
                  <div className="absolute -top-6 sm:-top-7 w-[76%] h-12 bg-white/70 rounded-t-[20px] sm:rounded-t-[24px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5 pointer-events-none" />
                  <div className="absolute -top-3 sm:-top-3.5 w-[88%] h-10 bg-white/90 rounded-t-[20px] sm:rounded-t-[22px] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 pointer-events-none" />

                  {/* Main Front White Card */}
                  <div className="relative w-full h-full bg-white rounded-t-[22px] sm:rounded-t-[26px] shadow-2xl overflow-hidden z-10 border-t border-neutral-100">
                    <img
                      src={mobileAppDesignImg}
                      alt="Application Design Preview"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {/* Signature Cutout Notch with Circular Arrow Button */}
                    <CornerCutoutButton 
                      bgTheme="dark" 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService?.('05');
                      }}
                      title="Application Design"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom "View All Services" Pill Button */}
          <div className="pt-4 sm:pt-6 flex justify-center">
            <button
              type="button"
              id="btn-view-all-services"
              onClick={() => onSelectService?.('01')}
              className="group inline-flex items-center gap-2 bg-[#ff4500] hover:bg-[#e03d00] text-white pl-6 pr-1.5 py-1.5 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-102 active:scale-98 cursor-pointer"
            >
              <span>View All Services</span>
              <span className="w-8 h-8 rounded-full bg-neutral-950 text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform duration-300">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>

      </div>
    </section>
  );
};
