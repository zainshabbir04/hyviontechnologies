export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  shortDescription: string;
  heroDescription: string;
  introduction: string;
  highlights: string[];
  features: {
    title: string;
    description: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
  process: ServiceProcessStep[];
  technologies: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
  visualVariant:
    | "code"
    | "software"
    | "commerce"
    | "shopify"
    | "wordpress"
    | "seo"
    | "marketing";
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "custom-website-development",
    title: "Custom Website Development",
    shortTitle: "Custom Websites",
    category: "Web Engineering",
    tagline: "Bespoke digital platforms engineered for speed, clarity, and scale.",
    shortDescription:
      "Business websites, corporate platforms, and custom web applications crafted with modern architecture and responsive precision.",
    heroDescription:
      "We design and engineer custom websites and web applications from the ground up—combining distinctive brand aesthetics with clean, maintainable code.",
    introduction:
      "Off-the-shelf templates rarely capture what makes a modern business unique. Our custom website development practice focuses on tailored user journeys, modular component systems, fast page loads, and seamless cross-device responsiveness so your website operates as a dependable digital flagship.",
    highlights: [
      "Business websites",
      "Corporate websites",
      "Custom web applications",
      "Responsive website development",
    ],
    features: [
      {
        title: "Tailored Business & Corporate Architecture",
        description:
          "Structured information hierarchies, clear brand storytelling, and executive-ready design systems built around your exact positioning.",
      },
      {
        title: "Custom Web Applications & Portals",
        description:
          "Interactive dashboards, client portals, booking workflows, and API-connected tools built with TypeScript, React, and Next.js.",
      },
      {
        title: "Responsive & Adaptive Layouts",
        description:
          "Purpose-built mobile, tablet, and desktop layouts that adapt navigation, typography, and interactions rather than simply shrinking screens.",
      },
      {
        title: "Performance & Technical SEO Foundations",
        description:
          "Semantic HTML, optimized asset delivery, clean URL architecture, and Core Web Vitals optimization baked into every release.",
      },
    ],
    benefits: [
      {
        title: "Distinctive Brand Authority",
        description:
          "Stand apart from competitors using lookalike templates with a visual system crafted specifically for your identity.",
      },
      {
        title: "Long-Term Maintainability",
        description:
          "Modular, type-safe components make adding new landing pages, integrations, and features straightforward as your business evolves.",
      },
      {
        title: "Conversion-Focused User Flows",
        description:
          "Clear calls-to-action, intuitive navigation, and fast load times remove friction between visitor intent and inquiry.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Architecture & Sitemap Planning",
        detail: "Define user journeys, page hierarchy, content models, and integration requirements.",
      },
      {
        step: "02",
        title: "Interactive UI/UX Design",
        detail: "Craft high-fidelity design systems, responsive breakpoints, and subtle motion choreography.",
      },
      {
        step: "03",
        title: "Full-Stack Engineering",
        detail: "Develop modular front-end views, API integrations, CMS connections, and accessibility controls.",
      },
      {
        step: "04",
        title: "Cross-Device QA & Deployment",
        detail: "Audit performance, responsiveness, metadata, and security before launching to production.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "REST & GraphQL APIs"],
    faqs: [
      {
        question: "How is a custom website different from a pre-built template?",
        answer:
          "A custom website is designed around your specific audience, workflows, and brand identity. You avoid bloated template scripts, achieve cleaner performance, and gain full flexibility to add custom functionality later.",
      },
      {
        question: "Will our team be able to update content easily?",
        answer:
          "Yes. We can pair your custom frontend with a structured headless CMS or clean content configuration so your team can update copy, case studies, and blog posts without touching code.",
      },
      {
        question: "Do you handle responsive design and accessibility?",
        answer:
          "Every custom website is engineered mobile-first with semantic landmarks, keyboard navigation support, readable contrast, and reduced-motion awareness.",
      },
    ],
    relatedSlugs: ["custom-software-development", "ecommerce-development", "seo"],
    visualVariant: "code",
  },
  {
    slug: "ecommerce-development",
    title: "Custom E-commerce Development",
    shortTitle: "Custom E-commerce",
    category: "Custom Commerce",
    tagline: "Fully custom-built online stores engineered from scratch—no platform limitations.",
    shortDescription:
      "Bespoke e-commerce stores built from scratch with custom storefronts, tailored cart and checkout flows, product & inventory dashboards, and payment integrations.",
    heroDescription:
      "We engineer custom e-commerce stores from the ground up with full control over storefront design, checkout logic, inventory management, and speed.",
    introduction:
      "When off-the-shelf store builders limit your pricing rules, catalog structure, or customer experience, a custom-built e-commerce store gives you full control. We design and engineer bespoke B2C and B2B online stores from scratch—combining custom storefronts, tailored admin and inventory workflows, direct payment gateway integrations, and conversion-focused UX without recurring platform restrictions.",
    highlights: [
      "100% custom-coded e-commerce stores",
      "Custom cart, checkout & payment APIs",
      "Product, order & inventory management",
      "B2C, B2B & multi-vendor ready architecture",
    ],
    features: [
      {
        title: "Custom Storefront Architecture",
        description:
          "Tailored category filtering, variant selectors, quick-view drawers, and rich product storytelling aligned with your brand.",
      },
      {
        title: "Product & Inventory Management",
        description:
          "Structured SKU catalogs, multi-variant inventory tracking, automated stock rules, and streamlined back-office operations.",
      },
      {
        title: "Streamlined Cart & Checkout Flows",
        description:
          "Clear shipping calculations, trusted payment gateway integrations, and distraction-free checkout UX designed to minimize drop-off.",
      },
      {
        title: "Conversion Rate Optimization (CRO)",
        description:
          "Data-ready event tracking, intuitive merchandising layouts, cross-sell modules, and mobile-first purchasing flows.",
      },
    ],
    benefits: [
      {
        title: "Higher Shopping Confidence",
        description:
          "Fast, uncluttered product pages and transparent checkout flows help visitors move from browsing to purchase without hesitation.",
      },
      {
        title: "Operational Clarity",
        description:
          "Organized product schemas, order notifications, and inventory workflows reduce manual overhead for your fulfillment team.",
      },
      {
        title: "Ready for Multi-Channel Growth",
        description:
          "Built to integrate cleanly with analytics, email automation, CRM tools, and search visibility strategies.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Commerce & Catalog Discovery",
        detail: "Map product attributes, pricing rules, shipping regions, tax logic, and fulfillment workflows.",
      },
      {
        step: "02",
        title: "Storefront UX & Merchandising Design",
        detail: "Design high-clarity collection pages, product detail templates, and mobile cart drawers.",
      },
      {
        step: "03",
        title: "Platform & Integration Engineering",
        detail: "Build storefront logic, connect payment gateways, configure inventory sync, and implement analytics.",
      },
      {
        step: "04",
        title: "Checkout Testing & Launch",
        detail: "Run end-to-end order simulations, speed audits, and live monitoring prior to public launch.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL / Custom APIs", "Stripe & Payment Gateways", "Headless Commerce"],
    faqs: [
      {
        question: "Do you build custom e-commerce stores without Shopify or WordPress?",
        answer:
          "Yes. In addition to Shopify and WordPress/WooCommerce, we build 100% custom e-commerce stores from scratch using Next.js, React, Node.js, custom databases, and direct payment gateway APIs—giving you complete ownership with zero platform lock-in.",
      },
      {
        question: "Can you build a custom storefront for both B2C and B2B catalogs?",
        answer:
          "Yes. We architect storefronts ranging from focused direct-to-consumer product lines to tiered B2B catalogs with custom pricing rules, bulk ordering, and quote workflows.",
      },
      {
        question: "How do you approach payment, shipping, and inventory integrations?",
        answer:
          "We integrate established, PCI-compliant payment providers (such as Stripe and regional gateways) and build tailored product, order, tax, shipping, and inventory management workflows around your operations.",
      },
    ],
    relatedSlugs: ["shopify-development", "custom-website-development", "custom-software-development"],
    visualVariant: "commerce",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Software Engineering",
    tagline: "Tailored web applications, internal tools, and business systems built around your exact workflows.",
    shortDescription:
      "Bespoke web applications, CRM & operations dashboards, SaaS MVPs, API integrations, and workflow automation engineered for growing businesses.",
    heroDescription:
      "We design and engineer custom software from the ground up—from internal operations dashboards and client portals to SaaS MVPs and API-connected tools.",
    introduction:
      "When spreadsheets and generic off-the-shelf tools slow your team down, custom software gives you a single system built around how your business actually operates. Hyvion Technologies architects reliable, type-safe web applications, role-based portals, inventory and billing systems, and third-party API integrations with full source-code ownership.",
    highlights: [
      "Custom web apps & SaaS MVPs",
      "Internal dashboards, CRM & inventory tools",
      "REST API & third-party integrations",
      "Role-based access & workflow automation",
    ],
    features: [
      {
        title: "Bespoke Business Portals & Dashboards",
        description:
          "Role-based admin panels, client portals, order/billing trackers, and reporting views designed specifically around your team's daily workflow.",
      },
      {
        title: "SaaS MVP & Product Engineering",
        description:
          "Structured full-stack architecture with authentication, multi-tenant data models, subscription billing hooks, and clean deployment pipelines.",
      },
      {
        title: "API Development & System Integrations",
        description:
          "Connect your storefront, accounting software, payment gateways, WhatsApp/email notifications, and external webhooks into one reliable flow.",
      },
      {
        title: "Scalable Database & Security Design",
        description:
          "Normalized PostgreSQL/SQL schemas, input validation, audit-friendly logs, and maintainable TypeScript codebases built for long-term updates.",
      },
    ],
    benefits: [
      {
        title: "Built Around Your Real Process",
        description:
          "No forcing your operations into rigid subscription tools or paying per-seat fees for features your team never uses.",
      },
      {
        title: "Full Ownership & Zero Vendor Lock-In",
        description:
          "Upon final payment, you receive the complete Git repository, database schema, and documentation so your system remains 100% yours.",
      },
      {
        title: "Milestone-Based Visibility",
        description:
          "Work is delivered in structured staging milestones so your team can test real screens and workflows before final launch.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Workflow Discovery & Technical Spec",
        detail: "Map user roles, data models, edge cases, integrations, and milestone scope before writing code.",
      },
      {
        step: "02",
        title: "System Architecture & UI Prototypes",
        detail: "Design clean dashboard screens, database schemas, and API contracts for clear sign-off.",
      },
      {
        step: "03",
        title: "Iterative Full-Stack Development",
        detail: "Build frontend interfaces, backend APIs, authentication, and integrations with weekly staging demos.",
      },
      {
        step: "04",
        title: "QA Testing, Deployment & Handover",
        detail: "Verify edge cases, security, and performance, deploy to production, and train your team.",
      },
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "REST & Webhook APIs",
    ],
    faqs: [
      {
        question: "What types of custom software does Hyvion Technologies build?",
        answer:
          "We focus on modern web-based software: internal business dashboards, inventory and order management systems, client/customer portals, booking platforms, custom CRM/ERP modules, SaaS MVPs, and API integrations.",
      },
      {
        question: "Do we own the source code after the project is finished?",
        answer:
          "Yes. Once final payment is completed, full ownership of the custom source code, repository, and documentation transfers directly to your business with no recurring license fees.",
      },
      {
        question: "How is a custom software project priced and delivered?",
        answer:
          "Because every software scope is unique, we start with a written functional specification and milestone roadmap, followed by staging builds you can review at each stage before launch.",
      },
    ],
    relatedSlugs: ["custom-website-development", "ecommerce-development", "seo"],
    visualVariant: "software",
  },
  {
    slug: "shopify-development",
    title: "Shopify Development",
    shortTitle: "Shopify",
    category: "Commerce Platforms",
    tagline: "Custom Shopify storefronts, themes, and high-speed store optimization.",
    shortDescription:
      "End-to-end Shopify store development, custom theme engineering, tailored app integrations, and speed optimization.",
    heroDescription:
      "Unlock Shopify Online Store 2.0 with custom Liquid themes, tailored storefront sections, and lean performance built for growing commerce brands.",
    introduction:
      "Shopify provides a reliable commerce backbone, but standing out requires more than activating a default theme. Hyvion Technologies builds custom Shopify storefronts and modular Online Store 2.0 sections that give your brand a bespoke look while keeping day-to-day store management effortless for your team.",
    highlights: [
      "Shopify store development",
      "Shopify customization",
      "Theme development",
      "Store optimization",
    ],
    features: [
      {
        title: "Complete Shopify Store Setup & Launch",
        description:
          "From navigation architecture and collection setup to payment, shipping, and tax configuration—prepared cleanly for launch.",
      },
      {
        title: "Custom Online Store 2.0 Theme Development",
        description:
          "Bespoke Liquid, HTML, CSS, and JavaScript themes with flexible drag-and-drop sections your marketing team can reuse.",
      },
      {
        title: "Tailored Storefront Customization",
        description:
          "Custom product bundlers, slide-out carts, metafield-driven product specs, subscription flows, and thoughtful app integrations.",
      },
      {
        title: "Speed & Conversion Optimization",
        description:
          "Eliminating redundant app bloat, optimizing media loading, and refining mobile product pages for crisp responsiveness.",
      },
    ],
    benefits: [
      {
        title: "Easy Non-Technical Editing",
        description:
          "Modular Shopify 2.0 sections empower your team to launch seasonal campaigns and update banners without waiting on developers.",
      },
      {
        title: "Lean, Fast Storefront Code",
        description:
          "Custom-engineered features replace heavy third-party widgets that slow down mobile browsing and hurt conversion.",
      },
      {
        title: "Brand-Consistent Shopping Experience",
        description:
          "Every touchpoint—from homepage storytelling to cart drawer—reflects your visual identity consistently.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Store Audit & Feature Blueprint",
        detail: "Define catalog structure, metafields, required apps, and custom storefront interactions.",
      },
      {
        step: "02",
        title: "Custom Theme UI Design",
        detail: "Design modular homepage, collection, product, and cart experiences tailored to your brand.",
      },
      {
        step: "03",
        title: "Liquid & Section Engineering",
        detail: "Build clean, responsive theme code with editable Shopify schema controls and lightweight scripts.",
      },
      {
        step: "04",
        title: "QA, Speed Tuning & Handover",
        detail: "Validate checkout, mobile responsiveness, SEO metadata, and train your team on managing sections.",
      },
    ],
    technologies: ["Shopify Online Store 2.0", "Liquid", "Shopify CLI", "Storefront API", "Metafields", "Tailwind CSS"],
    faqs: [
      {
        question: "Should we customize an existing Shopify theme or build a custom one?",
        answer:
          "It depends on your goals and timeline. We help you decide whether a tailored customization of a clean foundation theme or a fully bespoke Online Store 2.0 theme delivers the best return.",
      },
      {
        question: "Can you migrate our catalog to Shopify?",
        answer:
          "Yes. We structure product data, collections, redirects, and URL mappings carefully so your transition to Shopify preserves SEO equity and catalog integrity.",
      },
      {
        question: "How do you keep Shopify stores fast?",
        answer:
          "We minimize unnecessary third-party scripts, use native Shopify image sizing and lazy loading, and write clean, lightweight Liquid and JavaScript.",
      },
    ],
    relatedSlugs: ["ecommerce-development", "seo", "digital-marketing"],
    visualVariant: "shopify",
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    shortTitle: "WordPress",
    category: "CMS & Publishing",
    tagline: "Flexible, secure, and high-performing WordPress websites built to last.",
    shortDescription:
      "Custom WordPress websites, Elementor builds, tailored plugin customization, and dependable ongoing website maintenance.",
    heroDescription:
      "We build modern, cleanly structured WordPress websites that combine editorial flexibility with strong security, crisp design, and fast loading speeds.",
    introduction:
      "WordPress powers a huge portion of the web because of its editorial freedom—but poorly assembled WordPress sites quickly become slow and fragile. Hyvion Technologies approaches WordPress with engineering discipline, delivering custom themes, refined Elementor builds, and proactive maintenance that keep your site reliable.",
    highlights: [
      "Custom WordPress websites",
      "Elementor development",
      "WordPress customization",
      "Website maintenance",
    ],
    features: [
      {
        title: "Custom WordPress Design & Development",
        description:
          "Tailored page templates, custom post types, and structured ACF fields built around your content workflows.",
      },
      {
        title: "Clean Elementor Development",
        description:
          "Pixel-accurate, lightweight Elementor implementations using global design tokens and reusable templates for easy editing.",
      },
      {
        title: "WordPress Customization & Integrations",
        description:
          "Custom functionality, CRM and form integrations, multilingual readiness, and tailored WooCommerce enhancements.",
      },
      {
        title: "Proactive Website Maintenance",
        description:
          "Scheduled core and plugin updates, backup verification, uptime checks, security hardening, and performance tuning.",
      },
    ],
    benefits: [
      {
        title: "Effortless Content Publishing",
        description:
          "Publish articles, landing pages, and team updates quickly using an intuitive admin experience tailored to your editors.",
      },
      {
        title: "Hardened Security & Stability",
        description:
          "Carefully vetted plugins, clean code practices, and regular updates protect your site from common WordPress pitfalls.",
      },
      {
        title: "Fast, SEO-Ready Pages",
        description:
          "Caching configuration, clean asset loading, and semantic markup help your WordPress site stay competitive in search.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Content Model & Plugin Strategy",
        detail: "Plan custom post types, editorial permissions, and a minimal, vetted plugin stack.",
      },
      {
        step: "02",
        title: "Design System & Template Creation",
        detail: "Establish global typography, brand color tokens, and reusable page layouts.",
      },
      {
        step: "03",
        title: "WordPress & Elementor Implementation",
        detail: "Build responsive templates, configure forms and integrations, and optimize media pipelines.",
      },
      {
        step: "04",
        title: "Hardening, Launch & Maintenance",
        detail: "Configure backups, security headers, caching, and optional ongoing maintenance coverage.",
      },
    ],
    technologies: ["WordPress", "Elementor Pro", "ACF", "PHP", "WooCommerce", "Performance Caching"],
    faqs: [
      {
        question: "Do you build with Elementor or custom WordPress themes?",
        answer:
          "We support both. We recommend Elementor when your marketing team wants visual drag-and-drop flexibility, and custom block/PHP themes when maximum minimalism and bespoke layouts are the priority.",
      },
      {
        question: "Can you fix or modernize an existing slow WordPress website?",
        answer:
          "Yes. We audit bloated plugins, theme bottlenecks, database overhead, and visual inconsistencies to bring existing WordPress sites up to modern standards.",
      },
      {
        question: "What does WordPress website maintenance include?",
        answer:
          "Routine WordPress core, theme, and plugin updates, staging checks before major updates, automated backup verification, security monitoring, and minor content or layout support.",
      },
    ],
    relatedSlugs: ["custom-website-development", "seo", "ecommerce-development"],
    visualVariant: "wordpress",
  },
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    category: "Organic Growth",
    tagline: "Technical precision and content strategy built for sustainable organic visibility.",
    shortDescription:
      "Technical SEO, on-page and off-page optimization, structured keyword research, and long-term organic growth strategy.",
    heroDescription:
      "We help search engines crawl, trust, and rank your website through clean technical SEO foundations, intent-driven keywords, and ethical authority.",
    introduction:
      "Sustainable organic search growth isn't about shortcuts—it's about pairing crawlable technical architecture with genuinely helpful, well-structured content. Hyvion Technologies builds comprehensive SEO roadmaps that align your engineering, content, and authority signals with how real customers search.",
    highlights: [
      "Technical SEO",
      "On-page SEO",
      "Off-page SEO",
      "Keyword research",
      "Organic growth strategy",
    ],
    features: [
      {
        title: "Technical SEO Audits & Implementation",
        description:
          "Crawlability, indexation control, XML sitemaps, canonical hygiene, Core Web Vitals, structured data (JSON-LD), and clean URL hierarchies.",
      },
      {
        title: "Keyword Research & Search Intent Mapping",
        description:
          "Topic clustering and commercial vs. informational intent analysis so every page targets clear, realistic demand.",
      },
      {
        title: "On-Page Optimization & Internal Linking",
        description:
          "Metadata architecture, semantic heading hierarchies, content structure refinement, and strategic internal link pathways.",
      },
      {
        title: "Off-Page SEO & Authority Strategy",
        description:
          "Ethical digital PR guidance, brand citation consistency, and link-worthy content assets that build lasting domain trust.",
      },
    ],
    benefits: [
      {
        title: "Compounding Organic Discovery",
        description:
          "Unlike temporary ad bursts, well-structured technical and content SEO continues bringing qualified visitors month after month.",
      },
      {
        title: "Better User Experience Overall",
        description:
          "Faster pages, clearer headings, and logical navigation improve both search visibility and visitor engagement.",
      },
      {
        title: "Transparent Reporting & Priorities",
        description:
          "Clear action plans focused on measurable indexation, ranking visibility, and organic inquiry trends—never vanity jargon.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Technical & Competitive Audit",
        detail: "Inspect site health, crawl errors, page speed, metadata gaps, and search landscape.",
      },
      {
        step: "02",
        title: "Keyword & Content Architecture",
        detail: "Map high-intent search topics to existing pages and new strategic landing/blog opportunities.",
      },
      {
        step: "03",
        title: "Technical & On-Page Execution",
        detail: "Resolve technical issues, implement schema markup, and refine copy, headings, and internal links.",
      },
      {
        step: "04",
        title: "Measurement & Continuous Iteration",
        detail: "Track Search Console and analytics trends to refine content and capture emerging opportunities.",
      },
    ],
    technologies: ["Google Search Console", "GA4", "Schema.org JSON-LD", "Core Web Vitals", "Technical Crawl Audits"],
    faqs: [
      {
        question: "Do you guarantee #1 rankings on Google?",
        answer:
          "No ethical SEO partner can guarantee a specific ranking position because search algorithms are controlled by search engines. We commit to transparent, best-practice technical, content, and authority work that steadily strengthens your organic visibility.",
      },
      {
        question: "How long does SEO typically take to show momentum?",
        answer:
          "Technical fixes and on-page improvements can improve crawl health quickly, while competitive organic ranking growth generally compounds over several months of consistent execution.",
      },
      {
        question: "Can SEO be integrated directly into a new website build?",
        answer:
          "Yes—and that is the ideal time. Building clean URL structures, semantic markup, fast performance, and redirect maps during development prevents costly rework later.",
      },
    ],
    relatedSlugs: ["digital-marketing", "custom-website-development", "wordpress-development"],
    visualVariant: "seo",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "Brand & Demand",
    tagline: "Connected campaigns, social storytelling, and paid acquisition aligned with real business goals.",
    shortDescription:
      "Full-funnel digital marketing strategy, social media marketing, targeted paid advertising, and measurable online brand growth.",
    heroDescription:
      "We pair clear brand positioning with disciplined campaign management to reach the right audience, earn attention, and turn clicks into inquiries.",
    introduction:
      "A great website or product still needs consistent visibility to thrive. Hyvion Technologies builds cohesive digital marketing systems that connect brand messaging, social media presence, paid advertising, and landing page optimization—ensuring every channel reinforces the rest.",
    highlights: [
      "Digital marketing strategy",
      "Social media marketing",
      "Paid advertising",
      "Online brand growth",
    ],
    features: [
      {
        title: "Digital Marketing Strategy & Funnel Planning",
        description:
          "Audience segmentation, channel selection, messaging frameworks, and campaign roadmaps tailored to your growth stage.",
      },
      {
        title: "Social Media Marketing & Brand Presence",
        description:
          "Consistent visual direction, content calendars, community engagement frameworks, and platform-native creative.",
      },
      {
        title: "Paid Advertising Management",
        description:
          "Structured search and social ad campaigns with clear targeting, creative testing, landing page alignment, and budget discipline.",
      },
      {
        title: "Analytics, Attribution & Optimization",
        description:
          "Conversion tracking setup and ongoing campaign refinement focused on qualified leads and sustainable acquisition.",
      },
    ],
    benefits: [
      {
        title: "Unified Brand & Performance",
        description:
          "Your ads, social channels, and website speak with one consistent voice, building recognition and trust.",
      },
      {
        title: "Disciplined Budget Allocation",
        description:
          "Structured testing and conversion tracking help focus spend on messages and audiences that genuinely respond.",
      },
      {
        title: "Seamless Web + Marketing Alignment",
        description:
          "Because we also engineer websites and storefronts, we optimize landing pages and tracking alongside your campaigns.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Audience & Channel Discovery",
        detail: "Define ideal customer profiles, value propositions, offers, and highest-leverage channels.",
      },
      {
        step: "02",
        title: "Campaign Architecture & Creative",
        detail: "Produce messaging angles, visual assets, content calendars, and conversion-focused landing pages.",
      },
      {
        step: "03",
        title: "Launch & Conversion Tracking",
        detail: "Deploy campaigns with verified analytics events, pixel configuration, and clear KPI baselines.",
      },
      {
        step: "04",
        title: "Testing, Reporting & Scaling",
        detail: "Review performance transparently, iterate on creative and targeting, and scale winning channels.",
      },
    ],
    technologies: ["Google Ads", "Meta Ads", "LinkedIn Campaign Manager", "GA4 & Tag Manager", "Conversion Tracking"],
    faqs: [
      {
        question: "Do you handle both organic social media and paid advertising?",
        answer:
          "Yes. We can manage a combined growth program or focus specifically on paid acquisition, social media strategy, or campaign landing pages depending on your priorities.",
      },
      {
        question: "How do you measure marketing performance?",
        answer:
          "We configure clean conversion tracking (inquiries, sign-ups, purchases) and report on meaningful pipeline and engagement metrics rather than vanity impressions alone.",
      },
      {
        question: "Can you design custom landing pages for our ad campaigns?",
        answer:
          "Yes. Pairing paid campaigns with fast, message-matched landing pages is one of the highest-impact ways to improve conversion efficiency.",
      },
    ],
    relatedSlugs: ["seo", "ecommerce-development", "custom-website-development"],
    visualVariant: "marketing",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
