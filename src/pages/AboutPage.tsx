import React from 'react';
import { PageView } from '../types';
import { usePortfolio } from '../context/PortfolioContext';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  MessageSquare,
  Instagram,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';

interface AboutPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { content } = usePortfolio();
  const personalInfo = content.personalInfo;
  const whyWorkWithMe = content.whyWorkWithMe;
  const techStack = content.techStack;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 sm:py-16 space-y-16">
      {/* Header with smooth entrance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-4 max-w-3xl"
      >
        <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          About The Studio
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
          About Shriyash Khot — Freelance Web Developer
        </h1>
        <p className="text-lg text-neutral-300 font-medium">
          Freelance Web Designer & Frontend Developer · Based in {personalInfo.location}.
        </p>
      </motion.div>

      {/* Main Studio Visual with hover scale */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="group rounded-2xl overflow-hidden bg-[#181B22] border border-white/[0.08] hover:border-white/20 aspect-[16/9] transition-all shadow-[0_15px_45px_rgba(0,0,0,0.6)]"
      >
        <img
          src="/src/assets/images/studio_workspace_hero_1791226167801.jpg"
          alt="Shriyash Khot freelance web developer & designer workspace"
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Story & Philosophy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-4 border-t border-white/[0.08]"
      >
        <div className="md:col-span-4 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block font-semibold">
            BACKGROUND & CRAFT
          </span>
          <p className="text-xs text-neutral-400 leading-relaxed">
            I’m Shriyash Khot. I don’t treat web design as decoration. I treat it as visual clarity and software engineering applied to your business goals.
          </p>

          <div className="pt-4 space-y-2.5 text-xs">
            <div className="flex items-center gap-2 text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>Direct, single-point-of-contact partnership</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>Full source code ownership on GitHub</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>Built for sub-second speeds and high CWV scores</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-neutral-300 hover:text-white transition-colors"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-neutral-300 hover:text-sky-400 transition-colors"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>
            {personalInfo.instagramUrl && (
              <motion.a
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href={personalInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-neutral-300 hover:text-pink-400 transition-colors"
                aria-label="Instagram Profile"
                title="Instagram: @shriyash_khot_"
              >
                <Instagram className="w-4 h-4" />
              </motion.a>
            )}
            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-neutral-300 hover:text-emerald-400 transition-colors"
              aria-label="WhatsApp Chat"
              title="WhatsApp: 9119432617"
            >
              <MessageSquare className="w-4 h-4" />
            </motion.a>
            {personalInfo.phone && (
              <motion.a
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-neutral-300 hover:text-emerald-400 transition-colors"
                aria-label="Direct Phone"
                title={`Call ${personalInfo.phone}`}
              >
                <Phone className="w-4 h-4" />
              </motion.a>
            )}
            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-neutral-300 hover:text-white transition-colors"
              aria-label="Direct Email"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </motion.a>
          </div>
        </div>

        <div className="md:col-span-8 space-y-6 text-sm text-neutral-300 leading-relaxed">
          <p>
            Many businesses struggle with the gap between design and engineering. You hire a graphic designer who creates beautiful mockups that fall apart in responsive viewports, or you hire a developer who writes functional code with sloppy typography, poor spacing, and disregard for the user experience.
          </p>
          <p>
            My work exists at the intersection of both disciplines. I design in Figma and code directly in React and TypeScript. This means that every subtle transition, typographic rhythm, and responsive breakpoint is executed intentionally—with zero loss in translation.
          </p>
          <p>
            I care deeply about the commercial reality of your website: prospects should understand what you do in seconds, trust that your organization is capable, and find it effortless to get in touch.
          </p>
        </div>
      </motion.div>

      {/* Working Principles */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-6 pt-8 border-t border-white/[0.08]"
      >
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            Guiding Philosophy
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            How I Approach Every Project
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {whyWorkWithMe.map((principle, i) => (
            <motion.div
              key={principle.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 bg-[#111317]/90 border border-white/[0.06] hover:border-white/[0.16] rounded-xl space-y-3 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-neutral-500 bg-white/[0.04] px-2 py-0.5 rounded border border-white/5">{principle.number}.</span>
                <h3 className="font-display text-base font-bold text-white tracking-tight">
                  {principle.title}
                </h3>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Technical Skills & Capabilities */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 bg-[#111317]/90 border border-white/[0.08] rounded-2xl space-y-6"
      >
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            Engineering Competence
          </span>
          <h3 className="font-display text-xl font-bold text-white tracking-tight">
            Skills & Technical Standards
          </h3>
          <p className="text-xs text-neutral-400">
            A battle-tested stack selected for performance, long-term maintainability, and client peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-white/[0.06]">
          {techStack.map((group) => (
            <div key={group.category} className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                {group.category}
              </h4>
              <ul className="space-y-1.5 text-xs text-neutral-400">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      {/* CTA Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 sm:p-12 bg-gradient-to-br from-[#151820] to-[#0E1015] border border-white/[0.08] hover:border-white/[0.18] rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors shadow-xl"
      >
        <div className="space-y-2 max-w-xl">
          <h3 className="font-display text-2xl font-bold text-white tracking-tight">
            Ready to upgrade your web presence?
          </h3>
          <p className="text-sm text-neutral-400">
            Reach out with your goals and timeline. I look forward to learning about your business.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('contact')}
          className="px-6 py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-neutral-200 transition-colors whitespace-nowrap cursor-pointer shadow-md"
        >
          Start a Conversation
        </motion.button>
      </motion.div>
    </div>
  );
};
