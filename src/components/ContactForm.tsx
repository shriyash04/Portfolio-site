import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  Mail,
  Copy,
  Check,
  MessageSquare,
  ArrowUpRight,
  Send,
  Sparkles,
  Clock,
  ShieldCheck,
  Phone,
  Github,
  Linkedin,
  Instagram,
} from 'lucide-react';

interface ContactFormProps {
  initialService?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialService }) => {
  const { content, submitEnquiry } = usePortfolio();
  const personalInfo = content.personalInfo;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceType: initialService || 'business-website',
    budgetRange: 'tier-standard',
    timeline: '1-month',
    projectSummary: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format.';
    }
    if (!formData.projectSummary.trim()) {
      newErrors.projectSummary = 'Please provide a brief summary of what you are aiming to build.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError(null);

    try {
      const res = await submitEnquiry(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        setServerError(res.message || 'Failed to submit enquiry.');
      }
    } catch (err: any) {
      setServerError(err.message || 'Network error submitting enquiry.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone || '9119432617');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Col 1: Context & Direct Contact Channels */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-2">
            Let’s discuss your next digital flagship.
          </h2>
          <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
            Whether you need a new website built from scratch, a commercial B2B platform, or a modern overhaul of an outdated site, I am here to help you get more qualified inquiries.
          </p>
        </div>

        {/* Value Guarantees */}
        <div className="p-4 bg-[#111317] border border-white/[0.08] rounded-xl space-y-3">
          <div className="flex items-start gap-2.5 text-xs text-neutral-300">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-medium">Swift Response</strong>
              <span className="text-neutral-400">
                You will receive a personal reply with scoping thoughts within 24 business hours.
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-neutral-300 border-t border-white/[0.06] pt-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-medium">Direct Senior Collaboration</strong>
              <span className="text-neutral-400">
                You speak directly with the designer and frontend engineer who executes the work.
              </span>
            </div>
          </div>
        </div>

        {/* Direct Channels */}
        <div className="space-y-3 pt-2">
          {/* Direct Phone / Call block */}
          {personalInfo.phone && (
            <div className="p-4 bg-[#111317] border border-white/[0.08] hover:border-white/20 rounded-xl flex items-center justify-between gap-3 transition-colors">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="block text-[11px] text-neutral-500 font-mono">DIRECT LINE / CALL</span>
                  <a
                    href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                    className="text-sm font-semibold text-white hover:underline truncate block"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-xs text-neutral-300 hover:text-white rounded-md transition-colors flex items-center gap-1.5 shrink-0 border border-white/[0.06] cursor-pointer"
                title="Copy phone number"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* WhatsApp CTA */}
          <a
            href={personalInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-[#111317] hover:bg-[#15191F] border border-white/[0.08] hover:border-emerald-500/30 rounded-xl flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg group-hover:scale-105 transition-transform shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[11px] text-emerald-400 font-mono">FAST TRACK · WHATSAPP</span>
                <span className="text-sm font-semibold text-white">Chat on WhatsApp ({personalInfo.phone || '9119432617'})</span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-400 transition-colors" />
          </a>

          {/* Email block */}
          <div className="p-4 bg-[#111317] border border-white/[0.08] rounded-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="p-2.5 bg-white/5 rounded-lg text-white shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="truncate">
                <span className="block text-[11px] text-neutral-500 font-mono">DIRECT INBOX</span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm font-semibold text-white hover:underline truncate block"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-xs text-neutral-300 hover:text-white rounded-md transition-colors flex items-center gap-1.5 shrink-0 border border-white/[0.06] cursor-pointer"
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Social Profiles Grid */}
          <div className="p-4 bg-[#111317] border border-white/[0.08] rounded-xl space-y-3">
            <span className="block text-[11px] text-neutral-500 font-mono">SOCIAL & CHANNELS</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/20 rounded-lg flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-all group"
              >
                <Github className="w-4 h-4 text-neutral-400 group-hover:text-white shrink-0" />
                <span className="truncate">GitHub</span>
                <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/20 rounded-lg flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-all group"
              >
                <Linkedin className="w-4 h-4 text-sky-400 group-hover:text-sky-300 shrink-0" />
                <span className="truncate">LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              {personalInfo.instagramUrl && (
                <a
                  href={personalInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] hover:border-pink-500/30 rounded-lg flex items-center gap-2 text-xs text-neutral-300 hover:text-pink-300 transition-all group"
                >
                  <Instagram className="w-4 h-4 text-pink-400 group-hover:text-pink-300 shrink-0" />
                  <span className="truncate">Instagram</span>
                  <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Col 2: The Project Enquiry Form */}
      <div className="lg:col-span-7 bg-[#111317] border border-white/[0.08] rounded-xl p-6 sm:p-8">
        {submitted ? (
          <div className="py-12 px-4 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white tracking-tight">
              Enquiry Received, {formData.fullName}.
            </h3>
            <p className="text-sm text-neutral-400 max-w-md mx-auto leading-relaxed">
              Thank you for reaching out. I have received your project details and will review your requirements. You will receive an initial email reply at{' '}
              <strong className="text-white">{formData.email}</strong> within 24 business hours.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${personalInfo.email}?subject=Project%20Enquiry%20from%20${encodeURIComponent(formData.fullName)}&body=${encodeURIComponent(formData.projectSummary)}`}
                className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-medium rounded-md transition-colors"
              >
                Send Direct Email Backup
              </a>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    company: '',
                    serviceType: 'business-website',
                    budgetRange: 'tier-standard',
                    timeline: '1-month',
                    projectSummary: '',
                  });
                }}
                className="px-4 py-2 text-xs text-neutral-400 hover:text-white"
              >
                Submit another inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="border-b border-white/[0.06] pb-4">
              <h3 className="font-display text-lg font-bold text-white tracking-tight">
                Project Discovery Form
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Fill in what you know; we can refine the details during our initial call.
              </p>
            </div>

            {serverError && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-md text-xs text-red-300">
                {serverError}
              </div>
            )}

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-300">
                  Your Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Mehta"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-3.5 py-2.5 bg-[#16181F] border rounded-md text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors ${
                    errors.fullName ? 'border-red-500' : 'border-white/10'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-400">{errors.fullName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-300">
                  Business / Work Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. vikram@studioforma.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-3.5 py-2.5 bg-[#16181F] border rounded-md text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors ${
                    errors.email ? 'border-red-500' : 'border-white/10'
                  }`}
                />
                {errors.email && <p className="text-[11px] text-red-400">{errors.email}</p>}
              </div>
            </div>

            {/* Phone & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-300">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#16181F] border border-white/10 rounded-md text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-300">
                  Company / Brand Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Forma Studio"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#16181F] border border-white/10 rounded-md text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            {/* Project Type */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300">
                Project Type
              </label>
              <select
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#16181F] border border-white/10 rounded-md text-sm text-white focus:outline-none focus:border-white transition-colors"
              >
                <option value="business-website">Bespoke Business Website</option>
                <option value="b2b-website">B2B / Product Catalog Platform</option>
                <option value="landing-page">High-Conversion Landing Page</option>
                <option value="website-redesign">Full Website Redesign</option>
                <option value="frontend-development">Frontend Engineering (Figma to Code)</option>
                <option value="other">Other / Custom Scope</option>
              </select>
            </div>

            {/* Timeline & Budget expectations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-300">
                  Target Launch Timeline
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#16181F] border border-white/10 rounded-md text-sm text-white focus:outline-none focus:border-white transition-colors"
                >
                  <option value="urgent">Urgent (&lt; 3 weeks)</option>
                  <option value="1-month">Standard (4 - 6 weeks)</option>
                  <option value="flexible">Flexible / Planning ahead</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-300">
                  Estimated Investment Range
                </label>
                <select
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#16181F] border border-white/10 rounded-md text-sm text-white focus:outline-none focus:border-white transition-colors"
                >
                  <option value="tier-starter">Essential Project (Standard scope)</option>
                  <option value="tier-standard">Growth Project (Custom design + full build)</option>
                  <option value="tier-enterprise">Flagship Project (Deep B2B architecture / multi-page)</option>
                  <option value="undecided">To be determined after discovery call</option>
                </select>
              </div>
            </div>

            {/* Project Summary */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300">
                Tell me about your business and goals <span className="text-red-400">*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="What does your company do? What is the main problem with your current website or online presence? What outcome are you looking to achieve?"
                value={formData.projectSummary}
                onChange={(e) => setFormData({ ...formData, projectSummary: e.target.value })}
                className={`w-full px-3.5 py-2.5 bg-[#16181F] border rounded-md text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors ${
                  errors.projectSummary ? 'border-red-500' : 'border-white/10'
                }`}
              />
              {errors.projectSummary && (
                <p className="text-[11px] text-red-400">{errors.projectSummary}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-white hover:bg-neutral-200 text-[#0B0C0E] font-semibold text-xs tracking-wider uppercase rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? (
                <span>Submitting Project Brief...</span>
              ) : (
                <>
                  <span>Send Project Enquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>

            <p className="text-[11px] text-neutral-500 text-center">
              No pressure or spam. Your details remain confidential and are used only to respond to your project inquiry.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
