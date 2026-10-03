import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  Send, 
  Check, 
  Youtube, 
  Instagram, 
  Twitter, 
  Facebook,
  Linkedin,
  Globe,
  Mail,
  Phone
} from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

interface FooterProps {
  onScrollToTop?: () => void;
  onNavigate?: (id: string) => void;
  onOpenMyWork?: () => void;
  onOpenMyServices?: () => void;
  onOpenAboutMe?: () => void;
  onOpenContact?: () => void;
  className?: string;
  bgClassName?: string;
  variant?: 'dark' | 'light';
  theme?: 'dark' | 'light';
}

export const Footer: React.FC<FooterProps> = ({ 
  onScrollToTop, 
  onNavigate, 
  onOpenMyWork,
  onOpenMyServices,
  onOpenAboutMe,
  onOpenContact,
  className = '',
  bgClassName,
  variant,
  theme,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  // Dynamic system dark mode detection from document class
  const [isSystemDark, setIsSystemDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const checkDark = () => {
      setIsSystemDark(document.documentElement.classList.contains('dark'));
    };
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Use explicit theme/variant if provided, otherwise dynamically follow system dark mode
  const resolvedMode = theme || variant || (isSystemDark ? 'dark' : 'light');
  const isLight = resolvedMode === 'light';

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setNewsletterSent(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSent(false);
    }, 4000);
  };

  const handleHireMe = () => {
    if (onOpenContact) {
      onOpenContact();
    } else if (onNavigate) {
      onNavigate('contact');
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'Home', target: 'hero' },
    { label: 'Services', target: 'services' },
    { label: 'Resume', target: 'experience' },
    { label: 'About', target: 'why-hire-me' },
    { label: 'Works', target: 'portfolio' },
    { label: 'Contact', target: 'contact' },
  ];

  const defaultBg = isLight ? 'bg-white' : 'bg-[#0a0a0c]';

  return (
    <footer id="main-footer" className={`w-full ${bgClassName || defaultBg} ${className}`}>
      <div 
        className={`w-full rounded-t-[20px] sm:rounded-t-[28px] lg:rounded-t-[32px] pt-14 sm:pt-20 pb-10 px-6 sm:px-10 lg:px-16 relative overflow-hidden transition-colors duration-300 ${
          isLight
            ? 'bg-white text-neutral-800 border-t border-neutral-200/90'
            : 'bg-[#18191d] text-neutral-300 border-t border-neutral-800'
        }`}
      >
        {/* Background ambient lighting */}
        <div className="absolute top-0 right-1/4 w-96 h-64 bg-neutral-500/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-neutral-500/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-14 relative z-10">
          
          {/* Top Hero Row: "Let's Connect there" & "Hire me ↗" */}
          <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10 sm:pb-12 border-b ${
            isLight ? 'border-neutral-200' : 'border-neutral-800/90'
          }`}>
            <h2 className={`font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight ${
              isLight ? 'text-neutral-950' : 'text-white'
            }`}>
              Let’s Connect there
            </h2>

            <button
              id="footer-hire-me-btn"
              onClick={handleHireMe}
              type="button"
              className="group px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white font-bold text-base sm:text-lg tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 shrink-0"
            >
              <span>Hire me</span>
              <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* 4-Column Structured Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pt-2">
            
            {/* Column 1: Brand Logo, Bio & Social Badges (4 cols) */}
            <div className="lg:col-span-4 space-y-5">
              {/* Brand Logo & Name */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#ff4500] flex items-center justify-center text-white font-serif font-black text-xl">
                  H
                </div>
                <span className={`font-serif font-bold text-2xl sm:text-3xl tracking-tight ${
                  isLight ? 'text-neutral-950' : 'text-white'
                }`}>
                  Habib
                </span>
              </div>

              {/* Bio Description */}
              <p className={`text-xs sm:text-sm font-normal leading-relaxed max-w-sm ${
                isLight ? 'text-neutral-600' : 'text-neutral-400'
              }`}>
                Specialized in crafting modern web applications, high-converting design systems, and thoughtful UI/UX experiences for forward-thinking teams.
              </p>

              {/* Circular Social Buttons Row */}
              <div className="flex items-center gap-2.5 pt-2">
                {[
                  { icon: Facebook, label: 'Facebook', href: '#' },
                  { 
                    icon: () => (
                      <span className="font-bold text-xs tracking-tighter">Bē</span>
                    ), 
                    label: 'Behance', 
                    href: '#' 
                  },
                  { icon: Youtube, label: 'YouTube', href: '#' },
                  { icon: Twitter, label: 'Twitter', href: '#' },
                  { icon: Instagram, label: 'Instagram', href: '#' },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    aria-label={item.label}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
                      isLight
                        ? 'bg-neutral-100 hover:bg-[#ff4500] border border-neutral-200 hover:border-[#ff4500] text-neutral-700 hover:text-white'
                        : 'bg-[#24252a] hover:bg-[#ff4500] border border-neutral-700/60 hover:border-[#ff4500] text-neutral-300 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Navigation Links (2 cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-sm font-bold text-[#ff4500] tracking-wide">
                Navigation
              </h4>
              <ul className={`space-y-3 text-xs sm:text-sm font-normal ${
                isLight ? 'text-neutral-600' : 'text-neutral-400'
              }`}>
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => {
                        if (link.target === 'services' && onOpenMyServices) {
                          onOpenMyServices();
                        } else if (link.target === 'portfolio' && onOpenMyWork) {
                          onOpenMyWork();
                        } else if ((link.target === 'why-hire-me' || link.target === 'about') && onOpenAboutMe) {
                          onOpenAboutMe();
                        } else if (link.target === 'contact' && onOpenContact) {
                          onOpenContact();
                        } else if (onNavigate) {
                          onNavigate(link.target);
                        }
                      }}
                      className={`transition-colors duration-200 cursor-pointer text-left ${
                        isLight ? 'hover:text-neutral-950' : 'hover:text-white'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact Info (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-sm font-bold text-[#ff4500] tracking-wide">
                Contact
              </h4>
              <ul className={`space-y-3 text-xs sm:text-sm font-normal ${
                isLight ? 'text-neutral-700' : 'text-neutral-300'
              }`}>
                <li className="flex items-center gap-2.5">
                  <span>+0123-456-789</span>
                </li>
                <li>
                  <a 
                    href="https://bibash.design" 
                    target="_blank" 
                    rel="noreferrer"
                    className={`transition-colors duration-200 inline-block ${
                      isLight ? 'hover:text-neutral-950' : 'hover:text-white'
                    }`}
                  >
                    www.bibash.design
                  </a>
                </li>
                <li>
                  <a 
                    href={`mailto:${HERO_DATA.email || 'bibash.design@gmail.com'}`}
                    className={`transition-colors duration-200 inline-block ${
                      isLight ? 'hover:text-neutral-950' : 'hover:text-white'
                    }`}
                  >
                    {HERO_DATA.email || 'bibash.design@gmail.com'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter / Information (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-sm font-bold text-[#ff4500] tracking-wide">
                Get the latest information
              </h4>
              
              {/* Newsletter Input Box as in Reference */}
              <form onSubmit={handleNewsletterSubmit} className="relative pt-1">
                <div className={`relative flex items-center w-full rounded-full p-1 pl-4 transition-all focus-within:ring-2 focus-within:ring-orange-500 ${
                  isLight ? 'bg-neutral-50 border border-neutral-300' : 'bg-[#24252a] border border-neutral-700/60'
                }`}>
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className={`w-full bg-transparent placeholder-neutral-400 text-xs sm:text-sm font-normal focus:outline-none pr-2 ${
                      isLight ? 'text-neutral-900' : 'text-white'
                    }`}
                  />
                  <button
                    type="submit"
                    id="newsletter-submit-btn"
                    aria-label="Subscribe"
                    className="w-10 h-10 rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer active:scale-95 shadow-sm"
                  >
                    {newsletterSent ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Send className="w-4 h-4 -rotate-12 translate-x-[-1px] translate-y-[1px]" />
                    )}
                  </button>
                </div>

                {newsletterSent && (
                  <p className="text-xs text-emerald-600 font-medium mt-2 animate-in fade-in">
                    ✓ Thank you! You’re on the list.
                  </p>
                )}
              </form>
            </div>

          </div>

          {/* Bottom Sub-Footer Bar */}
          <div className={`pt-8 sm:pt-10 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-normal ${
            isLight
              ? 'border-neutral-200 text-neutral-500'
              : 'border-neutral-800/80 text-neutral-400'
          }`}>
            <p>
              Copyright © {new Date().getFullYear()} <span className="text-[#ff4500] font-semibold">Habib</span>. All Rights Reserved.
            </p>

            <div className={`flex items-center gap-2 sm:gap-3 ${
              isLight ? 'text-neutral-500' : 'text-neutral-400'
            }`}>
              <span className={`transition-colors cursor-pointer ${
                isLight ? 'hover:text-neutral-950' : 'hover:text-white'
              }`}>
                User Terms & Conditions
              </span>
              <span className={isLight ? 'text-neutral-300' : 'text-neutral-600'}>|</span>
              <span className={`transition-colors cursor-pointer ${
                isLight ? 'hover:text-neutral-950' : 'hover:text-white'
              }`}>
                Privacy Policy
              </span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};
