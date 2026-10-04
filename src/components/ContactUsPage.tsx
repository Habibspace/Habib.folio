import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  Calendar as CalendarIcon, 
  Globe, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  Check, 
  Copy, 
  CheckCircle2, 
  ArrowLeft,
  ExternalLink,
  Info
} from 'lucide-react';
import { UniversalHeader } from './UniversalHeader';
import { Footer } from './Footer';
import { HERO_DATA } from '../data/portfolioData';

interface ContactUsPageProps {
  onBack: () => void;
  onNavigateHome?: () => void;
  onOpenMyWork?: () => void;
  onOpenMyServices?: () => void;
  onOpenAboutMe?: () => void;
  isDarkMode?: boolean;
}

// Time slot options
const TIME_SLOTS_12H = [
  '11:00am',
  '11:30am',
  '12:00pm',
  '12:30pm',
  '2:30pm',
  '3:00pm',
];

const TIME_SLOTS_24H = [
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '14:30',
  '15:00',
];

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+977', flag: '🇳🇵', name: 'Nepal' },
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
];

const TIMEZONES = [
  { id: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)' },
  { id: 'Asia/Kathmandu', label: 'Asia/Kathmandu (NPT)' },
  { id: 'America/New_York', label: 'America/New York (EST)' },
  { id: 'America/Los_Angeles', label: 'America/Los Angeles (PST)' },
  { id: 'Europe/London', label: 'Europe/London (GMT)' },
  { id: 'UTC', label: 'UTC Universal' },
];

const SERVICES_LIST = [
  'Logo Design',
  'Brand Identity Development',
  'Packaging Design',
  'Brand Consultation',
  'Website Design & Development',
];

const BUDGET_OPTIONS = [
  'Select a Budget',
  '< $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
];

export const ContactUsPage: React.FC<ContactUsPageProps> = ({
  onBack,
  onNavigateHome,
  onOpenMyWork,
  onOpenMyServices,
  onOpenAboutMe,
  isDarkMode = false,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Flow Step: 1 = Calendar & Time Selection, 2 = Form Details, 3 = Confirmed
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Time format toggle: 12h or 24h
  const [is24Hour, setIs24Hour] = useState<boolean>(false);

  // Selected Date & Time state
  // Default to October 5, 2026 to match reference image
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(9); // 0-indexed, 9 = October
  const [selectedDay, setSelectedDay] = useState<number>(5);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('2:30pm');
  const [selectedTimezone, setSelectedTimezone] = useState<string>('Asia/Kolkata');
  const [showTimezoneDropdown, setShowTimezoneDropdown] = useState<boolean>(false);

  // Booking Form State
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    countryCode: '+91',
    phone: '',
    socialLink: '',
    budget: 'Select a Budget',
    services: [] as string[],
    notes: '',
  });

  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Scroll to top on mount or step change
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [step]);

  // Month navigation
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  // Days calculation for current month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay(); // 0 = Sunday, 1 = Monday...
  };

  const daysInCurrentMonth = getDaysInMonth(currentYear, currentMonth);
  const startDayOffset = getFirstDayOfMonth(currentYear, currentMonth);

  // Helper to format date strings
  const getSelectedDateObj = () => {
    return new Date(currentYear, currentMonth, selectedDay);
  };

  const getWeekdayName = (dayIndex: number) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[dayIndex];
  };

  const getDayOrdinal = (n: number) => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  const selectedDateObj = getSelectedDateObj();
  const selectedDateWeekdayShort = getWeekdayName(selectedDateObj.getDay());
  const selectedDateFormatted = `${selectedDateWeekdayShort} ${getDayOrdinal(selectedDay)}`;

  const fullDateString = selectedDateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Calculate meeting end time (30 mins after start)
  const calculateEndTime = (startTime: string) => {
    if (!startTime) return '3:00 pm';
    if (startTime.includes('am') || startTime.includes('pm')) {
      const isPm = startTime.includes('pm');
      const clean = startTime.replace('am', '').replace('pm', '');
      const [hStr, mStr] = clean.split(':');
      let h = parseInt(hStr, 10);
      let m = parseInt(mStr, 10) + 30;
      if (m >= 60) {
        h = h + 1;
        m = m - 60;
      }
      const period = isPm ? (h === 12 ? 'pm' : 'pm') : (h === 12 ? 'pm' : 'am');
      const minFormatted = m === 0 ? '00' : m < 10 ? `0${m}` : `${m}`;
      return `${h}:${minFormatted} ${period}`;
    }
    return '3:00 pm';
  };

  const handleSelectSlot = (slot: string) => {
    setSelectedTimeSlot(slot);
    setStep(2); // Advance to form step
  };

  const handleToggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      if (exists) {
        return { ...prev, services: prev.services.filter((s) => s !== service) };
      }
      return { ...prev, services: [...prev.services, service] };
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setStep(3); // Advance to confirmed
  };

  const handleCopyMeetLink = () => {
    navigator.clipboard.writeText('https://meet.google.com/habib-design-meet');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2400);
  };

  return (
    <div
      ref={scrollContainerRef}
      id="contact-us-page-container"
      className={`fixed inset-0 z-40 overflow-y-auto overflow-x-hidden font-sans transition-colors duration-300 ${
        isDarkMode ? 'bg-[#090a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header */}
      <UniversalHeader
        onBack={onBack}
        currentPage="contact"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Main Page Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-24">
        
        {/* ========================================================================= */}
        {/* SECTION 1: EDITORIAL HEADER (MATCHING MY WORKS, ABOUT ME, SERVICES)       */}
        {/* ========================================================================= */}
        <section id="contact-hero-header" className="space-y-6 pb-10 sm:pb-14 border-b border-neutral-200 dark:border-neutral-800 mb-10 sm:mb-14">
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
                  { word: 'Contact', chars: ['C', 'o', 'n', 't', 'a', 'c', 't'] },
                  { word: 'Us', chars: ['U', 's'] },
                ].map((item, wordIdx) => (
                  <span
                    key={wordIdx}
                    className={`inline-block whitespace-nowrap ${wordIdx === 0 ? 'mr-[0.26em]' : ''}`}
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

            {/* Right: Subtitle flank */}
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
              className={`space-y-1.5 text-sm sm:text-base font-normal max-w-sm lg:pb-3 ${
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
                  Where ideas turn into identities,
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
                  className="leading-snug text-neutral-500 dark:text-neutral-400"
                >
                  crafting experiences that resonate.
                </motion.p>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Two-Column Master Canvas */}
        <div className="flex flex-col lg:flex-row items-start justify-start gap-8 lg:gap-10 xl:gap-12">
          
          {/* ========================================================================= */}
          {/* LEFT OUTSIDE COLUMN: Clean, Compact Editorial Copy & Social Links         */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-52 xl:w-56 shrink-0 space-y-6 pt-2">
            
            <div className="space-y-2">
              <h2 className="font-sans font-semibold text-lg sm:text-xl text-neutral-900 dark:text-white tracking-tight leading-snug">
                Let's Build Bold Together
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-normal leading-relaxed">
                Whether you're ready to start a project or just exploring, we'd love to hear from you.
              </p>
            </div>

            {/* Email link */}
            <div className="pt-1">
              <a
                href={`mailto:${HERO_DATA.email || 'shabib240240@gmail.com'}`}
                className="font-bold text-base sm:text-lg text-neutral-900 dark:text-white hover:text-[#ff4500] dark:hover:text-[#ff4500] transition-colors inline-block"
              >
                {HERO_DATA.email || 'shabib240240@gmail.com'}
              </a>
            </div>

            {/* Social channels */}
            <div className="space-y-2 pt-2 text-sm">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-neutral-800 dark:text-neutral-300 hover:text-neutral-500 dark:hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-neutral-800 dark:text-neutral-300 hover:text-neutral-500 dark:hover:text-white transition-colors"
              >
                Linkedin
              </a>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* RIGHT MAIN CARD CONTAINER: Modern Zero-Shadow Border Box                  */}
          {/* ========================================================================= */}
          <div className="flex-1 w-full border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#0c0d10] overflow-hidden">
            
            <AnimatePresence mode="wait">
              
              {/* --------------------------------------------------------------------- */}
              {/* STEP 1: CALENDAR & TIME SLOT SELECTION                                */}
              {/* --------------------------------------------------------------------- */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-neutral-800"
                >
                  
                  {/* Sub-column 1: Meeting Profile & Meta */}
                  <div className="w-full lg:w-60 xl:w-64 p-7 sm:p-8 space-y-6 flex flex-col justify-between shrink-0">
                    <div className="space-y-4">
                      {/* Logo Mark Icon */}
                      <div className="w-8 h-8 rounded-full bg-[#ff4500] text-white flex items-center justify-center font-serif font-bold text-sm select-none">
                        H
                      </div>
                      
                      <div className="space-y-1">
                        <span className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-medium">
                          Habib Studio
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                          Discovery Call
                        </h2>
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                        Book a 1:1 discovery call with Habib.<br />
                        Duration: 30 minutes
                      </p>
                    </div>

                    {/* Metadata Items */}
                    <div className="space-y-3.5 pt-6 border-t border-neutral-100 dark:border-neutral-800/80">
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                        <Clock className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                        <span>30m</span>
                      </div>

                      {/* Google Meet icon with real brand SVG */}
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                          <rect x="3" y="5" width="12" height="14" rx="2" fill="#00832d" />
                          <path d="M15 9.5L20.5 5.5V18.5L15 14.5V9.5Z" fill="#0066da" />
                          <path d="M3 7C3 5.89543 3.89543 5 5 5H9.5V12H3V7Z" fill="#00ac47" />
                          <path d="M9.5 12H15V19H13.5C12.3954 19 11.5 18.1046 11.5 17V12H9.5Z" fill="#ea4335" />
                          <path d="M3 12H9.5V19H5C3.89543 19 3 18.1046 3 17V12Z" fill="#2684fc" />
                          <path d="M9.5 5H13C14.1046 5 15 5.89543 15 7V12H9.5V5Z" fill="#ffba00" />
                        </svg>
                        <span>Google Meet</span>
                      </div>

                      {/* Timezone Switcher */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowTimezoneDropdown(!showTimezoneDropdown)}
                          className="flex items-center gap-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
                        >
                          <Globe className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                          <span>{selectedTimezone}</span>
                          <ChevronDown className="w-3.5 h-3.5 text-neutral-400 ml-0.5" />
                        </button>

                        {showTimezoneDropdown && (
                          <div className="absolute left-0 bottom-full mb-2 w-56 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-1 z-30">
                            {TIMEZONES.map((tz) => (
                              <button
                                key={tz.id}
                                type="button"
                                onClick={() => {
                                  setSelectedTimezone(tz.id);
                                  setShowTimezoneDropdown(false);
                                }}
                                className={`w-full text-left px-3 py-1.5 rounded-md text-xs transition-colors flex items-center justify-between ${
                                  selectedTimezone === tz.id
                                    ? 'bg-neutral-100 dark:bg-neutral-800 font-medium text-neutral-900 dark:text-white'
                                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                                }`}
                              >
                                <span>{tz.label}</span>
                                {selectedTimezone === tz.id && <Check className="w-3.5 h-3.5 text-neutral-900 dark:text-white" />}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Sub-column 2: Interactive Calendar Grid with generous outer blank space */}
                  <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center min-w-[320px]">
                    <div className="w-full max-w-[350px] sm:max-w-[360px] mx-auto space-y-5">
                      
                      {/* Month Navigator Header */}
                      <div className="flex items-center justify-between pb-1">
                        <h3 className="font-semibold text-base sm:text-lg text-neutral-900 dark:text-white tracking-tight">
                          {monthNames[currentMonth]} <span className="font-normal text-neutral-500 dark:text-neutral-400">{currentYear}</span>
                        </h3>
                        <div className="flex items-center gap-1 text-neutral-400">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            aria-label="Previous month"
                            className="p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            aria-label="Next month"
                            className="p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Day Names Row */}
                      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center">
                        {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => (
                          <div key={d} className="text-[11px] sm:text-xs font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider">
                            {d}
                          </div>
                        ))}
                      </div>

                      {/* Calendar Days Matrix - Bigger, Tightened, Reduced Cornerness */}
                      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center pt-1">
                        {/* Blank cells before start of month */}
                        {Array.from({ length: startDayOffset }).map((_, idx) => (
                          <div key={`empty-${idx}`} className="aspect-square w-full" />
                        ))}

                        {/* Day cells */}
                        {Array.from({ length: daysInCurrentMonth }).map((_, idx) => {
                          const dayNum = idx + 1;
                          const dateObj = new Date(currentYear, currentMonth, dayNum);
                          const dayOfWeek = dateObj.getDay();
                          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
                          const isSelected = selectedDay === dayNum;

                          // Availability dot on Day 3
                          const hasDot = dayNum === 3;

                          // Days 1 to 4 before the available commissions block in October 2026
                          const isPriorInactive = currentYear === 2026 && currentMonth === 9 && dayNum < 5;

                          if (isWeekend || isPriorInactive) {
                            return (
                              <button
                                key={`day-${dayNum}`}
                                type="button"
                                onClick={() => setSelectedDay(dayNum)}
                                className={`aspect-square w-full rounded-md flex flex-col items-center justify-center text-sm sm:text-base transition-colors cursor-pointer relative ${
                                  isSelected
                                    ? 'bg-[#2a2b2e] dark:bg-white text-white dark:text-neutral-900 font-semibold'
                                    : 'text-neutral-700 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 font-normal'
                                }`}
                              >
                                <span>{dayNum}</span>
                                {hasDot && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 dark:bg-white absolute bottom-1" />
                                )}
                              </button>
                            );
                          }

                          // Available weekday square box with reduced cornerness
                          return (
                            <button
                              key={`day-${dayNum}`}
                              type="button"
                              onClick={() => setSelectedDay(dayNum)}
                              className={`aspect-square w-full rounded-md flex items-center justify-center text-sm sm:text-base transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#2a2b2e] dark:bg-white text-white dark:text-neutral-900 font-semibold'
                                  : 'bg-[#eaedf0] dark:bg-[#1e1f24] hover:bg-[#dde1e7] dark:hover:bg-[#282a30] text-neutral-900 dark:text-neutral-100 font-medium'
                              }`}
                            >
                              <span>{dayNum}</span>
                            </button>
                          );
                        })}
                      </div>

                    </div>
                  </div>

                  {/* Sub-column 3: Time Slot Column with matching breathing room */}
                  <div className="w-full lg:w-56 p-7 sm:p-8 space-y-5 shrink-0">
                    
                    {/* Header: Selected day + 12h/24h Toggle Pill */}
                    <div className="flex items-center justify-between gap-2 pb-1">
                      <span className="font-semibold text-sm sm:text-base text-neutral-900 dark:text-white">
                        {selectedDateFormatted}
                      </span>
                      
                      {/* 12h / 24h Toggle */}
                      <div className="inline-flex items-center rounded-md border border-neutral-200 dark:border-neutral-800 p-0.5 bg-neutral-50 dark:bg-neutral-900 text-[11px] font-medium">
                        <button
                          type="button"
                          onClick={() => setIs24Hour(false)}
                          className={`px-2 py-0.5 rounded transition-colors ${
                            !is24Hour
                              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-semibold'
                              : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-white'
                          }`}
                        >
                          12h
                        </button>
                        <button
                          type="button"
                          onClick={() => setIs24Hour(true)}
                          className={`px-2 py-0.5 rounded transition-colors ${
                            is24Hour
                              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-semibold'
                              : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-white'
                          }`}
                        >
                          24h
                        </button>
                      </div>
                    </div>

                    {/* Time Slots List */}
                    <div className="space-y-2 pt-1">
                      {(is24Hour ? TIME_SLOTS_24H : TIME_SLOTS_12H).map((slot) => {
                        const isSlotSelected = selectedTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => handleSelectSlot(slot)}
                            className={`w-full py-2.5 px-4 text-center rounded-lg border text-sm font-medium transition-all cursor-pointer ${
                              isSlotSelected
                                ? 'border-neutral-900 dark:border-white bg-neutral-50 dark:bg-neutral-800 text-neutral-950 dark:text-white'
                                : 'border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:border-neutral-900 dark:hover:border-white bg-white dark:bg-transparent'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>

                  </div>

                </motion.div>
              )}

              {/* --------------------------------------------------------------------- */}
              {/* STEP 2: BOOKING FORM DETAILS (Image 2)                                */}
              {/* --------------------------------------------------------------------- */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col md:flex-row items-stretch divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800"
                >
                  
                  {/* Left Column: Meeting Summary & Confirmed Slot Details */}
                  <div className="w-full md:w-72 lg:w-80 p-6 sm:p-8 space-y-6 shrink-0">
                    <div className="space-y-4">
                      {/* Logo Icon */}
                      <div className="w-8 h-8 rounded-full bg-[#ff4500] text-white flex items-center justify-center font-serif font-bold text-sm select-none">
                        H
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-medium">
                          Habib Studio
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                          Discovery Call
                        </h2>
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                        Book a 1:1 discovery call with Habib.<br />
                        Duration: 30 minutes
                      </p>
                    </div>

                    {/* Confirmed Date & Time Block matching image */}
                    <div className="space-y-3.5 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                      
                      <div className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200">
                        <CalendarIcon className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <p className="font-medium text-neutral-900 dark:text-white">
                            {fullDateString}
                          </p>
                          <p className="text-neutral-500 dark:text-neutral-400 text-xs">
                            {selectedTimeSlot} – {calculateEndTime(selectedTimeSlot)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                        <Clock className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                        <span>30m</span>
                      </div>

                      <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                          <rect x="3" y="5" width="12" height="14" rx="2" fill="#00832d" />
                          <path d="M15 9.5L20.5 5.5V18.5L15 14.5V9.5Z" fill="#0066da" />
                          <path d="M3 7C3 5.89543 3.89543 5 5 5H9.5V12H3V7Z" fill="#00ac47" />
                          <path d="M9.5 12H15V19H13.5C12.3954 19 11.5 18.1046 11.5 17V12H9.5Z" fill="#ea4335" />
                          <path d="M3 12H9.5V19H5C3.89543 19 3 18.1046 3 17V12Z" fill="#2684fc" />
                          <path d="M9.5 5H13C14.1046 5 15 5.89543 15 7V12H9.5V5Z" fill="#ffba00" />
                        </svg>
                        <span>Google Meet</span>
                      </div>

                      <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                        <Globe className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                        <span>{selectedTimezone}</span>
                      </div>

                    </div>
                  </div>

                  {/* Right Column: Full Cal Form */}
                  <div className="flex-1 p-6 sm:p-8">
                    <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-5">
                      
                      {/* 1. Your Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                          Your name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                        />
                      </div>

                      {/* 2. Organization Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                          Organization Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your Organization Name"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                        />
                      </div>

                      {/* 3. Email Address */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                          Email address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                        />
                      </div>

                      {/* 4. Phone Number with Flag Selector */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                            Phone number *
                          </label>
                          <Info className="w-3.5 h-3.5 text-neutral-400" />
                        </div>
                        <div className="flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 overflow-hidden focus-within:border-neutral-900 dark:focus-within:border-white transition-colors">
                          <div className="relative border-r border-neutral-200 dark:border-neutral-700">
                            <select
                              value={formData.countryCode}
                              onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                              className="appearance-none bg-transparent pl-3 pr-7 py-2.5 text-xs text-neutral-800 dark:text-neutral-200 cursor-pointer focus:outline-none"
                            >
                              {COUNTRY_CODES.map((c) => (
                                <option key={c.code} value={c.code} className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">
                                  {c.flag} {c.code}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="w-3 h-3 text-neutral-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                          <input
                            type="tel"
                            required
                            placeholder="Phone number"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="flex-1 px-3 py-2.5 bg-transparent text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* 5. Social Link */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                          Social Link
                        </label>
                        <input
                          type="text"
                          placeholder="Your Social Link (optional)"
                          value={formData.socialLink}
                          onChange={(e) => setFormData({ ...formData, socialLink: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                        />
                      </div>

                      {/* 6. Budget */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                          Budget *
                        </label>
                        <div className="relative">
                          <select
                            required
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="w-full appearance-none px-3.5 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white cursor-pointer focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                          >
                            {BUDGET_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-neutral-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      {/* 7. What services are you interested in? */}
                      <div className="space-y-2.5 pt-1">
                        <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                          What services are you interested in? *
                        </label>
                        <div className="space-y-2">
                          {SERVICES_LIST.map((srv) => {
                            const isChecked = formData.services.includes(srv);
                            return (
                              <label
                                key={srv}
                                className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 cursor-pointer select-none"
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => handleToggleService(srv)}
                                  className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white focus:ring-0 cursor-pointer accent-neutral-900 dark:accent-neutral-100"
                                />
                                <span>{srv}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* 8. Additional Notes */}
                      <div className="space-y-1.5 pt-1">
                        <label className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                          Additional notes *
                        </label>
                        <textarea
                          rows={3}
                          required
                          placeholder="Please share anything that will help prepare for our meeting."
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors resize-y"
                        />
                      </div>

                      {/* Disclaimer */}
                      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 pt-1 leading-normal">
                        By proceeding, you agree to Cal.com's <span className="underline hover:text-neutral-900 dark:hover:text-white cursor-pointer">Terms</span> and <span className="underline hover:text-neutral-900 dark:hover:text-white cursor-pointer">Privacy Policy</span>.
                      </p>

                      {/* Action Buttons at Bottom Right */}
                      <div className="flex items-center justify-end gap-3 pt-3">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="px-4 py-2 text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          Confirm
                        </button>
                      </div>

                    </form>
                  </div>

                </motion.div>
              )}

              {/* --------------------------------------------------------------------- */}
              {/* STEP 3: MEETING CONFIRMED SCREEN                                      */}
              {/* --------------------------------------------------------------------- */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 sm:p-12 lg:p-16 text-center space-y-6 max-w-2xl mx-auto"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                      This meeting is scheduled
                    </h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
                      We sent an invitation email to <span className="font-semibold text-neutral-900 dark:text-white">{formData.email}</span> with calendar invite details and the video conference link.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 text-left space-y-3 bg-neutral-50/50 dark:bg-neutral-900/40">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#ff4500] text-white flex items-center justify-center font-serif font-bold text-xs select-none">
                        H
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-neutral-900 dark:text-white">
                          Project Discovery with Habib
                        </p>
                        <p className="text-xs text-neutral-500">
                          {fullDateString} · {selectedTimeSlot} – {calculateEndTime(selectedTimeSlot)} ({selectedTimezone})
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                          <rect x="3" y="5" width="12" height="14" rx="2" fill="#00832d" />
                          <path d="M15 9.5L20.5 5.5V18.5L15 14.5V9.5Z" fill="#0066da" />
                          <path d="M3 7C3 5.89543 3.89543 5 5 5H9.5V12H3V7Z" fill="#00ac47" />
                          <path d="M9.5 12H15V19H13.5C12.3954 19 11.5 18.1046 11.5 17V12H9.5Z" fill="#ea4335" />
                          <path d="M3 12H9.5V19H5C3.89543 19 3 18.1046 3 17V12Z" fill="#2684fc" />
                          <path d="M9.5 5H13C14.1046 5 15 5.89543 15 7V12H9.5V5Z" fill="#ffba00" />
                        </svg>
                        <span className="font-mono text-neutral-600 dark:text-neutral-400">meet.google.com/habib-design-meet</span>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyMeetLink}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-neutral-200 dark:border-neutral-700 hover:bg-white dark:hover:bg-neutral-800 font-medium text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer w-fit"
                      >
                        {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedLink ? 'Copied' : 'Copy link'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setFormData({
                          name: '',
                          organization: '',
                          email: '',
                          countryCode: '+91',
                          phone: '',
                          socialLink: '',
                          budget: 'Select a Budget',
                          services: [],
                          notes: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                    >
                      Schedule another meeting
                    </button>
                    <button
                      type="button"
                      onClick={onNavigateHome || onBack}
                      className="px-5 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Return to Home
                    </button>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>

          </div>

        </div>

      </main>

      {/* Main Footer Component */}
      <Footer 
        onNavigate={(target) => {
          if (target === 'services') onOpenMyServices?.();
          else if (target === 'portfolio') onOpenMyWork?.();
          else if (target === 'why-hire-me') onOpenAboutMe?.();
          else onNavigateHome?.();
        }}
        onOpenMyServices={onOpenMyServices}
        onOpenMyWork={onOpenMyWork}
        onOpenAboutMe={onOpenAboutMe}
        variant={isDarkMode ? 'dark' : 'light'}
        theme={isDarkMode ? 'dark' : 'light'}
        bgClassName={isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'}
      />
    </div>
  );
};
