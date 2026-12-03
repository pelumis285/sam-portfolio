import type { Experience, Project, SiteSettings, Skill, Testimonial } from './portfolioData';
import {
  defaultExperiences,
  defaultProjects,
  defaultSettings,
  defaultSkills,
} from './portfolioData';

export const updatedSettings: SiteSettings = {
  ...defaultSettings,
  heroSubtitle: 'Web Developer • Data Analyst • Graphic Designer',
  aboutText:
    'I am a web developer, data analyst, and graphic designer who builds practical digital experiences for businesses, organisations, and growing teams. My work combines web development, e-commerce, data analysis, visual communication, and project coordination to turn ideas into useful systems.',
  address: 'Barrie, Ontario, Canada',
  socialLinks: {
    ...defaultSettings.socialLinks,
    github: 'https://github.com/pelumis285',
  },
};

export const updatedProjects: Project[] = [
  {
    id: 'portfolio-platform',
    title: 'Sam Portfolio Platform',
    category: 'web',
    description:
      'Designed and developed a personal portfolio platform to present project work, professional experience, skills, certifications, media, and a search-ready public profile.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=800&fit=crop',
    tags: ['React', 'Portfolio', 'Content Management', 'SEO'],
    link: 'https://sam-portfolio.com',
    featured: true,
  },
  {
    id: 'surftmove',
    title: 'Surftmove Moving Services Platform',
    category: 'web',
    description:
      'Built a moving-services website focused on clear service information, pricing guidance, service areas, and a smooth customer path toward booking and enquiries.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=800&fit=crop',
    tags: ['Next.js', 'Web Platform', 'Service Design', 'PostgreSQL'],
    link: 'https://surftmove.ca',
    featured: true,
  },
  {
    id: 'rccg-barrie',
    title: 'RCCG Barrie Website & Management System',
    category: 'web',
    description:
      'Developed a church website and management system to support public information, ministry communication, staff workflows, testimony content, giving, and livestream access.',
    image: 'https://images.unsplash.com/photo-1438032005730-c779502df39b?w=1200&h=800&fit=crop',
    tags: ['React', 'Node.js', 'Admin Tools', 'Community Platform'],
    link: 'https://rccgbarrie.org',
    featured: true,
  },
  {
    id: 'portfolio-email-studio',
    title: 'Portfolio Email Studio',
    category: 'web',
    description:
      'Created a portfolio-focused email and browser side-panel project to make professional communication and portfolio navigation more efficient.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop',
    tags: ['JavaScript', 'Browser Extension', 'Productivity', 'UI'],
    link: 'https://github.com/pelumis285/portfolio-email-studio',
    featured: true,
  },
  {
    id: 'drivesmart',
    title: 'DriveSmart Driver Assistant',
    category: 'web',
    description:
      'Built a React Native starter application for drivers that ranks offers using route fit, pickup distance, active-trip tracking, location-aware scoring, and route-estimation support.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=800&fit=crop',
    tags: ['React Native', 'TypeScript', 'Route Logic', 'Node.js'],
    link: 'https://github.com/pelumis285/drivesmart',
    featured: true,
  },
  ...defaultProjects,
];

export const updatedSkills: Skill[] = [
  { name: 'TypeScript', level: 75, category: 'development' },
  { name: 'Next.js', level: 72, category: 'development' },
  { name: 'Node.js', level: 72, category: 'development' },
  { name: 'React Native', level: 70, category: 'development' },
  { name: 'PostgreSQL', level: 68, category: 'development' },
  ...defaultSkills,
];

export const updatedExperiences: Experience[] = [
  {
    id: 'surftmove-platform',
    title: 'Web Platform Developer',
    company: 'Surftmove',
    location: 'Canada',
    period: '2026 – Present',
    description:
      'Developing and maintaining a moving-services platform with a focus on customer information, booking journeys, and reliable production hosting.',
    type: 'work',
  },
  {
    id: 'rccg-barrie-platform',
    title: 'Website & Management System Developer',
    company: 'RCCG Barrie',
    location: 'Barrie, ON, Canada',
    period: '2026',
    description:
      'Developed a church website and digital management system supporting public communication, staff workflows, testimony content, giving, and livestream access.',
    type: 'work',
  },
  {
    id: 'portfolio-email-studio',
    title: 'Portfolio Email Studio',
    company: 'Independent Project',
    location: 'Canada',
    period: 'Oct 2026',
    description:
      'Created a portfolio-focused email and browser side-panel project for more effective professional communication and navigation.',
    type: 'work',
  },
  ...defaultExperiences,
];

export const updatedTestimonials: Testimonial[] = [];
