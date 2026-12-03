import React, { createContext, useContext, useState } from 'react';
import type { Experience, Project, SiteSettings, Skill, Testimonial } from '../data/portfolioData';
import {
  updatedExperiences,
  updatedProjects,
  updatedSettings,
  updatedSkills,
  updatedTestimonials,
} from '../data/portfolioUpdates';

type PortfolioData = {
  settings: SiteSettings;
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  testimonials: Testimonial[];
};

type PortfolioContextValue = PortfolioData & {
  portfolioData: PortfolioData;
  updateSettings: (value: SiteSettings) => void;
  updateProjects: (value: Project[]) => void;
  updateSkills: (value: Skill[]) => void;
  updateExperiences: (value: Experience[]) => void;
  updateTestimonials: (value: Testimonial[]) => void;
  addProject: (value: Project) => void;
  removeProject: (id: string) => void;
  savePortfolioData: (value: Partial<PortfolioData>) => Promise<void>;
};

const STORAGE_KEY = 'sam_portfolio_content_v2';
const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function readStoredData(): PortfolioData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...getDefaultData(), ...JSON.parse(stored) };
  } catch (error) {
    console.error('Unable to read saved portfolio data.', error);
  }
  return getDefaultData();
}

function getDefaultData(): PortfolioData {
  return {
    settings: updatedSettings,
    projects: updatedProjects,
    skills: updatedSkills,
    experiences: updatedExperiences,
    testimonials: updatedTestimonials,
  };
}

export const PortfolioProvider = ({ children }: { children: React.ReactNode }) => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(readStoredData);

  const savePortfolioData = async (value: Partial<PortfolioData>) => {
    const nextData = { ...portfolioData, ...value };
    setPortfolioData(nextData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
  };

  const updateSettings = (settings: SiteSettings) => void savePortfolioData({ settings });
  const updateProjects = (projects: Project[]) => void savePortfolioData({ projects });
  const updateSkills = (skills: Skill[]) => void savePortfolioData({ skills });
  const updateExperiences = (experiences: Experience[]) => void savePortfolioData({ experiences });
  const updateTestimonials = (testimonials: Testimonial[]) => void savePortfolioData({ testimonials });

  const addProject = (project: Project) => updateProjects([...portfolioData.projects, project]);
  const removeProject = (id: string) => updateProjects(portfolioData.projects.filter(project => project.id !== id));

  return (
    <PortfolioContext.Provider value={{
      ...portfolioData,
      portfolioData,
      savePortfolioData,
      updateSettings,
      updateProjects,
      updateSkills,
      updateExperiences,
      updateTestimonials,
      addProject,
      removeProject,
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio must be used inside PortfolioProvider.');
  return context;
};
