import React from 'react';
import { Project } from '../types';
import { ArrowUpRight, Github, Sparkles, Check, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenCaseStudy: (projectId: string) => void;
  onOpenLiveSandbox: (projectId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenCaseStudy,
  onOpenLiveSandbox,
}) => {
  const isExternalLive = Boolean(
    project.liveDemoUrl &&
      (project.liveDemoUrl.startsWith('http://') || project.liveDemoUrl.startsWith('https://'))
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#111317]/90 border border-white/[0.08] hover:border-white/[0.22] rounded-xl overflow-hidden transition-all duration-500 flex flex-col hover:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_25px_rgba(255,255,255,0.03)]"
    >
      {/* Visual Container with smooth image reveal & subtle parallax scale */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#181B22]">
        <img
          src={project.heroImage}
          alt={`${project.title} — ${project.subtitle} designed and built by Shriyash Khot`}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Subtle glass reflection overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-black/25 to-transparent pointer-events-none" />

        {/* Top Badges Bar: Subtle unboxed label & project index */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
          <span className="text-[11px] font-mono tracking-wider text-neutral-300 bg-[#0B0C0E]/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 shadow-sm">
            {project.badgeLabel}
          </span>
          <span className="text-xs font-mono text-neutral-400 bg-[#0B0C0E]/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
            0{index + 1}
          </span>
        </div>

        {/* Hover quick action overlay with smooth motion */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 transform sm:translate-y-1 sm:group-hover:translate-y-0">
          {isExternalLive ? (
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 bg-emerald-400 hover:bg-emerald-300 text-black font-semibold text-xs rounded-md shadow-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-black/60 animate-pulse" />
              <span>See Live</span>
              <ExternalLink className="w-3.5 h-3.5 text-black" />
            </motion.a>
          ) : (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenLiveSandbox(project.id)}
              className="px-3.5 py-1.5 bg-emerald-400 hover:bg-emerald-300 text-black font-semibold text-xs rounded-md shadow-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-black/60 animate-pulse" />
              <span>See Live</span>
              <ExternalLink className="w-3.5 h-3.5 text-black" />
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenLiveSandbox(project.id)}
            className="px-3.5 py-1.5 bg-white text-black font-semibold text-xs rounded-md shadow-xl hover:bg-neutral-200 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Sandbox</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          </motion.button>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-6">
        <div className="space-y-4">
          {/* Metadata line with typographic separators */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 font-mono">
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <span className="text-neutral-300">Concept Architecture</span>
          </div>

          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-neutral-200 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-neutral-300 mt-1">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
            {project.overview}
          </p>

          {/* Key Deliverables & Decisions highlight */}
          <div className="pt-2 border-t border-white/[0.06] space-y-2">
            <h4 className="text-[11px] uppercase tracking-wider text-neutral-500 font-mono font-semibold">
              Key Engineering & Design Focus
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300">
              {project.designDecisions.slice(0, 2).map((decision) => (
                <div key={decision.title} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-neutral-200">{decision.title}:</strong>{' '}
                    <span className="text-neutral-400">{decision.description}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology stack: unboxed tags with subtle border */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono text-neutral-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] hover:border-white/20 hover:text-neutral-200 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {isExternalLive ? (
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 font-semibold text-xs rounded-md transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-950/40"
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
                onClick={() => onOpenLiveSandbox(project.id)}
                className="px-3.5 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 hover:border-emerald-500/50 font-semibold text-xs rounded-md transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-950/40"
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
              onClick={() => onOpenCaseStudy(project.id)}
              className="px-3.5 py-2 bg-white text-black font-semibold text-xs rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>Explore Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenLiveSandbox(project.id)}
              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-medium rounded-md border border-white/[0.08] hover:border-white/[0.18] transition-colors cursor-pointer"
            >
              Interactive Demo
            </motion.button>
          </div>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5 group/code"
              aria-label={`GitHub code for ${project.title}`}
            >
              <Github className="w-4 h-4 transition-transform group-hover/code:scale-110" />
              <span className="hidden sm:inline">Source Code</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
