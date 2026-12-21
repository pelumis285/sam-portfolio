import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Experience, Project, SiteSettings, Skill, Testimonial } from '../data/portfolioData';
import {
  updatedExperiences,
  updatedProjects,
  updatedSettings,
  updatedSkills,
  updatedTestimonials,
} from '../data/portfolioUpdates';

export type PortfolioData = {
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

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function getDefaultData(): PortfolioData {
  return {
    settings: updatedSettings,
    projects: updatedProjects,
    skills: updatedSkills,
    experiences: updatedExperiences,
    testimonials: updatedTestimonials,
  };
}

function mergePortfolioData(value: Partial<PortfolioData>): PortfolioData {
  return {
    ...getDefaultData(),
    ...value,
    settings: { ...getDefaultData().settings, ...value.settings },
  };
}

export const PortfolioProvider = ({ children }: { children: React.ReactNode }) => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(getDefaultData);

  useEffect(() => {
    let mounted = true;

    fetch('/api/portfolio', { credentials: 'same-origin' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Portfolio API is unavailable.');
        return response.json();
      })
      .then((remoteData: Partial<PortfolioData>) => {
        if (mounted && remoteData && typeof remoteData === 'object') {
          setPortfolioData(mergePortfolioData(remoteData));
        }
      })
      .catch(() => {
        // The public portfolio continues to use source-controlled defaults until
        // the API is deployed. Admin saves are never silently stored in the browser.
      });

    return () => {
      mounted = false;
    };
  }, []);

  const savePortfolioData = async (value: Partial<PortfolioData>) => {
    const nextData = { ...portfolioData, ...value };
    const response = await fetch('/api/portfolio', {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nextData),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(error?.message || 'Unable to save portfolio changes.');
    }

    setPortfolioData(nextData);
  };

  const updateSettings = (settings: SiteSettings) => setPortfolioData((current) => ({ ...current, settings }));
  const updateProjects = (projects: Project[]) => setPortfolioData((current) => ({ ...current, projects }));
  const updateSkills = (skills: Skill[]) => setPortfolioData((current) => ({ ...current, skills }));
  const updateExperiences = (experiences: Experience[]) => setPortfolioData((current) => ({ ...current, experiences }));
  const updateTestimonials = (testimonials: Testimonial[]) => setPortfolioData((current) => ({ ...current, testimonials }));

  const addProject = (project: Project) => updateProjects([...portfolioData.projects, project]);
  const removeProject = (id: string) => updateProjects(portfolioData.projects.filter((project) => project.id !== id));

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
