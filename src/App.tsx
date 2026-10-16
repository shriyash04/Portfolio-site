/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageView } from './types';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AmbientGlow } from './components/AmbientGlow';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboard } from './admin/AdminDashboard';
import { AdminLogin } from './admin/AdminLogin';
import { adminApi } from './services/adminApi';
import { AnimatePresence, motion } from 'motion/react';

function PortfolioApp() {
  const { trackPageView, refreshPublicData } = usePortfolio();

  const [currentPage, setCurrentPage] = useState<PageView | 'admin'>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('aarav-textiles');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('business-website');

  // Admin auth state
  const [isAdminAuthChecking, setIsAdminAuthChecking] = useState<boolean>(true);
  const [adminUser, setAdminUser] = useState<{ username: string } | null>(null);

  // Check auth session
  const verifyAuth = async () => {
    setIsAdminAuthChecking(true);
    try {
      const res = await adminApi.verifySession();
      if (res.authenticated && res.user) {
        setAdminUser(res.user);
      } else {
        setAdminUser(null);
      }
    } catch {
      setAdminUser(null);
    } finally {
      setIsAdminAuthChecking(false);
    }
  };

  useEffect(() => {
    verifyAuth();
  }, []);

  // Synchronize with URL path & history for clean URLs (no #) & direct linking
  useEffect(() => {
    const parseUrl = () => {
      const pathname = window.location.pathname.toLowerCase();
      const hash = window.location.hash.replace('#', '').toLowerCase();

      // Priority 1: Admin route (/admin or legacy /#admin)
      if (pathname === '/admin' || pathname.startsWith('/admin/') || hash.startsWith('admin')) {
        setCurrentPage('admin');
        verifyAuth();
        if (hash.startsWith('admin') || window.location.hash) {
          window.history.replaceState(null, '', '/admin');
        }
        return;
      }

      // Priority 2: Case study routes
      if (pathname.startsWith('/case-study/') || hash.startsWith('case-study/')) {
        const id = pathname.startsWith('/case-study/')
          ? pathname.replace('/case-study/', '').split('/')[0]
          : hash.replace('case-study/', '').split('/')[0];
        setSelectedProjectId(id || 'aarav-textiles');
        setCurrentPage('case-study');
        trackPageView(`/case-study/${id}`, id);
        if (hash.startsWith('case-study/')) {
          window.history.replaceState(null, '', `/case-study/${id}`);
        }
        return;
      }

      // Priority 3: Work route
      if (pathname === '/work' || hash === 'work') {
        setCurrentPage('work');
        trackPageView('/work');
        if (hash === 'work') {
          window.history.replaceState(null, '', '/work');
        }
        return;
      }

      // Priority 4: Services route
      if (
        pathname === '/services' ||
        pathname.startsWith('/services/') ||
        hash === 'services' ||
        hash.startsWith('services/')
      ) {
        const sId = pathname.startsWith('/services/')
          ? pathname.replace('/services/', '').split('/')[0]
          : hash.startsWith('services/')
          ? hash.replace('services/', '').split('/')[0]
          : null;
        if (sId) {
          setSelectedServiceId(sId);
        }
        setCurrentPage('services');
        trackPageView('/services');
        if (hash.startsWith('services')) {
          window.history.replaceState(null, '', sId ? `/services/${sId}` : '/services');
        }
        return;
      }

      // Priority 5: About route
      if (pathname === '/about' || hash === 'about') {
        setCurrentPage('about');
        trackPageView('/about');
        if (hash === 'about') {
          window.history.replaceState(null, '', '/about');
        }
        return;
      }

      // Priority 6: Contact route
      if (pathname === '/contact' || hash === 'contact') {
        setCurrentPage('contact');
        trackPageView('/contact');
        if (hash === 'contact') {
          window.history.replaceState(null, '', '/contact');
        }
        return;
      }

      // Default: Home route
      setCurrentPage('home');
      trackPageView('/home');
      if (hash === 'home' || pathname === '/home') {
        window.history.replaceState(null, '', '/');
      }
    };

    parseUrl();
    window.addEventListener('popstate', parseUrl);
    window.addEventListener('hashchange', parseUrl);
    return () => {
      window.removeEventListener('popstate', parseUrl);
      window.removeEventListener('hashchange', parseUrl);
    };
  }, []);

  // Dynamic SEO page title and robots indexing synchronization
  useEffect(() => {
    let title = 'Shriyash Khot — Freelance Web Developer';
    let robotsContent = 'index, follow, max-image-preview:large';

    if (currentPage === 'admin') {
      title = 'Admin Studio Portal | Shriyash Khot';
      robotsContent = 'noindex, nofollow';
    } else if (currentPage === 'work') {
      title = 'Selected Work | Shriyash Khot — Freelance Web Developer';
    } else if (currentPage === 'case-study') {
      const proj = selectedProjectId === 'atelier-forma' ? 'Atelier Forma' : 'Aarav Textiles';
      title = `${proj} Case Study | Shriyash Khot — Freelance Web Developer`;
    } else if (currentPage === 'services') {
      title = 'Services & Capabilities | Shriyash Khot — Freelance Web Developer';
    } else if (currentPage === 'about') {
      title = 'About Shriyash Khot | Freelance Web Developer';
    } else if (currentPage === 'contact') {
      title = 'Start a Project | Shriyash Khot — Freelance Web Developer';
    }

    document.title = title;

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', robotsContent);
  }, [currentPage, selectedProjectId]);

  // Keyboard shortcut Ctrl+Shift+A or Cmd+Shift+A for owner access
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        navigateTo('admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateTo = (page: PageView, sectionId?: string) => {
    setCurrentPage(page);

    let targetUrl = '/';
    if (page === 'admin') {
      targetUrl = '/admin';
      verifyAuth();
    } else if (page === 'case-study') {
      targetUrl = `/case-study/${selectedProjectId}`;
      trackPageView(`/case-study/${selectedProjectId}`, selectedProjectId);
    } else if (page === 'home') {
      targetUrl = sectionId ? `/#${sectionId}` : '/';
      trackPageView(sectionId ? `/home#${sectionId}` : '/home');
    } else {
      targetUrl = `/${page}`;
      trackPageView(`/${page}`);
    }

    if (
      window.location.pathname !== targetUrl &&
      window.location.pathname + window.location.hash !== targetUrl
    ) {
      window.history.pushState(null, '', targetUrl);
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenCaseStudy = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('case-study');
    window.history.pushState(null, '', `/case-study/${projectId}`);
    trackPageView(`/case-study/${projectId}`, projectId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLiveSandbox = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('work');
    window.history.pushState(null, '', `/work#${projectId}`);
    trackPageView(`/work#${projectId}`, projectId);
    setTimeout(() => {
      const el = document.getElementById(projectId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleSelectServiceForContact = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentPage('contact');
    window.history.pushState(null, '', '/contact');
    trackPageView('/contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Admin Logout
  const handleAdminLogout = async () => {
    await adminApi.logout();
    setAdminUser(null);
    navigateTo('home');
  };

  // If currently in Admin Mode
  if (currentPage === 'admin') {
    if (isAdminAuthChecking) {
      return (
        <div className="min-h-screen bg-[#090A0D] flex items-center justify-center text-xs text-neutral-400 font-mono">
          Verifying security credentials...
        </div>
      );
    }

    if (!adminUser) {
      return (
        <AdminLogin
          onLoginSuccess={(user) => {
            setAdminUser(user);
          }}
          onBackToPublicSite={() => {
            navigateTo('home');
          }}
        />
      );
    }

    return (
      <AdminDashboard
        user={adminUser}
        onLogout={handleAdminLogout}
        onViewPublicSite={() => {
          navigateTo('home');
        }}
        onContentUpdated={() => {
          refreshPublicData();
        }}
      />
    );
  }

  // Public Portfolio View
  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#EDEDED] flex flex-col font-sans selection:bg-[#E5E5E5] selection:text-[#0B0C0E] relative">
      {/* Futuristic subtle ambient glow & cursor follower */}
      <AmbientGlow />

      {/* 3-Zone Navigation Header */}
      <Navbar currentPage={currentPage as PageView} onNavigate={navigateTo} />

      {/* Main Page Content Body with smooth page transitions */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && (
              <HomePage
                onNavigate={navigateTo}
                onOpenCaseStudy={handleOpenCaseStudy}
                onOpenLiveSandbox={handleOpenLiveSandbox}
              />
            )}

            {currentPage === 'work' && (
              <WorkPage
                onNavigate={navigateTo}
                onOpenCaseStudy={handleOpenCaseStudy}
              />
            )}

            {currentPage === 'case-study' && (
              <CaseStudyPage
                projectId={selectedProjectId}
                onNavigate={navigateTo}
                onSelectProject={setSelectedProjectId}
              />
            )}

            {currentPage === 'services' && (
              <ServicesPage
                onNavigate={navigateTo}
                onSelectServiceForContact={handleSelectServiceForContact}
              />
            )}

            {currentPage === 'about' && (
              <AboutPage onNavigate={navigateTo} />
            )}

            {currentPage === 'contact' && (
              <ContactPage
                initialService={selectedServiceId}
                onNavigate={navigateTo}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Editorial Studio Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioApp />
    </PortfolioProvider>
  );
}
