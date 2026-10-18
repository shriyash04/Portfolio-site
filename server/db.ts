import { createClient, SupabaseClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const adminUsername = process.env.ADMIN_USERNAME || 'shriyash';
const adminPassword = process.env.ADMIN_PASSWORD || 'shriyash2026';

if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
  console.warn('[DB Config] ADMIN_USERNAME or ADMIN_PASSWORD not detected in environment, using default fallback.');
}

export interface StoredProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  category: string;
  year: string;
  heroImage: string;
  secondaryImage?: string;
  overview: string;
  problemOpportunity: string;
  approach: string;
  designDecisions: { title: string; description: string }[];
  keyFeatures: { title: string; description: string }[];
  technologies: string[];
  responsiveHighlights: string[];
  liveDemoUrl: string;
  githubUrl: string;
  deliverables: string[];
  published: boolean;
  featured: boolean;
  order: number;
  viewCount: number;
}

export interface StoredEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  serviceType: string;
  budgetRange: string;
  timeline: string;
  projectSummary: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Completed' | 'Archived';
  notes?: string;
}

export interface VisitorLog {
  id: string;
  visitorId: string;
  timestamp: string;
  path: string;
  referrer: string;
  userAgent: string;
  deviceType: 'Desktop' | 'Mobile' | 'Tablet';
  country?: string;
  projectId?: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  category: string;
  createdAt: string;
  dimensions?: string;
}

export interface PortfolioContent {
  personalInfo: {
    name: string;
    role: string;
    domain: string;
    email: string;
    phone?: string;
    githubUrl: string;
    linkedinUrl: string;
    whatsappUrl: string;
    instagramUrl?: string;
    instagramHandle?: string;
    location: string;
    availability: string;
    headline: string;
    tagline: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogTitle: string;
    ogDescription: string;
  };
  services: Array<{
    id: string;
    number: string;
    title: string;
    tagline: string;
    description: string;
    idealFor: string;
    deliverables: string[];
    timeline: string;
  }>;
  processSteps: Array<{
    number: string;
    phase: string;
    title: string;
    description: string;
    deliverables: string;
  }>;
  whyWorkWithMe: Array<{
    number: string;
    title: string;
    description: string;
  }>;
  techStack: Array<{
    category: string;
    items: string[];
  }>;
  clientFaqs: Array<{
    question: string;
    answer: string;
  }>;
}

export interface PortfolioDatabase {
  adminUser: {
    username: string;
    passwordHash: string;
    lastLogin?: string;
  };
  projects: StoredProject[];
  content: PortfolioContent;
  enquiries: StoredEnquiry[];
  analytics: VisitorLog[];
  media: MediaAsset[];
  settings: {
    siteName: string;
    trackingEnabled: boolean;
    notifyOnEnquiry: boolean;
    primaryContactEmail: string;
  };
}

// Initial seed data based on the portfolio brief
const defaultPasswordHash = bcrypt.hashSync(adminPassword, 10);

export const DEFAULT_DB: PortfolioDatabase = {
  adminUser: {
    username: adminUsername,
    passwordHash: defaultPasswordHash,
  },
  settings: {
    siteName: 'Shriyash Khot Studio',
    trackingEnabled: true,
    notifyOnEnquiry: true,
    primaryContactEmail: 'shriyashkhot04@gmail.com',
  },
  projects: [
    {
      id: 'aarav-textiles',
      slug: 'aarav-textiles',
      title: 'Aarav Textiles',
      subtitle: 'B2B textile manufacturer website concept',
      badgeLabel: 'Self-initiated concept / Portfolio project',
      category: 'B2B Manufacturing · Digital Flagship',
      year: '2025',
      heroImage: '/images/aarav_textiles_hero_1791226136053.jpg',
      secondaryImage: '/images/aarav_fabric_detail_1791226178784.jpg',
      overview:
        'A digital concept platform built for modern industrial textile manufacturers. Designed to replace outdated brochureware with a streamlined B2B buyer experience—enabling global procurement teams, fashion labels, and hospitality sourcing managers to explore fabric compositions, technical specifications, and request physical swatch samples with ease.',
      problemOpportunity:
        'Traditional textile exporters rely heavily on slow physical catalogues, dense PDF attachments, and disjointed email threads. Global sourcing teams need rapid access to yarn counts, GSM densities, weave types, certifications (OEKO-TEX, GOTS), and minimum order quantities before initiating an inquiry. The challenge was structuring complex technical textile data into an intuitive, high-trust digital buying journey.',
      approach:
        'Engineered an interactive product catalog with structured faceted filtering for weave, composition, and weight. Built an integrated physical swatch request drawer that allows buyers to bundle multiple fabrics into a single commercial RFQ, paired with clear international export compliance documentation.',
      designDecisions: [
        {
          title: 'Editorial Tactile Framing',
          description:
            'Used an earthy, muted palette inspired by natural unbleached cotton, flax linen, and raw loom fibers. High-contrast typography pairs architectural headings with legible technical tables.',
        },
        {
          title: 'Instant Spec Sheets & GSM Visualizer',
          description:
            'Structured every fabric variant with standardized technical attributes (warp/weft yarn count, fabric weight in GSM, tensile strength, and eco-certifications) avoiding dense PDFs.',
        },
        {
          title: 'Multi-Item Swatch Sample Workflow',
          description:
            'Replaced the single generic contact form with an inquiry tray where procurement officers can add up to 5 fabric swatches and submit a structured commercial query in one action.',
        },
      ],
      keyFeatures: [
        {
          title: 'Faceted Fabric Matrix',
          description:
            'Filter by fiber (Organic Cotton, Belgian Linen, Recycled Wool), GSM weight tiers, and weave patterns with instant client-side response.',
        },
        {
          title: 'Sample Request Drawer',
          description:
            'A frictionless basket system where buyers collect swatches and submit direct procurement requests with shipping address and company GST/VAT details.',
        },
        {
          title: 'Export Compliance Hub',
          description:
            'Dedicated section for customs documentation, container load estimations, and sustainability audit certificates.',
        },
        {
          title: 'Factory & Loom Tour Section',
          description:
            'Visual storytelling showcasing spinning, weaving, quality control, and packing facilities to establish operational credibility.',
        },
      ],
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Motion',
        'Accessible Form Controls',
        'Responsive Table Systems',
      ],
      responsiveHighlights: [
        'Collapsible filter tray on mobile viewports for clutter-free browsing',
        'Touch-friendly swatch selector with high-resolution pinch-to-zoom views',
        'Sticky sample tray summary optimized for thumb reach',
        'Zero layout shift across desktop, tablet, and mobile screens',
      ],
      liveDemoUrl: 'https://aarav-textiles-website.vercel.app/',
      githubUrl: 'https://github.com/shriyash04/aarav-textiles-website',
      deliverables: [
        'B2B Information Architecture',
        'Responsive Web Design',
        'Technical Specification UI',
        'Sample Cart Workflow',
        'SEO & Metadata Framework',
      ],
      published: true,
      featured: true,
      order: 1,
      viewCount: 0,
    },
    {
      id: 'atelier-forma',
      slug: 'atelier-forma',
      title: 'Atelier Forma',
      subtitle: 'Premium interior architecture studio website concept',
      badgeLabel: 'Self-initiated concept / Portfolio project',
      category: 'Architecture & Spatial Design · Editorial Identity',
      year: '2025',
      heroImage: '/images/atelier_forma_hero_1791226155898.jpg',
      secondaryImage: '/images/studio_workspace_hero_1791226167801.jpg',
      overview:
        'A bespoke editorial portfolio designed for high-end interior architecture and spatial design studios. Built to evoke the tactile calm and monolithic materiality of architectural spaces through expansive visual pacing, asymmetric typography, and material palette showcases.',
      problemOpportunity:
        'Most architecture and design agency websites are cluttered, sluggish with uncompressed imagery, or look identical with generic template layouts. High-net-worth residential and commercial clients commission architects based on taste, spatial restraint, and pedigree. The studio required a digital presence that feels like an art monograph while driving high-value consultations.',
      approach:
        'Developed an immersive gallery system featuring split-screen project narratives, curated materiality boards (travertine, fluted timber, patinated bronze), and dedicated project metadata (square footage, typology, project location). Created a direct consultation booking flow that pre-qualifies prospective clients.',
      designDecisions: [
        {
          title: 'Monolithic Neutral Palette',
          description:
            'Curated a warm chalk-and-limestone tonal system that allows photography to be the protagonist. Zero decorative badges or loud accent colours.',
        },
        {
          title: 'Asymmetrical Editorial Grid',
          description:
            'Crafted rhythm through varied column widths, generous negative space, and refined typography that mimics print editorial publications.',
        },
        {
          title: 'Integrated Materiality Drawer',
          description:
            'A tactile feature showcasing the raw materials, stone finishes, and bespoke furniture custom-crafted for each spatial commission.',
        },
      ],
      keyFeatures: [
        {
          title: 'Curated Project Monograph View',
          description:
            'Detailed case study layouts with architectural diagrams, before/after transformations, and floor plan overlays.',
        },
        {
          title: 'Material Palette Interactive Board',
          description:
            'Interactive material swatches showing origin, texture, and application throughout the residence.',
        },
        {
          title: 'VIP Consultation Briefing Form',
          description:
            'A multi-step enquiry journey capturing property location, square footage, architectural vision, and target timeline.',
        },
        {
          title: 'Press & Awards Archive',
          description:
            'Clean chronological timeline of international design awards, monographs, and architectural press features.',
        },
      ],
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Motion',
        'High-Resolution Image Lazy-Loading',
        'Editorial Typography Engine',
      ],
      responsiveHighlights: [
        'Fluid image scaling without aspect-ratio clipping on ultra-wide screens',
        'Swipeable photo carousels with haptic-feel pagination for mobile tablets',
        'Adaptive typography scale preventing line wrapping on mobile devices',
        'Optimized cumulative layout shift (CLS: 0.00) with fixed image aspect containers',
      ],
      liveDemoUrl: '#live-preview',
      githubUrl: 'https://github.com/shriyashkhot/atelier-forma-concept',
      deliverables: [
        'Visual Identity & Direction',
        'Editorial Web Architecture',
        'Interactive Material Board UI',
        'Consultation Funnel Design',
        'Responsive Performance Engineering',
      ],
      published: true,
      featured: true,
      order: 2,
      viewCount: 0,
    },
  ],
  content: {
    personalInfo: {
      name: 'Shriyash Khot',
      role: 'Freelance Web Designer & Frontend Developer',
      domain: 'shriyashkhot.in',
      email: 'shriyashkhot04@gmail.com',
      phone: '+91 9119432617',
      githubUrl: 'https://github.com/shriyash04',
      linkedinUrl: 'https://www.linkedin.com/in/shriyash-khot/',
      whatsappUrl: 'https://wa.me/919119432617?text=Hi%20Shriyash%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20website%20project.',
      instagramUrl: 'https://www.instagram.com/shriyash_khot_/',
      instagramHandle: 'shriyash_khot_',
      location: 'India · Available Worldwide',
      availability: 'Accepting select client projects',
      headline: 'I design and build modern, high-quality websites for businesses that want a stronger online presence and more enquiries.',
      tagline: 'Engineering-grade frontend development paired with sharp editorial design. Built for high-intent conversion, top-tier performance, and long-term brand credibility.',
    },
    seo: {
      metaTitle: 'Shriyash Khot — Modern Web Design & Development for Growing Businesses',
      metaDescription: 'Freelance web designer and developer specializing in modern, high-conversion business websites, B2B flagships, and fast responsive web development.',
      ogTitle: 'Shriyash Khot — Modern Web Design & Development',
      ogDescription: 'I design and build high-quality websites for businesses that want a stronger online presence and more enquiries.',
    },
    services: [
      {
        id: 'business-websites',
        number: '01',
        title: 'Business Websites',
        tagline: 'High-trust digital flagships that convert visitors into qualified leads.',
        description:
          'A complete, bespoke digital home for your company. Engineered from the ground up to communicate your value proposition clearly, establish market authority, and channel qualified prospects straight to your contact or sales team.',
        idealFor: 'Professional service firms, boutique agencies, consultancies, and established SMBs seeking a competitive digital presence.',
        deliverables: [
          'Custom brand-aligned visual design',
          'Responsive layouts for mobile, tablet, and desktop',
          'Fast page speeds and Core Web Vitals optimization',
          'SEO-friendly structure and metadata',
          'Contact & lead capture flows',
          'Easy CMS / content maintainability',
        ],
        timeline: '3 - 5 weeks',
      },
      {
        id: 'b2b-websites',
        number: '02',
        title: 'B2B Websites',
        tagline: 'Complex product and service portfolios structured for enterprise decision-makers.',
        description:
          'B2B buyers evaluate credibility, capability, and compliance before ever booking a demo or submitting an RFQ. I build structured, high-clarity platforms that present technical specifications, certifications, and service offerings with elegance.',
        idealFor: 'Industrial manufacturers, SaaS companies, B2B service providers, logistics firms, and wholesale exporters.',
        deliverables: [
          'Product / catalog information architecture',
          'Technical spec sheets & downloadable resources',
          'Multi-step RFQ / enquiry forms',
          'Trust signals, client logos, and compliance highlights',
          'Interactive capability visualizers',
          'Global accessibility & fast cross-border loading',
        ],
        timeline: '4 - 6 weeks',
      },
      {
        id: 'landing-pages',
        number: '03',
        title: 'High-Converting Landing Pages',
        tagline: 'Laser-focused single-purpose pages built to maximize paid traffic and campaign ROI.',
        description:
          'When you run paid campaigns or launch a new offer, sending visitors to a generic homepage burns budget. I design and code tightly focused landing pages with compelling visual hierarchy, sharp objection handling, and clear conversion paths.',
        idealFor: 'New product launches, ad campaigns, lead generation sprints, event registrations, and offer validation.',
        deliverables: [
          'Conversion-focused copywriting structure',
          'Visual hero section and offer presentation',
          'Social proof and feature highlights',
          'Interactive FAQ accordion',
          'Single clear call-to-action funnel',
          'Analytics & event tracking integration',
        ],
        timeline: '1 - 2 weeks',
      },
      {
        id: 'website-redesigns',
        number: '04',
        title: 'Website Redesigns',
        tagline: 'Modernizing outdated websites into sleek, modern, enquiry-generating assets.',
        description:
          'If your current website feels dated, looks clunky on mobile, or fails to bring in enquiries, a strategic overhaul will transform how potential clients perceive your business. I preserve what works, overhaul the visual design, and rebuild the frontend with modern technology.',
        idealFor: 'Businesses that have outgrown their existing site or are embarrassed to send prospects to their URL.',
        deliverables: [
          'Audit of existing website strengths and friction points',
          'Complete modern visual redesign',
          'Content restructuring for higher clarity',
          'Full mobile responsiveness overhaul',
          'Clean migration with URL redirects if needed',
          'Speed & Core Web Vitals optimization',
        ],
        timeline: '3 - 5 weeks',
      },
      {
        id: 'responsive-frontend',
        number: '05',
        title: 'Responsive Frontend Development',
        tagline: 'Pixel-perfect, accessible React and TypeScript engineering for designer mockups.',
        description:
          'Already have designs in Figma and need an engineer who cares about typography, animations, edge-case responsiveness, and clean code? I translate design files into pristine, maintainable code that behaves beautifully on any viewport.',
        idealFor: 'Design studios, product agencies, and founders with ready Figma designs seeking engineering execution.',
        deliverables: [
          'Figma to clean React/TypeScript code',
          'Modular, reusable component architecture',
          'Subtle animations and fluid interactions',
          'WCAG AA accessible markup',
          'Cross-browser and mobile device testing',
          'Clean Git repository with documentation',
        ],
        timeline: '2 - 4 weeks',
      },
    ],
    processSteps: [
      {
        number: '01',
        phase: 'Discovery & Direction',
        title: 'Understanding Your Business & Objectives',
        description:
          'We begin with an in-depth conversation about your business, target audience, ideal clients, and competitive landscape. We define clear goals for the site—whether that means more quote requests, consultation bookings, or higher prestige.',
        deliverables: 'Project brief, sitemap, content requirements, and design direction moodboard.',
      },
      {
        number: '02',
        phase: 'Design & Prototyping',
        title: 'Crafting the Layout & Visual Hierarchy',
        description:
          'I design clean, editorial layouts that put your message first. Typography, spacing, color palette, and interactive flows are tailored to reflect your brand quality. You review interactive prototypes before development begins.',
        deliverables: 'High-fidelity desktop and mobile wireframes, typography system, and interactive layout previews.',
      },
      {
        number: '03',
        phase: 'Frontend Engineering',
        title: 'Building with Modern Technologies',
        description:
          'I develop the website using React, TypeScript, and modern CSS. Every element is tested across phones, tablets, laptops, and ultra-wide screens. Code is written cleanly with zero bloat, ensuring rapid load times.',
        deliverables: 'Functional staging preview URL for live testing and review on your own devices.',
      },
      {
        number: '04',
        phase: 'Review & Refinement',
        title: 'Polishing Details & User Flows',
        description:
          'We test all user journeys together: reading case studies, submitting enquiry forms, verifying responsive behaviors, and testing on real mobile networks. Adjustments are made swiftly until everything feels effortless.',
        deliverables: 'Form testing, responsiveness validation, accessibility checks, and final client sign-off.',
      },
      {
        number: '05',
        phase: 'Launch & Handover',
        title: 'Domain Launch & Post-Launch Support',
        description:
          'We connect your custom domain, set up SSL, configure SEO metadata, social share cards, and test live form routing. I provide a concise walkthrough so you feel confident maintaining and owning your digital asset.',
        deliverables: 'Live production deployment, analytics setup, documentation, and 30-day post-launch warranty.',
      },
    ],
    whyWorkWithMe: [
      {
        number: '01',
        title: 'Both Designer & Developer',
        description:
          'No disconnect between how a layout looks and how it is built. You work directly with one person who understands both visual aesthetics and technical engineering.',
      },
      {
        number: '02',
        title: 'Sales & Conversion Focused',
        description:
          'Every layout decision, headline placement, and call-to-action is engineered to help your prospects understand what you do and take the next step. Aesthetics serve your business objectives.',
      },
      {
        number: '03',
        title: 'Obsession with Performance & Quality',
        description:
          'Clean semantic code, sub-second load times, and flawless mobile responsiveness. Your site will look crisp on 4K monitors and fly on 4G mobile devices.',
      },
      {
        number: '04',
        title: 'Direct, Transparent Communication',
        description:
          'Clear milestones, realistic timelines, and regular asynchronous updates. You are never left wondering about the status of your project.',
      },
    ],
    techStack: [
      {
        category: 'Core Technologies',
        items: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'HTML5 & CSS3'],
      },
      {
        category: 'Styling & Animation',
        items: ['Tailwind CSS', 'Motion', 'Responsive Viewports', 'Design Tokens'],
      },
      {
        category: 'Performance & Standards',
        items: ['Core Web Vitals Optimization', 'WCAG AA Accessibility', 'Technical SEO', 'Semantic HTML'],
      },
      {
        category: 'Tooling & Workflow',
        items: ['Figma to Code', 'Git & GitHub', 'Clean Component Architecture', 'Vercel / Cloudflare'],
      },
    ],
    clientFaqs: [
      {
        question: 'How long does a typical website project take?',
        answer:
          'A focused landing page typically takes 1 to 2 weeks. A bespoke multi-page business or B2B website usually spans 3 to 5 weeks from initial discovery through to live launch, depending on the scope of pages and content readiness.',
      },
      {
        question: 'How do you handle website design if I don’t have a design ready?',
        answer:
          'I handle both the design and the frontend engineering. I will establish the visual art direction, typography, layout grid, and interactive prototypes before writing any code. If you already have a design in Figma, I can step in purely for frontend implementation.',
      },
      {
        question: 'Will the website be fast and mobile-friendly?',
        answer:
          'Yes, non-negotiably. Every website is built mobile-first, tested rigorously across iOS and Android devices, and optimized for sub-second loading speeds and top-tier Core Web Vitals.',
      },
      {
        question: 'What is your payment and project structure?',
        answer:
          'Projects are typically structured on milestone payments (50% upfront to reserve time on the calendar, and 50% upon final sign-off before domain launch). Clear written proposals and scope agreements are agreed upon upfront.',
      },
    ],
  },
  enquiries: [],
  analytics: [],
  media: [
    {
      id: 'm1',
      title: 'Aarav Textiles Hero Architecture',
      url: '/images/aarav_textiles_hero_1791226136053.jpg',
      category: 'Projects',
      createdAt: '2026-10-05T12:00:00Z',
      dimensions: '1920x1080',
    },
    {
      id: 'm2',
      title: 'Atelier Forma Studio Pavilion',
      url: '/images/atelier_forma_hero_1791226155898.jpg',
      category: 'Projects',
      createdAt: '2026-10-05T12:00:00Z',
      dimensions: '1920x1080',
    },
    {
      id: 'm3',
      title: 'Shriyash Khot Studio Workspace',
      url: '/images/studio_workspace_hero_1791226167801.jpg',
      category: 'Studio',
      createdAt: '2026-10-05T12:00:00Z',
      dimensions: '1920x1080',
    },
    {
      id: 'm4',
      title: 'Aarav Fabric Texture Weave',
      url: '/images/aarav_fabric_detail_1791226178784.jpg',
      category: 'Projects',
      createdAt: '2026-10-05T12:00:00Z',
      dimensions: '1440x1080',
    },
  ],
};

// ============================================================================
// ROW CONVERTERS (PostgreSQL snake_case <-> Application camelCase)
// ============================================================================

function rowToProject(row: any): StoredProject {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    badgeLabel: row.badge_label || 'Self-initiated concept / Portfolio project',
    category: row.category,
    year: row.year,
    heroImage: row.hero_image,
    secondaryImage: row.secondary_image || '',
    overview: row.overview,
    problemOpportunity: row.problem_opportunity || '',
    approach: row.approach || '',
    designDecisions: Array.isArray(row.design_decisions) ? row.design_decisions : [],
    keyFeatures: Array.isArray(row.key_features) ? row.key_features : [],
    technologies: Array.isArray(row.technologies) ? row.technologies : [],
    responsiveHighlights: Array.isArray(row.responsive_highlights) ? row.responsive_highlights : [],
    liveDemoUrl: row.live_demo_url || '#',
    githubUrl: row.github_url || '',
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    published: row.published !== false,
    featured: !!row.featured,
    order: row.order_num ?? 0,
    viewCount: row.view_count ?? 0,
  };
}

function projectToRow(project: Partial<StoredProject>): any {
  const row: any = {};
  if (project.id !== undefined) row.id = project.id;
  if (project.slug !== undefined) row.slug = project.slug;
  if (project.title !== undefined) row.title = project.title;
  if (project.subtitle !== undefined) row.subtitle = project.subtitle;
  if (project.badgeLabel !== undefined) row.badge_label = project.badgeLabel;
  if (project.category !== undefined) row.category = project.category;
  if (project.year !== undefined) row.year = project.year;
  if (project.heroImage !== undefined) row.hero_image = project.heroImage;
  if (project.secondaryImage !== undefined) row.secondary_image = project.secondaryImage;
  if (project.overview !== undefined) row.overview = project.overview;
  if (project.problemOpportunity !== undefined) row.problem_opportunity = project.problemOpportunity;
  if (project.approach !== undefined) row.approach = project.approach;
  if (project.designDecisions !== undefined) row.design_decisions = project.designDecisions;
  if (project.keyFeatures !== undefined) row.key_features = project.keyFeatures;
  if (project.technologies !== undefined) row.technologies = project.technologies;
  if (project.responsiveHighlights !== undefined) row.responsive_highlights = project.responsiveHighlights;
  if (project.liveDemoUrl !== undefined) row.live_demo_url = project.liveDemoUrl;
  if (project.githubUrl !== undefined) row.github_url = project.githubUrl;
  if (project.deliverables !== undefined) row.deliverables = project.deliverables;
  if (project.published !== undefined) row.published = project.published;
  if (project.featured !== undefined) row.featured = project.featured;
  if (project.order !== undefined) row.order_num = project.order;
  if (project.viewCount !== undefined) row.view_count = project.viewCount;
  return row;
}

function rowToEnquiry(row: any): StoredEnquiry {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone || undefined,
    company: row.company || undefined,
    serviceType: row.service_type,
    budgetRange: row.budget_range,
    timeline: row.timeline,
    projectSummary: row.project_summary,
    status: row.status || 'New',
    notes: row.notes || undefined,
    createdAt: row.created_at || new Date().toISOString(),
  };
}

function enquiryToRow(enquiry: Partial<StoredEnquiry>): any {
  const row: any = {};
  if (enquiry.id !== undefined) row.id = enquiry.id;
  if (enquiry.fullName !== undefined) row.full_name = enquiry.fullName;
  if (enquiry.email !== undefined) row.email = enquiry.email;
  if (enquiry.phone !== undefined) row.phone = enquiry.phone;
  if (enquiry.company !== undefined) row.company = enquiry.company;
  if (enquiry.serviceType !== undefined) row.service_type = enquiry.serviceType;
  if (enquiry.budgetRange !== undefined) row.budget_range = enquiry.budgetRange;
  if (enquiry.timeline !== undefined) row.timeline = enquiry.timeline;
  if (enquiry.projectSummary !== undefined) row.project_summary = enquiry.projectSummary;
  if (enquiry.status !== undefined) row.status = enquiry.status;
  if (enquiry.notes !== undefined) row.notes = enquiry.notes;
  if (enquiry.createdAt !== undefined) row.created_at = enquiry.createdAt;
  return row;
}

function rowToContent(row: any): PortfolioContent {
  return {
    personalInfo: row.personal_info || DEFAULT_DB.content.personalInfo,
    seo: row.seo || DEFAULT_DB.content.seo,
    services: row.services || DEFAULT_DB.content.services,
    processSteps: row.process_steps || DEFAULT_DB.content.processSteps,
    whyWorkWithMe: row.why_work_with_me || DEFAULT_DB.content.whyWorkWithMe,
    techStack: row.tech_stack || DEFAULT_DB.content.techStack,
    clientFaqs: row.client_faqs || DEFAULT_DB.content.clientFaqs,
  };
}

function contentToRow(content: PortfolioContent): any {
  return {
    id: 'main',
    personal_info: content.personalInfo,
    seo: content.seo,
    services: content.services,
    process_steps: content.processSteps,
    why_work_with_me: content.whyWorkWithMe,
    tech_stack: content.techStack,
    client_faqs: content.clientFaqs,
    updated_at: new Date().toISOString(),
  };
}

function rowToAnalytics(row: any): VisitorLog {
  return {
    id: row.id,
    visitorId: row.visitor_id,
    path: row.path,
    referrer: row.referrer || 'direct',
    userAgent: row.user_agent || '',
    deviceType: row.device_type || 'Desktop',
    country: row.country || 'India',
    projectId: row.project_id || undefined,
    timestamp: row.created_at || new Date().toISOString(),
  };
}

function analyticsToRow(log: VisitorLog): any {
  return {
    id: log.id,
    visitor_id: log.visitorId,
    path: log.path,
    referrer: log.referrer,
    user_agent: log.userAgent,
    device_type: log.deviceType,
    country: log.country,
    project_id: log.projectId,
    created_at: log.timestamp,
  };
}

function rowToMedia(row: any): MediaAsset {
  return {
    id: row.id,
    title: row.title,
    url: row.url,
    category: row.category || 'Projects',
    dimensions: row.dimensions || '1920x1080',
    createdAt: row.created_at || new Date().toISOString(),
  };
}

function mediaToRow(media: MediaAsset): any {
  return {
    id: media.id,
    title: media.title,
    url: media.url,
    category: media.category,
    dimensions: media.dimensions,
    created_at: media.createdAt,
  };
}

function rowToSettings(row: any): PortfolioDatabase['settings'] {
  return {
    siteName: row.site_name || DEFAULT_DB.settings.siteName,
    trackingEnabled: row.tracking_enabled !== false,
    notifyOnEnquiry: row.notify_on_enquiry !== false,
    primaryContactEmail: row.primary_contact_email || DEFAULT_DB.settings.primaryContactEmail,
  };
}

function settingsToRow(settings: PortfolioDatabase['settings']): any {
  return {
    id: 'main',
    site_name: settings.siteName,
    tracking_enabled: settings.trackingEnabled,
    notify_on_enquiry: settings.notifyOnEnquiry,
    primary_contact_email: settings.primaryContactEmail,
    updated_at: new Date().toISOString(),
  };
}

// ============================================================================
// SUPABASE DATABASE MANAGER
// ============================================================================

class SupabaseDatabaseManager {
  private supabase: SupabaseClient | null = null;
  private localFallbackStore: PortfolioDatabase;
  public isConnectedToSupabase = false;

  constructor() {
    this.localFallbackStore = JSON.parse(JSON.stringify(DEFAULT_DB));
    this.initClient();
  }

  private initClient() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey) {
      try {
        this.supabase = createClient(supabaseUrl, supabaseKey, {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
          },
        });
        this.isConnectedToSupabase = true;
      } catch (err) {
        console.error('[Supabase Init Error] Failed to create Supabase client:', err);
      }
    }
  }

  public async init(): Promise<void> {
    if (!this.supabase) {
      if (process.env.NODE_ENV === 'production') {
        console.warn(
          '[Supabase Warning] Production runtime detected but SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY environment variables are missing! Configure them in Vercel project settings.'
        );
      } else {
        console.log(
          '[Supabase] Local dev environment: Supabase credentials not detected in env, running with initial local seed data. All functionality is operational.'
        );
      }
      return;
    }

    try {
      console.log('[Supabase] Verifying connection to Supabase PostgreSQL database...');

      // 1. Content check & seed
      const { data: contentData, error: contentErr } = await this.supabase
        .from('content')
        .select('id')
        .eq('id', 'main')
        .maybeSingle();

      if (!contentErr && !contentData) {
        console.log('[Supabase] Seeding default portfolio content into PostgreSQL...');
        await this.supabase.from('content').insert(contentToRow(DEFAULT_DB.content));
      }

      // 2. Settings check & seed
      const { data: settingsData, error: settingsErr } = await this.supabase
        .from('settings')
        .select('id')
        .eq('id', 'main')
        .maybeSingle();

      if (!settingsErr && !settingsData) {
        console.log('[Supabase] Seeding default settings into PostgreSQL...');
        await this.supabase.from('settings').insert(settingsToRow(DEFAULT_DB.settings));
      }

      // 3. Projects check & seed
      const { data: projectList, error: projErr } = await this.supabase
        .from('projects')
        .select('id')
        .limit(1);

      if (!projErr && (!projectList || projectList.length === 0)) {
        console.log('[Supabase] Seeding initial showcase projects into PostgreSQL...');
        for (const proj of DEFAULT_DB.projects) {
          await this.supabase.from('projects').insert(projectToRow(proj));
        }
      }

      // 4. Media check & seed
      const { data: mediaList, error: mediaErr } = await this.supabase
        .from('media')
        .select('id')
        .limit(1);

      if (!mediaErr && (!mediaList || mediaList.length === 0)) {
        console.log('[Supabase] Seeding media assets into PostgreSQL...');
        for (const m of DEFAULT_DB.media) {
          await this.supabase.from('media').insert(mediaToRow(m));
        }
      }

      // 5. Admin user check & seed
      
      const { data: adminData, error: adminErr } = await this.supabase
        .from('admin_users')
        .select('username')
        .eq('username', adminUsername)
        .maybeSingle();

      if (!adminErr && !adminData) {
        console.log('[Supabase] Seeding admin user account into PostgreSQL...');
        await this.supabase.from('admin_users').insert({
          username: adminUsername,
          password_hash: defaultPasswordHash,
          updated_at: new Date().toISOString(),
        });
      }

      console.log('[Supabase] Successfully connected to Supabase PostgreSQL database.');
    } catch (err) {
      console.warn(
        '[Supabase Check] Note: Tables may need to be created. Run server/supabase-schema.sql in Supabase SQL editor if not already executed.',
        err
      );
    }
  }

  // --- Auth operations ---
  public async getAdminUser(): Promise<{ username: string; passwordHash: string; lastLogin?: string }> {
    

    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from('admin_users')
          .select('username, password_hash, last_login')
          .eq('username', adminUsername)
          .maybeSingle();

        if (!error && data) {
          return {
            username: data.username,
            passwordHash: data.password_hash,
            lastLogin: data.last_login,
          };
        }
      } catch (err) {
        console.error('[Supabase getAdminUser error]:', err);
      }
    }

    return this.localFallbackStore.adminUser;
  }

  public async updateAdminPassword(newPasswordHash: string): Promise<void> {
    

    if (this.supabase) {
      try {
        await this.supabase.from('admin_users').upsert({
          username: adminUsername,
          password_hash: newPasswordHash,
          updated_at: new Date().toISOString(),
        });
      } catch (err) {
        console.error('[Supabase updateAdminPassword error]:', err);
      }
    }

    this.localFallbackStore.adminUser.passwordHash = newPasswordHash;
  }

  public async recordAdminLogin(): Promise<void> {
    
    const now = new Date().toISOString();

    if (this.supabase) {
      try {
        await this.supabase.from('admin_users').upsert({
          username: adminUsername,
          password_hash: this.localFallbackStore.adminUser.passwordHash,
          last_login: now,
          updated_at: now,
        });
      } catch (err) {
        console.error('[Supabase recordAdminLogin error]:', err);
      }
    }

    this.localFallbackStore.adminUser.lastLogin = now;
  }

  // --- Content operations ---
  public async getContent(): Promise<PortfolioContent> {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from('content')
          .select('*')
          .eq('id', 'main')
          .maybeSingle();

        if (!error && data) {
          return rowToContent(data);
        }
      } catch (err) {
        console.error('[Supabase getContent error]:', err);
      }
    }

    return this.localFallbackStore.content;
  }

  public async updateContent(partial: Partial<PortfolioContent>): Promise<PortfolioContent> {
    const current = await this.getContent();
    const updated: PortfolioContent = {
      ...current,
      ...partial,
      personalInfo: { ...current.personalInfo, ...(partial.personalInfo || {}) },
      seo: { ...current.seo, ...(partial.seo || {}) },
    };

    if (this.supabase) {
      try {
        const row = contentToRow(updated);
        const { data, error } = await this.supabase
          .from('content')
          .upsert(row)
          .select()
          .maybeSingle();

        if (!error && data) {
          return rowToContent(data);
        }
      } catch (err) {
        console.error('[Supabase updateContent error]:', err);
      }
    }

    this.localFallbackStore.content = updated;
    return updated;
  }

  // --- Projects operations ---
  public async getProjects(includeUnpublished = false): Promise<StoredProject[]> {
    if (this.supabase) {
      try {
        let query = this.supabase
          .from('projects')
          .select('*')
          .order('order_num', { ascending: true });

        if (!includeUnpublished) {
          query = query.eq('published', true);
        }

        const { data, error } = await query;
        if (!error && data) {
          return data.map(rowToProject);
        }
      } catch (err) {
        console.error('[Supabase getProjects error]:', err);
      }
    }

    const list = includeUnpublished
      ? this.localFallbackStore.projects
      : this.localFallbackStore.projects.filter((p) => p.published);
    return [...list].sort((a, b) => a.order - b.order);
  }

  public async getProjectById(idOrSlug: string): Promise<StoredProject | undefined> {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from('projects')
          .select('*')
          .or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`)
          .limit(1)
          .maybeSingle();

        if (!error && data) {
          return rowToProject(data);
        }
      } catch (err) {
        console.error('[Supabase getProjectById error]:', err);
      }
    }

    return this.localFallbackStore.projects.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  }

  public async createProject(
    project: Omit<StoredProject, 'id' | 'viewCount' | 'order'>
  ): Promise<StoredProject> {
    const id = project.slug || `proj-${Date.now()}`;

    if (this.supabase) {
      try {
        const { data: countData } = await this.supabase
          .from('projects')
          .select('order_num')
          .order('order_num', { ascending: false })
          .limit(1);

        const nextOrder = (countData?.[0]?.order_num ?? 0) + 1;
        const newProj: StoredProject = {
          ...project,
          id,
          viewCount: 0,
          order: nextOrder,
        };

        const row = projectToRow(newProj);
        row.created_at = new Date().toISOString();
        row.updated_at = new Date().toISOString();

        const { data, error } = await this.supabase
          .from('projects')
          .insert(row)
          .select()
          .single();

        if (!error && data) {
          return rowToProject(data);
        }
      } catch (err) {
        console.error('[Supabase createProject error]:', err);
      }
    }

    const fallbackProj: StoredProject = {
      ...project,
      id,
      viewCount: 0,
      order: this.localFallbackStore.projects.length + 1,
    };
    this.localFallbackStore.projects.push(fallbackProj);
    return fallbackProj;
  }

  public async updateProject(id: string, updates: Partial<StoredProject>): Promise<StoredProject | null> {
    if (this.supabase) {
      try {
        const rowUpdates = projectToRow(updates);
        rowUpdates.updated_at = new Date().toISOString();

        const { data, error } = await this.supabase
          .from('projects')
          .update(rowUpdates)
          .eq('id', id)
          .select()
          .maybeSingle();

        if (!error && data) {
          return rowToProject(data);
        }
      } catch (err) {
        console.error('[Supabase updateProject error]:', err);
      }
    }

    const index = this.localFallbackStore.projects.findIndex((p) => p.id === id);
    if (index === -1) return null;
    this.localFallbackStore.projects[index] = {
      ...this.localFallbackStore.projects[index],
      ...updates,
    };
    return this.localFallbackStore.projects[index];
  }

  public async deleteProject(id: string): Promise<boolean> {
    if (this.supabase) {
      try {
        const { error } = await this.supabase.from('projects').delete().eq('id', id);
        if (!error) return true;
      } catch (err) {
        console.error('[Supabase deleteProject error]:', err);
      }
    }

    const before = this.localFallbackStore.projects.length;
    this.localFallbackStore.projects = this.localFallbackStore.projects.filter((p) => p.id !== id);
    return this.localFallbackStore.projects.length !== before;
  }

  public async reorderProjects(orderedIds: string[]): Promise<StoredProject[]> {
    if (this.supabase) {
      try {
        for (let i = 0; i < orderedIds.length; i++) {
          await this.supabase
            .from('projects')
            .update({ order_num: i + 1, updated_at: new Date().toISOString() })
            .eq('id', orderedIds[i]);
        }
        return await this.getProjects(true);
      } catch (err) {
        console.error('[Supabase reorderProjects error]:', err);
      }
    }

    orderedIds.forEach((id, index) => {
      const proj = this.localFallbackStore.projects.find((p) => p.id === id);
      if (proj) {
        proj.order = index + 1;
      }
    });
    return this.getProjects(true);
  }

  public async incrementProjectView(idOrSlug: string): Promise<void> {
    if (this.supabase) {
      try {
        const project = await this.getProjectById(idOrSlug);
        if (project) {
          await this.supabase
            .from('projects')
            .update({
              view_count: (project.viewCount || 0) + 1,
              updated_at: new Date().toISOString(),
            })
            .eq('id', project.id);
          return;
        }
      } catch (err) {
        console.error('[Supabase incrementProjectView error]:', err);
      }
    }

    const proj = this.localFallbackStore.projects.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    if (proj) {
      proj.viewCount = (proj.viewCount || 0) + 1;
    }
  }

  // --- Enquiries operations ---
  public async getEnquiries(): Promise<StoredEnquiry[]> {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from('enquiries')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data) {
          return data.map(rowToEnquiry);
        }
      } catch (err) {
        console.error('[Supabase getEnquiries error]:', err);
      }
    }

    return [...this.localFallbackStore.enquiries].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public async createEnquiry(
    enquiry: Omit<StoredEnquiry, 'id' | 'createdAt' | 'status'>
  ): Promise<StoredEnquiry> {
    const id = `enq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const newEnquiry: StoredEnquiry = {
      ...enquiry,
      id,
      createdAt: new Date().toISOString(),
      status: 'New',
    };

    if (this.supabase) {
      try {
        const row = enquiryToRow(newEnquiry);
        const { data, error } = await this.supabase
          .from('enquiries')
          .insert(row)
          .select()
          .single();

        if (!error && data) {
          return rowToEnquiry(data);
        }
      } catch (err) {
        console.error('[Supabase createEnquiry error]:', err);
      }
    }

    this.localFallbackStore.enquiries.unshift(newEnquiry);
    return newEnquiry;
  }

  public async updateEnquiryStatus(
    id: string,
    status: StoredEnquiry['status'],
    notes?: string
  ): Promise<StoredEnquiry | null> {
    if (this.supabase) {
      try {
        const updateData: any = { status };
        if (notes !== undefined) updateData.notes = notes;

        const { data, error } = await this.supabase
          .from('enquiries')
          .update(updateData)
          .eq('id', id)
          .select()
          .maybeSingle();

        if (!error && data) {
          return rowToEnquiry(data);
        }
      } catch (err) {
        console.error('[Supabase updateEnquiryStatus error]:', err);
      }
    }

    const enq = this.localFallbackStore.enquiries.find((e) => e.id === id);
    if (!enq) return null;
    enq.status = status;
    if (notes !== undefined) enq.notes = notes;
    return enq;
  }

  public async deleteEnquiry(id: string): Promise<boolean> {
    if (this.supabase) {
      try {
        const { error } = await this.supabase.from('enquiries').delete().eq('id', id);
        if (!error) return true;
      } catch (err) {
        console.error('[Supabase deleteEnquiry error]:', err);
      }
    }

    const before = this.localFallbackStore.enquiries.length;
    this.localFallbackStore.enquiries = this.localFallbackStore.enquiries.filter((e) => e.id !== id);
    return this.localFallbackStore.enquiries.length !== before;
  }

  // --- Analytics tracking ---
  public async recordVisitorEvent(event: Omit<VisitorLog, 'id' | 'timestamp'>): Promise<VisitorLog> {
    const id = `vis-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newLog: VisitorLog = {
      ...event,
      id,
      timestamp: new Date().toISOString(),
    };

    if (this.supabase) {
      try {
        const row = analyticsToRow(newLog);
        await this.supabase.from('analytics').insert(row);

        if (event.projectId) {
          await this.incrementProjectView(event.projectId);
        }
        return newLog;
      } catch (err) {
        console.error('[Supabase recordVisitorEvent error]:', err);
      }
    }

    if (this.localFallbackStore.analytics.length > 15000) {
      this.localFallbackStore.analytics = this.localFallbackStore.analytics.slice(0, 10000);
    }
    this.localFallbackStore.analytics.unshift(newLog);

    if (event.projectId) {
      await this.incrementProjectView(event.projectId);
    }
    return newLog;
  }

  public async getAnalytics(): Promise<VisitorLog[]> {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from('analytics')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10000);

        if (!error && data) {
          return data.map(rowToAnalytics);
        }
      } catch (err) {
        console.error('[Supabase getAnalytics error]:', err);
      }
    }

    return this.localFallbackStore.analytics;
  }

  // --- Media operations ---
  public async getMedia(): Promise<MediaAsset[]> {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from('media')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data) {
          return data.map(rowToMedia);
        }
      } catch (err) {
        console.error('[Supabase getMedia error]:', err);
      }
    }

    return this.localFallbackStore.media || [];
  }

  public async createMedia(asset: Omit<MediaAsset, 'id' | 'createdAt'>): Promise<MediaAsset> {
    const id = `med-${Date.now()}`;
    const newAsset: MediaAsset = {
      ...asset,
      id,
      createdAt: new Date().toISOString(),
    };

    if (this.supabase) {
      try {
        const row = mediaToRow(newAsset);
        const { data, error } = await this.supabase
          .from('media')
          .insert(row)
          .select()
          .single();

        if (!error && data) {
          return rowToMedia(data);
        }
      } catch (err) {
        console.error('[Supabase createMedia error]:', err);
      }
    }

    this.localFallbackStore.media.unshift(newAsset);
    return newAsset;
  }

  public async deleteMedia(id: string): Promise<boolean> {
    if (this.supabase) {
      try {
        const { error } = await this.supabase.from('media').delete().eq('id', id);
        if (!error) return true;
      } catch (err) {
        console.error('[Supabase deleteMedia error]:', err);
      }
    }

    const before = this.localFallbackStore.media.length;
    this.localFallbackStore.media = this.localFallbackStore.media.filter((m) => m.id !== id);
    return this.localFallbackStore.media.length !== before;
  }

  // --- Settings operations ---
  public async getSettings(): Promise<PortfolioDatabase['settings']> {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from('settings')
          .select('*')
          .eq('id', 'main')
          .maybeSingle();

        if (!error && data) {
          return rowToSettings(data);
        }
      } catch (err) {
        console.error('[Supabase getSettings error]:', err);
      }
    }

    return this.localFallbackStore.settings;
  }

  public async updateSettings(
    partial: Partial<PortfolioDatabase['settings']>
  ): Promise<PortfolioDatabase['settings']> {
    const current = await this.getSettings();
    const updated = { ...current, ...partial };

    if (this.supabase) {
      try {
        const row = settingsToRow(updated);
        const { data, error } = await this.supabase
          .from('settings')
          .upsert(row)
          .select()
          .maybeSingle();

        if (!error && data) {
          return rowToSettings(data);
        }
      } catch (err) {
        console.error('[Supabase updateSettings error]:', err);
      }
    }

    this.localFallbackStore.settings = updated;
    return updated;
  }
}

export const dbManager = new SupabaseDatabaseManager();
