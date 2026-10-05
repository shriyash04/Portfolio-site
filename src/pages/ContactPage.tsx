import React from 'react';
import { PageView } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactForm } from '../components/ContactForm';
import { Mail, MessageSquare, ArrowUpRight, Github, Linkedin, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactPageProps {
  initialService?: string;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialService, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-16">
      {/* Header with smooth entrance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl space-y-4"
      >
        <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          Project Enquiries & Studio Booking
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
          Let’s build a website that delivers results for your business.
        </h1>
        <p className="text-base text-neutral-400 leading-relaxed">
          I am currently accepting select new projects for ambitious businesses, B2B companies, and design studios. Share a brief overview of your goals below.
        </p>
      </motion.div>

      {/* Main Form Component */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="pt-2"
      >
        <ContactForm initialService={initialService} />
      </motion.div>

      {/* What happens next? */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="p-8 sm:p-10 bg-[#111317]/90 border border-white/[0.08] hover:border-white/[0.18] rounded-2xl space-y-6 transition-colors shadow-lg"
      >
        <h3 className="font-display text-xl font-bold text-white tracking-tight">
          What happens after you reach out?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-neutral-300">
          <div className="space-y-2">
            <span className="font-mono text-emerald-400 block text-[11px] font-semibold">01 // INITIAL REVIEW</span>
            <strong className="text-white block font-medium">Scope Review (within 24h)</strong>
            <p className="text-neutral-400 leading-relaxed">
              I review your current website or brief, assess technical feasibility, and send back initial observations and clarifying questions.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-emerald-400 block text-[11px] font-semibold">02 // ALIGNMENT</span>
            <strong className="text-white block font-medium">Discovery Call & Scope Alignment</strong>
            <p className="text-neutral-400 leading-relaxed">
              A 25-minute introductory call to align on business objectives, user flows, timeline, and exact deliverables.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-emerald-400 block text-[11px] font-semibold">03 // ROADMAP</span>
            <strong className="text-white block font-medium">Clear Proposal & Fixed Schedule</strong>
            <p className="text-neutral-400 leading-relaxed">
              You receive a plain-language proposal detailing the project roadmap, milestones, and deliverables. Once approved, work begins.
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
