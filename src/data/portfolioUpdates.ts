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
    id: 'wordpress-qa',
    title: 'WordPress Form Testing',
    category: 'web',
    description: 'Explore 12 checks on a WordPress settings form, from missing calendar options to fields that came back blank after a successful save.',
    image: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20900%20500%22%3E%3Crect%20width%3D%22900%22%20height%3D%22500%22%20fill%3D%22%23101b32%22%2F%3E%3Cg%20font-family%3D%22Arial%2Csans-serif%22%20fill%3D%22%23f3f7ff%22%3E%3Ctext%20x%3D%22130%22%20y%3D%22142%22%20font-size%3D%2224%22%20letter-spacing%3D%224%22%20fill%3D%22%237ce7dc%22%3EWORDPRESS%20%2F%20QA%3C%2Ftext%3E%3Ctext%20x%3D%22128%22%20y%3D%22228%22%20font-size%3D%2256%22%20font-weight%3D%22700%22%3EForm%20testing%3C%2Ftext%3E%3Crect%20x%3D%22130%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%237ce7dc%22%2F%3E%3Crect%20x%3D%22183%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%237ce7dc%22%2F%3E%3Crect%20x%3D%22236%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%237ce7dc%22%2F%3E%3Crect%20x%3D%22289%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%237ce7dc%22%2F%3E%3Crect%20x%3D%22342%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%237ce7dc%22%2F%3E%3Crect%20x%3D%22395%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23ffad95%22%2F%3E%3Crect%20x%3D%22448%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23ffad95%22%2F%3E%3Crect%20x%3D%22501%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23ffad95%22%2F%3E%3Crect%20x%3D%22554%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23ffad95%22%2F%3E%3Crect%20x%3D%22607%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23ffad95%22%2F%3E%3Crect%20x%3D%22660%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23ffad95%22%2F%3E%3Crect%20x%3D%22713%22%20y%3D%22276%22%20width%3D%2245%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23ffad95%22%2F%3E%3Ctext%20x%3D%22130%22%20y%3D%22360%22%20font-size%3D%2229%22%3E12%20checks%20%20%20%2F%20%20%205%20passed%20%20%20%2F%20%20%207%20failed%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fsvg%3E',
    tags: ['WordPress', 'QA', 'Form Validation', 'Functional Testing'],
    link: '/wordpress-qa.html',
    featured: true,
  },
  {
    id: 'sam-portfolio-qa',
    title: 'Sam Portfolio QA Regression Project',
    category: 'web',
    description:
      'Created a structured QA regression project for my portfolio platform, including a test plan, functional and regression test cases, a defect log, release criteria, and a GitHub Actions build smoke test while preserving the existing UI design.',
    image: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20900%20500%22%3E%3Crect%20width%3D%22900%22%20height%3D%22500%22%20fill%3D%22%23101b32%22%2F%3E%3Cg%20font-family%3D%22Arial%2Csans-serif%22%20fill%3D%22%23f3f7ff%22%3E%3Ctext%20x%3D%22130%22%20y%3D%22142%22%20font-size%3D%2224%22%20letter-spacing%3D%224%22%20fill%3D%22%237ce7dc%22%3EQUALITY%20ASSURANCE%3C%2Ftext%3E%3Ctext%20x%3D%22128%22%20y%3D%22228%22%20font-size%3D%2256%22%20font-weight%3D%22700%22%3EPortfolio%20QA%3C%2Ftext%3E%3Cpath%20d%3D%22M135%20305h220%22%20stroke%3D%22%237ce7dc%22%20stroke-width%3D%2212%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M135%20355h410%22%20stroke%3D%22%23ffad95%22%20stroke-width%3D%2212%22%20stroke-linecap%3D%22round%22%2F%3E%3Ctext%20x%3D%22130%22%20y%3D%22430%22%20font-size%3D%2229%22%3ETest%20plan%20%2F%20Defect%20log%20%2F%20Regression%20testing%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fsvg%3E',
    tags: ['Quality Assurance', 'Regression Testing', 'Test Cases', 'GitHub Actions'],
    link: 'https://github.com/pelumis285/sam-portfolio/pull/2',
    featured: true,
  },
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
