export type Currency = "PKR" | "USD";

export interface PriceRange {
  pkr: string;
  usd: string;
  cadence?: "one-time" | "monthly";
}

export interface WebsitePackage {
  id: string;
  name: string;
  subtitle: string;
  popular?: boolean;
  price: PriceRange;
  timeline: string;
  revisions: string;
  support?: string;
  features: string[];
  ctaLabel: string;
  serviceQuery: string;
}

export interface ServicePricingItem {
  id: string;
  serviceSlug?: string;
  name: string;
  detail: string;
  price: PriceRange;
}

export interface AddonPricingItem {
  id: string;
  name: string;
  detail: string;
  price: PriceRange;
}

export const PRICING_CONFIG = {
  defaultCurrency: "PKR" as Currency,
  exchangeRateNote: "Indicative USD conversion based on ~Rs 280 = $1.",
  disclaimer:
    "Final quote depends on scope. Prices exclude domain, hosting, paid ad spend and third-party app/plugin costs.",
  paymentTerms: [
    "Website & development projects: 50% advance to kick off, 50% upon staging approval before final launch and handover.",
    "Monthly services (SEO, Digital Marketing, Maintenance): billed in advance at the start of each billing cycle.",
    "Payments accepted via Pakistani bank transfer, Raast, Wise, Payoneer, or international wire transfer.",
  ],
  includedInEveryProject: [
    "Mobile-first responsive layouts tested across mobile, tablet, and desktop breakpoints",
    "Clean, semantic HTML and technical on-page SEO foundations (titles, meta, sitemap, canonicals)",
    "Fast loading assets, optimized images, and core security headers",
    "Direct communication with the team building your project and staging preview links",
    "Full code, content, and account ownership transferred to you upon final payment",
    "Post-launch walkthrough so your team knows how to manage updates confidently",
  ],
} as const;

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: "starter",
    name: "Starter",
    subtitle: "Landing page / 1–3 pages",
    price: {
      pkr: "PKR 25,000 – 60,000",
      usd: "$90 – $215",
      cadence: "one-time",
    },
    timeline: "7–10 days",
    revisions: "1 revision round",
    features: [
      "1–3 custom-structured responsive pages",
      "Working contact form with spam protection",
      "Direct WhatsApp chat button integration",
      "Basic on-page SEO setup (meta tags, headings, sitemap)",
      "1 structured revision round",
      "Delivery in 7–10 days",
    ],
    ctaLabel: "Request Starter Quote",
    serviceQuery: "Custom Website Development",
  },
  {
    id: "business",
    name: "Business",
    subtitle: "5–10 page website",
    popular: true,
    price: {
      pkr: "PKR 60,000 – 180,000",
      usd: "$215 – $640",
      cadence: "one-time",
    },
    timeline: "2–4 weeks",
    revisions: "2–3 revision rounds",
    support: "1 month free support",
    features: [
      "Custom UI design tailored to your brand (5–10 pages)",
      "CMS / blog setup so your team can publish content",
      "Speed optimization & Core Web Vitals tuning",
      "Google Analytics & Google Search Console setup",
      "Basic Schema JSON-LD structured data",
      "2–3 revision rounds",
      "Delivery in 2–4 weeks + 1 month free support",
    ],
    ctaLabel: "Request Business Quote",
    serviceQuery: "Custom Website Development",
  },
  {
    id: "premium",
    name: "Premium",
    subtitle: "Custom Next.js website / web app",
    price: {
      pkr: "PKR 180,000 – 500,000+",
      usd: "$640 – $1,800+",
      cadence: "one-time",
    },
    timeline: "4–8 weeks",
    revisions: "Unlimited revisions in design phase",
    support: "3 months free support",
    features: [
      "Fully custom UI/UX architecture & refined motion design",
      "Custom integrations, REST/webhook APIs & business logic",
      "Tailored admin panel or client portal workflows",
      "Advanced technical SEO, schema & performance engineering",
      "Unlimited revisions during the design phase",
      "Delivery in 4–8 weeks + 3 months free support",
    ],
    ctaLabel: "Request Premium Quote",
    serviceQuery: "Custom Website Development",
  },
];

export const SERVICE_PRICING: ServicePricingItem[] = [
  {
    id: "custom-website-development",
    serviceSlug: "custom-website-development",
    name: "Custom Website Development",
    detail: "Bespoke business websites, Next.js platforms, and custom web applications",
    price: {
      pkr: "PKR 60,000 – 500,000+",
      usd: "$215 – $1,800+",
      cadence: "one-time",
    },
  },
  {
    id: "custom-software-development",
    serviceSlug: "custom-software-development",
    name: "Custom Software & Web App Development",
    detail: "Bespoke business dashboards, SaaS MVPs, client portals, CRM/inventory tools & APIs",
    price: {
      pkr: "PKR 200,000 – 800,000+",
      usd: "$715 – $2,850+",
      cadence: "one-time",
    },
  },
  {
    id: "ecommerce-development",
    serviceSlug: "ecommerce-development",
    name: "E-commerce Development (Custom / WooCommerce)",
    detail: "Custom-coded online stores or WooCommerce platforms with checkout & inventory",
    price: {
      pkr: "PKR 100,000 – 400,000",
      usd: "$360 – $1,430",
      cadence: "one-time",
    },
  },
  {
    id: "shopify-development",
    serviceSlug: "shopify-development",
    name: "Shopify Store Development",
    detail: "Shopify Online Store 2.0 setup, custom Liquid sections, and conversion tuning",
    price: {
      pkr: "PKR 80,000 – 350,000",
      usd: "$285 – $1,250",
      cadence: "one-time",
    },
  },
  {
    id: "wordpress-development",
    serviceSlug: "wordpress-development",
    name: "WordPress / Elementor Website",
    detail: "Clean WordPress & Elementor builds with global design tokens and hardening",
    price: {
      pkr: "PKR 40,000 – 200,000",
      usd: "$145 – $715",
      cadence: "one-time",
    },
  },
  {
    id: "seo",
    serviceSlug: "seo",
    name: "SEO (Monthly Retainer)",
    detail: "Technical audits, on-page optimization, content planning, and monthly reporting",
    price: {
      pkr: "PKR 15,000 – 80,000 /month",
      usd: "$55 – $285 /month",
      cadence: "monthly",
    },
  },
  {
    id: "digital-marketing",
    serviceSlug: "digital-marketing",
    name: "Digital Marketing / Social Media Management",
    detail: "Monthly campaign management & social presence (excludes paid ad spend)",
    price: {
      pkr: "PKR 25,000 – 120,000 /month",
      usd: "$90 – $430 /month",
      cadence: "monthly",
    },
  },
  {
    id: "maintenance-support",
    name: "Website Maintenance & Support",
    detail: "Monthly updates, security checks, backups, uptime monitoring, and minor edits",
    price: {
      pkr: "PKR 5,000 – 25,000 /month",
      usd: "$18 – $90 /month",
      cadence: "monthly",
    },
  },
];

export const ADDON_PRICING: AddonPricingItem[] = [
  {
    id: "brand-kit",
    name: "Logo & Brand Kit",
    detail: "Primary logo, color palette, typography guidelines, and web-ready SVG/PNG exports",
    price: {
      pkr: "PKR 10,000 – 40,000",
      usd: "$35 – $145",
      cadence: "one-time",
    },
  },
  {
    id: "extra-page",
    name: "Extra Page",
    detail: "Additional custom-designed responsive page matched to your site system",
    price: {
      pkr: "PKR 3,000 – 8,000",
      usd: "$10 – $30",
      cadence: "one-time",
    },
  },
  {
    id: "payment-gateway",
    name: "Payment Gateway Integration",
    detail: "JazzCash, Easypaisa, PayFast, or Stripe checkout integration & testing",
    price: {
      pkr: "PKR 15,000 – 40,000",
      usd: "$55 – $145",
      cadence: "one-time",
    },
  },
  {
    id: "content-writing",
    name: "Content Writing (Per Page)",
    detail: "Clear, SEO-structured website copy tailored to your services and audience",
    price: {
      pkr: "PKR 1,500 – 5,000",
      usd: "$5 – $18",
      cadence: "one-time",
    },
  },
];

export const CONTACT_BUDGET_OPTIONS = [
  "PKR 25,000 – 60,000 ($90 – $215) — Starter",
  "PKR 60,000 – 180,000 ($215 – $640) — Business",
  "PKR 180,000 – 500,000+ ($640 – $1,800+) — Premium / Custom Website",
  "PKR 200,000 – 800,000+ ($715 – $2,850+) — Custom Software / Web App",
  "PKR 80,000 – 400,000 ($285 – $1,430) — E-commerce / Shopify",
  "PKR 15,000 – 120,000 /mo ($55 – $430 /mo) — SEO / Marketing / Maintenance",
  "Not sure yet — Need a tailored quote",
] as const;

export const CONTACT_TIMELINE_OPTIONS = [
  "As soon as possible (1–2 weeks)",
  "Within 1 month",
  "1–2 months",
  "Flexible / Exploring options",
] as const;

export function getServicePricingBySlug(
  slug: string
): ServicePricingItem | undefined {
  return SERVICE_PRICING.find((item) => item.serviceSlug === slug);
}
