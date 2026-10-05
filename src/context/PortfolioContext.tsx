import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project, Service, ProcessStep } from '../types';
import { PERSONAL_INFO, PROJECTS as STATIC_PROJECTS, SERVICES as STATIC_SERVICES, PROCESS_STEPS as STATIC_PROCESS, WHY_WORK_WITH_ME as STATIC_WHY, TECH_STACK as STATIC_TECH, CLIENT_FAQS as STATIC_FAQS } from '../data/portfolioData';

export interface PortfolioContextContent {
  personalInfo: typeof PERSONAL_INFO;
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogTitle: string;
    ogDescription: string;
  };
  services: Service[];
  processSteps: ProcessStep[];
  whyWorkWithMe: Array<{ number: string; title: string; description: string }>;
  techStack: Array<{ category: string; items: string[] }>;
  clientFaqs: Array<{ question: string; answer: string }>;
}

interface PortfolioContextType {
  content: PortfolioContextContent;
  projects: Project[];
  loading: boolean;
  refreshPublicData: () => Promise<void>;
  trackPageView: (pagePath: string, projectId?: string) => void;
  submitEnquiry: (data: {
    fullName: string;
    email: string;
    phone?: string;
    company?: string;
    serviceType: string;
    budgetRange: string;
    timeline: string;
    projectSummary: string;
  }) => Promise<{ success: boolean; message?: string }>;
}

const defaultContent: PortfolioContextContent = {
  personalInfo: PERSONAL_INFO,
  seo: {
    metaTitle: 'Shriyash Khot — Modern Web Design & Development',
    metaDescription: 'I design and build modern, high-quality websites for businesses that want a stronger online presence and more enquiries.',
    ogTitle: 'Shriyash Khot — Modern Web Design & Development',
    ogDescription: 'I design and build modern, high-quality websites for businesses that want a stronger online presence and more enquiries.',
  },
  services: STATIC_SERVICES,
  processSteps: STATIC_PROCESS,
  whyWorkWithMe: STATIC_WHY,
  techStack: STATIC_TECH,
  clientFaqs: STATIC_FAQS,
};

const PortfolioContext = createContext<PortfolioContextType>({
  content: defaultContent,
  projects: STATIC_PROJECTS,
  loading: false,
  refreshPublicData: async () => {},
  trackPageView: () => {},
  submitEnquiry: async () => ({ success: false }),
});

export const PortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<PortfolioContextContent>(defaultContent);
  const [projects, setProjects] = useState<Project[]>(STATIC_PROJECTS);
  const [loading, setLoading] = useState<boolean>(true);

  // Get or initialize unique visitor ID in localStorage
  const getVisitorId = (): string => {
    try {
      let vId = localStorage.getItem('shriyash_visitor_id');
      if (!vId) {
        vId = `v_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
        localStorage.setItem('shriyash_visitor_id', vId);
      }
      return vId;
    } catch {
      return `v_anon_${Date.now()}`;
    }
  };

  const trackPageView = (pagePath: string, projectId?: string) => {
    try {
      const visitorId = getVisitorId();
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitorId,
          path: pagePath,
          referrer: document.referrer || 'direct',
          deviceType: window.innerWidth < 768 ? 'Mobile' : window.innerWidth < 1024 ? 'Tablet' : 'Desktop',
          projectId,
        }),
      }).catch(() => {
        // Silent catch for tracker
      });
    } catch {
      // Ignore client tracking errors
    }
  };

  const refreshPublicData = async () => {
    try {
      const [contentRes, projectsRes] = await Promise.all([
        fetch('/api/public/content'),
        fetch('/api/public/projects'),
      ]);

      if (contentRes.ok) {
        const contentData = await contentRes.json();
        if (contentData.content) {
          setContent(contentData.content);
        }
      }

      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        if (projectsData.projects && Array.isArray(projectsData.projects)) {
          setProjects(projectsData.projects);
        }
      }
    } catch (err) {
      console.warn('Could not fetch server portfolio content, relying on static data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshPublicData();
  }, []);

  const submitEnquiry = async (data: {
    fullName: string;
    email: string;
    phone?: string;
    company?: string;
    serviceType: string;
    budgetRange: string;
    timeline: string;
    projectSummary: string;
  }) => {
    try {
      const res = await fetch('/api/public/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Failed to submit enquiry');
      }
      return { success: true, message: result.message };
    } catch (err: any) {
      return { success: false, message: err.message || 'Error sending message' };
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        content,
        projects,
        loading,
        refreshPublicData,
        trackPageView,
        submitEnquiry,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
