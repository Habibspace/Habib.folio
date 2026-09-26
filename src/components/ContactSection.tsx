import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  ArrowRight,
  ChevronDown,
  Compass,
  Code2,
  Layers,
  Zap,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_DATA } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [quickEmail, setQuickEmail] = useState('');
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: 'Logo & Branding',
    message: '',
  });

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEmail || !quickEmail.includes('@')) return;
    setFormData((prev) => ({ ...prev, email: quickEmail }));
    setShowInquiryForm(true);
    
    // Smooth scroll to inquiry form after reveal
    setTimeout(() => {
      const formElement = document.getElementById('project-inquiry-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const serviceOptions = [
    { label: 'Logo & Branding', icon: Compass },
    { label: 'Web Design & Dev', icon: Code2 },
    { label: 'Poster & Graphics', icon: Layers },
    { label: 'Complete Design System', icon: Zap },
  ];

  return (
    <section 
      id="contact" 
      className="relative w-full bg-white dark:bg-[#050505] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-neutral-200 dark:border-neutral-800 transition-colors duration-300"
    >
      {/* Background Ambience Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] rounded-full bg-orange-500/5 blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-display font-normal text-3xl sm:text-5xl md:text-6xl text-neutral-900 dark:text-white tracking-tight leading-[1.12] transition-colors duration-300">
            Have an Awesome Project Idea? <br className="hidden sm:block" />
            <span className="text-[#ff4500]">Let’s Discuss</span>
          </h2>

          <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base font-normal max-w-lg mx-auto leading-relaxed pt-1 transition-colors duration-300">
            Ready to bring your product vision to life with precision craft, conversion-focused UX architecture, and memorable visual systems.
          </p>

          {/* Quick Email Pill Input Bar */}
          <div className="pt-3 max-w-lg mx-auto w-full">
            <form 
              onSubmit={handleQuickSubmit}
              className="relative flex flex-col sm:flex-row items-center w-full p-1.5 sm:p-2 rounded-2xl sm:rounded-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 shadow-md transition-all duration-300 focus-within:border-[#ff4500] focus-within:ring-2 focus-within:ring-[#ff4500]/20 focus-within:bg-white dark:focus-within:bg-neutral-800 gap-2 sm:gap-0"
            >
              <div className="hidden sm:flex pl-3.5 sm:pl-4 text-neutral-500 shrink-0">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-500 dark:text-neutral-400" />
              </div>
              
              <input
                id="quick-email-input"
                type="email"
                required
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-3 py-2 sm:py-2.5 bg-transparent text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-xs sm:text-sm font-normal focus:outline-none text-center sm:text-left"
              />

              <button
                id="quick-email-submit-btn"
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-[#ff4500] hover:bg-[#ff5722] text-white font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-md hover:shadow-orange-500/30 whitespace-nowrap cursor-pointer active:scale-95 shrink-0"
              >
                <span>{showInquiryForm ? "Details Below" : "Let's Talk"}</span>
                {showInquiryForm ? (
                  <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Expandable Project Inquiry Form Container */}
        <AnimatePresence>
          {showInquiryForm && (
            <motion.div
              id="project-inquiry-form"
              initial={{ opacity: 0, height: 0, y: 20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: 20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl mx-auto w-full overflow-hidden"
            >
              <div className="p-7 sm:p-9 md:p-11 rounded-[18px] sm:rounded-[22px] bg-white dark:bg-[#111215] border border-neutral-200/90 dark:border-neutral-800 shadow-2xl relative overflow-hidden transition-colors duration-300">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-36 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  {/* Form Header */}
                  <div className="mb-8 pb-5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-normal text-xl sm:text-2xl text-neutral-900 dark:text-white tracking-tight">
                        Project Inquiry Brief
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                        Tell us more about your timeline, deliverables, and vision.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowInquiryForm(false)}
                      className="text-xs text-neutral-400 hover:text-neutral-700 underline cursor-pointer"
                    >
                      Hide
                    </button>
                  </div>

                  {submitted ? (
                    <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-400">
                      <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="font-display font-normal text-2xl text-neutral-900 tracking-tight">
                        Project Brief Received!
                      </h3>
                      <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                        Thank you for getting in touch, <span className="text-neutral-900 font-semibold">{formData.name || 'there'}</span>. We will review your project requirements and reach out via <span className="text-orange-600 font-medium">{formData.email}</span> within 24 hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            serviceType: 'Logo & Branding',
                            message: '',
                          });
                        }}
                        className="mt-4 px-6 py-2.5 rounded-full bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        Submit Another Brief
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      
                      {/* Name & Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block">
                            Your Name <span className="text-[#ff4500]">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Alex Morgan"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-sm font-normal focus:outline-none focus:border-[#ff4500] focus:ring-1 focus:ring-[#ff4500] focus:bg-white dark:focus:bg-neutral-800 transition-colors"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block">
                            Email Address <span className="text-[#ff4500]">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-sm font-normal focus:outline-none focus:border-[#ff4500] focus:ring-1 focus:ring-[#ff4500] focus:bg-white dark:focus:bg-neutral-800 transition-colors"
                          />
                        </div>
                      </div>

                      {/* Service Selection */}
                      <div className="space-y-2.5">
                        <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block">
                          Select Required Services
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                          {serviceOptions.map(({ label, icon: IconComponent }) => (
                            <button
                              type="button"
                              key={label}
                              onClick={() => setFormData({ ...formData, serviceType: label })}
                              className={`flex items-center gap-2.5 text-left px-3.5 py-3 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                                formData.serviceType === label
                                  ? 'bg-orange-50/80 dark:bg-orange-950/40 border-[#ff4500] text-neutral-900 dark:text-white font-semibold shadow-xs'
                                  : 'bg-neutral-50 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800'
                              }`}
                            >
                              <IconComponent className={`w-4 h-4 shrink-0 ${formData.serviceType === label ? 'text-[#ff4500]' : 'text-neutral-500 dark:text-neutral-400'}`} />
                              <span className="truncate">{label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Project Details Textarea */}
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block">
                          Project Vision & Deliverables <span className="text-[#ff4500]">*</span>
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Tell us about your project vision, target audience, core deliverables, and key milestones..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-sm font-normal focus:outline-none focus:border-[#ff4500] focus:ring-1 focus:ring-[#ff4500] focus:bg-white dark:focus:bg-neutral-800 transition-colors resize-none leading-relaxed"
                        />
                      </div>

                      {/* High-Impact Submit Button */}
                      <button
                        type="submit"
                        id="submit-inquiry-btn"
                        className="w-full py-4 rounded-xl bg-[#ff4500] hover:bg-[#ff5722] text-white font-semibold text-sm tracking-wide transition-all duration-300 shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                      >
                        <span>Send Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
