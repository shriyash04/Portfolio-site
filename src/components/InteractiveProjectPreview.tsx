import React, { useState } from 'react';
import { Project } from '../types';
import {
  ArrowUpRight,
  SlidersHorizontal,
  Smartphone,
  Monitor,
  Check,
  ShoppingBag,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info,
} from 'lucide-react';

interface InteractiveProjectPreviewProps {
  project: Project;
  onOpenCaseStudy: (projectId: string) => void;
  onStartProject: () => void;
}

// Sample mock data for Aarav Textiles interactive sandbox
const TEXTILE_SWATCHES = [
  {
    id: 'f1',
    name: 'Belgian Pure Flax Linen 340',
    composition: '100% Belgian Flax',
    weave: 'Plain Weave',
    gsm: 340,
    yarnCount: '24/1 Ne',
    finish: 'Enzyme Washed Raw',
    cert: 'GOTS & Masters of Linen',
    leadTime: '3-4 weeks',
  },
  {
    id: 'f2',
    name: 'Supima Heritage Twill 280',
    composition: '100% Long-Staple Supima Cotton',
    weave: '2/1 Right Hand Twill',
    gsm: 280,
    yarnCount: '40/2 Ne Compact',
    finish: 'Mercerised Matte',
    cert: 'OEKO-TEX Standard 100',
    leadTime: '2-3 weeks',
  },
  {
    id: 'f3',
    name: 'Recycled Melton Wool Blend',
    composition: '80% Recycled Wool, 20% Organic Cotton',
    weave: 'Herringbone Dense',
    gsm: 460,
    yarnCount: '16/2 Nm',
    finish: 'Light Brushed Nap',
    cert: 'Global Recycled Standard (GRS)',
    leadTime: '4-5 weeks',
  },
  {
    id: 'f4',
    name: 'Architectural Slub Canvas 420',
    composition: '65% Organic Hemp, 35% Organic Cotton',
    weave: 'Double Warp Basket Weave',
    gsm: 420,
    yarnCount: '14/1 Slub',
    finish: 'Natural Unbleached',
    cert: 'OEKO-TEX Class 1',
    leadTime: '3 weeks',
  },
];

// Sample mock data for Atelier Forma interactive sandbox
const ATELIER_SPACES = [
  {
    id: 's1',
    title: 'Pavilion am See',
    typology: 'Residential',
    location: 'Lucerne, Switzerland',
    area: '420 m²',
    materials: ['Fluted Concrete', 'Smoked European Oak', 'Honed Silver Travertine'],
    year: '2024',
    description: 'A monolithic lakeside residence balancing raw textural masonry with panoramic frameless glazing.',
  },
  {
    id: 's2',
    title: 'Studio Val d’Orcia',
    typology: 'Hospitality / Retreat',
    location: 'Tuscany, Italy',
    area: '680 m²',
    materials: ['Tuscan Tuff Stone', 'Hand-waxed Terracotta', 'Patinated Bronze'],
    year: '2024',
    description: 'A restored 17th-century agricultural barn converted into a tranquil private sanctuary.',
  },
  {
    id: 's3',
    title: 'Galerie No. 9',
    typology: 'Cultural / Commercial',
    location: 'Kyoto, Japan',
    area: '310 m²',
    materials: ['Charred Hinoki Cedar', 'Washi Plaster', 'Cast Bronze Hardware'],
    year: '2025',
    description: 'Minimalist contemporary art gallery celebrating the interplay of daylight and shadow.',
  },
];

const ATELIER_MATERIALS = [
  { name: 'Silver Travertine', origin: 'Tivoli, Italy', finish: 'Open-pore Honed' },
  { name: 'Smoked Oak', origin: 'Black Forest, Germany', finish: 'Deep Matte Oil' },
  { name: 'Fluted Micro-Concrete', origin: 'Zurich, Switzerland', finish: 'Custom Board-Formed' },
  { name: 'Aged Architectural Bronze', origin: 'Milan, Italy', finish: 'Hand-Waxed Patina' },
];

export const InteractiveProjectPreview: React.FC<InteractiveProjectPreviewProps> = ({
  project,
  onOpenCaseStudy,
  onStartProject,
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const isAarav = project.id === 'aarav-textiles';

  // Aarav state
  const [selectedWeave, setSelectedWeave] = useState<string>('all');
  const [sampleBasket, setSampleBasket] = useState<string[]>(['f1']);
  const [sampleDrawerOpen, setSampleDrawerOpen] = useState(false);
  const [sampleSubmitted, setSampleSubmitted] = useState(false);

  // Atelier state
  const [selectedTypology, setSelectedTypology] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>(ATELIER_MATERIALS[0].name);

  const toggleSample = (id: string) => {
    if (sampleBasket.includes(id)) {
      setSampleBasket(sampleBasket.filter((item) => item !== id));
    } else {
      if (sampleBasket.length >= 4) {
        alert('Sample tray is limited to 4 swatches per enquiry.');
        return;
      }
      setSampleBasket([...sampleBasket, id]);
    }
  };

  const filteredSwatches =
    selectedWeave === 'all'
      ? TEXTILE_SWATCHES
      : TEXTILE_SWATCHES.filter((s) => s.weave.toLowerCase().includes(selectedWeave.toLowerCase()));

  const filteredSpaces =
    selectedTypology === 'all'
      ? ATELIER_SPACES
      : ATELIER_SPACES.filter((sp) => sp.typology.toLowerCase().includes(selectedTypology.toLowerCase()));

  return (
    <div className="bg-[#0E1015] border border-white/[0.08] rounded-xl overflow-hidden transition-all shadow-2xl">
      {/* Top Browser Bar / Sandbox Controls */}
      <div className="bg-[#14171E] border-b border-white/[0.08] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/60" />
          </div>
          <span className="text-neutral-400 font-mono tracking-tight hidden sm:inline">
            concept-sandbox.preview/{project.slug}
          </span>
          <span className="text-neutral-500 font-mono hidden md:inline">· Interactive Concept Sandbox</span>
        </div>

        {/* Viewport switch and actions */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-black/40 border border-white/[0.06] rounded-md p-0.5">
            <button
              onClick={() => setDeviceMode('desktop')}
              className={`p-1.5 rounded transition-colors ${
                deviceMode === 'desktop' ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-neutral-300'
              }`}
              title="Desktop Viewport"
              aria-label="Switch to desktop viewport"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`p-1.5 rounded transition-colors ${
                deviceMode === 'mobile' ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-neutral-300'
              }`}
              title="Mobile Viewport"
              aria-label="Switch to mobile viewport"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          {project.liveDemoUrl &&
          (project.liveDemoUrl.startsWith('http://') || project.liveDemoUrl.startsWith('https://')) && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/30 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>See Live</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          <button
            onClick={() => onOpenCaseStudy(project.id)}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white text-xs font-medium rounded-md transition-colors flex items-center gap-1 border border-white/[0.08]"
          >
            <span>Read Case Study</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Concept Disclaimer Bar */}
      <div className="bg-[#181B22] px-4 py-2 border-b border-white/[0.06] flex items-center justify-between text-xs text-neutral-400">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="font-medium text-neutral-300">
            {project.badgeLabel}
          </span>
          <span className="hidden md:inline text-neutral-500">
            — Experience the bespoke UI architecture & interaction flows built for this concept.
          </span>
        </div>
        <span className="font-mono text-[11px] text-neutral-500">Live Interactive UI</span>
      </div>

      {/* Sandbox Body: Responsive container */}
      <div
        className={`transition-all duration-300 mx-auto ${
          deviceMode === 'mobile' ? 'max-w-sm my-6 border border-white/10 rounded-2xl overflow-hidden shadow-2xl bg-[#090A0D]' : 'w-full'
        }`}
      >
        {isAarav ? (
          /* AARAV TEXTILES INTERACTIVE CONCEPT */
          <div className="p-4 sm:p-6 space-y-6 bg-[#0E1015] text-neutral-200 min-h-[460px]">
            {/* Header Lockup */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg font-bold tracking-tight text-white">
                    AARAV TEXTILES
                  </span>
                  <span className="text-xs text-neutral-500 font-mono">B2B MILL CATALOG</span>
                </div>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Organic fibers & sustainable industrial weaving for global apparel brands
                </p>
              </div>

              {/* Sample Basket Trigger */}
              <button
                onClick={() => setSampleDrawerOpen(true)}
                className="relative px-3 py-1.5 bg-[#1F232B] hover:bg-[#282D37] text-white text-xs rounded-md transition-colors flex items-center gap-2 border border-white/[0.08] self-start cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
                <span>Sample Swatch Basket</span>
                <span className="ml-1 px-1.5 py-0.2 bg-amber-400 text-black text-[10px] font-bold rounded-full">
                  {sampleBasket.length}
                </span>
              </button>
            </div>

            {/* Filter row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-neutral-400">Filter Weave:</span>
                {(['all', 'Plain', 'Twill', 'Herringbone'] as const).map((w) => (
                  <button
                    key={w}
                    onClick={() => setSelectedWeave(w)}
                    className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                      selectedWeave === w
                        ? 'bg-white text-black font-semibold'
                        : 'bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {w === 'all' ? 'All Weaves' : w}
                  </button>
                ))}
              </div>
              <span className="text-xs text-neutral-500 font-mono">
                Showing {filteredSwatches.length} specification sheets
              </span>
            </div>

            {/* Swatches Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredSwatches.map((item) => {
                const inBasket = sampleBasket.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="p-4 bg-[#14171E] border border-white/[0.06] hover:border-white/[0.15] rounded-lg transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-sm text-white tracking-tight">
                          {item.name}
                        </h4>
                        <p className="text-xs text-neutral-400">{item.composition}</p>
                      </div>
                      <span className="text-xs font-mono px-2 py-0.5 bg-white/5 rounded text-neutral-300 border border-white/[0.06]">
                        {item.gsm} GSM
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-neutral-400 border-t border-b border-white/[0.05] py-2">
                      <div>
                        <span className="text-neutral-500 block text-[10px]">WEAVE</span>
                        <span className="text-neutral-300">{item.weave}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block text-[10px]">YARN COUNT</span>
                        <span className="text-neutral-300">{item.yarnCount}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block text-[10px]">FINISH</span>
                        <span className="text-neutral-300">{item.finish}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block text-[10px]">LEAD TIME</span>
                        <span className="text-neutral-300">{item.leadTime}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>{item.cert}</span>
                      </span>

                      <button
                        onClick={() => toggleSample(item.id)}
                        className={`text-xs px-2.5 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer ${
                          inBasket
                            ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                            : 'bg-white/10 hover:bg-white/20 text-white'
                        }`}
                      >
                        {inBasket ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>In Sample Tray</span>
                          </>
                        ) : (
                          <span>+ Request Swatch</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom sample basket drawer */}
            {sampleDrawerOpen && (
              <div className="p-4 bg-[#1B1E26] border border-amber-400/30 rounded-lg space-y-3 mt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-amber-300" />
                    <span className="text-sm font-semibold text-white">
                      Physical Swatch Commercial RFQ ({sampleBasket.length} selected)
                    </span>
                  </div>
                  <button
                    onClick={() => setSampleDrawerOpen(false)}
                    className="text-xs text-neutral-400 hover:text-white"
                  >
                    Close
                  </button>
                </div>

                {sampleSubmitted ? (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded text-xs text-emerald-300 flex items-center justify-between">
                    <span>
                      ✓ Swatch request sent to Aarav Commercial Logistics. Dispatch tracking dispatched via email.
                    </span>
                    <button
                      onClick={() => setSampleSubmitted(false)}
                      className="text-xs underline text-emerald-200"
                    >
                      Reset
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 text-xs">
                    <p className="text-neutral-400">
                      Swatches bundled: {sampleBasket.map((id) => TEXTILE_SWATCHES.find((s) => s.id === id)?.name).join(' · ')}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      <input
                        type="text"
                        placeholder="Company & Procurement Officer"
                        className="p-2 bg-black/40 border border-white/10 rounded text-xs text-white"
                        defaultValue="Acme Apparel Ltd (London)"
                      />
                      <input
                        type="email"
                        placeholder="Work Email"
                        className="p-2 bg-black/40 border border-white/10 rounded text-xs text-white"
                        defaultValue="sourcing@acmeapparel.co.uk"
                      />
                    </div>
                    <button
                      onClick={() => setSampleSubmitted(true)}
                      className="w-full mt-2 py-2 bg-amber-400 hover:bg-amber-300 text-black font-semibold rounded text-xs transition-colors cursor-pointer"
                    >
                      Dispatch Sample Kit (FedEx Priority Courier)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* ATELIER FORMA INTERACTIVE CONCEPT */
          <div className="p-4 sm:p-6 space-y-6 bg-[#0E1015] text-neutral-200 min-h-[460px]">
            {/* Header Lockup */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  ATELIER FORMA
                </span>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Interior Architecture · Spatial Volumes · Material Continuity
                </p>
              </div>

              {/* Typology selector */}
              <div className="flex items-center gap-1.5 text-xs">
                {(['all', 'Residential', 'Hospitality', 'Cultural'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTypology(t)}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      selectedTypology === t
                        ? 'bg-white text-black font-semibold'
                        : 'bg-white/5 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {t === 'all' ? 'All Spaces' : t}
                  </button>
                ))}
              </div>
            </div>

            {/* Architecture Spaces Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {filteredSpaces.map((space) => (
                <div
                  key={space.id}
                  className="p-4 bg-[#14171E] border border-white/[0.06] hover:border-white/[0.15] rounded-lg transition-all space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                      <span>{space.typology}</span>
                      <span>{space.year}</span>
                    </div>
                    <h4 className="font-display text-base font-bold text-white tracking-tight">
                      {space.title}
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {space.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.05] space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500">
                      <span>LOCATION</span>
                      <span className="text-neutral-300">{space.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500">
                      <span>SURFACE AREA</span>
                      <span className="text-neutral-300">{space.area}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Material Board Component */}
            <div className="p-4 bg-[#12141A] border border-white/[0.08] rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-neutral-300" />
                  <span className="text-xs font-semibold text-white tracking-wide uppercase">
                    Interactive Material Palettes
                  </span>
                </div>
                <span className="text-[11px] text-neutral-500">Select material swatch to inspect</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ATELIER_MATERIALS.map((mat) => (
                  <button
                    key={mat.name}
                    onClick={() => setSelectedMaterial(mat.name)}
                    className={`p-2.5 rounded text-left transition-all border cursor-pointer ${
                      selectedMaterial === mat.name
                        ? 'bg-white/10 border-white text-white'
                        : 'bg-white/5 border-white/[0.05] text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span className="block text-xs font-medium">{mat.name}</span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">
                      {mat.origin}
                    </span>
                  </button>
                ))}
              </div>

              <div className="p-3 bg-black/30 rounded border border-white/[0.05] text-xs text-neutral-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>
                  Selected Material: <strong className="text-white">{selectedMaterial}</strong> — Finish Spec:{' '}
                  {ATELIER_MATERIALS.find((m) => m.name === selectedMaterial)?.finish}
                </span>
                <button
                  onClick={onStartProject}
                  className="text-xs text-neutral-200 hover:text-white underline cursor-pointer self-start sm:self-auto"
                >
                  Commission a similar space →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="bg-[#14171E] border-t border-white/[0.08] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-xs text-neutral-400">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>Inspect GitHub Repository</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span aria-hidden="true">·</span>
          <span>Designed & Coded by Shriyash Khot</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenCaseStudy(project.id)}
            className="px-4 py-2 bg-white text-black font-semibold text-xs rounded-md hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Detailed Case Study</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
