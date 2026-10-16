import React, { useState } from 'react';
import { PageView, Project } from '../types';
import { usePortfolio } from '../context/PortfolioContext';
import { InteractiveProjectPreview } from '../components/InteractiveProjectPreview';
import {
  ArrowUpRight,
  Sparkles,
  Layers,
  CheckCircle2,
  ExternalLink,
  Github,
  Monitor,
  Smartphone,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WorkPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenCaseStudy: (projectId: string) => void;
}

const isExternalUrl = (url?: string) =>
  Boolean(url && (url.startsWith('http://') || url.startsWith('https://')));

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate, onOpenCaseStudy }) => {
  const { projects } = usePortfolio();
  const [activeProjectTab, setActiveProjectTab] = useState<string>('all');
  const [previewProjectId, setPreviewProjectId] = useState<string | null>(null);

  const displayedProjects =
    activeProjectTab === 'all'
      ? projects
      : projects.filter((p) => p.id === activeProjectTab);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-16">
      {/* Header with smooth entrance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-4 max-w-3xl"
      >
        <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          Portfolio & Case Studies
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Selected Work
        </h1>
        <p className="text-base text-neutral-400 leading-relaxed">
          Detailed web applications and digital flagships engineered for commercial clarity, performance, and accessibility. Each project reflects end-to-end design strategy and clean frontend implementation.
        </p>
      </motion.div>

      {/* Filter Tabs & Interactive Mode Switcher */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.08]"
      >
        <div className="flex items-center gap-1.5 p-1 bg-white/[0.04] rounded-lg border border-white/[0.06]">
          <button
            onClick={() => setActiveProjectTab('all')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeProjectTab === 'all'
                ? 'bg-white text-black font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            All Work ({projects.length})
          </button>
          {projects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setActiveProjectTab(proj.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeProjectTab === proj.id
                  ? 'bg-white text-black font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {proj.title}
            </button>
          ))}
        </div>

        <div className="text-xs text-neutral-500 font-mono">
          All projects are self-initiated concepts engineered to production standards.
        </div>
      </motion.div>

      {/* Interactive Sandbox Section (if active) */}
      <AnimatePresence>
        {previewProjectId && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 pt-4 overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Interactive Concept Sandbox</span>
              </h3>
              <button
                onClick={() => setPreviewProjectId(null)}
                className="text-xs text-neutral-400 hover:text-white underline cursor-pointer"
              >
                Dismiss Sandbox
              </button>
            </div>
            {(() => {
              const project = projects.find((p) => p.id === previewProjectId);
              if (!project) return null;
              return (
                <InteractiveProjectPreview
                  project={project}
                  onOpenCaseStudy={onOpenCaseStudy}
                  onStartProject={() => onNavigate('contact')}
                />
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Deep-Dive Cards */}
      <div className="space-y-16">
        {displayedProjects.map((project, index) => (
          <motion.section
            key={project.id}
            id={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group p-6 sm:p-10 bg-[#111317]/90 border border-white/[0.08] hover:border-white/[0.2] rounded-2xl space-y-8 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
          >
            {/* Top Bar: Labels and Links */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.06]">
              <div>
                <span className="text-[11px] font-mono text-neutral-400 block">
                  {project.badgeLabel}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  {project.title}
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">{project.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {isExternalUrl(project.liveDemoUrl) ? (
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                    title={`Visit live website for ${project.title}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>See Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </motion.a>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setPreviewProjectId(project.id);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="px-3.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                    title={`Launch live concept prototype for ${project.title}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>See Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </motion.button>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setPreviewProjectId(project.id);
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                  className="px-3.5 py-1.5 bg-white/10 hover:bg-white/15 text-white text-xs font-medium rounded-md border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Interactive Sandbox</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onOpenCaseStudy(project.id)}
                  className="px-3.5 py-1.5 bg-white text-black hover:bg-neutral-200 text-xs font-semibold rounded-md transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Case Study</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </motion.button>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-neutral-400 hover:text-white hover:bg-white/5 rounded-md transition-colors"
                    aria-label="GitHub Source"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Visual Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 rounded-xl overflow-hidden bg-[#181B22] border border-white/[0.08] aspect-[16/9] group-hover:border-white/20 transition-colors">
                <img
                  src={project.heroImage}
                  alt={`${project.title} Concept`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="lg:col-span-4 space-y-4 text-xs text-neutral-300">
                <div className="p-4 bg-[#14171E] border border-white/[0.06] rounded-xl space-y-2">
                  <span className="font-mono text-neutral-500 uppercase text-[10px] block">
                    PROJECT TYPOLOGY
                  </span>
                  <p className="font-medium text-white text-sm">{project.category}</p>
                </div>

                <div className="p-4 bg-[#14171E] border border-white/[0.06] rounded-xl space-y-2">
                  <span className="font-mono text-neutral-500 uppercase text-[10px] block">
                    TECH STACK & TOOLS
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 bg-black/40 rounded border border-white/[0.06] text-neutral-300 hover:border-white/20 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-[#14171E] border border-white/[0.06] rounded-xl space-y-2">
                  <span className="font-mono text-neutral-500 uppercase text-[10px] block">
                    RESPONSIVE ARCHITECTURE
                  </span>
                  <p className="text-neutral-400 text-[11px] leading-relaxed">
                    Tested across 375px mobile, 768px tablet, 1024px laptop, and 1440px desktop viewports with strict zero-layout-shift (CLS) compliance.
                  </p>
                </div>
              </div>
            </div>

            {/* Overview, Problem & Approach */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/[0.06] text-xs">
              <div className="space-y-2">
                <h4 className="font-mono text-neutral-400 uppercase text-[11px] font-semibold">
                  Overview
                </h4>
                <p className="text-neutral-300 leading-relaxed">{project.overview}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-neutral-400 uppercase text-[11px] font-semibold">
                  Problem & Opportunity
                </h4>
                <p className="text-neutral-300 leading-relaxed">{project.problemOpportunity}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-neutral-400 uppercase text-[11px] font-semibold">
                  Approach & Solution
                </h4>
                <p className="text-neutral-300 leading-relaxed">{project.approach}</p>
              </div>
            </div>

            {/* Design Decisions & Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/[0.06]">
              <div className="space-y-3">
                <h4 className="font-display text-sm font-bold text-white tracking-wide uppercase">
                  Design Decisions
                </h4>
                <div className="space-y-2.5">
                  {project.designDecisions.map((d) => (
                    <div
                      key={d.title}
                      className="p-3 bg-black/20 rounded-lg border border-white/[0.04] text-xs space-y-1"
                    >
                      <strong className="text-white block font-medium">{d.title}</strong>
                      <p className="text-neutral-400 leading-relaxed">{d.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-display text-sm font-bold text-white tracking-wide uppercase">
                  Features & Workflow
                </h4>
                <div className="space-y-2.5">
                  {project.keyFeatures.map((f) => (
                    <div
                      key={f.title}
                      className="p-3 bg-black/20 rounded-lg border border-white/[0.04] text-xs space-y-1"
                    >
                      <strong className="text-white block font-medium">{f.title}</strong>
                      <p className="text-neutral-400 leading-relaxed">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Card CTA */}
            <div className="pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {isExternalUrl(project.liveDemoUrl) ? (
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 font-semibold text-xs rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>See Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </motion.a>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setPreviewProjectId(project.id);
                      window.scrollTo({ top: 350, behavior: 'smooth' });
                    }}
                    className="px-4 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 font-semibold text-xs rounded-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>See Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </motion.button>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onOpenCaseStudy(project.id)}
                  className="px-4 py-2 bg-white text-black font-semibold text-xs rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Read Full Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setPreviewProjectId(project.id);
                    window.scrollTo({ top: 350, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white font-medium text-xs rounded-md border border-white/10 transition-colors cursor-pointer"
                >
                  Launch Interactive UI
                </motion.button>
              </div>

              <button
                onClick={() => onNavigate('contact')}
                className="text-xs text-neutral-400 hover:text-white transition-colors underline cursor-pointer"
              >
                Discuss a similar project for your business →
              </button>
            </div>
          </motion.section>
        ))}
      </div>

      {/* Conversion Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 sm:p-12 bg-gradient-to-br from-[#121419] to-[#0E1015] border border-white/[0.08] hover:border-white/[0.18] rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors shadow-lg"
      >
        <div className="space-y-2 max-w-xl">
          <h3 className="font-display text-2xl font-bold text-white tracking-tight">
            Need a high-performance website tailored for your business?
          </h3>
          <p className="text-sm text-neutral-400">
            Let's evaluate your existing online presence and architect a solution designed to win more inquiries.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('contact')}
          className="px-5 py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-neutral-200 transition-colors whitespace-nowrap cursor-pointer shadow-md"
        >
          Book a Discovery Call
        </motion.button>
      </motion.div>
    </div>
  );
};
