import type { Metadata } from "next";
import Image from "next/image";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { ClientReviewSection } from "@/components/ClientReviewSection";
import { CTASection } from "@/components/CTASection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Capabilities",
  description:
    "Explore delivered client websites, custom e-commerce stores, and concept blueprints by Hyvion Technologies across Next.js, Shopify, and WordPress.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: `${SITE_CONFIG.url}/portfolio`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative overflow-hidden bg-[#06162D] pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/hero/portfolio-banner.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-90"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,22,45,0.45) 0%, rgba(6,22,45,0.28) 50%, rgba(6,22,45,0.82) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Portfolio &amp; Capabilities
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Client Work &amp; Concept Capabilities
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#E6F7FF]/88">
              Delivered websites and custom e-commerce builds alongside reference concept showcases across Next.js, Shopify, WordPress, and web applications.
            </p>
          </Reveal>

          <div className="mt-8 inline-flex items-start gap-3 rounded-xl border border-[#8EDBFF]/20 bg-[#081C38]/85 backdrop-blur-md px-4 py-3 text-xs sm:text-sm text-[#8EDBFF]">
            <Info className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
            <span>
              Live client websites appear first, followed by clearly tagged Concept blueprints demonstrating additional platform architectures.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HomePortfolioShowcase />
        </div>
      </section>

      <ClientReviewSection />

      <CTASection
        headline="Want Your Project Featured Next?"
        description="Explore our transparent packages or request a custom quote tailored to your business."
      />
    </>
  );
}
