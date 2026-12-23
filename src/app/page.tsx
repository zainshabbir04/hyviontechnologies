import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { HeroBannerSlider } from "@/components/HeroBannerSlider";
import { ClientErrorBoundary } from "@/components/ClientErrorBoundary";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/MotionPrimitives";
import { ServiceIconBadge, ServiceIllustration } from "@/components/ServiceVisual";
import { TechStackStrip } from "@/components/TechStackStrip";
import { HomeProcessTimeline } from "@/components/HomeProcessTimeline";
import { HomePortfolioShowcase } from "@/components/HomePortfolioShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CTASection } from "@/components/CTASection";
import { SERVICES } from "@/data/services";
import { GENERAL_FAQS } from "@/data/faq";
import {
  PROOF_STRIP_ITEMS,
  SHOW_TESTIMONIALS,
  SITE_CONFIG,
  VERIFIED_TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from "@/data/site";

const HOME_TITLE = "Hyvion Technologies | Custom Websites, Shopify & SEO Agency";
const HOME_DESCRIPTION =
  "Custom-coded Next.js websites, e-commerce stores, Shopify and WordPress builds, and technical SEO from one coordinated team in Lahore, Pakistan.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: HOME_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function HomePage() {
  const [webDev, ecommerce, ...otherServices] = SERVICES;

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* INTERACTIVE HERO BANNER SLIDER */}
      <ClientErrorBoundary
        label="HeroBannerSlider"
        fallback={
          <section className="bg-[#06162D] pt-32 pb-20 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
                {SITE_CONFIG.name} — {SITE_CONFIG.tagline}
              </p>
              <h1 className="text-4xl font-semibold sm:text-5xl">
                Websites &amp; Online Stores Built to Load Fast and Sell
              </h1>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F6FE0] px-6 py-3 text-sm font-semibold text-white"
                >
                  Start Your Project
                </Link>
                <Link
                  href="/contact#project-inquiry"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/35 px-6 py-3 text-sm font-semibold text-white"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </section>
        }
      >
        <HeroBannerSlider />
      </ClientErrorBoundary>

      {/* HONEST GUARANTEES / PROOF STRIP */}
      <section
        aria-label="Delivery Standards"
        className="bg-[#06162D] border-y border-[#8EDBFF]/15 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer
            staggerDelay={0.06}
            className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#8EDBFF]/12"
          >
            {PROOF_STRIP_ITEMS.map((item, idx) => (
              <StaggerItem
                key={item.value}
                className={`py-5 sm:py-6 ${
                  idx % 2 === 0 ? "pr-4 lg:pr-6" : "pl-4 lg:pl-6"
                } ${idx > 0 ? "lg:px-6" : "lg:pl-0"}`}
              >
                <p className="font-display text-sm sm:text-base font-semibold text-white">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8EDBFF]/75">
                  {item.label}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* TRUSTED TECH STACK LOGO STRIP */}
      <TechStackStrip />

      {/* ABOUT / CORE DISCIPLINES */}
      <section className="bg-white py-12 sm:py-24 border-b border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:gap-14 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                About Hyvion
              </p>
              <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.16]">
                Your Technology Partner for Digital Growth
              </h2>
              <p className="text-base leading-relaxed text-[#06162D]/80">
                When design, engineering, and search optimization are handled together by one coordinated team, your website stays faster, cleaner to manage, and aligned with how customers evaluate your business.
              </p>

              {/* Founder Attribution */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[#06162D]/10">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#06162D]/15">
                    <Image
                      src={SITE_CONFIG.founder.image}
                      alt={`${SITE_CONFIG.founder.name}, ${SITE_CONFIG.founder.role} at ${SITE_CONFIG.name}`}
                      fill
                      loading="lazy"
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#06162D]">
                      {SITE_CONFIG.founder.name}
                    </p>
                    <p className="text-xs text-[#06162D]/68">
                      {SITE_CONFIG.founder.role}, {SITE_CONFIG.name}
                    </p>
                  </div>
                </div>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CC2] hover:text-[#06162D] transition-colors"
                >
                  About our agency
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>

            <StaggerContainer className="lg:col-span-6 lg:pl-8 border-t border-[#06162D]/15 divide-y divide-[#06162D]/12">
              {[
                {
                  num: "01",
                  title: "Custom Websites & Web Applications",
                  detail:
                    "Business websites, corporate platforms, and bespoke web tools built with clean, responsive code.",
                },
                {
                  num: "02",
                  title: "Custom E-commerce Stores, Shopify & WordPress",
                  detail:
                    "Bespoke e-commerce stores engineered from scratch alongside Shopify 2.0 themes and WordPress builds.",
                },
                {
                  num: "03",
                  title: "Search Engine Optimization & Digital Marketing",
                  detail:
                    "Technical SEO foundations, on-page structure, social media, and targeted paid acquisition.",
                },
              ].map((row) => (
                <StaggerItem
                  key={row.num}
                  className="py-3.5 sm:py-6 flex items-start gap-4 sm:gap-5 transition-transform duration-200 hover:translate-x-1"
                >
                  <span className="font-mono text-xs font-semibold text-[#0B5CC2] pt-1">
                    {row.num}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[#06162D]">
                      {row.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#06162D]/75">
                      {row.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-[#F3FBFF] py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                Services
              </p>
              <TextReveal>
                <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.15]">
                  Digital Solutions That Move Businesses Forward
                </h2>
              </TextReveal>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CC2] hover:text-[#06162D] transition-colors"
              >
                Compare pricing
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#06162D] hover:text-[#0B5CC2] transition-colors"
              >
                View all services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            {/* Row 1: Featured 2-Column Split */}
            <div className="grid gap-6 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <div className="h-full rounded-2xl bg-[#06162D] p-5 sm:p-8 text-white flex flex-col justify-between gap-5 sm:gap-6 border border-[#8EDBFF]/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9FF]/40">
                  <div className="grid gap-6 sm:grid-cols-12 items-start">
                    <div className="sm:col-span-7 space-y-4">
                      <ServiceIconBadge
                        variant={webDev.visualVariant}
                        className="bg-[#0B2242] border-[#8EDBFF]/25 text-[#00D9FF]"
                      />
                      <h3 className="text-2xl font-semibold text-white">
                        {webDev.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#8EDBFF]/85">
                        {webDev.shortDescription}
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#8EDBFF]">
                        {webDev.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 text-[#00D9FF]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="hidden sm:block sm:col-span-5">
                      <ServiceIllustration variant="code" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#8EDBFF]/15 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#8EDBFF]/75">
                      {webDev.category}
                    </span>
                    <Link
                      href={`/services/${webDev.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8EDBFF] hover:text-white transition-colors"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-5">
                <div className="h-full rounded-2xl bg-white p-5 sm:p-8 border border-[#06162D]/10 glow-border-hover flex flex-col justify-between gap-5 sm:gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <ServiceIconBadge variant={ecommerce.visualVariant} />
                      <span className="font-mono text-xs text-[#06162D]/65">
                        {ecommerce.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-[#06162D]">
                      {ecommerce.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#06162D]/78">
                      {ecommerce.shortDescription}
                    </p>
                    <ul className="grid grid-cols-1 gap-1.5 pt-1 text-xs text-[#06162D]/82">
                      {ecommerce.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-[#0B5CC2]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-[#06162D]/10">
                    <Link
                      href={`/services/${ecommerce.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CC2] hover:text-[#06162D] transition-colors"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Row 2: Ruled Editorial Directory */}
            <StaggerContainer className="rounded-2xl bg-white border border-[#06162D]/10 divide-y divide-[#06162D]/10">
              {otherServices.map((service) => (
                <StaggerItem
                  key={service.slug}
                  className="group grid gap-3 sm:gap-5 p-4 sm:p-7 lg:grid-cols-12 lg:items-center transition-colors hover:bg-[#F3FBFF]/75"
                >
                  <div className="lg:col-span-4 flex items-center gap-4">
                    <ServiceIconBadge
                      variant={service.visualVariant}
                      className="shrink-0 transition-transform duration-200 group-hover:scale-105"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#0B5CC2]">
                        {service.category}
                      </p>
                      <h3 className="text-lg font-semibold text-[#06162D] group-hover:text-[#0B5CC2] transition-colors">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <p className="lg:col-span-5 text-sm leading-relaxed text-[#06162D]/78 line-clamp-2 sm:line-clamp-none">
                    {service.shortDescription}
                  </p>
                  <div className="lg:col-span-3 flex lg:justify-end">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CC2] hover:text-[#06162D] transition-colors"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE HYVION */}
      <section className="bg-white py-12 sm:py-24 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-28 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                  How We Work
                </p>
                <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.15]">
                  Why Businesses Choose Hyvion
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                  Straightforward communication, dependable code quality, and designs built around your actual goals.
                </p>
              </Reveal>
            </div>

            <StaggerContainer className="lg:col-span-8 grid gap-x-8 gap-y-5 sm:gap-x-10 sm:gap-y-10 sm:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <StaggerItem key={item.id}>
                  <div className="border-t border-[#06162D]/15 pt-3.5 sm:pt-5 space-y-1.5 sm:space-y-2.5 transition-colors hover:border-[#0B5CC2]/55">
                    <span className="font-mono text-xs font-semibold text-[#0B5CC2]">
                      0{idx + 1} / {item.tag}
                    </span>
                    <h3 className="text-lg font-semibold text-[#06162D]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#06162D]/78">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section
        id="process"
        className="scroll-mt-20 bg-[#06162D] py-12 sm:py-24 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-8 sm:mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Our Process
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              From Vision to Reality
            </h2>
            <p className="mt-3 text-base text-[#8EDBFF]/85">
              Six clear phases from initial discovery through post-launch support. Select any stage to view its deliverable.
            </p>
          </Reveal>

          <ClientErrorBoundary
            label="HomeProcessTimeline"
            fallback={
              <p className="text-sm text-[#8EDBFF]">
                View our full six-stage workflow on the{" "}
                <Link href="/process" className="underline text-white">
                  Process page
                </Link>
                .
              </p>
            }
          >
            <HomeProcessTimeline />
          </ClientErrorBoundary>
        </div>
      </section>

      {/* PORTFOLIO / CAPABILITIES SECTION */}
      <section className="bg-white py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
            <Reveal className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                Portfolio &amp; Capabilities
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl">
                Client Work &amp; Concept Capabilities
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#06162D]/75">
                Delivered production websites and custom e-commerce stores alongside labeled concept blueprints.
              </p>
            </Reveal>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/portfolio#client-review"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CC2] hover:text-[#06162D] transition-colors"
              >
                Leave a project review
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#06162D] hover:text-[#0B5CC2] transition-colors"
              >
                Explore all projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <ClientErrorBoundary
            label="HomePortfolioShowcase"
            fallback={
              <p className="text-sm text-[#06162D]/80">
                Browse our work on the{" "}
                <Link href="/portfolio" className="underline text-[#0B5CC2]">
                  Portfolio page
                </Link>
                .
              </p>
            }
          >
            <HomePortfolioShowcase limit={4} />
          </ClientErrorBoundary>
        </div>
      </section>

      {/* VERIFIED TESTIMONIALS — Hidden unless SHOW_TESTIMONIALS is true and real testimonials exist */}
      {SHOW_TESTIMONIALS && VERIFIED_TESTIMONIALS.length > 0 && (
        <section className="bg-[#F3FBFF] py-20 sm:py-24 border-t border-[#06162D]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                Client Feedback
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3 border-t border-[#06162D]/15 pt-8">
              {VERIFIED_TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between space-y-6"
                >
                  <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/80">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="border-t border-[#06162D]/10 pt-4">
                    <p className="text-sm font-semibold text-[#06162D]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#06162D]/65">
                      {item.role}, {item.company} — {item.projectType}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HOMEPAGE FAQ SECTION */}
      <section className="bg-[#F3FBFF] py-12 sm:py-24 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-8 sm:mb-12 space-y-2.5 sm:space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
              Common Questions
            </p>
            <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#06162D]/75 max-w-2xl mx-auto">
              Clear answers about timelines, payments, revisions, hosting, code ownership, and post-launch support.
            </p>
          </Reveal>

          <FaqAccordion faqs={GENERAL_FAQS} />
        </div>
      </section>

      {/* CALL TO ACTION */}
      <CTASection />
    </>
  );
}
