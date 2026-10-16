import React, { useState } from 'react';
import { PageView, Project } from '../types';
import { usePortfolio } from '../context/PortfolioContext';
import { InteractiveProjectPreview } from '../components/InteractiveProjectPreview';
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  CheckCircle2,
  Layers,
  Smartphone,
  Sparkles,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CaseStudyPageProps {
  projectId: string;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSelectProject: (projectId: string) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  projectId,
  onNavigate,
  onSelectProject,
}) => {
  const { projects, content } = usePortfolio();
  const personalInfo = content.personalInfo;
  const project = projects.find((p) => p.id === projectId) || projects[0] || ({} as Project);
  const otherProject = projects.find((p) => p.id !== project?.id) || projects[0] || ({} as Project);
  const [showSandbox, setShowSandbox] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 sm:py-16 space-y-16">
      {/* Top Breadcrumb & Switcher */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]"
      >
        <button
          onClick={() => onNavigate('work')}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Work</span>
        </button>

        {/* Project Switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-neutral-500 font-mono">Case Study:</span>
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectProject(p.id)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                p.id === project.id
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'bg-white/5 text-neutral-400 hover:text-white'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Hero Title Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        <div className="space-y-3">
          {/* Label as required */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{project.badgeLabel}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-neutral-300 font-medium max-w-2xl">
            {project.subtitle}
          </p>

          {/* Quick Action Bar */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl &&
            (project.liveDemoUrl.startsWith('http://') || project.liveDemoUrl.startsWith('https://')) ? (
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 font-semibold text-xs rounded-md transition-all flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-950/40"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>See Live Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </motion.a>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowSandbox(true)}
                className="px-4 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 font-semibold text-xs rounded-md transition-all flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-950/40"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>See Live Prototype</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </motion.button>
            )}

            <button
              onClick={() => setShowSandbox(!showSandbox)}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white font-medium text-xs rounded-md border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{showSandbox ? 'Hide Sandbox' : 'Test Interactive Sandbox'}</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white font-medium text-xs rounded-md border border-white/10 transition-colors flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View Source</span>
              </a>
            )}
          </div>
        </div>

        {/* Meta Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-4 border-y border-white/[0.06] text-xs font-mono">
          <div>
            <span className="text-neutral-500 block text-[10px]">CATEGORY</span>
            <span className="text-neutral-200 font-sans">{project.category}</span>
          </div>
          <div>
            <span className="text-neutral-500 block text-[10px]">TIMEFRAME</span>
            <span className="text-neutral-200 font-sans">{project.year}</span>
          </div>
          <div>
            <span className="text-neutral-500 block text-[10px]">ROLE</span>
            <span className="text-neutral-200 font-sans">Design & Frontend</span>
          </div>
          <div>
            <span className="text-neutral-500 block text-[10px]">LIVE DEMO</span>
            {project.liveDemoUrl &&
            (project.liveDemoUrl.startsWith('http://') || project.liveDemoUrl.startsWith('https://')) ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-sans underline font-medium"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <button
                onClick={() => setShowSandbox(true)}
                className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-sans underline font-medium cursor-pointer"
              >
                <span>Interactive UI</span>
                <Sparkles className="w-3 h-3 text-amber-400" />
              </button>
            )}
          </div>
          <div>
            <span className="text-neutral-500 block text-[10px]">CODEBASE</span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 hover:text-white flex items-center gap-1 font-sans underline"
            >
              <span>GitHub Repo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main Visual with smooth hover parallax effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="space-y-3"
      >
        <div className="group rounded-2xl overflow-hidden bg-[#181B22] border border-white/[0.08] hover:border-white/20 aspect-[16/9] transition-all shadow-[0_15px_45px_rgba(0,0,0,0.6)]">
          <img
            src={project.heroImage}
            alt={`${project.title} concept architecture & web design by Shriyash Khot`}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
          <span>{project.title} — Flagship Visual Concept Showcase</span>
          <div className="flex items-center gap-4">
            {project.liveDemoUrl &&
            (project.liveDemoUrl.startsWith('http://') || project.liveDemoUrl.startsWith('https://')) && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 hover:underline flex items-center gap-1 font-medium"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>See Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <button
              onClick={() => setShowSandbox(!showSandbox)}
              className="text-white hover:underline flex items-center gap-1 cursor-pointer font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{showSandbox ? 'Hide Interactive Sandbox' : 'Test Interactive Prototype'}</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Interactive Sandbox Toggle View with AnimatePresence */}
      <AnimatePresence>
        {showSandbox && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 overflow-hidden"
          >
            <InteractiveProjectPreview
              project={project}
              onOpenCaseStudy={() => {}}
              onStartProject={() => onNavigate('contact')}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Executive Overview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4 pt-4 border-t border-white/[0.06]"
      >
        <h2 className="font-display text-2xl font-bold text-white tracking-tight">
          Project Overview
        </h2>
        <p className="text-base text-neutral-300 leading-relaxed max-w-3xl">
          {project.overview}
        </p>
      </motion.section>

      {/* Problem & Opportunity */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 bg-[#111317]/90 border border-white/[0.08] hover:border-white/[0.18] rounded-2xl space-y-4 transition-colors"
      >
        <h3 className="font-display text-xl font-bold text-white tracking-tight">
          The Problem & Strategic Opportunity
        </h3>
        <p className="text-sm text-neutral-300 leading-relaxed">
          {project.problemOpportunity}
        </p>
      </motion.section>

      {/* Approach */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <h2 className="font-display text-2xl font-bold text-white tracking-tight">
          Engineering & Design Approach
        </h2>
        <p className="text-base text-neutral-300 leading-relaxed max-w-3xl">
          {project.approach}
        </p>
      </motion.section>

      {/* Design Decisions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <h2 className="font-display text-2xl font-bold text-white tracking-tight">
          Deliberate Design Decisions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.designDecisions.map((decision, i) => (
            <motion.div
              key={decision.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-[#111317]/90 border border-white/[0.06] hover:border-white/[0.16] rounded-xl space-y-2 flex flex-col justify-between transition-colors"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono text-neutral-500">0{i + 1}.</span>
                <h4 className="font-display text-base font-bold text-white tracking-tight">
                  {decision.title}
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {decision.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Secondary Visual (if available) */}
      {project.secondaryImage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="group rounded-2xl overflow-hidden bg-[#181B22] border border-white/[0.08] hover:border-white/20 aspect-[16/9] transition-all">
            <img
              src={project.secondaryImage}
              alt={`${project.title} technical typography and material texture specifications by Shriyash Khot`}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs text-neutral-500 text-center font-mono">
            Detail view: Material texture & structural typography focus
          </p>
        </motion.div>
      )}

      {/* Features & Technical Architecture */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <h2 className="font-display text-2xl font-bold text-white tracking-tight">
          Key Features & Interactive Systems
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.keyFeatures.map((feat) => (
            <div
              key={feat.title}
              className="p-6 bg-[#121419]/90 border border-white/[0.06] hover:border-white/[0.16] rounded-xl space-y-2 transition-colors"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <h4 className="font-display text-base font-bold text-white tracking-tight">
                  {feat.title}
                </h4>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed pl-6">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Responsive & Mobile Engineering */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 bg-[#111317]/90 border border-white/[0.08] rounded-2xl space-y-6"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/5 rounded-lg text-white">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-white tracking-tight">
              Responsive & Mobile UX Execution
            </h3>
            <p className="text-xs text-neutral-400">
              Zero compromises on mobile viewports. Designed to feel fast and tactile.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {project.responsiveHighlights.map((highlight, index) => (
            <div
              key={index}
              className="p-4 bg-black/30 rounded-lg border border-white/[0.04] text-xs text-neutral-300 flex items-start gap-2.5"
            >
              <span className="text-xs font-mono text-neutral-500 mt-0.5">0{index + 1}.</span>
              <p className="leading-relaxed">{highlight}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Technologies Used */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4 pt-4 border-t border-white/[0.06]"
      >
        <h3 className="font-mono text-xs uppercase tracking-widest text-neutral-400">
          Technology & Specifications
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="text-xs font-mono px-3 py-1 bg-white/[0.04] rounded border border-white/[0.08] hover:border-white/20 text-neutral-200 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.section>

      {/* Switch to next project */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-6 bg-[#13151C]/90 border border-white/[0.08] hover:border-white/[0.18] rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors"
      >
        <div>
          <span className="text-[11px] font-mono text-neutral-500 uppercase block">
            Next Case Study
          </span>
          <h4 className="font-display text-lg font-bold text-white">{otherProject.title}</h4>
          <p className="text-xs text-neutral-400">{otherProject.subtitle}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            onSelectProject(otherProject.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <span>View {otherProject.title}</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </motion.div>

      {/* CTA Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 sm:p-12 bg-gradient-to-r from-[#14171E] to-[#101217] border border-white/[0.1] rounded-2xl text-center space-y-6 shadow-xl"
      >
        <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
          Want a similar digital experience built for your business?
        </h3>
        <p className="text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
          I can help you audit your current customer journey, define the technical specifications, and build an exceptional website.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-2 cursor-pointer shadow-md"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
          <a
            href={personalInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-medium text-xs rounded-md border border-white/10 transition-colors"
          >
            Direct WhatsApp Inquiry
          </a>
        </div>
      </motion.div>
    </div>
  );
};
