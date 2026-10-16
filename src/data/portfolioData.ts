import { Project, Service, ProcessStep, PersonalInfo } from '../types';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Shriyash Khot',
  role: 'Freelance Web Designer & Frontend Developer',
  domain: 'shriyashkhot.in',
  email: 'shriyashkhot04@gmail.com',
  phone: '+91 9119432617',
  githubUrl: 'https://github.com/shriyash04',
  linkedinUrl: 'https://www.linkedin.com/in/shriyash-khot/',
  whatsappUrl: 'https://wa.me/919119432617?text=Hi%20Shriyash,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20website%20project.',
  instagramUrl: 'https://www.instagram.com/shriyash_khot_/',
  instagramHandle: 'shriyash_khot_',
  location: 'India · Available for global clients',
  availability: 'Accepting select new projects',
  headline: 'I design and build modern, high-quality websites for businesses that want a stronger online presence and more enquiries.',
  tagline: 'Bridging strategic design and clean frontend engineering to build digital flagships that convert visitors into qualified conversations.',
};

export const PROJECTS: Project[] = [
  {
    id: 'aarav-textiles',
    slug: 'aarav-textiles',
    title: 'Aarav Textiles',
    subtitle: 'B2B textile manufacturer website concept',
    badgeLabel: 'Self-initiated concept / Portfolio project',
    category: 'B2B Manufacturing · Digital Flagship',
    year: '2025',
    heroImage: '/src/assets/images/aarav_textiles_hero_1791226136053.jpg',
    secondaryImage: '/src/assets/images/aarav_fabric_detail_1791226178784.jpg',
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
  },
  {
    id: 'atelier-forma',
    slug: 'atelier-forma',
    title: 'Atelier Forma',
    subtitle: 'Premium interior architecture studio website concept',
    badgeLabel: 'Self-initiated concept / Portfolio project',
    category: 'Architecture & Spatial Design · Studio Website',
    year: '2025',
    heroImage: '/src/assets/images/atelier_forma_hero_1791226155898.jpg',
    secondaryImage: '/src/assets/images/studio_workspace_hero_1791226167801.jpg',
    overview:
      'A refined studio website concept crafted for an elite residential and commercial interior architecture practice. The objective was to convey spatial restraint, material intelligence, and architectural pedigree through an uncompromising editorial layout that elevates the firm above conventional agency templates.',
    problemOpportunity:
      'High-net-worth homeowners, developers, and commercial clients evaluate architectural studios primarily through photographic storytelling and design philosophy. Many architectural websites suffer from sluggish full-bleed sliders, poor typography, awkward mobile layouts, and hidden contact mechanisms. Atelier Forma required an immersive, fast-loading portfolio with an effortless project inquiry experience.',
    approach:
      'Built a spatial narrative experience that mimics browsing a heavyweight monograph. Balanced generous whitespace with monolithic architectural imagery, subtle hover reveals, and a categorized project directory that transitions smoothly between residential, hospitality, and civic spaces.',
    designDecisions: [
      {
        title: 'Monographic Grid & Asymmetry',
        description:
          'Adopted an editorial layout inspired by Swiss architectural books. Wide photography blocks alternate with precise textual descriptions to create natural reading rhythm.',
      },
      {
        title: 'Material Tactility Index',
        description:
          'Introduced an interactive material board showcasing the studio’s signature finishes—raw travertine, fluted concrete, smoked oak, and patinated bronze—connecting spatial ethos with physical matter.',
      },
      {
        title: 'High-Intent Studio Consultation Form',
        description:
          'Designed a phased inquiry flow capturing project typology, square footage, site location, and anticipated timeline without overwhelming prospective clients.',
      },
    ],
    keyFeatures: [
      {
        title: 'Curated Project Showcase',
        description:
          'Detailed case studies with site blueprints, high-resolution photography, material specs, and design narratives.',
      },
      {
        title: 'Interactive Spatial Materials Index',
        description:
          'Explorable swatch book of stone, timber, metal, and plaster used across the studio’s portfolio.',
      },
      {
        title: 'Philosophy & Studio Principles',
        description:
          'A quiet, typographic section outlining the firm’s commitment to light, proportion, and longevity.',
      },
      {
        title: 'Structured Commission Request Flow',
        description:
          'Frictionless qualification form gathering property specs and project scope directly into the studio inbox.',
      },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Motion',
      'Performance Optimization',
      'Modern Typography Pairings',
    ],
    responsiveHighlights: [
      'Smooth layout transformation from multi-column monograph on desktop to single-column swipe on mobile',
      'Adaptive image sizing serving appropriate resolutions based on device pixel ratio',
      'Effortless touch navigation with gesture-friendly lightbox controls',
      'Sub-second page transitions with zero cumulative layout shift (CLS: 0)',
    ],
    liveDemoUrl: '#live-preview',
    githubUrl: 'https://github.com/shriyashkhot/atelier-forma-concept',
    deliverables: [
      'Creative Direction & Editorial Concept',
      'Design System & Typography Architecture',
      'High-Performance Frontend Build',
      'Interactive Material Showcase',
      'Commission Inquiry Integration',
    ],
  },
];

export const SERVICES: Service[] = [
  {
    id: 'business-websites',
    number: '01',
    title: 'Business Websites',
    tagline: 'Credible, high-converting digital storefronts for growing enterprises.',
    description:
      'Your website is the single most scrutinised asset in your business. I craft custom digital flagships that establish instant credibility, articulate your core value proposition clearly, and drive qualified inquiries.',
    idealFor: 'Professional service firms, consultancies, agencies, and regional market leaders.',
    deliverables: [
      'Custom bespoke UI design (no templates)',
      'High-performance React/TypeScript code',
      'Mobile-first responsive architecture',
      'Core Web Vitals & speed optimization',
      'Conversion-focused inquiry flows',
      'Clean CMS or modular content setup',
    ],
    timeline: '3 – 5 weeks',
  },
  {
    id: 'b2b-websites',
    number: '02',
    title: 'B2B & Manufacturing Platforms',
    tagline: 'Structured product catalogs and RFQ engines for complex commercial buyers.',
    description:
      'B2B purchasing involves multiple stakeholders who require technical clarity. I design structured information architectures with filterable product catalogs, downloadable technical sheets, and frictionless inquiry trays.',
    idealFor: 'Manufacturers, industrial suppliers, exporters, and wholesale distributors.',
    deliverables: [
      'Faceted specification catalog',
      'Interactive sample/quote request workflow',
      'Technical specification display systems',
      'Company certification & compliance showcases',
      'Lead qualification contact integrations',
      'Fast global asset loading',
    ],
    timeline: '4 – 6 weeks',
  },
  {
    id: 'landing-pages',
    number: '03',
    title: 'High-Impact Landing Pages',
    tagline: 'Laser-focused single pages engineered to convert traffic into pipeline.',
    description:
      'Whether you are launching a new product, running targeted advertising campaigns, or validating a new proposition, I build fast, focused landing pages that guide visitors toward a single decisive action.',
    idealFor: 'Product launches, marketing campaigns, service drops, and event signups.',
    deliverables: [
      'Persuasive copy & section sequencing',
      'Subtle motion & interactive product demos',
      'Form validation with instant feedback',
      'Analytics & conversion tracking hooks',
      'Sub-second load times',
      'Comprehensive A/B-ready structure',
    ],
    timeline: '1 – 2 weeks',
  },
  {
    id: 'website-redesigns',
    number: '04',
    title: 'Website Redesigns',
    tagline: 'Modernize an outdated website into a fast, professional sales asset.',
    description:
      'If your current website feels slow, looks dated on mobile devices, or fails to generate inquiries, I rebuild it from the ground up—retaining your existing search equity while radically improving aesthetics, performance, and conversion.',
    idealFor: 'Businesses whose website no longer reflects the true quality of their work.',
    deliverables: [
      'Comprehensive audit of existing UX & speed',
      'Information architecture overhaul',
      'Fresh, modern typography and visual identity',
      'SEO migration mapping to preserve rankings',
      'Complete code rewrite on modern foundations',
    ],
    timeline: '3 – 5 weeks',
  },
  {
    id: 'frontend-development',
    number: '05',
    title: 'Responsive Frontend Engineering',
    tagline: 'Pixel-perfect, accessible, and maintainable web development.',
    description:
      'Already have designs in Figma? I transform design files into clean, semantic, production-grade frontend code that performs flawlessly across every browser and device dimension.',
    idealFor: 'Design studios, product agencies, and founders with ready-to-build mockups.',
    deliverables: [
      'Figma to clean React/TypeScript code',
      'Strict semantic HTML & WCAG AA accessibility',
      'Zero-jank animations with Motion',
      'Lightweight bundle sizes & code splitting',
      'Documented, componentized code structure',
    ],
    timeline: 'Flexible by project scope',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'Discovery',
    title: 'Understanding Your Business & Objectives',
    description:
      'We begin with a deep dive into your business model, target clientele, commercial offering, and primary conversion goals. We identify what competitors are missing and define clear success criteria.',
    deliverables: 'Project roadmap, sitemap, content outline, and technical scope.',
  },
  {
    number: '02',
    phase: 'Architecture',
    title: 'Information Architecture & Wireframes',
    description:
      'Before opening design software, I structure your content into an intuitive hierarchy. We map out key user journeys, page layouts, and conversion points to ensure effortless navigation.',
    deliverables: 'Low-fidelity wireframes, content hierarchy, and user journey flow.',
  },
  {
    number: '03',
    phase: 'Design',
    title: 'Art Direction & High-Fidelity UI',
    description:
      'I craft bespoke visual designs tailored to your industry positioning. This includes custom typography pairings, structured grids, sophisticated palettes, and interactive component states.',
    deliverables: 'Figma prototypes, component system, and mobile viewport variations.',
  },
  {
    number: '04',
    phase: 'Engineering',
    title: 'Clean Frontend Development & Performance',
    description:
      'I write clean, modular React and TypeScript code with Tailwind CSS. I prioritize lightning-fast page loads, strict accessibility compliance, and silky smooth transitions.',
    deliverables: 'Production code repository, responsive QA across devices, Core Web Vitals audit.',
  },
  {
    number: '05',
    phase: 'Handover',
    title: 'Final Testing, SEO & Smooth Launch',
    description:
      'Comprehensive cross-browser testing, SEO metadata verification, analytics integration, and DNS setup. I provide complete documentation or handover training so you feel confident.',
    deliverables: 'Live deployment, DNS connection, documentation guide, 30 days post-launch support.',
  },
];

export const WHY_WORK_WITH_ME = [
  {
    number: '01',
    title: 'Design & Code Under One Roof',
    description:
      'You deal directly with the person designing the interface and writing the code. No translation errors between designers and developers, no finger-pointing, and no bloated agency overhead.',
  },
  {
    number: '02',
    title: 'Commercial Focus Over Vanity Features',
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
];

export const TECH_STACK = [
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
];

export const CLIENT_FAQS = [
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
];
