export type PageView = 'home' | 'work' | 'case-study' | 'services' | 'about' | 'contact' | 'admin';

export interface PersonalInfo {
  name: string;
  role: string;
  domain: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  whatsappUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  location: string;
  availability: string;
  headline: string;
  tagline: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  badgeLabel: string; // "Self-initiated concept / Portfolio project"
  category: string;
  year: string;
  heroImage: string;
  secondaryImage?: string;
  overview: string;
  problemOpportunity: string;
  approach: string;
  designDecisions: {
    title: string;
    description: string;
  }[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  technologies: string[];
  responsiveHighlights: string[];
  liveDemoUrl: string;
  githubUrl: string;
  deliverables: string[];
}

export interface Service {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  idealFor: string;
  deliverables: string[];
  timeline: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  company: string;
  serviceType: string;
  budgetRange: string;
  timeline: string;
  projectSummary: string;
}
