import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi';
import { Save, Plus, Trash2, Check, RefreshCw } from 'lucide-react';

interface ContentTabProps {
  onNotify: (type: 'success' | 'error', text: string) => void;
  onContentUpdated?: () => void;
}

export const ContentTab: React.FC<ContentTabProps> = ({ onNotify, onContentUpdated }) => {
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState<'hero' | 'about' | 'services' | 'process' | 'skills' | 'seo' | 'contact'>('hero');

  const fetchContent = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getContent();
      setContent(res.content);
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleSave = async () => {
    if (!content) return;
    try {
      setSaving(true);
      await adminApi.updateContent(content);
      onNotify('success', 'Website content updated live!');
      if (onContentUpdated) onContentUpdated();
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to save content');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !content) {
    return <div className="py-12 text-center text-xs text-neutral-400">Loading website content...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">
            Website Content Management
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Update headlines, copy, services, processes, and meta tags across the entire portfolio.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 bg-white text-black font-semibold text-xs rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50 self-start sm:self-auto"
        >
          {saving ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Saving Changes...</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>Save & Publish Live</span>
            </>
          )}
        </button>
      </div>

      {/* Sub-Tabs Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-white/[0.08] text-xs">
        {[
          { id: 'hero', label: 'Hero & Positioning' },
          { id: 'about', label: 'About & Philosophy' },
          { id: 'services', label: 'Services' },
          { id: 'process', label: 'Working Process' },
          { id: 'skills', label: 'Tech & Skills' },
          { id: 'seo', label: 'SEO & Meta Tags' },
          { id: 'contact', label: 'Contact Info' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id as any)}
            className={`px-3.5 py-1.5 rounded-md whitespace-nowrap transition-colors cursor-pointer ${
              activeSection === tab.id
                ? 'bg-white text-black font-semibold'
                : 'text-neutral-400 hover:text-white bg-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Section Editors */}
      <div className="bg-[#12141A] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6 text-xs">
        {/* 1. HERO */}
        {activeSection === 'hero' && (
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white tracking-tight">
              Hero Section & Positioning
            </h3>

            <div className="space-y-1">
              <label className="text-neutral-300 font-medium">Outcome-Focused Headline</label>
              <textarea
                rows={2}
                value={content.personalInfo.headline}
                onChange={(e) =>
                  setContent({
                    ...content,
                    personalInfo: { ...content.personalInfo, headline: e.target.value },
                  })
                }
                className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-neutral-300 font-medium">Short Introduction Paragraph</label>
              <textarea
                rows={3}
                value={content.personalInfo.tagline}
                onChange={(e) =>
                  setContent({
                    ...content,
                    personalInfo: { ...content.personalInfo, tagline: e.target.value },
                  })
                }
                className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Availability Status Text</label>
                <input
                  type="text"
                  value={content.personalInfo.availability}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, availability: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Location Display</label>
                <input
                  type="text"
                  value={content.personalInfo.location}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, location: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. ABOUT */}
        {activeSection === 'about' && (
          <div className="space-y-6">
            <h3 className="font-display text-base font-bold text-white tracking-tight">
              About Section & Guiding Principles
            </h3>

            <div className="space-y-1">
              <label className="text-neutral-300 font-medium">Professional Role Title</label>
              <input
                type="text"
                value={content.personalInfo.role}
                onChange={(e) =>
                  setContent({
                    ...content,
                    personalInfo: { ...content.personalInfo, role: e.target.value },
                  })
                }
                className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
              />
            </div>

            {/* Why Work With Me Principles */}
            <div className="space-y-3 pt-2">
              <label className="text-neutral-300 font-medium block">
                Working Principles (Why Work With Me)
              </label>
              {content.whyWorkWithMe.map((item: any, idx: number) => (
                <div key={idx} className="p-3 bg-black/20 border border-white/[0.05] rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-neutral-500 text-[11px]">{item.number}</span>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const copy = [...content.whyWorkWithMe];
                        copy[idx].title = e.target.value;
                        setContent({ ...content, whyWorkWithMe: copy });
                      }}
                      className="w-full p-1.5 bg-[#181B22] border border-white/10 rounded text-white text-xs font-semibold"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) => {
                      const copy = [...content.whyWorkWithMe];
                      copy[idx].description = e.target.value;
                      setContent({ ...content, whyWorkWithMe: copy });
                    }}
                    className="w-full p-1.5 bg-[#181B22] border border-white/10 rounded text-white text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. SERVICES */}
        {activeSection === 'services' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-white tracking-tight">
                Services & Deliverables
              </h3>
              <button
                type="button"
                onClick={() => {
                  const newService = {
                    id: `service-${Date.now()}`,
                    number: `0${content.services.length + 1}`,
                    title: 'New Service',
                    tagline: 'Service tagline',
                    description: 'Detailed description of what you deliver',
                    idealFor: 'Target client category',
                    deliverables: ['Custom UI design', 'Responsive engineering', 'Testing'],
                    timeline: '2 – 3 weeks',
                  };
                  setContent({ ...content, services: [...content.services, newService] });
                }}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-white rounded text-xs flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="space-y-4">
              {content.services.map((srv: any, idx: number) => (
                <div
                  key={srv.id || idx}
                  className="p-4 bg-black/20 border border-white/10 rounded-xl space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="font-mono text-neutral-500">{srv.number}</span>
                      <input
                        type="text"
                        value={srv.title}
                        onChange={(e) => {
                          const copy = [...content.services];
                          copy[idx].title = e.target.value;
                          setContent({ ...content, services: copy });
                        }}
                        className="font-bold text-white bg-transparent border-b border-white/10 pb-0.5 focus:border-white focus:outline-none flex-1"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const copy = content.services.filter((_: any, i: number) => i !== idx);
                        setContent({ ...content, services: copy });
                      }}
                      className="text-neutral-500 hover:text-red-400 p-1"
                      title="Delete service"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-neutral-400 text-[10px] uppercase font-mono block">
                        Tagline
                      </label>
                      <input
                        type="text"
                        value={srv.tagline}
                        onChange={(e) => {
                          const copy = [...content.services];
                          copy[idx].tagline = e.target.value;
                          setContent({ ...content, services: copy });
                        }}
                        className="w-full p-1.5 bg-[#181B22] border border-white/10 rounded text-white"
                      />
                    </div>
                    <div>
                      <label className="text-neutral-400 text-[10px] uppercase font-mono block">
                        Timeline
                      </label>
                      <input
                        type="text"
                        value={srv.timeline}
                        onChange={(e) => {
                          const copy = [...content.services];
                          copy[idx].timeline = e.target.value;
                          setContent({ ...content, services: copy });
                        }}
                        className="w-full p-1.5 bg-[#181B22] border border-white/10 rounded text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-mono block">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={srv.description}
                      onChange={(e) => {
                        const copy = [...content.services];
                        copy[idx].description = e.target.value;
                        setContent({ ...content, services: copy });
                      }}
                      className="w-full p-1.5 bg-[#181B22] border border-white/10 rounded text-white"
                    />
                  </div>

                  <div>
                    <label className="text-neutral-400 text-[10px] uppercase font-mono block">
                      Deliverables (comma separated)
                    </label>
                    <input
                      type="text"
                      value={Array.isArray(srv.deliverables) ? srv.deliverables.join(', ') : ''}
                      onChange={(e) => {
                        const copy = [...content.services];
                        copy[idx].deliverables = e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        setContent({ ...content, services: copy });
                      }}
                      className="w-full p-1.5 bg-[#181B22] border border-white/10 rounded text-white font-mono text-[11px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. PROCESS */}
        {activeSection === 'process' && (
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white tracking-tight">
              5-Step Working Process
            </h3>

            <div className="space-y-3">
              {content.processSteps.map((step: any, idx: number) => (
                <div key={step.number} className="p-3 bg-black/20 border border-white/10 rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-neutral-500 font-bold">{step.number}</span>
                    <input
                      type="text"
                      value={step.phase}
                      onChange={(e) => {
                        const copy = [...content.processSteps];
                        copy[idx].phase = e.target.value;
                        setContent({ ...content, processSteps: copy });
                      }}
                      className="w-24 p-1 bg-[#181B22] border border-white/10 rounded text-neutral-400 text-[11px] font-mono"
                    />
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const copy = [...content.processSteps];
                        copy[idx].title = e.target.value;
                        setContent({ ...content, processSteps: copy });
                      }}
                      className="flex-1 p-1 bg-[#181B22] border border-white/10 rounded text-white font-semibold"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={step.description}
                    onChange={(e) => {
                      const copy = [...content.processSteps];
                      copy[idx].description = e.target.value;
                      setContent({ ...content, processSteps: copy });
                    }}
                    className="w-full p-1.5 bg-[#181B22] border border-white/10 rounded text-white"
                  />

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-neutral-400 font-mono">DELIVERABLES:</span>
                    <input
                      type="text"
                      value={step.deliverables}
                      onChange={(e) => {
                        const copy = [...content.processSteps];
                        copy[idx].deliverables = e.target.value;
                        setContent({ ...content, processSteps: copy });
                      }}
                      className="flex-1 p-1 bg-[#181B22] border border-white/10 rounded text-white text-[11px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. SKILLS */}
        {activeSection === 'skills' && (
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white tracking-tight">
              Technologies & Competencies
            </h3>

            <div className="space-y-3">
              {content.techStack.map((group: any, idx: number) => (
                <div key={group.category} className="p-3 bg-black/20 border border-white/10 rounded-lg space-y-2">
                  <input
                    type="text"
                    value={group.category}
                    onChange={(e) => {
                      const copy = [...content.techStack];
                      copy[idx].category = e.target.value;
                      setContent({ ...content, techStack: copy });
                    }}
                    className="p-1 bg-[#181B22] border border-white/10 rounded text-white font-mono font-bold text-xs"
                  />
                  <input
                    type="text"
                    value={group.items.join(', ')}
                    onChange={(e) => {
                      const copy = [...content.techStack];
                      copy[idx].items = e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean);
                      setContent({ ...content, techStack: copy });
                    }}
                    className="w-full p-2 bg-[#181B22] border border-white/10 rounded text-white font-mono text-[11px]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. SEO */}
        {activeSection === 'seo' && (
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white tracking-tight">
              Search Engine Optimization & Meta Cards
            </h3>

            <div className="space-y-1">
              <label className="text-neutral-300 font-medium">Page Title (&lt;title&gt; and og:title)</label>
              <input
                type="text"
                value={content.seo.metaTitle}
                onChange={(e) =>
                  setContent({
                    ...content,
                    seo: { ...content.seo, metaTitle: e.target.value, ogTitle: e.target.value },
                  })
                }
                className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-neutral-300 font-medium">Meta Description (&lt;meta description&gt;)</label>
              <textarea
                rows={3}
                value={content.seo.metaDescription}
                onChange={(e) =>
                  setContent({
                    ...content,
                    seo: { ...content.seo, metaDescription: e.target.value, ogDescription: e.target.value },
                  })
                }
                className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
              />
            </div>
          </div>
        )}

        {/* 7. CONTACT INFO */}
        {activeSection === 'contact' && (
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white tracking-tight">
              Contact Details & Social Links
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Primary Contact Email</label>
                <input
                  type="email"
                  value={content.personalInfo.email}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, email: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Live Website Domain</label>
                <input
                  type="text"
                  value={content.personalInfo.domain}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, domain: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">GitHub Profile URL</label>
                <input
                  type="text"
                  value={content.personalInfo.githubUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, githubUrl: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">LinkedIn Profile URL</label>
                <input
                  type="text"
                  value={content.personalInfo.linkedinUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, linkedinUrl: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Direct Phone / Call</label>
                <input
                  type="text"
                  value={content.personalInfo.phone || ''}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, phone: e.target.value },
                    })
                  }
                  placeholder="+91 9119432617"
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-300 font-medium">Instagram URL</label>
                <input
                  type="text"
                  value={content.personalInfo.instagramUrl || ''}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: {
                        ...content.personalInfo,
                        instagramUrl: e.target.value,
                        instagramHandle: e.target.value.replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/$/, ''),
                      },
                    })
                  }
                  placeholder="https://www.instagram.com/shriyash_khot_/"
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-neutral-300 font-medium">WhatsApp Link</label>
                <input
                  type="text"
                  value={content.personalInfo.whatsappUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      personalInfo: { ...content.personalInfo, whatsappUrl: e.target.value },
                    })
                  }
                  className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white font-mono text-[11px]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Save Action */}
        <div className="pt-6 border-t border-white/10 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 bg-white text-black font-semibold text-xs rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};
