import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { GENERAL_FAQS } from "@/data/faq";
import { PricingExperience } from "@/components/PricingExperience";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/MotionPrimitives";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Packages",
  description:
    "Transparent PKR and USD pricing for custom websites, Next.js apps, e-commerce stores, Shopify, WordPress, SEO, and marketing by Hyvion Technologies.",
  path: "/pricing",
});

export default function PricingPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Pricing",
        item: `${SITE_CONFIG.url}/pricing`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GENERAL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#06162D] pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/hero/pricing-banner.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[74%_center] sm:object-right lg:object-center opacity-85"
          />
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(6,22,45,0.86) 0%, rgba(6,22,45,0.68) 44%, rgba(6,22,45,0.18) 78%, rgba(6,22,45,0.32) 100%)",
            }}
          />
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,22,45,0.78) 0%, rgba(6,22,45,0.60) 55%, rgba(6,22,45,0.84) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,22,45,0.45) 0%, transparent 22%, transparent 80%, rgba(6,22,45,0.88) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Pricing &amp; Packages
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Clear Starting Rates for Websites, E-commerce &amp; Growth
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#E6F7FF]/88">
              Compare packages and service ranges in PKR or USD before we scope your exact deliverables. No hidden retainer lock-ins.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Packages, Service Table, Add-ons & Terms */}
      <section className="bg-[#F3FBFF]/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingExperience />
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="bg-white py-20 sm:py-24 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
              Questions &amp; Answers
            </p>
            <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#06162D]/72 max-w-2xl mx-auto">
              Answers on timelines, payment structure, revisions, hosting, code ownership, and post-launch care.
            </p>
          </Reveal>

          <FaqAccordion faqs={GENERAL_FAQS} />
        </div>
      </section>
    </>
  );
}
