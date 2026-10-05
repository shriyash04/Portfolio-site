import React from 'react';
import { PageView } from '../types';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowUpRight, Check, Clock, HelpCircle, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSelectServiceForContact: (serviceId: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectServiceForContact,
}) => {
  const { content } = usePortfolio();
  const services = content.services;
  const clientFaqs = content.clientFaqs;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-20">
      {/* Header with smooth entrance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl space-y-4"
      >
        <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          Services & Capabilities
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
          Practical web design and engineering services built to deliver enquiries.
        </h1>
        <p className="text-base text-neutral-400 leading-relaxed">
          I provide end-to-end design and frontend development for businesses that understand their website is a sales instrument, not just a digital brochure.
        </p>
      </motion.div>

      {/* Services List with Staggered Scroll Reveals */}
      <div className="space-y-12">
        {services.map((service, idx) => (
          <motion.section
            key={service.id}
            id={service.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 sm:p-10 bg-[#111317]/90 border border-white/[0.08] hover:border-white/[0.18] rounded-2xl transition-all duration-300 space-y-8 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-white/[0.06]">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-neutral-500">{service.number}.</span>
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06]">
                    {service.timeline}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {service.title}
                </h2>
                <p className="text-sm font-medium text-neutral-300">{service.tagline}</p>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed pt-2">
                  {service.description}
                </p>
              </div>

              <div className="md:text-right shrink-0">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectServiceForContact(service.id)}
                  className="px-5 py-2.5 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <span>Book this service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Who it's ideal for */}
              <div className="md:col-span-5 p-5 bg-[#14171E] border border-white/[0.05] rounded-xl space-y-2">
                <span className="text-[11px] font-mono uppercase text-neutral-400 block font-semibold">
                  IDEAL FOR
                </span>
                <p className="text-xs text-neutral-300 leading-relaxed">{service.idealFor}</p>
                <div className="pt-3 border-t border-white/[0.05] flex items-center gap-2 text-xs text-neutral-400">
                  <Clock className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Estimated timeline: {service.timeline}</span>
                </div>
              </div>

              {/* What's included */}
              <div className="md:col-span-7 space-y-3">
                <span className="text-[11px] font-mono uppercase text-neutral-400 block font-semibold">
                  WHAT IS INCLUDED IN SCOPE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-neutral-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      {/* Frequently Asked Questions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-8 pt-8 border-t border-white/[0.08]"
      >
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            Commercial Clarity
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-neutral-400">
            Straightforward answers regarding process, timelines, and commitments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clientFaqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 bg-[#111317]/90 border border-white/[0.06] hover:border-white/[0.16] rounded-xl space-y-3 transition-colors"
            >
              <h4 className="font-display text-base font-bold text-white tracking-tight">
                {faq.question}
              </h4>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Conversion Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 sm:p-12 bg-gradient-to-r from-[#14171E] to-[#101217] border border-white/[0.08] hover:border-white/[0.18] rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors shadow-xl"
      >
        <div className="space-y-2 max-w-xl">
          <h3 className="font-display text-2xl font-bold text-white tracking-tight">
            Not sure which service matches your exact goals?
          </h3>
          <p className="text-sm text-neutral-400">
            Send me a note with your website URL or project goals. I’ll provide honest feedback and suggest the most cost-effective path forward.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('contact')}
          className="px-6 py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-neutral-200 transition-colors whitespace-nowrap cursor-pointer shadow-md"
        >
          Request an Initial Scope Review
        </motion.button>
      </motion.div>
    </div>
  );
};
