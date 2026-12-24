import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { BlogExplorer } from "@/components/BlogExplorer";
import { CTASection } from "@/components/CTASection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Insights",
  description:
    "Practical engineering guides from Hyvion Technologies on custom Next.js websites, Shopify, WordPress, technical SEO, and digital marketing.",
  path: "/blog",
});

export default function BlogPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_CONFIG.url}/blog`,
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
            src="/hero/blog-banner.webp"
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
              Blog &amp; Insights
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Notes on Web Engineering, Commerce &amp; Search
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#E6F7FF]/88">
              Practical articles from the Hyvion Technologies team on website architecture, Shopify and WordPress maintenance, and technical SEO.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogExplorer />
        </div>
      </section>

      <CTASection />
    </>
  );
}
