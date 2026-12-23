import {
  Check,
  Code2,
  Cpu,
  Layers,
  Megaphone,
  Search,
  ShoppingBag,
  Store,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { TechLogoBadge } from "./BrandIcons";
import { cn } from "@/lib/utils";

export function ServiceIconBadge({
  variant,
  className,
}: {
  variant: ServiceItem["visualVariant"];
  className?: string;
}) {
  const Icon = {
    code: Code2,
    software: Cpu,
    commerce: ShoppingBag,
    shopify: Store,
    wordpress: Layers,
    seo: Search,
    marketing: Megaphone,
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#168BFF]/25 bg-[#E6F7FF] text-[#168BFF]",
        className
      )}
    >
      <Icon className="h-5 w-5 stroke-[1.75]" />
    </span>
  );
}

const SERVICE_TOOLKIT: Record<
  ServiceItem["visualVariant"],
  {
    title: string;
    tools: string[];
    deliverables: string[];
  }
> = {
  code: {
    title: "Built With Modern Web Tools",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    deliverables: [
      "Fast mobile & desktop pages",
      "Clean HTML & technical SEO tags",
      "Full Git repository ownership",
    ],
  },
  software: {
    title: "Full-Stack Software Architecture",
    tools: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    deliverables: [
      "Role-based portals & admin dashboards",
      "Clean database schema & API integrations",
      "Full source code & documentation handover",
    ],
  },
  commerce: {
    title: "Storefront & Payment Stack",
    tools: ["Next.js", "React", "Node.js", "SQLite / PostgreSQL", "Stripe & JazzCash"],
    deliverables: [
      "Custom cart & per-size inventory",
      "COD, bank transfer & card gateways",
      "Admin panel for orders & stock",
    ],
  },
  shopify: {
    title: "Shopify Online Store 2.0",
    tools: ["Shopify", "Liquid", "Metafields", "Tailwind CSS", "Stripe"],
    deliverables: [
      "Custom editable Liquid sections",
      "Fast theme with zero app bloat",
      "Easy admin training on handover",
    ],
  },
  wordpress: {
    title: "WordPress & Elementor Stack",
    tools: ["WordPress", "Elementor", "WooCommerce", "ACF", "Security & Caching"],
    deliverables: [
      "Global colors & typography setup",
      "Easy blog & page publishing",
      "Automated backups & caching",
    ],
  },
  seo: {
    title: "SEO & Search Measurement",
    tools: ["Google Search Console", "GA4", "Schema JSON-LD", "Core Web Vitals"],
    deliverables: [
      "Sitemap, canonicals & crawl fixes",
      "Buyer-intent keyword mapping",
      "Clear monthly progress reports",
    ],
  },
  marketing: {
    title: "Ads, Social & Tracking Stack",
    tools: ["Meta Ads", "Google Ads", "LinkedIn", "GA4", "Meta Conversions API"],
    deliverables: [
      "Targeted search & social campaigns",
      "Pixel & server-side conversion tracking",
      "Dedicated campaign landing pages",
    ],
  },
};

export function ServiceIllustration({
  variant,
  className,
}: {
  variant: ServiceItem["visualVariant"];
  className?: string;
}) {
  const kit = SERVICE_TOOLKIT[variant];

  return (
    <div
      className={cn(
        "rounded-xl border border-[#8EDBFF]/20 bg-[#081C38] p-5 text-white space-y-4 min-w-0",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <ServiceIconBadge
          variant={variant}
          className="h-9 w-9 bg-[#0B2242] border-[#8EDBFF]/25 text-[#00D9FF] shrink-0"
        />
        <p className="text-sm font-semibold text-white">{kit.title}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {kit.tools.map((tool) => (
          <TechLogoBadge key={tool} name={tool} tone="dark" />
        ))}
      </div>

      <ul className="space-y-2 border-t border-[#8EDBFF]/12 pt-3.5 text-xs text-[#E6F7FF]/85">
        {kit.deliverables.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
