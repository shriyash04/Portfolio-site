import React, { useState } from 'react';
import { PageView } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; page: PageView; sectionId?: string }[] = [
    { label: 'Work', page: 'work' },
    { label: 'Services', page: 'services' },
    { label: 'About', page: 'about' },
    { label: 'Process', page: 'home', sectionId: 'process-section' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageView, sectionId?: string) => {
    onNavigate(page, sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B0C0E]/80 backdrop-blur-xl border-b border-white/[0.07] transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Shriyash Khot - Home"
        >
          <span className="font-display text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-neutral-300 transition-colors">
            {PERSONAL_INFO.name}
          </span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
        </button>

        {/* Zone 2: Clean text navigation links with smooth motion pill indicator */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-sm font-medium text-neutral-400">
          {navLinks.map((item) => {
            const isActive =
              currentPage === item.page && (!item.sectionId || currentPage !== 'home');
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.page, item.sectionId)}
                className={`relative px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/15 -z-10 shadow-[0_0_12px_rgba(255,255,255,0.06)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA action button with refined micro-interactions */}
        <div className="hidden sm:flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B0C0E] bg-white rounded-md hover:bg-neutral-200 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 shadow-[0_0_18px_rgba(255,255,255,0.12)] hover:shadow-[0_0_24px_rgba(255,255,255,0.22)]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with smooth animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-b border-white/[0.08] bg-[#0E1014]/95 backdrop-blur-2xl px-6 py-6 space-y-4"
          >
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => handleNavClick('home')}
                className={`text-left py-2 text-base font-medium tracking-wide ${
                  currentPage === 'home' ? 'text-white font-semibold' : 'text-neutral-400'
                }`}
              >
                Home
              </button>
              {navLinks.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.page, item.sectionId)}
                  className={`text-left py-2 text-base font-medium tracking-wide ${
                    currentPage === item.page ? 'text-white font-semibold' : 'text-neutral-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08]">
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 text-center text-xs font-semibold tracking-wider uppercase text-[#0B0C0E] bg-white rounded-md hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="mt-3 text-xs text-neutral-500 text-center font-mono">
                Direct consultation · shriyashkhot04@gmail.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
