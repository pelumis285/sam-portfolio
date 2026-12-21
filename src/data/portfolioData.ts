export interface PortfolioAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface Project {
  id: string;
  title: string;
  category: 'web' | 'graphic' | 'data' | 'all';
  description: string;
  image: string;
  tags: string[];
  link?: string;
  featured: boolean;
  attachments?: PortfolioAttachment[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  type: 'work' | 'education' | 'certification';
  attachments?: PortfolioAttachment[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'development' | 'design' | 'data' | 'tools';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  email: string;
  phone: string;
  address: string;
  driveLink: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
}

const STORAGE_KEY = 'portfolio_data';

export const defaultSettings: SiteSettings = {
  heroTitle: "Samuel Oluwapelumi Animashaun",
  heroSubtitle: "Web Developer • Graphic Designer • Data Analyst",
  aboutText: "Results-driven and detail-oriented professional with a strong background in data analysis, web design, and team leadership. Adept at bridging the gap between technical experts and end users to ensure successful implementation of business requirements. Possessing 3+ years of experience in driving data accuracy, web development, and maintaining data integrity. Skilled in leading teams of talented professionals to develop innovative process solutions that align with business objectives. A versatile individual with expertise in graphic design, web development, and data analysis, always seeking opportunities for personal and professional growth.",
  email: "pelumis285@gmail.com",
  phone: "+1 (705) 905 8353",
  address: "44 Sylvia Street, Barrie, ON, Canada",
  driveLink: "https://drive.google.com/drive/folders/1Hdg24oR_h4m1pJDXzS6PKBxEjkV5NYA2?usp=drive_link",
  socialLinks: {
    github: "#",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
  }
};

export const defaultProjects: Project[] = [
  {
    id: "1",
    title: "Surftmarket E-commerce Platform",
    category: "web",
    description: "Developed a multi-vendor e-commerce website using WordPress. This platform served as an online marketplace where users could buy and sell products with vendor registration, product posting, descriptions and pricing features.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    tags: ["WordPress", "E-commerce", "Multi-vendor", "PHP"],
    link: "#",
    featured: true,
  },
  {
    id: "2",
    title: "Shop Wazobia UK",
    category: "web",
    description: "Led the development and project management of the Shop Wazobia e-commerce website, targeting the African market in the UK. Developed a user-friendly WordPress website with custom features, plugins, and themes.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    tags: ["WordPress", "E-commerce", "Project Management", "Remote"],
    link: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Maternal Health Data Analysis",
    category: "data",
    description: "Used binary logistic regression analysis to identify factors contributing to high maternal blood pressure. Data obtained from Kaggle including variables such as blood pressure, age, work type, residence type, sugar level, body temperature, and heart rate.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    tags: ["SPSS", "Logistic Regression", "Healthcare", "Kaggle"],
    link: "#",
    featured: true,
  },
  {
    id: "4",
    title: "Financial Performance Analysis",
    category: "data",
    description: "Computed and critically analyzed financial ratios for financial years 2017-2021, identifying significant strategic developments and trends in company performance for Faculty of Business & Management.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
    tags: ["Financial Analysis", "Accounting", "Strategic Analysis", "R"],
    link: "#",
    featured: false,
  },
  {
    id: "5",
    title: "Statistical Analysis with R",
    category: "data",
    description: "Conducted statistical analysis using R, focusing on four supervised learning methods: decision trees, logistic regression, discriminant analysis, and k-nearest neighbors for BAS Group.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
    tags: ["R", "Machine Learning", "Decision Trees", "KNN"],
    link: "#",
    featured: false,
  },
  {
    id: "6",
    title: "NTS Survey Analysis",
    category: "data",
    description: "Led a data analysis project at the Nigerian Theology Seminary transforming data requirements into models. Analyzed 300 questionnaires using SPSS software with data cleaning, validation and visualization.",
    image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&h=400&fit=crop",
    tags: ["SPSS", "Survey Analysis", "Data Visualization", "Reports"],
    link: "#",
    featured: false,
  },
  {
    id: "7",
    title: "Brand Identity Designs",
    category: "graphic",
    description: "Created comprehensive brand identity packages including logos, business cards, letterheads, and social media assets for multiple clients across various industries.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop",
    tags: ["Logo Design", "Branding", "Adobe Illustrator", "Identity"],
    link: "#",
    featured: true,
  },
  {
    id: "8",
    title: "Social Media Graphics",
    category: "graphic",
    description: "Designed engaging social media graphics, banners, and promotional materials for various brands and businesses to boost their online presence and engagement.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
    tags: ["Social Media", "Photoshop", "Canva", "Marketing"],
    link: "#",
    featured: false,
  },
  {
    id: "9",
    title: "Animation & Motion Graphics",
    category: "graphic",
    description: "Created animated graphics and motion design projects for promotional videos, explainer content, and social media campaigns.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop",
    tags: ["Animation", "Motion Graphics", "After Effects", "Video"],
    link: "#",
    featured: false,
  },
];

export const defaultSkills: Skill[] = [
  { name: "WordPress", level: 95, category: "development" },
  { name: "HTML/CSS", level: 90, category: "development" },
  { name: "JavaScript", level: 80, category: "development" },
  { name: "React", level: 75, category: "development" },
  { name: "PHP", level: 70, category: "development" },
  { name: "Python", level: 75, category: "development" },
  { name: "Front-End Development", level: 88, category: "development" },
  { name: "Graphic Design", level: 90, category: "design" },
  { name: "Adobe Photoshop", level: 88, category: "design" },
  { name: "Adobe Illustrator", level: 85, category: "design" },
  { name: "Animation Graphics", level: 80, category: "design" },
  { name: "UI/UX Design", level: 78, category: "design" },
  { name: "Canva", level: 92, category: "design" },
  { name: "SPSS", level: 90, category: "data" },
  { name: "R / Data Science", level: 85, category: "data" },
  { name: "Data Analysis", level: 92, category: "data" },
  { name: "Data Entry", level: 95, category: "data" },
  { name: "Statistical Modeling", level: 82, category: "data" },
  { name: "Git/GitHub", level: 75, category: "tools" },
  { name: "Project Management", level: 85, category: "tools" },
  { name: "Proposal Writing", level: 80, category: "tools" },
  { name: "Team Leadership", level: 88, category: "tools" },
];

export const defaultExperiences: Experience[] = [
  {
    id: "1",
    title: "WordPress Developer, HR & Product Manager",
    company: "Surftmarket",
    location: "Ogbomosho, Nigeria",
    period: "Sep 2021 – Present",
    description: "Developed a multi-vendor e-commerce website using WordPress. Assembled a team of 9 professionals. Oversaw product accuracy and managed Facebook marketplace integration.",
    type: "work",
  },
  {
    id: "2",
    title: "Website Developer & Project Manager",
    company: "Shop Wazobia",
    location: "Remote",
    period: "2023 – Present",
    description: "Led the development and project management of the Shop Wazobia e-commerce website targeting the African market in the UK. Managed remote team and ensured timely delivery.",
    type: "work",
  },
  {
    id: "3",
    title: "Data Analyst (Academic Research)",
    company: "LAUTECH",
    location: "Ogbomosho, Nigeria",
    period: "Nov 2022 – Jul 2023",
    description: "Used binary logistic regression analysis to identify factors contributing to high maternal blood pressure using Kaggle data.",
    type: "work",
  },
  {
    id: "4",
    title: "Data Analyst",
    company: "Faculty of Business & Management",
    location: "Remote",
    period: "Oct 2022",
    description: "Computed and critically analyzed financial ratios for financial years 2017-2021, identifying strategic developments and performance challenges.",
    type: "work",
  },
  {
    id: "5",
    title: "Data Analyst",
    company: "BAS Group",
    location: "Remote",
    period: "Mar 2022",
    description: "Conducted statistical analysis using R with decision trees, logistic regression, discriminant analysis, and k-nearest neighbors methods.",
    type: "work",
  },
  {
    id: "6",
    title: "Data Analyst",
    company: "Nigerian Theology Seminary",
    location: "Ogbomosho, Nigeria",
    period: "Mar 2020",
    description: "Led a data analysis project, analyzed 300 questionnaires using SPSS software with data cleaning, validation and comprehensive visualization.",
    type: "work",
  },
  {
    id: "7",
    title: "BSc Statistics",
    company: "LAUTECH",
    location: "Ogbomosho, Nigeria",
    period: "Apr 2023",
    description: "Bachelor of Science in Statistics from Ladoke Akintola University of Technology.",
    type: "education",
  },
  {
    id: "8",
    title: "ICT Training Certificate",
    company: "LAUTECH ICT Training",
    location: "Ogbomosho, Nigeria",
    period: "Sep 2017",
    description: "Certificate in Information and Communications Technology.",
    type: "education",
  },
  {
    id: "9",
    title: "High School Diploma",
    company: "Sasa Community Senior High School",
    location: "Lagos, Nigeria",
    period: "Jun 2015",
    description: "Completed senior high school education.",
    type: "education",
  },
  {
    id: "10",
    title: "Programming for Everybody (Python)",
    company: "University of Michigan (Coursera)",
    location: "Online",
    period: "May 2020",
    description: "Distinction in Getting Started with Python. Verify: coursera.org/verify/4ETKUSJSPLQY",
    type: "certification",
  },
  {
    id: "11",
    title: "Fundamentals of Scalable Data Science",
    company: "IBM (Coursera)",
    location: "Online",
    period: "May 2020",
    description: "Completed IBM's Fundamentals of Scalable Data Science. Verify: coursera.org/verify/GEJ2PHTBPLDA",
    type: "certification",
  },
  {
    id: "12",
    title: "Technical Support Fundamentals",
    company: "Google (Coursera)",
    location: "Online",
    period: "Dec 2022",
    description: "Completed Google's Technical Support Fundamentals. Verify: coursera.org/verify/B4M9J88MPA3P",
    type: "certification",
  },
];

export const defaultTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Client A",
    role: "Business Owner",
    content: "Samuel delivered an outstanding e-commerce platform that exceeded our expectations. His attention to detail and technical expertise made the entire process seamless.",
    avatar: "👨‍💼",
  },
  {
    id: "2",
    name: "Client B",
    role: "Project Stakeholder",
    content: "Working with Samuel on our data analysis project was a great experience. He provided valuable insights that helped us make informed decisions.",
    avatar: "👩‍💻",
  },
  {
    id: "3",
    name: "Client C",
    role: "Marketing Director",
    content: "The graphic designs Samuel created for our brand were creative, professional, and perfectly aligned with our vision. Highly recommended!",
    avatar: "👨‍🎨",
  },
];

// Local storage helpers
export function loadData<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(`${STORAGE_KEY}_${key}`);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.error('Error loading data:', e);
  }
  return defaultValue;
}

export function saveData<T>(key: string, data: T): void {
  try {
    localStorage.setItem(`${STORAGE_KEY}_${key}`, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving data:', e);
  }
}
