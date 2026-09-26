import React, { useState } from 'react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Award, 
  CheckCircle2, 
  Layers, 
  Calendar, 
  User, 
  Sparkles, 
  Palette, 
  Type, 
  Check,
  Eye,
  ExternalLink
} from 'lucide-react';
import { Project } from '../types';

interface StandardCaseStudyProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  prevProject: Project;
  nextProject: Project;
}

export const StandardCaseStudy: React.FC<StandardCaseStudyProps> = ({
  project,
  onClose,
  onSelectProject,
  prevProject,
  nextProject,
}) => {
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 lg:p-6 bg-black/90 backdrop-blur-md overflow-hidden animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget && !selectedGalleryImg) onClose();
      }}
    >
      {/* Lightbox Modal for Gallery Images */}
      {selectedGalleryImg && (
        <div 
          className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4 sm:p-8 animate-in fade-in"
          onClick={() => setSelectedGalleryImg(null)}
        >
          <button 
            onClick={() => setSelectedGalleryImg(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
            aria-label="Close image preview"
          >
            <X className="w-6 h-6" />
          </button>
          <img 
            src={selectedGalleryImg} 
            alt="Enlarged gallery preview" 
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" 
          />
        </div>
      )}

      {/* Main Container */}
      <div
        id="project-modal-content"
        className="relative w-full max-w-6xl h-full md:h-[94vh] bg-[#0E1117] text-slate-100 md:rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-slate-800"
      >
        {/* Top Control Bar with Close & Project Nav */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-slate-800/80 bg-[#0E1117]/95 backdrop-blur-md z-30 sticky top-0">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider font-semibold rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
              {project.category}
            </span>
            <span className="text-sm font-semibold text-white truncate max-w-[200px] sm:max-w-md">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Quick Prev / Next */}
            <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-full border border-slate-800">
              <button
                onClick={() => onSelectProject(prevProject)}
                className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all flex items-center gap-1.5"
                title={`Previous: ${prevProject.title}`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Prev</span>
              </button>
              <button
                onClick={() => onSelectProject(nextProject)}
                className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all flex items-center gap-1.5"
                title={`Next: ${nextProject.title}`}
              >
                <span className="hidden md:inline">Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Close Modal Button */}
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 hover:bg-amber-500 hover:text-black text-slate-300 transition-colors shadow-sm"
              aria-label="Close project modal"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Modal Scroll Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 sm:p-10 lg:p-12 space-y-12 max-w-5xl mx-auto w-full">
          {/* 1. Project Hero Header */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-amber-400/90 flex items-center gap-1.5 bg-amber-950/40 px-3 py-1 rounded-full border border-amber-800/40">
                <Sparkles className="w-3.5 h-3.5" /> Case Study
              </span>
              {project.award && (
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-800/40">
                  <Award className="w-3.5 h-3.5" /> {project.award}
                </span>
              )}
            </div>

            <div>
              <h1 className="text-3xl sm:text-5xl font-normal text-white tracking-tight leading-[1.15]">
                {project.title}
              </h1>
              {project.subtitle && (
                <p className="text-base sm:text-xl text-slate-400 mt-2 font-normal">
                  {project.subtitle}
                </p>
              )}
            </div>

            {/* Hero Image Showcase */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-900/60 shadow-2xl aspect-[16/9] sm:aspect-[21/9] max-h-[500px] group">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1117] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-300 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60">
                  Production View · {project.category}
                </span>
                <button 
                  onClick={() => setSelectedGalleryImg(project.image)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs rounded-lg transition-all shadow-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> View Full Image
                </button>
              </div>
            </div>
          </div>

          {/* 2. Metadata Grid Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80">
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <User className="w-3.5 h-3.5 text-amber-400" /> Client
              </div>
              <div className="text-sm font-semibold text-white">{project.client}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Layers className="w-3.5 h-3.5 text-amber-400" /> Category
              </div>
              <div className="text-sm font-semibold text-white">{project.category}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" /> Year
              </div>
              <div className="text-sm font-semibold text-white">{project.year}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Award className="w-3.5 h-3.5 text-amber-400" /> Status
              </div>
              <div className="text-sm font-semibold text-emerald-400">Completed &amp; Live</div>
            </div>
          </div>

          {/* 3. Deep Dive Narrative: Challenge & Solution */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-2 font-normal">
                Project Overview
              </h3>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                {project.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-gradient-to-b from-red-950/20 to-slate-900/40 border border-red-900/30">
                <div className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-400" /> The Challenge
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-gradient-to-b from-emerald-950/20 to-slate-900/40 border border-emerald-900/30">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Strategic Solution
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          {/* 4. Deliverables & Production Scope */}
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-normal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" /> Key Deliverables &amp; Scope
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg bg-slate-900/60 border border-slate-800/80 flex items-start gap-3 text-sm text-slate-200"
                  >
                    <div className="p-1 rounded-md bg-amber-500/10 text-amber-400 mt-0.5 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Design System Tokens (Color & Typography) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {project.colorPalette && project.colorPalette.length > 0 && (
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-4">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold flex items-center gap-2">
                  <Palette className="w-4 h-4 text-amber-400" /> Color Architecture
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {project.colorPalette.map((col, i) => (
                    <div key={i} className="flex flex-col gap-1.5 text-center">
                      <div
                        className="h-14 rounded-lg shadow-sm border border-white/10 flex items-end justify-center pb-1"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span className="text-[10px] font-mono text-slate-300 font-bold truncate">
                        {col.hex}
                      </span>
                      <span className="text-[9px] text-slate-500 truncate">
                        {col.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.typography && project.typography.length > 0 && (
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-4">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold flex items-center gap-2">
                  <Type className="w-4 h-4 text-amber-400" /> Typography System
                </div>
                <div className="space-y-2">
                  {project.typography.map((font, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/60 flex items-center justify-between"
                    >
                      <span className="text-sm font-semibold text-slate-200">{font}</span>
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-950/50 px-2 py-0.5 rounded">
                        0{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 6. High-Resolution Visual Gallery Showcase */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-normal flex items-center gap-2">
                  <Eye className="w-4 h-4 text-amber-400" /> Project Gallery &amp; Artifacts
                </h3>
                <span className="text-xs text-slate-500 font-mono">
                  Click any image to enlarge
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.gallery.map((imgUrl, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedGalleryImg(imgUrl)}
                    className="group relative rounded-xl overflow-hidden border border-slate-800/80 bg-slate-900/60 aspect-[16/10] cursor-pointer shadow-lg"
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.title} gallery asset ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs text-white font-medium flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" /> Enlarge View
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Bottom Next Project Navigator */}
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
                Next Case Study
              </span>
              <span className="text-base font-bold text-white">
                {nextProject.title} ({nextProject.category})
              </span>
            </div>
            <button
              onClick={() => onSelectProject(nextProject)}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl transition-all shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <span>Continue to Next Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
