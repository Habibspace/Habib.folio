import React, { useEffect } from 'react';
import { Project } from '../types';
import { VeloraCaseStudy } from './VeloraCaseStudy';
import { SoulmateCaseStudy } from './SoulmateCaseStudy';
import { AntiCaseStudy } from './AntiCaseStudy';
import { HabibFolioCaseStudy } from './HabibFolioCaseStudy';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  allProjects: Project[];
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
  isDarkMode,
  onToggleTheme,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length] || project;
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length] || project;

  const isHabibFolio =
    project.id === 'habib-folio' ||
    project.title.toLowerCase().includes('habib.folio') ||
    project.title.toLowerCase().includes('habib portfolio');

  if (isHabibFolio) {
    return (
      <HabibFolioCaseStudy
        project={project}
        onClose={onClose}
        onSelectProject={onSelectProject}
        prevProject={prevProject}
        nextProject={nextProject}
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const isSoulmate = project.id === 'soulmate' || project.title.toLowerCase().includes('soulmate');
  const isFurnicom =
    project.id === 'anti' ||
    project.id === 'furnicom' ||
    project.title.toLowerCase().includes('anti') ||
    project.title.toLowerCase().includes('furnicom') ||
    project.client?.toLowerCase().includes('furnicom') ||
    project.client?.toLowerCase().includes('anti');

  if (isFurnicom) {
    return (
      <AntiCaseStudy
        project={project}
        onClose={onClose}
        onSelectProject={onSelectProject}
        prevProject={prevProject}
        nextProject={nextProject}
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (isSoulmate) {
    return (
      <SoulmateCaseStudy
        project={project}
        onClose={onClose}
        onSelectProject={onSelectProject}
        prevProject={prevProject}
        nextProject={nextProject}
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  // Velora (and default dedicated case study)
  return (
    <VeloraCaseStudy
      project={project}
      onClose={onClose}
      onSelectProject={onSelectProject}
      prevProject={prevProject}
      nextProject={nextProject}
      isDarkMode={isDarkMode}
      onToggleTheme={onToggleTheme}
    />
  );
};
