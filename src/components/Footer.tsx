import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowUpRight, Copy, Check, Github, Linkedin, MessageSquare, Mail, Phone, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { content } = usePortfolio();
  const personalInfo = content?.personalInfo || PERSONAL_INFO;
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const istString = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setCurrentTime(istString);
      } catch {
        setCurrentTime('IST (UTC+5:30)');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#090A0D] text-neutral-400 pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.06]">
          {/* Col 1: Brand & Positioning */}
          <div className="md:col-span-6 space-y-4">
            <span className="font-display text-xl font-bold text-white tracking-tight">
              {PERSONAL_INFO.name}
            </span>
            <p className="text-sm text-neutral-400 max-w-md leading-relaxed text-balance">
              {PERSONAL_INFO.headline}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-neutral-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>{PERSONAL_INFO.availability}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>IST {currentTime}</span>
              <span aria-hidden="true">·</span>
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Col 2: Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('work')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Work & Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Shriyash
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Start a Project
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Inquiries */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-white hover:underline truncate text-xs"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1 hover:text-white transition-colors rounded hover:bg-white/[0.05]"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{personalInfo.phone}</span>
                  </a>
                </div>
              )}

              <div className="pt-1 flex flex-col gap-2">
                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-neutral-400 hover:text-white hover:bg-white/[0.05] rounded-md transition-colors"
                    aria-label="GitHub Profile"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-neutral-400 hover:text-white hover:bg-white/[0.05] rounded-md transition-colors"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  {personalInfo.instagramUrl && (
                    <a
                      href={personalInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-neutral-400 hover:text-pink-400 hover:bg-white/[0.05] rounded-md transition-colors"
                      aria-label="Instagram Profile"
                      title="Instagram: @shriyash_khot_"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="p-2 text-neutral-400 hover:text-white hover:bg-white/[0.05] rounded-md transition-colors"
                    aria-label="Send direct email"
                    title="Send Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <p>© {new Date().getFullYear()} Shriyash Khot · All rights reserved.</p>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admin');
              }}
              className="text-neutral-700 hover:text-neutral-500 transition-colors text-[10px] ml-2"
              title="Studio Portal (Owner Auth Required)"
            >
              •
            </a>
          </div>
          <p className="text-neutral-500">
            Crafted with React, TypeScript & Tailwind CSS. Domain: {PERSONAL_INFO.domain}
          </p>
        </div>
      </div>
    </footer>
  );
};
