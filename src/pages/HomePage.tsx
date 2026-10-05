import React from 'react';
import { PageView } from '../types';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCard } from '../components/ProjectCard';
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Layers,
  Code,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenCaseStudy: (projectId: string) => void;
  onOpenLiveSandbox: (projectId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenCaseStudy,
  onOpenLiveSandbox,
}) => {
  const { content, projects } = usePortfolio();
  const personalInfo = content.personalInfo;
  const services = content.services;
  const whyWorkWithMe = content.whyWorkWithMe;
  const processSteps = content.processSteps;
  const techStack = content.techStack;

  return (
    <div className="space-y-24 sm:space-y-32 pb-24 relative overflow-hidden">
      {/* Background ambient grid mesh */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      {/* HERO SECTION */}
      <section className="pt-12 sm:pt-20 lg:pt-28 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-4xl space-y-8">
            {/* Availability Kicker & Brand Label */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs text-neutral-300 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{personalInfo.availability}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span className="text-neutral-400 font-mono text-[11px]">FREELANCE STUDIO</span>
              </div>

              <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08]">
                Shriyash Khot · Freelance Web Developer
              </span>
            </motion.div>

            {/* Outcome-focused Headline with smooth reveal featuring Shriyash Khot */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] text-balance"
            >
              I’m Shriyash Khot. I design & build modern, high-quality websites for businesses.
            </motion.h1>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-xl text-neutral-400 font-normal leading-relaxed max-w-2xl text-balance"
            >
              Personal portfolio of Shriyash Khot. Engineering-grade frontend development paired with sharp editorial design. Built for high-intent conversion, top-tier performance, and long-term brand credibility.
            </motion.p>

            {/* Action Group */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 bg-white text-[#0B0C0E] hover:bg-neutral-200 text-xs font-semibold tracking-wider uppercase rounded-md transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.14)] hover:shadow-[0_0_28px_rgba(255,255,255,0.25)] cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('work')}
                className="px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs font-semibold tracking-wider uppercase rounded-md border border-white/10 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>

            {/* Core Value Pillars - Quick Scan for Busy Clients */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs text-neutral-400 font-mono"
            >
              <div className="space-y-1">
                <span className="text-neutral-500 block text-[11px] font-mono tracking-wider">01 // ROLE</span>
                <span className="text-neutral-200 font-sans font-medium text-sm">Designer & Developer</span>
              </div>
              <div className="space-y-1">
                <span className="text-neutral-500 block text-[11px] font-mono tracking-wider">02 // FOCUS</span>
                <span className="text-neutral-200 font-sans font-medium text-sm">B2B & Commercial Sites</span>
              </div>
              <div className="space-y-1">
                <span className="text-neutral-500 block text-[11px] font-mono tracking-wider">03 // SPEED</span>
                <span className="text-neutral-200 font-sans font-medium text-sm">Sub-second Load Times</span>
              </div>
              <div className="space-y-1">
                <span className="text-neutral-500 block text-[11px] font-mono tracking-wider">04 // COLLABORATION</span>
                <span className="text-neutral-200 font-sans font-medium text-sm">Direct, Zero Bloat</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK SECTION */}
      <section id="work-section" className="scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]"
          >
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                Selected Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Case studies & proof of craftsmanship.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
              In-depth concepts demonstrating information architecture, responsive performance, and high-conversion UX for commercial organizations.
            </p>
          </motion.div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpenCaseStudy={onOpenCaseStudy}
                onOpenLiveSandbox={onOpenLiveSandbox}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-4 text-center"
          >
            <button
              onClick={() => onNavigate('work')}
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>Explore all projects & architectural breakdowns</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* WHAT I BUILD / SERVICES OVERVIEW */}
      <section className="bg-[#0E1015]/80 backdrop-blur-md py-20 border-y border-white/[0.06] relative">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]"
          >
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                What I Build
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Tailored solutions for businesses ready to elevate their presence.
              </h2>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="group text-xs text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <span>View full service breakdown</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Clean Editorial Service List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.slice(0, 3).map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 bg-[#13151B]/90 border border-white/[0.06] hover:border-white/[0.18] rounded-xl transition-all duration-300 flex flex-col justify-between space-y-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                    <span className="text-white/60 font-semibold">{service.number}</span>
                    <span className="bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06]">{service.timeline}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-300 font-medium">{service.tagline}</p>
                  <p className="text-xs text-neutral-400 leading-relaxed">{service.description}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] space-y-2">
                  <span className="text-[11px] font-mono text-neutral-500 block uppercase">KEY DELIVERABLES</span>
                  <ul className="space-y-1.5 text-xs text-neutral-300">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-emerald-400" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY WORK WITH ME */}
      <section>
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl space-y-3"
          >
            <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              Why Work With Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              A designer who codes. A developer who understands business.
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              When you hire an agency, you pay for account managers, layers of bureaucracy, and junior developers executing templates. When you work with me, you get dedicated senior attention on every single line of design and code.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyWorkWithMe.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-6 bg-[#111317]/90 border border-white/[0.06] hover:border-white/[0.16] rounded-xl space-y-3 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono text-neutral-400 bg-white/[0.04] px-2 py-0.5 rounded border border-white/5">{item.number}</span>
                  <h3 className="font-display text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MY PROCESS SECTION */}
      <section id="process-section" className="scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]"
          >
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                My Working Process
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Predictable, structured, and collaborative.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm">
              Clear milestones from our first discovery call to launch day. No guessing games or unexpected delays.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-5 bg-[#111317]/90 border border-white/[0.06] hover:border-white/[0.18] rounded-xl space-y-3 flex flex-col justify-between transition-all group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-emerald-400 font-semibold">{step.number}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 group-hover:bg-white transition-colors" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.06] text-[11px]">
                  <span className="text-neutral-500 block text-[10px] uppercase font-mono">
                    Outcome
                  </span>
                  <span className="text-neutral-300 font-medium">{step.deliverables}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES (Secondary, not main selling point) */}
      <section className="bg-[#0E1015]/80 backdrop-blur-md py-16 border-y border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl space-y-2"
          >
            <span className="text-xs uppercase tracking-widest text-neutral-500 font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              Engineering Under The Hood
            </span>
            <h2 className="font-display text-2xl font-bold text-white tracking-tight">
              Modern, robust technology stack.
            </h2>
            <p className="text-xs text-neutral-400">
              Technology is a means to an end: speed, reliability, maintainability, and clean code that won't require a total rewrite in two years.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((group) => (
              <div key={group.category} className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                  {group.category}
                </h4>
                <ul className="space-y-1.5 text-xs text-neutral-300">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-12 bg-gradient-to-br from-[#121419] to-[#0E1014] border border-white/[0.08] hover:border-white/[0.18] rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-colors"
          >
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                About Shriyash Khot
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Passionate about clean code, high-end typography, and genuine business utility.
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                I’m an independent web designer and frontend engineer. I work with businesses, design studios, and founders to translate ambitious commercial visions into polished, accessible web experiences. I value craftsmanship, clear communication, and delivering on promises.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:text-neutral-300 transition-colors cursor-pointer"
                >
                  <span>Read full about story & working principles</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 bg-[#181B22]/90 border border-white/[0.06] rounded-xl space-y-3 text-xs">
              <span className="text-[11px] font-mono uppercase text-neutral-500 block">
                LOCATION & WORKING HOURS
              </span>
              <p className="text-neutral-200 font-medium">India (IST) · Global Remote</p>
              <p className="text-neutral-400">
                Fluent asynchronous communication with clients across North America, Europe, the UK, and Asia-Pacific.
              </p>
              <div className="pt-2 border-t border-white/[0.06] flex items-center gap-3 text-neutral-400">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  GitHub
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL DECISION CTA BLOCK */}
      <section className="pt-4">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-14 bg-gradient-to-br from-[#161922] to-[#0E1015] border border-white/[0.12] rounded-2xl text-center space-y-6 shadow-[0_0_50px_rgba(0,0,0,0.6)]"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight max-w-2xl mx-auto text-balance">
              Have an upcoming project in mind? Let’s talk.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-lg mx-auto leading-relaxed">
              Tell me about your business goals, target audience, and timeline. I’ll provide direct feedback and a structured roadmap.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 bg-white text-[#0B0C0E] hover:bg-neutral-200 text-xs font-semibold tracking-wider uppercase rounded-md transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_24px_rgba(255,255,255,0.18)]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold tracking-wider uppercase rounded-md border border-white/10 transition-colors"
              >
                Email: {personalInfo.email}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
