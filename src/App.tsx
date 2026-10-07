/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkExperienceSection } from './components/WorkExperienceSection';
import { WhyHireMeSection } from './components/WhyHireMeSection';
import { FeaturedWork } from './components/FeaturedWork';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { MyServicesPage } from './components/MyServicesPage';
import { MyWorkPage } from './components/MyWorkPage';
import { AboutMePage } from './components/AboutMePage';
import { ContactUsPage } from './components/ContactUsPage';
import { ResumePage } from './components/ResumePage';
import { Project } from './types';
import { PROJECTS } from './data/portfolioData';
import { useInertialScroll } from './hooks/useInertialScroll';
import { CaseStudyImageSyncBridge } from './components/CaseStudyImageSyncBridge';

export default function App() {
  // Global smooth inertial momentum scrolling engine across all pages & cards
  const { scrollTo } = useInertialScroll({
    enabled: true,
    friction: 0.925, // silky, luxurious deceleration
    wheelMultiplier: 0.90,
    maxVelocity: 34,
    impulseFactor: 0.11,
  });

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // My Services Page state
  const [isMyServicesOpen, setIsMyServicesOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash.includes('my-services') || window.location.hash.includes('services-view');
    }
    return false;
  });
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  // My Work Page state
  const [isMyWorkOpen, setIsMyWorkOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash.includes('my-work') || window.location.hash.includes('our-work') || window.location.hash === '#work';
    }
    return false;
  });
  const [selectedWorkProjectId, setSelectedWorkProjectId] = useState<string | undefined>(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('my-work-')) {
      return window.location.hash.replace('#my-work-', '');
    }
    return undefined;
  });

  // About Me Page state
  const [isAboutMeOpen, setIsAboutMeOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash.includes('about-me') || window.location.hash === '#about';
    }
    return false;
  });

  // Contact Us Page state
  const [isContactOpen, setIsContactOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash.includes('contact-us') || window.location.hash === '#contact-page';
    }
    return false;
  });

  // Resume Page state
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash.includes('resume') || window.location.hash === '#resume';
    }
    return false;
  });

  // Global Dark / Light Mode state with persistent storage
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_theme_dark');
      return saved === 'true';
    }
    return false;
  });

  // Animated curtain state for fallback when startViewTransition is unavailable
  const [isCurtainActive, setIsCurtainActive] = useState<boolean>(false);
  const [curtainTargetMode, setCurtainTargetMode] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio_theme_dark', String(isDarkMode));
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [isDarkMode]);

  // Smooth bottom-to-top sweep transition
  const toggleThemeWithSweep = () => {
    const nextMode = !isDarkMode;

    const commitTheme = () => {
      setIsDarkMode(nextMode);
      if (typeof document !== 'undefined') {
        if (nextMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('portfolio_theme_dark', String(nextMode));
        window.dispatchEvent(
          new CustomEvent('portfolio-theme-change', { detail: { isDark: nextMode } })
        );
      }
    };

    // Native browser View Transition API: smoothly rolls the new dark/light page up from bottom to top
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      (document as unknown as { startViewTransition: (cb: () => void) => void }).startViewTransition(() => {
        flushSync(() => {
          commitTheme();
        });
      });
    } else {
      // Smooth animated curtain fallback for browsers without View Transitions
      setCurtainTargetMode(nextMode);
      setIsCurtainActive(true);
      setTimeout(() => {
        commitTheme();
      }, 625);
      setTimeout(() => {
        setIsCurtainActive(false);
      }, 1300);
    }
  };

  // Support universal toggle requests from child components / modals
  useEffect(() => {
    const handleToggleRequest = () => {
      toggleThemeWithSweep();
    };
    window.addEventListener('portfolio-theme-toggle', handleToggleRequest);
    return () => {
      window.removeEventListener('portfolio-theme-toggle', handleToggleRequest);
    };
  }, [isDarkMode]);

  // Sync hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes('my-services') || hash.includes('services-view')) {
        setIsMyServicesOpen(true);
        setIsMyWorkOpen(false);
        setIsAboutMeOpen(false);
        setIsContactOpen(false);
      } else if (hash.includes('my-work') || hash.includes('our-work') || hash === '#work') {
        if (hash.includes('my-work-')) {
          setSelectedWorkProjectId(hash.replace('#my-work-', ''));
        }
        setIsMyWorkOpen(true);
        setIsMyServicesOpen(false);
        setIsAboutMeOpen(false);
        setIsContactOpen(false);
      } else if (hash.includes('about-me') || hash === '#about') {
        setIsAboutMeOpen(true);
        setIsResumeOpen(false);
        setIsMyWorkOpen(false);
        setIsMyServicesOpen(false);
        setIsContactOpen(false);
      } else if (hash.includes('contact-us') || hash === '#contact-page') {
        setIsContactOpen(true);
        setIsResumeOpen(false);
        setIsMyWorkOpen(false);
        setIsMyServicesOpen(false);
        setIsAboutMeOpen(false);
      } else if (hash.includes('resume')) {
        setIsResumeOpen(true);
        setIsMyWorkOpen(false);
        setIsMyServicesOpen(false);
        setIsAboutMeOpen(false);
        setIsContactOpen(false);
      } else {
        setIsResumeOpen(false);
        setIsMyServicesOpen(false);
        setIsMyWorkOpen(false);
        setIsAboutMeOpen(false);
        setIsContactOpen(false);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Global listener for UniversalHeader page directory navigation
  useEffect(() => {
    const handleAppNavigate = (e: CustomEvent<{ target: string; projectId?: string }>) => {
      const { target, projectId } = e.detail || {};
      if (target === 'home') {
        setSelectedProject(null);
        closeMyWork();
        closeMyServices();
        closeAboutMe();
        closeContact();
        closeResume();
        window.history.replaceState(null, '', ' ');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (target === 'section' && projectId) {
        setSelectedProject(null);
        closeMyWork();
        closeMyServices();
        closeAboutMe();
        closeContact();
        closeResume();
        window.history.replaceState(null, '', ' ');
        setTimeout(() => {
          scrollToSection(projectId);
        }, 120);
      } else if (target === 'my-work') {
        setSelectedProject(null);
        openMyWork(projectId);
      } else if (target === 'my-services') {
        setSelectedProject(null);
        openMyServices();
      } else if (target === 'about' || target === 'about-me') {
        setSelectedProject(null);
        openAboutMe();
      } else if (target === 'contact' || target === 'contact-us') {
        setSelectedProject(null);
        openContact();
      } else if (target === 'resume') {
        setSelectedProject(null);
        openResume();
      } else if (target === 'project' && projectId) {
        setIsMyWorkOpen(false);
        setIsMyServicesOpen(false);
        setIsAboutMeOpen(false);
        setIsContactOpen(false);
        setIsResumeOpen(false);
        const targetProj = PROJECTS.find(
          (p) =>
            p.id === projectId ||
            (projectId === 'velora-couture' && (p.id === 'velora' || p.id === 'velora-couture')) ||
            (projectId === 'furnicom' && (p.id === 'furnicom' || p.id === 'anti'))
        );
        if (targetProj) {
          setSelectedProject(targetProj);
        }
      }
    };
    window.addEventListener('app-navigate', handleAppNavigate as EventListener);
    return () => window.removeEventListener('app-navigate', handleAppNavigate as EventListener);
  }, []);

  const openMyServices = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsMyWorkOpen(false);
    setIsAboutMeOpen(false);
    setIsContactOpen(false);
    setIsResumeOpen(false);
    setIsMyServicesOpen(true);
    window.location.hash = 'my-services' + (serviceId ? `-${serviceId}` : '');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeMyServices = () => {
    setIsMyServicesOpen(false);
    if (window.location.hash.includes('my-services') || window.location.hash.includes('services-view')) {
      window.history.replaceState(null, '', ' ');
    }
  };

  const openMyWork = (projectId?: string) => {
    setSelectedWorkProjectId(projectId);
    setIsMyServicesOpen(false);
    setIsAboutMeOpen(false);
    setIsContactOpen(false);
    setIsResumeOpen(false);
    setIsMyWorkOpen(true);
    window.location.hash = 'my-work' + (projectId ? `-${projectId}` : '');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeMyWork = () => {
    setIsMyWorkOpen(false);
    setSelectedWorkProjectId(undefined);
    if (window.location.hash.includes('my-work') || window.location.hash.includes('our-work') || window.location.hash === '#work') {
      window.history.replaceState(null, '', ' ');
    }
  };

  const openAboutMe = () => {
    setIsMyServicesOpen(false);
    setIsMyWorkOpen(false);
    setIsContactOpen(false);
    setIsResumeOpen(false);
    setIsAboutMeOpen(true);
    window.location.hash = 'about-me';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeAboutMe = () => {
    setIsAboutMeOpen(false);
    if (window.location.hash.includes('about-me') || window.location.hash === '#about') {
      window.history.replaceState(null, '', ' ');
    }
  };

  const openContact = () => {
    setIsMyServicesOpen(false);
    setIsMyWorkOpen(false);
    setIsAboutMeOpen(false);
    setIsResumeOpen(false);
    setIsContactOpen(true);
    window.location.hash = 'contact-us';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeContact = () => {
    setIsContactOpen(false);
    if (window.location.hash.includes('contact-us') || window.location.hash === '#contact-page') {
      window.history.replaceState(null, '', ' ');
    }
  };

  const openResume = () => {
    setIsMyServicesOpen(false);
    setIsMyWorkOpen(false);
    setIsAboutMeOpen(false);
    setIsContactOpen(false);
    setIsResumeOpen(true);
    window.location.hash = 'resume';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeResume = () => {
    setIsResumeOpen(false);
    if (window.location.hash.includes('resume')) {
      window.history.replaceState(null, '', ' ');
    }
  };

  // Track active section using robust scrollspy
  useEffect(() => {
    const sectionIds = ['hero', 'services', 'experience', 'why-hire-me', 'portfolio', 'testimonials', 'contact'];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Special case: at the very top of the page
      if (scrollY < 120) {
        setActiveSection('hero');
        return;
      }

      // Special case: at the very bottom of the page
      if (scrollY + windowHeight >= documentHeight - 80) {
        setActiveSection('contact');
        return;
      }

      // Find the section that occupies the focal point (30% down the viewport)
      const focalPoint = scrollY + windowHeight * 0.30;
      let currentSection = 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (focalPoint >= top && focalPoint < top + height) {
            currentSection = id;
            break;
          } else if (focalPoint >= top) {
            currentSection = id;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial evaluation

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const navOffset = id === 'hero' ? 0 : -70;
      scrollTo(target, { offset: navOffset, duration: 650 });
    }
  };

  const handleScrollToTop = () => {
    scrollTo(0, { duration: 650 });
  };

  return (
    <>
      <CaseStudyImageSyncBridge />
      {isMyWorkOpen ? (
        <MyWorkPage
          onBack={closeMyWork}
          initialProjectId={selectedWorkProjectId}
          onContactClick={() => openContact()}
          isDarkMode={isDarkMode}
          onToggleTheme={toggleThemeWithSweep}
        />
      ) : isMyServicesOpen ? (
        <MyServicesPage 
          onBack={closeMyServices} 
          initialServiceId={selectedServiceId}
          onContactClick={() => openContact()}
          isDarkMode={isDarkMode}
        />
      ) : isAboutMeOpen ? (
        <AboutMePage
          onBack={closeAboutMe}
          onOpenWork={() => openMyWork()}
          onOpenServices={() => openMyServices()}
          onContactClick={() => openContact()}
          isDarkMode={isDarkMode}
        />
      ) : isContactOpen ? (
        <ContactUsPage
          onBack={closeContact}
          onNavigateHome={() => {
            closeContact();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenMyWork={() => {
            closeContact();
            openMyWork();
          }}
          onOpenMyServices={() => {
            closeContact();
            openMyServices();
          }}
          onOpenAboutMe={() => {
            closeContact();
            openAboutMe();
          }}
          isDarkMode={isDarkMode}
        />
      ) : isResumeOpen ? (
        <ResumePage
          onBack={closeResume}
          onOpenWork={() => {
            closeResume();
            openMyWork();
          }}
          onOpenServices={() => {
            closeResume();
            openMyServices();
          }}
          onContactClick={() => {
            closeResume();
            openContact();
          }}
          isDarkMode={isDarkMode}
        />
      ) : (
        <div className="min-h-screen bg-white dark:bg-[#050505] text-neutral-900 dark:text-neutral-100 flex flex-col font-sans selection:bg-orange-600 selection:text-white transition-colors duration-300">
          {/* Top Floating Glass Header Navigation */}
          <Navbar
            activeSection={activeSection}
            onNavigate={scrollToSection}
            onOpenMyWork={openMyWork}
            onOpenMyServices={() => openMyServices()}
            onOpenAboutMe={openAboutMe}
            onOpenContact={openContact}
            onOpenResume={openResume}
          />

          {/* Main Sequential Content Sections */}
          <main className="flex-1 w-full">
            {/* 1. Hero section */}
            <HeroSection
              onExploreClick={() => scrollToSection('portfolio')}
              onContactClick={() => scrollToSection('contact')}
            />

            {/* 2. My Services */}
            <ServicesSection 
              onSelectService={(serviceId) => openMyServices(serviceId)}
            />

            {/* 3. My Work Experience */}
            <WorkExperienceSection />

            {/* 4. Why You Hire Me */}
            <WhyHireMeSection />

            {/* 5. Have a Look at My Portfolio */}
            <FeaturedWork
              onSelectProject={(project) => setSelectedProject(project)}
              onOpenMyWork={openMyWork}
            />

            {/* 6. Testimonials That Speaks to My Results */}
            <TestimonialsSection />

            {/* 7. Have an Awesome Project Idea, Let's Discuss */}
            <ContactSection />
          </main>

          {/* 8. Footer */}
          <Footer 
            onScrollToTop={handleScrollToTop} 
            onNavigate={scrollToSection}
            onOpenMyWork={openMyWork}
            onOpenMyServices={() => openMyServices()}
            onOpenAboutMe={openAboutMe}
            onOpenContact={openContact}
            variant={isDarkMode ? 'dark' : 'light'}
            theme={isDarkMode ? 'dark' : 'light'}
            bgClassName={isDarkMode ? 'bg-[#050505]' : 'bg-white'}
          />

          {/* Case Study Modal */}
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onSelectProject={(p) => setSelectedProject(p)}
              allProjects={PROJECTS}
              isDarkMode={isDarkMode}
              onToggleTheme={toggleThemeWithSweep}
            />
          )}
        </div>
      )}

      {/* Universal Floating Dark / Light Mode Button (matching user image across every page) */}
      <aside 
        id="theme-switcher-wrapper"
        aria-label="Theme switcher"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[9999] pointer-events-auto"
      >
        <button
          id="global-theme-toggle-btn"
          type="button"
          onClick={toggleThemeWithSweep}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-none border ${
            isDarkMode
              ? 'bg-[#22242a] hover:bg-[#2b2d35] border-neutral-700/60'
              : 'bg-[#eeeeef] hover:bg-[#e4e4e7] border-[#e2e2e5]'
          }`}
        >
          {isDarkMode ? (
            /* Dark mode: Moon sign in pure white color */
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="white"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white transition-transform duration-300"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          ) : (
            /* Light mode: Sun sign in solid black color matching image */
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000000"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-black transition-transform duration-300"
            >
              {/* Center solid filled circle */}
              <circle cx="12" cy="12" r="5" fill="#000000" stroke="#000000" />
              {/* 8 clean radiating rays */}
              <line x1="12" y1="1.5" x2="12" y2="3.8" />
              <line x1="12" y1="20.2" x2="12" y2="22.5" />
              <line x1="1.5" y1="12" x2="3.8" y2="12" />
              <line x1="20.2" y1="12" x2="22.5" y2="12" />
              <line x1="4.5" y1="4.5" x2="6.2" y2="6.2" />
              <line x1="17.8" y1="17.8" x2="19.5" y2="19.5" />
              <line x1="4.5" y1="19.5" x2="6.2" y2="17.8" />
              <line x1="17.8" y1="6.2" x2="19.5" y2="4.5" />
            </svg>
          )}
        </button>
      </aside>

      {/* Fallback Sweep Curtain for browsers without native View Transitions */}
      {isCurtainActive && (
        <div 
          className={`fixed inset-0 z-[9990] pointer-events-none ${
            curtainTargetMode ? 'bg-[#050505]' : 'bg-white'
          }`}
          style={{
            animation: 'fallback-sweep-up 1.25s cubic-bezier(0.42, 0, 0.2, 1) forwards'
          }}
        />
      )}
    </>
  );
}


