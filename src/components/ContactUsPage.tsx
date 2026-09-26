import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  MessageSquare, 
  Calendar, 
  Globe, 
  ArrowUpRight, 
  ArrowRight, 
  ShieldCheck, 
  HelpCircle, 
  Sun, 
  Moon, 
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Laptop,
  Palette,
  Layout,
  Layers,
  Sparkle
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

interface InquiryFormData {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

const SERVICES_OPTIONS = [
  { id: 'branding', label: 'Brand & Identity', icon: Palette },
  { id: 'web-dev', label: 'Web Design & Dev', icon: Laptop },
  { id: 'ui-ux', label: 'UI/UX Product Design', icon: Layout },
  { id: 'posters', label: 'Poster & Graphics', icon: Layers },
  { id: 'consulting', label: 'Design Consultation', icon: Sparkles },
];

const BUDGET_OPTIONS = [
  '< $3,000',
  '$3,000 – $7,500',
  '$7,500 – $15,000',
  '$15,000 – $30,000',
  '$30,000+',
  'Flexible',
];

const TIMELINE_OPTIONS = [
  'Urgent (< 2 weeks)',
  '1 – 2 Months',
  '3 – 4 Months',
  'Flexible / Ongoing',
];

const FAQS = [
  {
    q: 'How quickly can we start our collaboration?',
    a: 'Typical onboarding takes 3–5 business days after contract signing and deposit confirmation. For urgent milestones, expedited sprint schedules can be arranged.',
  },
  {
    q: 'How do you handle international time zones?',
    a: 'Based in Kathmandu (UTC+5:45), I overlap seamlessly with European mornings, US Eastern early mornings, and Australian business afternoons with asynchronous Slack and Loom workflows.',
  },
  {
    q: 'Do you provide full-stack web development as well as design?',
    a: 'Yes. Beyond Figma and brand identity, I engineer high-performance web applications in React 19, TypeScript, Tailwind CSS, Next.js, and headless CMS platforms.',
  },
  {
    q: 'Can you sign a Non-Disclosure Agreement (NDA)?',
    a: 'Absolutely. A mutual NDA can be signed prior to exchanging proprietary wireframes, business models, or sensitive product specifications.',
  },
];

const SOCIAL_CHANNELS = [
  { name: 'Dribbble', handle: '@habib_ui', url: 'https://dribbble.com', role: 'Design Shots & WIP' },
  { name: 'Behance', handle: 'habib-creatives', url: 'https://behance.net', role: 'Full Case Studies' },
  { name: 'GitHub', handle: 'habib-dev', url: 'https://github.com', role: 'Open Source & Code' },
  { name: 'LinkedIn', handle: 'bibash-habib', url: 'https://linkedin.com', role: 'Professional Network' },
  { name: 'Instagram', handle: '@habib.folio', url: 'https://instagram.com', role: 'Visual Diary' },
];

export const ContactUsPage: React.FC<ContactUsPageProps> = ({
  onBack,
  onNavigateHome,
  onOpenMyWork,
  onOpenMyServices,
  onOpenAboutMe,
  isDarkMode = false,
}) => {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [currentTime, setCurrentTime] = useState<string>('');

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    company: '',
    service: 'Brand & Identity',
    budget: '$7,500 – $15,000',
    timeline: '1 – 2 Months',
    message: '',
  });

  // Keep live Kathmandu local time indicator
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kathmandu',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setCurrentTime(timeStr);
      } catch {
        setCurrentTime('12:00 PM (NPT)');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to top on mount
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

  const handleCopyEmail = () => {
    const emailToCopy = HERO_DATA.email || 'shabib240240@gmail.com';
    navigator.clipboard.writeText(emailToCopy);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+977-9800000000');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    setIsSubmitting(true);
    // Simulate real network submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      service: 'Brand & Identity',
      budget: '$7,500 – $15,000',
      timeline: '1 – 2 Months',
      message: '',
    });
  };

  return (
    <div
      ref={scrollContainerRef}
      id="contact-us-page-container"
      className={`fixed inset-0 z-40 overflow-y-auto overflow-x-hidden font-sans transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-white text-[#111827]'
      }`}
    >
      {/* Universal Sticky Header */}
      <UniversalHeader
        onBack={onBack}
        currentPage="contact"
        scrollContainerRef={scrollContainerRef}
        theme={isDarkMode ? 'dark' : 'light'}
      />

      {/* Main Page Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-10 sm:pb-16 lg:pb-20">
        
        {/* ========================================================================= */}
        {/* SECTION 1: EDITORIAL HEADER & AVAILABILITY STATUS                         */}
        {/* ========================================================================= */}
        <section id="contact-hero" className="space-y-8 sm:space-y-12 pb-12 sm:pb-16 border-b border-neutral-200 dark:border-neutral-800">
          
          {/* Top Row: Giant Heading on Left, Metadata & Coordinates on Right */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
            
            {/* Left: Giant Display Heading with Organic Accent */}
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#ff4500]/10 text-[#ff4500] border border-[#ff4500]/20">
                <span className="w-2 h-2 rounded-full bg-[#ff4500] animate-pulse" />
                Open For Commissions · 2026
              </div>
              <h1 className={`font-sans text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-normal tracking-[-0.04em] leading-[0.9] select-none ${
                isDarkMode ? 'text-white' : 'text-[#050505]'
              }`}>
                Let’s <span className="text-[#ff4500]">Connect</span>
              </h1>
              <p className={`text-base sm:text-lg max-w-xl font-normal leading-relaxed pt-2 ${
                isDarkMode ? 'text-neutral-400' : 'text-neutral-600'
              }`}>
                Have a new venture, product redesign, or high-stakes brand identity? Tell me about your timeline and vision.
              </p>
            </div>

            {/* Right: Studio Coordinates & Time */}
            <div className={`space-y-3 text-sm font-normal max-w-sm lg:pb-3 ${
              isDarkMode ? 'text-neutral-300' : 'text-[#18181b]'
            }`}>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#ff4500] shrink-0" />
                <span className="tracking-tight">Kathmandu, Nepal · 27.7172° N, 85.3240° E</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#ff4500] shrink-0" />
                <span className="font-mono text-xs tracking-wide">
                  Local Time: <span className="font-semibold text-[#ff4500]">{currentTime || 'UTC+5:45'}</span>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Guaranteed response within 24 hours</span>
              </div>
            </div>

          </div>

          {/* Quick Direct Channel Cards (Email / Phone / Location / Meeting) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-2">
            
            {/* Card 1: Direct Primary Email */}
            <div className={`p-5 sm:p-6 rounded-[22px] border transition-all duration-300 hover:shadow-lg ${
              isDarkMode 
                ? 'bg-[#121316] border-neutral-800 hover:border-neutral-700' 
                : 'bg-neutral-50 border-neutral-200/90 hover:border-neutral-300'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[#ff4500]/10 text-[#ff4500] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`p-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    copiedEmail
                      ? 'bg-emerald-500/10 text-emerald-600'
                      : isDarkMode
                      ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white'
                      : 'hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900'
                  }`}
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold mb-1">
                Primary Email
              </p>
              <a
                href={`mailto:${HERO_DATA.email || 'shabib240240@gmail.com'}`}
                className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white hover:text-[#ff4500] transition-colors truncate block"
              >
                {HERO_DATA.email || 'shabib240240@gmail.com'}
              </a>
            </div>

            {/* Card 2: Secondary / Studio Inquiries */}
            <div className={`p-5 sm:p-6 rounded-[22px] border transition-all duration-300 hover:shadow-lg ${
              isDarkMode 
                ? 'bg-[#121316] border-neutral-800 hover:border-neutral-700' 
                : 'bg-neutral-50 border-neutral-200/90 hover:border-neutral-300'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[#ff4500]/10 text-[#ff4500] flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                  Available
                </span>
              </div>
              <p className="text-xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold mb-1">
                Design Studio
              </p>
              <a
                href="mailto:bibash.design@gmail.com"
                className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white hover:text-[#ff4500] transition-colors truncate block"
              >
                bibash.design@gmail.com
              </a>
            </div>

            {/* Card 3: Direct Phone & WhatsApp */}
            <div className={`p-5 sm:p-6 rounded-[22px] border transition-all duration-300 hover:shadow-lg ${
              isDarkMode 
                ? 'bg-[#121316] border-neutral-800 hover:border-neutral-700' 
                : 'bg-neutral-50 border-neutral-200/90 hover:border-neutral-300'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[#ff4500]/10 text-[#ff4500] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className={`p-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    copiedPhone
                      ? 'bg-emerald-500/10 text-emerald-600'
                      : isDarkMode
                      ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white'
                      : 'hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900'
                  }`}
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold mb-1">
                WhatsApp & Direct
              </p>
              <a
                href="tel:+9779800000000"
                className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white hover:text-[#ff4500] transition-colors truncate block"
              >
                +977 (980) 000-0000
              </a>
            </div>

            {/* Card 4: 15-Min Discovery Call */}
            <div className={`p-5 sm:p-6 rounded-[22px] border transition-all duration-300 hover:shadow-lg ${
              isDarkMode 
                ? 'bg-[#121316] border-neutral-800 hover:border-neutral-700' 
                : 'bg-neutral-50 border-neutral-200/90 hover:border-neutral-300'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[#ff4500]/10 text-[#ff4500] flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400" />
              </div>
              <p className="text-xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold mb-1">
                Virtual Coffee
              </p>
              <a
                href={`mailto:${HERO_DATA.email || 'shabib240240@gmail.com'}?subject=Discovery%20Call%20Request`}
                className="text-sm sm:text-base font-semibold text-[#ff4500] hover:underline truncate block"
              >
                Book 15-Min Intro ↗
              </a>
            </div>

          </div>

        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: INTERACTIVE PROJECT INQUIRY FORM & STUDIO INTEL                */}
        {/* ========================================================================= */}
        <section id="contact-form-section" className="py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            
            {/* Left 7 Cols: The Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className={`p-6 sm:p-10 rounded-[28px] border shadow-xl relative overflow-hidden transition-colors ${
                isDarkMode 
                  ? 'bg-[#111215] border-neutral-800/90' 
                  : 'bg-white border-neutral-200/90'
              }`}>
                {/* Subtle orange accent glow inside card */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff4500]/5 rounded-full blur-[100px] pointer-events-none" />

                <div className="relative z-10">
                  <div className="space-y-2 mb-8">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                      Start a Project Inquiry
                    </h2>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                      Fill in the brief below. I review all inquiries personally and reply within one business day.
                    </p>
                  </div>

                  {/* Form Submission Success Banner */}
                  <AnimatePresence>
                    {isSubmitted ? (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className={`p-8 rounded-2xl border text-center space-y-4 my-6 ${
                          isDarkMode
                            ? 'bg-emerald-950/20 border-emerald-800/40 text-neutral-100'
                            : 'bg-emerald-50 border-emerald-200 text-neutral-900'
                        }`}
                      >
                        <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                          <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h3 className="font-display font-semibold text-xl sm:text-2xl text-emerald-600 dark:text-emerald-400">
                          Thank You, {formData.name || 'Friend'}!
                        </h3>
                        <p className="text-sm max-w-md mx-auto text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          Your project brief has been received. I am reviewing your scope for <span className="font-semibold text-neutral-900 dark:text-white">{formData.service}</span> and will reply directly to <span className="font-semibold text-[#ff4500]">{formData.email}</span> within 24 hours.
                        </p>
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={handleResetForm}
                            className="px-5 py-2 rounded-full text-xs font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-90 transition-opacity cursor-pointer"
                          >
                            Send Another Message
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
                        
                        {/* 1. Name & Email Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label 
                              htmlFor="contact-name" 
                              className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400"
                            >
                              Your Name <span className="text-[#ff4500]">*</span>
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="e.g. Alex Morgan"
                              className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#ff4500]/30 focus:border-[#ff4500] ${
                                isDarkMode 
                                  ? 'bg-[#18191d] border-neutral-700 text-white placeholder-neutral-500' 
                                  : 'bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400'
                              }`}
                            />
                          </div>

                          <div className="space-y-2">
                            <label 
                              htmlFor="contact-email" 
                              className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400"
                            >
                              Email Address <span className="text-[#ff4500]">*</span>
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="e.g. alex@company.com"
                              className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#ff4500]/30 focus:border-[#ff4500] ${
                                isDarkMode 
                                  ? 'bg-[#18191d] border-neutral-700 text-white placeholder-neutral-500' 
                                  : 'bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400'
                              }`}
                            />
                          </div>
                        </div>

                        {/* 2. Company / Organization (Optional) */}
                        <div className="space-y-2">
                          <label 
                            htmlFor="contact-company" 
                            className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400"
                          >
                            Company / Venture (Optional)
                          </label>
                          <input
                            id="contact-company"
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="e.g. Acme Studios or Early-stage AI Startup"
                            className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#ff4500]/30 focus:border-[#ff4500] ${
                              isDarkMode 
                                  ? 'bg-[#18191d] border-neutral-700 text-white placeholder-neutral-500' 
                                  : 'bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400'
                            }`}
                          />
                        </div>

                        {/* 3. Service Requirement Selection */}
                        <div className="space-y-2.5">
                          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                            Service Needed <span className="text-[#ff4500]">*</span>
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                            {SERVICES_OPTIONS.map((srv) => {
                              const isSelected = formData.service === srv.label;
                              const Icon = srv.icon;
                              return (
                                <button
                                  key={srv.id}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, service: srv.label })}
                                  className={`p-3 rounded-xl text-left border text-xs font-medium transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#ff4500] text-white border-[#ff4500] shadow-md shadow-[#ff4500]/20'
                                      : isDarkMode
                                      ? 'bg-[#18191d] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                                      : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:border-neutral-300'
                                  }`}
                                >
                                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#ff4500]'}`} />
                                  <span>{srv.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 4. Estimated Budget Range */}
                        <div className="space-y-2.5">
                          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                            Estimated Budget
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {BUDGET_OPTIONS.map((b) => {
                              const isSelected = formData.budget === b;
                              return (
                                <button
                                  key={b}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, budget: b })}
                                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                                    isSelected
                                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 border-neutral-950 dark:border-white font-semibold'
                                      : isDarkMode
                                      ? 'bg-neutral-900/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                                      : 'bg-neutral-100 border-neutral-300/80 text-neutral-700 hover:border-neutral-400'
                                  }`}
                                >
                                  {b}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 5. Timeline */}
                        <div className="space-y-2.5">
                          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 block">
                            Target Launch Timeline
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {TIMELINE_OPTIONS.map((t) => {
                              const isSelected = formData.timeline === t;
                              return (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, timeline: t })}
                                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                                    isSelected
                                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 border-neutral-950 dark:border-white font-semibold'
                                      : isDarkMode
                                      ? 'bg-neutral-900/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                                      : 'bg-neutral-100 border-neutral-300/80 text-neutral-700 hover:border-neutral-400'
                                  }`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 6. Message / Scope Details */}
                        <div className="space-y-2">
                          <label 
                            htmlFor="contact-message" 
                            className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400"
                          >
                            Project Vision & Objectives <span className="text-[#ff4500]">*</span>
                          </label>
                          <textarea
                            id="contact-message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Tell me about what you are building, existing websites/links, core goals, and any specific aesthetic inspirations..."
                            className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#ff4500]/30 focus:border-[#ff4500] resize-y ${
                              isDarkMode 
                                ? 'bg-[#18191d] border-neutral-700 text-white placeholder-neutral-500' 
                                : 'bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400'
                            }`}
                          />
                        </div>

                        {/* Submit Action Button */}
                        <div className="pt-2">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#ff4500] hover:bg-[#e03d00] text-white font-semibold text-sm shadow-xl shadow-[#ff4500]/25 transition-all duration-300 hover:scale-101 active:scale-98 cursor-pointer disabled:opacity-50"
                          >
                            {isSubmitting ? (
                              <>
                                <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                <span>Transmitting Brief...</span>
                              </>
                            ) : (
                              <>
                                <span>Send Project Inquiry</span>
                                <Send className="w-4 h-4 -rotate-12 translate-y-[-1px]" />
                              </>
                            )}
                          </button>
                        </div>

                      </form>
                    )}
                  </AnimatePresence>

                </div>
              </div>
            </div>

            {/* Right 5 Cols: Social Ecosystem, Guarantees & FAQs */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Studio Collaboration Guarantees */}
              <div className={`p-6 sm:p-7 rounded-[26px] border transition-colors ${
                isDarkMode ? 'bg-[#121316] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
              }`}>
                <h3 className="font-display font-semibold text-lg text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#ff4500]" />
                  <span>The Habib Guarantee</span>
                </h3>
                <ul className="space-y-3.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff4500] mt-2 shrink-0" />
                    <span><strong className="text-neutral-900 dark:text-white">Direct Principal Access:</strong> You collaborate exclusively with me—no outsourced juniors or account managers.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff4500] mt-2 shrink-0" />
                    <span><strong className="text-neutral-900 dark:text-white">Production-Ready Engineering:</strong> Pixel-perfect design systems paired with clean TypeScript and React 19 source code.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff4500] mt-2 shrink-0" />
                    <span><strong className="text-neutral-900 dark:text-white">Milestone Transparency:</strong> Weekly sprint demos, shared Figma files, and continuous Loom walk-throughs.</span>
                  </li>
                </ul>
              </div>

              {/* Verified Design & Social Networks */}
              <div className={`p-6 sm:p-7 rounded-[26px] border transition-colors ${
                isDarkMode ? 'bg-[#121316] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
              }`}>
                <h3 className="font-display font-semibold text-lg text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#ff4500]" />
                  <span>Verified Online Networks</span>
                </h3>
                <div className="space-y-2.5">
                  {SOCIAL_CHANNELS.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${
                        isDarkMode
                          ? 'bg-[#18191d] border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-800/50'
                          : 'bg-white border-neutral-200/80 hover:border-neutral-300 hover:bg-neutral-100/50'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                          {item.role} · <span className="font-mono text-[#ff4500]">{item.handle}</span>
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-[#ff4500] transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Frequently Asked Inquiries */}
              <div className={`p-6 sm:p-7 rounded-[26px] border transition-colors ${
                isDarkMode ? 'bg-[#121316] border-neutral-800' : 'bg-neutral-50 border-neutral-200'
              }`}>
                <h3 className="font-display font-semibold text-lg text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#ff4500]" />
                  <span>Frequently Asked</span>
                </h3>
                <div className="space-y-3">
                  {FAQS.map((faq, idx) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div 
                        key={faq.q}
                        className={`border rounded-xl transition-all overflow-hidden ${
                          isDarkMode ? 'border-neutral-800' : 'border-neutral-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveFaq(isOpen ? null : idx)}
                          className="w-full p-3.5 text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="text-neutral-900 dark:text-white">{faq.q}</span>
                          <ChevronDown className={`w-4 h-4 text-[#ff4500] transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`} />
                        </button>
                        {isOpen && (
                          <div className={`px-3.5 pb-3.5 text-xs leading-relaxed ${
                            isDarkMode ? 'text-neutral-400' : 'text-neutral-600'
                          }`}>
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3: BOTTOM EDITORIAL BANNER                                        */}
        {/* ========================================================================= */}
        <section className={`mt-8 sm:mt-12 p-8 sm:p-12 lg:p-16 rounded-[32px] text-white relative overflow-hidden ${
          isDarkMode ? 'bg-[#16171b] border border-neutral-800' : 'bg-[#111215]'
        }`}>
          {/* Ambient orange lighting */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff4500]/15 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#ff4500]/20 text-[#ff4500] uppercase tracking-wider">
                Direct Collaboration
              </span>
              <h3 className="font-display font-normal text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                Prefer to explore previous works first?
              </h3>
              <p className="text-sm sm:text-base text-neutral-400 max-w-lg">
                Inspect 85+ production design case studies, design systems, and vector identities.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenMyWork}
                className="px-6 py-3 rounded-full bg-white text-neutral-950 hover:bg-neutral-100 font-semibold text-sm transition-all duration-300 shadow-md cursor-pointer hover:scale-102"
              >
                Browse Works
              </button>
              <button
                type="button"
                onClick={onOpenMyServices}
                className="px-6 py-3 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-sm transition-all duration-300 border border-neutral-700 cursor-pointer"
              >
                View Services
              </button>
            </div>
          </div>
        </section>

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
        theme={isDarkMode ? 'dark' : 'light'}
      />
    </div>
  );
};
