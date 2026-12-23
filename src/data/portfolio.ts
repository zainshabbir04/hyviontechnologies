export type PortfolioCategory =
  | "All"
  | "Websites"
  | "E-commerce"
  | "Shopify"
  | "WordPress"
  | "Digital Solutions";

export interface PortfolioProject {
  slug: string;
  title: string;
  isDemo: boolean;
  demoLabel?: string;
  result?: string;
  image?: string;
  gallery?: { src: string; caption: string }[];
  url?: string;
  /** Optional display label instead of raw hostname (e.g. "Live preview") */
  liveLabel?: string;
  repoUrl?: string;
  showRepoLink?: boolean;
  category: Exclude<PortfolioCategory, "All">;
  shortDescription: string;
  summary: string;
  client: string;
  timeline: string;
  technologies: string[];
  objectives: string[];
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  visualTheme:
    | "saas-platform"
    | "commerce-grid"
    | "shopify-lookbook"
    | "editorial-wp"
    | "analytics-hub"
    | "b2b-portal";
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "E-commerce",
  "Shopify",
  "WordPress",
  "Digital Solutions",
];

/**
 * Single source of truth for Earthlink's temporary preview URL.
 * Replace this constant when the final custom domain is live.
 */
export const EARTHLINK_PREVIEW_URL = "https://earthlink-psi.vercel.app";

/**
 * Add new real client case studies at the top of PORTFOLIO_PROJECTS with `isDemo: false`.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "zcom-networks",
    title: "Z COM Networks",
    isDemo: false,
    category: "Websites",
    shortDescription:
      "Corporate website for Z COM Networks Private Limited, an ISP delivering high-speed fiber internet for corporate and residential clients.",
    summary:
      "Designed and engineered a modern ISP corporate website for Z COM Networks Private Limited, presenting fiber internet plans, business connectivity, uptime reliability, and 24/7 local support with clear navigation across desktop and mobile.",
    url: "https://zcomnetworks.com.pk/",
    repoUrl: "https://github.com/zainshabbir04/zcom-networks",
    showRepoLink: false,
    image: "/portfolio/zcom-networks-home.webp",
    gallery: [
      {
        src: "/portfolio/zcom-networks-home.webp",
        caption: "Live Homepage — zcomnetworks.com.pk",
      },
      {
        src: "/portfolio/zcom-networks/02_about.jpg",
        caption: "Corporate Connectivity Solutions",
      },
      {
        src: "/portfolio/zcom-networks/03_infrastructure.jpg",
        caption: "Network Infrastructure & Switching",
      },
      {
        src: "/portfolio/zcom-networks/04_fiber.jpg",
        caption: "Metro Optical Fiber Backbone",
      },
    ],
    client: "Z COM Networks Private Limited",
    timeline: "Delivered — Live at zcomnetworks.com.pk",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Responsive UI"],
    objectives: [
      "Present corporate and residential high-speed fiber internet offerings clearly.",
      "Communicate 99.9% uptime SLA and 24/7 local support credibility.",
      "Provide a fast, mobile-friendly experience for prospective broadband customers.",
    ],
    challenges: [
      "Structuring both residential packages and corporate connectivity solutions without visual clutter.",
      "Keeping pages fast and readable across mobile devices.",
    ],
    solutions: [
      "Built a structured, responsive TypeScript web application with clear service tiers and inquiry paths.",
      "Organized technical capabilities and support highlights into scannable sections.",
    ],
    outcomes: [
      "Live production corporate website deployed at zcomnetworks.com.pk.",
    ],
    visualTheme: "saas-platform",
  },
  {
    slug: "earthlink-broadband",
    title: "Earthlink Broadband",
    isDemo: false,
    category: "Websites",
    shortDescription:
      "Enterprise telecom website for Earthlink Broadband showcasing Dedicated Internet Access (DIA), optical fiber, MPLS VPNs, and Managed IT services.",
    summary:
      "Built an enterprise-focused digital presence for Earthlink Broadband (Pvt.) Ltd. to communicate its carrier-grade optical fiber network, 1:1 symmetrical Dedicated Internet Access (DIA), Point-to-Point connectivity, MPLS VPNs, and Cloud & Managed IT solutions.",
    url: EARTHLINK_PREVIEW_URL,
    liveLabel: "Live preview",
    repoUrl: "https://github.com/zainshabbir04/Earthlink",
    showRepoLink: false,
    image: "/portfolio/earthlink-broadband-home.webp",
    gallery: [
      {
        src: "/portfolio/earthlink-broadband-home.webp",
        caption: "Live Homepage — Enterprise Fiber",
      },
      {
        src: "/portfolio/earthlink-broadband/02_about.jpg",
        caption: "Carrier-Grade Network Overview",
      },
      {
        src: "/portfolio/earthlink-broadband/03_services.jpg",
        caption: "Dedicated Internet Access (DIA)",
      },
      {
        src: "/portfolio/earthlink-broadband/04_cloud.jpg",
        caption: "Cloud & Managed IT Solutions",
      },
    ],
    client: "Earthlink Broadband (Pvt.) Ltd.",
    timeline: "Delivered — Live Preview",
    technologies: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    objectives: [
      "Showcase carrier-grade optical fiber and enterprise connectivity infrastructure.",
      "Clarify complex B2B services including DIA, Point-to-Point fiber, MPLS VPNs, and Managed IT.",
      "Deliver an authoritative, responsive B2B experience for enterprise decision-makers.",
    ],
    challenges: [
      "Communicating deep telecom infrastructure details in a clean, executive-ready layout.",
      "Ensuring consistent visual hierarchy across desktop and mobile viewports.",
    ],
    solutions: [
      "Engineered a high-contrast TypeScript corporate site with structured service breakdowns and direct inquiry flows.",
      "Optimized layout responsiveness and page speed for enterprise visitors.",
    ],
    outcomes: [
      "Live production preview ready for custom domain connection.",
    ],
    visualTheme: "b2b-portal",
  },
  {
    slug: "asghar-engineering-works",
    title: "Asghar Engineering Works",
    isDemo: false,
    category: "Websites",
    shortDescription:
      "Industrial website for Asghar Engineering Works showcasing precision CNC engineering, manufacturing capabilities, quality inspection, and B2B inquiries.",
    summary:
      "Developed a clean industrial corporate website for Asghar Engineering Works to present precision engineering components, manufacturing capabilities, quality inspection standards, and direct B2B inquiry support.",
    url: "https://asgharengineeringworks.com",
    repoUrl: "https://github.com/zainshabbir04/asgharengineeringworks",
    showRepoLink: false,
    image: "/portfolio/asghar-engineering-works-home.webp",
    gallery: [
      {
        src: "/portfolio/asghar-engineering-works-home.webp",
        caption: "Live Homepage — Industrial Engineering",
      },
      {
        src: "/portfolio/asghar-engineering-works/02_manufacturing.jpg",
        caption: "Precision Manufacturing Floor",
      },
      {
        src: "/portfolio/asghar-engineering-works/03_products.jpg",
        caption: "Engineered Components Catalog",
      },
    ],
    client: "Asghar Engineering Works",
    timeline: "Delivered — Live at asgharengineeringworks.com",
    technologies: ["React", "Vite", "React Router", "Tailwind CSS"],
    objectives: [
      "Establish a trustworthy online presence for industrial precision engineering and manufacturing.",
      "Highlight product capabilities, quality inspection processes, and direct client inquiry channels.",
      "Ensure fast, reliable access for industrial buyers on both desktop and mobile.",
    ],
    challenges: [
      "Presenting technical manufacturing and engineering services in a clear, approachable format.",
      "Streamlining direct quotation and inquiry pathways for B2B buyers.",
    ],
    solutions: [
      "Designed and built a structured business website focused on manufacturing capabilities and quality assurance.",
      "Added clear call-to-action sections for direct engineering inquiries.",
    ],
    outcomes: [
      "Live production web presence deployed at asgharengineeringworks.com.",
    ],
    visualTheme: "editorial-wp",
  },
  {
    slug: "rang-e-rosh-ecommerce",
    title: "Rang e Rosh — Custom E-commerce & Admin Platform",
    isDemo: false,
    category: "E-commerce",
    shortDescription:
      "Full-stack custom e-commerce store and admin console for Rang e Rosh with per-size stock control, WhatsApp confirmation, and Meta/TikTok tracking.",
    summary:
      "A custom-coded online store and operations console for Rang e Rosh (rangerosh.com), a Pakistani ladies' stitched-suit (Pret) brand. Built with a luxury storefront, per-size stock limits, WhatsApp order confirmation workflow, JWT-secured admin console (orders, products, per-size inventory, analytics), and Meta Pixel + server-side Conversions API & TikTok Pixel tracking.",
    url: "https://rangerosh.com",
    repoUrl: "https://github.com/zainshabbir04/rangeroshecommercestore",
    showRepoLink: false,
    image: "/portfolio/rang-e-rosh-home.webp",
    gallery: [
      {
        src: "/portfolio/rang-e-rosh-home.webp",
        caption: "Luxury Storefront Homepage",
      },
      {
        src: "/portfolio/rang-e-rosh/02_shop.png",
        caption: "Pret Collection Catalog & Filters",
      },
      {
        src: "/portfolio/rang-e-rosh/03_product.png",
        caption: "Product Page with Per-Size Stock & Craft Details",
      },
      {
        src: "/portfolio/rang-e-rosh/04_cart_drawer.png",
        caption: "Slide-Out Cart Drawer with Stock Limits",
      },
      {
        src: "/portfolio/rang-e-rosh/05_checkout.png",
        caption: "COD & Bank Transfer Checkout Flow",
      },
      {
        src: "/portfolio/rang-e-rosh/06_admin_dashboard.png",
        caption: "Admin Console — Sales & Stock Analytics",
      },
      {
        src: "/portfolio/rang-e-rosh/07_admin_orders.png",
        caption: "Order Status Workflow & WhatsApp Confirmation",
      },
      {
        src: "/portfolio/rang-e-rosh/09_admin_inventory.png",
        caption: "Per-Size Inventory Management & History",
      },
    ],
    client: "Rang e Rosh (rangerosh.com)",
    timeline: "Full-Stack Storefront & Admin Console",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "Node.js / Express",
      "SQLite / Cloudflare Workers",
      "Meta CAPI & TikTok Pixel",
    ],
    objectives: [
      "Build a custom-coded luxury storefront for Rang e Rosh's ladies stitched-suit Pret collection without platform limitations.",
      "Engineer a complete JWT-secured admin console for orders, products, per-size inventory, and store settings.",
      "Integrate WhatsApp order confirmation, Meta Pixel + server-side Conversions API, and TikTok Pixel tracking.",
    ],
    challenges: [
      "Preventing per-size overselling during concurrent orders while keeping checkout simple for COD and bank transfer buyers.",
      "Ensuring reliable API routing and awaited database writes across Cloudflare Workers and serverless deployments.",
    ],
    solutions: [
      "Implemented server-side stock validation with automatic reserve, deduct, and restore on order status changes plus an E2E test suite.",
      "Added a dedicated Worker backend with structured error logging, SHA-256 hashed PII for Meta CAPI deduplication, and automated catalog CSV feeds.",
    ],
    outcomes: [
      "Full-stack custom e-commerce storefront and admin console deployed with end-to-end automated tests and live ad-campaign pixel integrations.",
    ],
    visualTheme: "commerce-grid",
  },
  {
    slug: "enterprise-cloud-platform-demo",
    title: "Enterprise Cloud Architecture Platform",
    isDemo: true,
    demoLabel: "Demo Concept",
    category: "Websites",
    shortDescription:
      "A high-clarity B2B software showcase demonstrating modular design systems, interactive architecture diagrams, and responsive storytelling.",
    summary:
      "This concept showcase illustrates how Hyvion Technologies structures enterprise corporate websites—combining fast Next.js rendering, accessible typography, and interactive product previews.",
    client: "Hyvion Concept Showcase",
    timeline: "Reference Blueprint",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    objectives: [
      "Present complex technical capabilities with clear visual hierarchy.",
      "Deliver smooth, lightweight motion that respects reduced-motion preferences.",
      "Structure pages for semantic SEO and instant mobile navigation.",
    ],
    challenges: [
      "Balancing rich visual depth with fast First Contentful Paint.",
      "Organizing multi-product navigation without overwhelming first-time visitors.",
    ],
    solutions: [
      "Implemented a structured mega-menu paired with progressive asset loading.",
      "Designed a modular component library using consistent spacing and contrast tokens.",
    ],
    outcomes: [
      "Reference architecture demonstrating enterprise layout clarity, semantic markup, and fast responsive performance.",
    ],
    visualTheme: "saas-platform",
  },
  {
    slug: "modular-commerce-storefront-demo",
    title: "Next-Gen Modular E-commerce Storefront",
    isDemo: true,
    demoLabel: "Demo Concept",
    category: "E-commerce",
    shortDescription:
      "A conversion-focused storefront architecture featuring instant catalog filtering, variant previews, and a streamlined slide-out cart.",
    summary:
      "Built as a reference blueprint for modern online retail, this concept highlights clean product merchandising, responsive grid adaptability, and distraction-free checkout ergonomics.",
    client: "Hyvion Concept Showcase",
    timeline: "Reference Blueprint",
    technologies: [
      "Next.js",
      "Headless Commerce API",
      "TypeScript",
      "Tailwind CSS",
      "Stripe Ready",
    ],
    objectives: [
      "Enable effortless filtering across multi-variant product catalogs.",
      "Reduce friction between product discovery and cart review on mobile devices.",
      "Prepare clean structured product schema for organic search discovery.",
    ],
    challenges: [
      "Keeping rich product media crisp without slowing down mobile connections.",
      "Maintaining clear variant stock visibility inside compact mobile cards.",
    ],
    solutions: [
      "Engineered adaptive image delivery with responsive aspect containers.",
      "Created an intuitive quick-select drawer with real-time cart state clarity.",
    ],
    outcomes: [
      "Reference storefront blueprint illustrating mobile-first merchandising and clean checkout UX.",
    ],
    visualTheme: "commerce-grid",
  },
  {
    slug: "shopify-brand-flagship-demo",
    title: "Bespoke Shopify 2.0 Brand Flagship",
    isDemo: true,
    demoLabel: "Demo Concept",
    category: "Shopify",
    shortDescription:
      "A custom Shopify Online Store 2.0 theme architecture with reusable merchandising sections, bundle logic, and metafield product specs.",
    summary:
      "This Shopify demonstration blueprint shows how bespoke Liquid sections give retail teams full editorial control while maintaining lightweight storefront performance.",
    client: "Hyvion Concept Showcase",
    timeline: "Reference Blueprint",
    technologies: [
      "Shopify OS 2.0",
      "Liquid",
      "Metafields",
      "Tailwind CSS",
      "Shopify CLI",
    ],
    objectives: [
      "Replace rigid default theme layouts with modular, brand-consistent sections.",
      "Minimize reliance on heavy third-party apps for core merchandising features.",
      "Empower non-technical store managers to launch seasonal drops quickly.",
    ],
    challenges: [
      "Avoiding script bloat commonly introduced by stacked third-party Shopify apps.",
      "Presenting detailed product specifications cleanly on small mobile viewports.",
    ],
    solutions: [
      "Engineered native Liquid metafield tabs and an integrated upsell cart drawer.",
      "Structured reusable JSON templates for landing pages and product collections.",
    ],
    outcomes: [
      "Reference Shopify OS 2.0 blueprint built for fast storefront rendering and straightforward merchant editing.",
    ],
    visualTheme: "shopify-lookbook",
  },
  {
    slug: "wordpress-editorial-corporate-demo",
    title: "Modern WordPress & Elementor Corporate Hub",
    isDemo: true,
    demoLabel: "Demo Concept",
    category: "WordPress",
    shortDescription:
      "A cleanly architected WordPress & Elementor publishing platform featuring custom post types, global design tokens, and hardened security.",
    summary:
      "Designed to demonstrate disciplined WordPress engineering, this concept illustrates how marketing and editorial teams can publish freely without sacrificing speed or brand consistency.",
    client: "Hyvion Concept Showcase",
    timeline: "Reference Blueprint",
    technologies: [
      "WordPress",
      "Elementor Pro",
      "ACF",
      "Semantic SEO",
      "Caching & Hardening",
    ],
    objectives: [
      "Establish locked global typography and brand color tokens for editors.",
      "Support structured resources, service pages, and blog publishing effortlessly.",
      "Keep plugin footprint lean for straightforward long-term maintenance.",
    ],
    challenges: [
      "Preventing layout drift when multiple team members publish new pages.",
      "Maintaining fast server response times on content-rich WordPress sites.",
    ],
    solutions: [
      "Built reusable Elementor template parts paired with structured ACF fields.",
      "Configured clean asset loading, image optimization, and backup workflows.",
    ],
    outcomes: [
      "Reference WordPress & Elementor architecture designed for clean editorial governance and fast page loads.",
    ],
    visualTheme: "editorial-wp",
  },
  {
    slug: "digital-growth-analytics-portal-demo",
    title: "Connected Digital Growth & SEO Command Hub",
    isDemo: true,
    demoLabel: "Demo Concept",
    category: "Digital Solutions",
    shortDescription:
      "A unified web portal concept demonstrating technical SEO monitoring, campaign landing page systems, and analytics clarity.",
    summary:
      "This digital solution blueprint illustrates how Hyvion Technologies connects web engineering with technical SEO and digital marketing measurement into a cohesive growth workflow.",
    client: "Hyvion Concept Showcase",
    timeline: "Reference Blueprint",
    technologies: [
      "Next.js",
      "TypeScript",
      "GA4 & Search Console",
      "JSON-LD",
      "Tailwind CSS",
    ],
    objectives: [
      "Unify technical SEO signals, landing page templates, and campaign attribution.",
      "Provide clear, jargon-free visibility into organic and paid funnel health.",
      "Enable rapid deployment of message-matched campaign landing pages.",
    ],
    challenges: [
      "Aligning marketing campaign velocity with consistent engineering quality.",
      "Ensuring structured data and tracking remain accurate across frequent updates.",
    ],
    solutions: [
      "Created schema-validated page templates with built-in SEO metadata controls.",
      "Designed clean visual reporting layouts focused on actionable conversion steps.",
    ],
    outcomes: [
      "Reference growth architecture uniting landing page engineering with clean search and analytics measurement.",
    ],
    visualTheme: "analytics-hub",
  },
  {
    slug: "b2b-client-workflow-webapp-demo",
    title: "Custom B2B Client Portal & Workflow App",
    isDemo: true,
    demoLabel: "Demo Concept",
    category: "Digital Solutions",
    shortDescription:
      "An interactive web application concept for client onboarding, project milestone tracking, and structured document exchange.",
    summary:
      "Showcasing custom web application engineering, this concept outlines how service and technology firms can replace fragmented email threads with a branded digital workspace.",
    client: "Hyvion Concept Showcase",
    timeline: "Reference Blueprint",
    technologies: [
      "React",
      "Next.js App Router",
      "TypeScript",
      "REST APIs",
      "Role-Ready Auth",
    ],
    objectives: [
      "Centralize client communication, deliverables, and approval workflows.",
      "Deliver an intuitive interface that works seamlessly on desktop and tablet.",
      "Architect clean API boundaries ready for CRM or ERP integration.",
    ],
    challenges: [
      "Designing dense workflow tables and status timelines without visual clutter.",
      "Ensuring responsive usability for stakeholders reviewing updates on mobile.",
    ],
    solutions: [
      "Applied progressive disclosure cards and crisp status indicators.",
      "Structured modular TypeScript interfaces for predictable state management.",
    ],
    outcomes: [
      "Reference B2B web application blueprint showing structured milestone tracking and clean API separation.",
    ],
    visualTheme: "b2b-portal",
  },
];

export function getPublishableProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS;
}

export function getRealProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter((p) => !p.isDemo);
}

export function getDemoProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter((p) => p.isDemo);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
