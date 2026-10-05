import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, Sun, Moon } from 'lucide-react';

export interface UniversalHeaderProps {
  onBack: () => void;
  currentPage?: 'home' | 'my-work' | 'my-services' | 'about' | 'contact' | 'resume' | 'velora' | 'soulmate' | 'furnicom';
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  onNavigatePage?: (target: string, projectId?: string) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  isDarkMode?: boolean;
}

interface MenuItem {
  id: string;
  label: string;
  targetType: 'home' | 'my-work' | 'my-services' | 'about' | 'contact' | 'resume' | 'section';
  sectionId?: string;
}

// Actual page and section links from the home page navbar
const MENU_ITEMS: MenuItem[] = [
  { id: 'home', label: 'HOME', targetType: 'home' },
  { id: 'services', label: 'SERVICES', targetType: 'my-services' },
  { id: 'resume', label: 'RESUME', targetType: 'resume' },
  { id: 'about', label: 'ABOUT', targetType: 'about' },
  { id: 'works', label: 'WORKS', targetType: 'my-work' },
  { id: 'contact', label: 'CONTACT', targetType: 'contact' },
];

export const UniversalHeader: React.FC<UniversalHeaderProps> = ({
  onBack,
  currentPage,
  scrollContainerRef,
  onNavigatePage,
  theme = 'dark',
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const lastScrollYRef = useRef<number>(0);

  // Reset scroll state on mount or page switch
  useEffect(() => {
    setIsVisible(true);
    setIsScrolled(false);
    lastScrollYRef.current = 0;
    if (scrollContainerRef && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [currentPage, scrollContainerRef]);

  // Lock body scroll when full-page menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Smart dynamic scroll detection:
  // - When enter page: back button & three lines are there with no full header bg (transparent)
  // - When scrolling down: disappears smoothly
  // - When scrolling up: full header with black bg appears smoothly
  // - When returning to top (currentY <= 30): black bg disappears back to transparent
  useEffect(() => {
    let ticking = false;

    const handleScroll = (e?: Event) => {
      if (isMenuOpen) return; // Keep visible when menu is open

      if (!ticking) {
        window.requestAnimationFrame(() => {
          let currentY = 0;

          if (scrollContainerRef && scrollContainerRef.current) {
            currentY = scrollContainerRef.current.scrollTop || 0;
          } else if (e && e.target && e.target !== document && e.target !== window) {
            currentY = (e.target as HTMLElement).scrollTop || 0;
          } else {
            currentY = window.pageYOffset || document.documentElement.scrollTop || 0;
          }

          const lastY = lastScrollYRef.current;
          const diff = currentY - lastY;

          if (currentY <= 30) {
            setIsVisible(true);
            setIsScrolled(false);
          } else {
            // User scrolling DOWN: smoothly hide
            if (diff > 8 && currentY > 60) {
              setIsVisible(false);
            }
            // User scrolling UP: smoothly reveal with black header bg
            else if (diff < -6) {
              setIsVisible(true);
              setIsScrolled(true);
            }
          }

          lastScrollYRef.current = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    const targetEl = scrollContainerRef?.current;
    if (targetEl) {
      targetEl.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });

    return () => {
      if (targetEl) {
        targetEl.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('scroll', handleScroll, { capture: true });
    };
  }, [scrollContainerRef, isMenuOpen]);

  // Handle escape key to close menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleMenuClick = (item: MenuItem) => {
    setIsMenuOpen(false);

    if (item.targetType === 'home' && currentPage === 'home') {
      return;
    }
    if (item.targetType === 'my-work' && currentPage === 'my-work') {
      return;
    }
    if (item.targetType === 'my-services' && currentPage === 'my-services') {
      return;
    }
    if (item.targetType === 'about' && currentPage === 'about') {
      return;
    }
    if (item.targetType === 'contact' && currentPage === 'contact') {
      return;
    }
    if (item.targetType === 'resume' && currentPage === 'resume') {
      return;
    }

    if (onNavigatePage) {
      if (item.targetType === 'section' && item.sectionId) {
        onNavigatePage('section', item.sectionId);
      } else {
        onNavigatePage(item.targetType);
      }
    }

    if (typeof window !== 'undefined') {
      if (item.targetType === 'section' && item.sectionId) {
        window.dispatchEvent(
          new CustomEvent('app-navigate', {
            detail: { target: 'section', projectId: item.sectionId },
          })
        );
      } else {
        window.dispatchEvent(
          new CustomEvent('app-navigate', {
            detail: { target: item.targetType },
          })
        );
      }
    }
  };

  const isLightTop = theme === 'light' && !isScrolled;
  const backBtnClass = isLightTop
    ? 'border-neutral-900/40 hover:border-neutral-900 text-neutral-900'
    : 'border-white/40 hover:border-white text-white';
  const backIconClass = isLightTop ? 'text-neutral-900' : 'text-white';
  const menuLinesClass = isLightTop ? 'bg-neutral-900' : 'bg-white';

  return (
    <>
      {/* Top Header:
          - Transparent at first opening (no full header bg, just buttons in both corners)
          - Smoothly hides on scroll down
          - Full header with solid black bg appears on scroll up
          - Transparent again when back at top
      */}
      <header
        id="universal-page-header"
        className={`fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 px-4 sm:px-8 lg:px-12 flex items-center justify-between transition-all duration-300 ease-out ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : '-translate-y-full opacity-0 pointer-events-none'
        } ${
          isScrolled
            ? 'bg-[#0a0a0c]/95 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Left Corner: Back Button (circled, only border, no blackness) */}
        <button
          id="universal-header-back-btn"
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border bg-transparent transition-colors cursor-pointer text-xs sm:text-sm font-medium tracking-wide active:scale-95 ${backBtnClass}`}
          title="Back to previous page"
        >
          <ArrowLeft className={`w-4 h-4 transition-colors ${backIconClass}`} />
          <span>Back</span>
        </button>

        {/* Center: Clean space */}
        <div className="flex-1" />

        {/* Right Corner: Three Lines (clean, simple, no circled, no blackness) */}
        <button
          id="universal-header-menu-btn"
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className="w-10 h-10 p-2 transition-colors cursor-pointer bg-transparent border-0 flex flex-col justify-center items-end gap-1.5 active:scale-95"
          aria-label="Open pages menu"
          title="Menu"
        >
          <span className={`w-6 h-[2px] block rounded-full transition-colors ${menuLinesClass}`} />
          <span className={`w-6 h-[2px] block rounded-full transition-colors ${menuLinesClass}`} />
          <span className={`w-6 h-[2px] block rounded-full transition-colors ${menuLinesClass}`} />
        </button>
      </header>

      {/* Full Page Menu Overlay (Moderate Display Size, Spans Page, Guaranteed No Scroll) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 1.18, ease: [0.42, 0, 0.2, 1] }}
            className="fixed inset-0 h-screen h-[100dvh] w-screen z-[100] bg-[#FF3300] text-white flex flex-col justify-between pb-8 sm:pb-10 overflow-hidden select-none will-change-[clip-path]"
            style={{ fontFamily: "'Montserrat', 'Plus Jakarta Sans', sans-serif" }}
          >
            {/* Top Bar: Brand 'Habib.folio' on Left (aligned with page names), Normal Cross on Right (exact same position as three lines) */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.3, delay: 0.18 } }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="h-16 sm:h-20 pl-6 sm:pl-12 lg:pl-16 pr-4 sm:pr-8 lg:pr-12 flex items-center justify-between w-full shrink-0"
            >
              <span className="font-sans font-medium text-lg sm:text-2xl tracking-tight text-white select-none">
                Habib.folio
              </span>
              <button
                id="universal-header-menu-close-btn"
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="w-10 h-10 text-white hover:opacity-80 transition-opacity cursor-pointer focus:outline-none flex items-center justify-center active:scale-95"
                aria-label="Close menu"
                title="Close menu"
              >
                <X className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2] transition-transform duration-200 hover:rotate-90" />
              </button>
            </motion.div>

            {/* Main Menu: Bigger Font, Closed Tighter Together */}
            <div className="flex-1 flex flex-col justify-center my-auto w-full max-w-6xl py-2 px-6 sm:px-12 lg:px-16">
              <nav className="flex flex-col space-y-0.5 sm:space-y-1">
                {MENU_ITEMS.map((item, index) => {
                  const isCurrent =
                    (item.id === 'home' && currentPage === 'home') ||
                    (item.id === 'works' && currentPage === 'my-work') ||
                    (item.id === 'services' && currentPage === 'my-services') ||
                    (item.id === 'about' && currentPage === 'about') ||
                    (item.id === 'contact' && currentPage === 'contact') ||
                    (item.id === 'resume' && currentPage === 'resume');

                  const chars = item.label.split('');

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={{
                        hidden: { opacity: 0, y: 12 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            staggerChildren: 0.024,
                            delayChildren: 0.38 + index * 0.045,
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: -30,
                          transition: {
                            duration: 0.38,
                            delay: 0.12 + (MENU_ITEMS.length - 1 - index) * 0.03,
                            ease: [0.42, 0, 0.2, 1],
                          },
                        },
                      }}
                      onClick={() => handleMenuClick(item)}
                      className={`font-sans font-normal text-[clamp(3.75rem,11.6vh,8.25rem)] tracking-[-0.035em] leading-[0.86] uppercase block text-left cursor-pointer transition-colors duration-200 py-0 ${
                        isCurrent
                          ? 'text-white'
                          : 'text-[#881800] hover:text-[#d6cfcb]'
                      }`}
                    >
                      <span className="inline-block whitespace-nowrap">
                        {chars.map((char, charIdx) => (
                          <span
                            key={charIdx}
                            className="inline-block overflow-hidden pb-1 sm:pb-2 -mb-1 sm:-mb-2 align-top"
                          >
                            <motion.span
                              className="inline-block"
                              variants={{
                                hidden: {
                                  y: '108%',
                                  opacity: 0,
                                },
                                visible: {
                                  y: ['108%', '-2.8%', '0%'],
                                  opacity: [0, 0.95, 1],
                                  transition: {
                                    duration: 0.75,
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
                    </motion.button>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
