import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Compass, Target } from "lucide-react";
import { ImageReveal, Reveal, TextReveal } from "@/components/MotionPrimitives";
import { CTASection } from "@/components/CTASection";
import { SITE_CONFIG, WHY_CHOOSE_ITEMS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Meet Hyvion Technologies—our founder, mission, values, and remote web engineering team in Lahore, Pakistan building custom websites, stores, and SEO.",
  path: "/about",
});

const VALUES = [
  {
    number: "01",
    title: "Craft Over Shortcuts",
    description:
      "We take care with layout, typography, code structure, and SEO fundamentals rather than shipping rushed templates.",
  },
  {
    number: "02",
    title: "Clear Communication",
    description:
      "We give honest estimates, explain technical trade-offs in plain language, and keep scope and timelines transparent.",
  },
  {
    number: "03",
    title: "Practical Engineering",
    description:
      "We select tools that fit your team's real workflow and remain easy to maintain years after launch.",
  },
  {
    number: "04",
    title: "Accountability After Launch",
    description:
      "Testing, accessibility, security headers, and reliable ongoing support are standard parts of how we work.",
  },
];

const TECH_PILLARS = [
  {
    area: "Web Applications & Frontends",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Three.js"],
  },
  {
    area: "Commerce & Content Platforms",
    stack: ["Custom E-commerce Stores", "Stripe & Payment APIs", "Shopify OS 2.0", "WordPress", "Elementor"],
  },
  {
    area: "Search & Digital Marketing",
    stack: ["Technical SEO", "Schema JSON-LD", "Core Web Vitals", "GA4", "Paid Acquisition"],
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "About Us",
        item: `${SITE_CONFIG.url}/about`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#06162D] pt-32 pb-20 sm:pt-40 sm:pb-24 text-white border-b border-[#8EDBFF]/15">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/hero/about-banner.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[74%_center] sm:object-right lg:object-center opacity-85"
          />
          {/* Desktop asymmetric scrim: crisp readability on the left, open illustration on the right */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(6,22,45,0.86) 0%, rgba(6,22,45,0.68) 44%, rgba(6,22,45,0.18) 78%, rgba(6,22,45,0.32) 100%)",
            }}
          />
          {/* Mobile / Tablet scrim */}
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,22,45,0.78) 0%, rgba(6,22,45,0.62) 55%, rgba(6,22,45,0.82) 100%)",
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
              About Hyvion Technologies
            </p>
            <TextReveal delay={0.05}>
              <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
                A Focused Agency Built Around Clear Design and Dependable Code
              </h1>
            </TextReveal>
            <p className="text-base sm:text-lg leading-relaxed text-[#E6F7FF]/88">
              Hyvion Technologies is a software development and digital agency helping businesses build reliable websites, online stores, and practical growth channels under one roof.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Story — Editorial Two-Column Narrative */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                Our Story
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.16]">
                Bringing Design, Engineering &amp; Growth Together
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#06162D]/80">
              <p>
                Many businesses end up splitting their digital work across separate vendors—one team to design pages, another to build or maintain the website, and a third to manage SEO or campaigns. That handoff creates friction, inconsistent quality, and slow turnaround.
              </p>
              <p>
                Hyvion Technologies was founded to keep those disciplines connected. Guided by our motto—<strong className="font-semibold text-[#06162D]">Innovate. Connect. Grow.</strong>—we align interface design, clean development, and search visibility from the first planning call through long-term support.
              </p>
              <div className="grid gap-6 sm:grid-cols-3 border-t border-[#06162D]/12 pt-6 mt-6">
                <div>
                  <p className="font-display text-base font-semibold text-[#06162D]">Innovate</p>
                  <p className="mt-1 text-sm text-[#06162D]/70">
                    Clean architecture and thoughtful UI tailored to your business.
                  </p>
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-[#06162D]">Connect</p>
                  <p className="mt-1 text-sm text-[#06162D]/70">
                    Clear websites and storefronts built around real customer journeys.
                  </p>
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-[#06162D]">Grow</p>
                  <p className="mt-1 text-sm text-[#06162D]/70">
                    Technical SEO and digital marketing grounded in measurable activity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision — Contrasting Two-Card Editorial Showcase */}
      <section className="bg-[#F3FBFF] py-16 sm:py-24 border-t border-b border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10 sm:mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
              Direction &amp; Purpose
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.15]">
              Built on Purpose. Focused on the Long Run.
            </h2>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Mission Card — Crisp White Elevated Card */}
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-2xl border border-[#06162D]/12 bg-white p-6 sm:p-9 shadow-[0_16px_45px_-28px_rgba(6,22,45,0.28)] flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0F6FE0]/45">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0F6FE0] to-[#00D9FF]"
                />
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#168BFF]/25 bg-[#E6F7FF] text-[#0B5CC2]">
                      <Target className="h-5 w-5" />
                    </span>
                    <span className="rounded-md bg-[#E6F7FF] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0B5CC2]">
                      01 / Our Mission
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-[1.7rem] font-semibold text-[#06162D] leading-snug">
                    Build Digital Products That Serve Real Business Goals
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                    To deliver thoughtfully designed websites, online stores, and search strategies that strengthen brand credibility, simplify customer journeys, and stay dependable as businesses grow.
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-[#06162D]/10 pt-5 text-sm text-[#06162D]/82">
                  {[
                    "Fast, mobile-first websites and custom online stores",
                    "Clear user journeys designed around real customer inquiries",
                    "Clean code and technical SEO foundations from day one",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#0B5CC2] mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Vision Card — Signature Deep Navy Card */}
            <Reveal delay={0.05}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-[#8EDBFF]/20 bg-[#06162D] p-6 sm:p-9 text-white shadow-[0_20px_50px_-28px_rgba(6,22,45,0.65)] flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9FF]/45">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00D9FF] to-[#168BFF]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(142,219,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(142,219,255,0.12) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    maskImage:
                      "radial-gradient(ellipse 80% 70% at 85% 20%, #000 10%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 80% 70% at 85% 20%, #000 10%, transparent 100%)",
                  }}
                />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#8EDBFF]/25 bg-[#0B2242] text-[#00D9FF]">
                      <Compass className="h-5 w-5" />
                    </span>
                    <span className="rounded-md border border-[#8EDBFF]/25 bg-[#0B2242] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#8EDBFF]">
                      02 / Our Vision
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-[1.7rem] font-semibold text-white leading-snug">
                    A Trusted Long-Term Partner for Modern Organizations
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#E6F7FF]/82">
                    To be known as a dependable technology partner—recognized for clean software engineering, transparent collaboration, and digital work that ages well.
                  </p>
                </div>

                <ul className="relative z-10 space-y-2.5 border-t border-[#8EDBFF]/15 pt-5 text-sm text-[#E6F7FF]/85">
                  {[
                    "Maintainable architecture built to evolve with your business",
                    "Written scope, transparent pricing, and honest communication",
                    "Full source-code ownership and dependable post-launch care",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership — CEO & Founder (Clean Editorial Spread, No Neon Blobs) */}
      <section className="bg-[#06162D] py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Portrait */}
            <ImageReveal className="lg:col-span-5">
              <div className="mx-auto max-w-[340px] lg:mx-0">
                <div className="relative overflow-hidden rounded-2xl border border-[#8EDBFF]/25 bg-[#0B2242] aspect-[4/5]">
                  <Image
                    src={SITE_CONFIG.founder.image}
                    alt={`${SITE_CONFIG.founder.name} — ${SITE_CONFIG.founder.role} of ${SITE_CONFIG.name}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 340px, 380px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 border-l-2 border-[#00D9FF] pl-4">
                  <p className="font-display text-lg font-semibold text-white">
                    {SITE_CONFIG.founder.name}
                  </p>
                  <p className="text-xs font-mono uppercase tracking-[0.15em] text-[#8EDBFF]">
                    {SITE_CONFIG.founder.role}
                  </p>
                </div>
              </div>
            </ImageReveal>

            {/* Founder Message */}
            <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
                Leadership
              </p>
              <blockquote className="text-xl sm:text-2xl font-display font-medium leading-relaxed text-white">
                &ldquo;{SITE_CONFIG.founder.quote}&rdquo;
              </blockquote>
              <p className="text-sm sm:text-base leading-relaxed text-[#8EDBFF]/82 max-w-2xl">
                {SITE_CONFIG.founder.bio}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact#project-inquiry"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#168BFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#8EDBFF]"
                >
                  Explore Capabilities
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values — Ruled Editorial Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#06162D] sm:text-4xl">
              How We Approach Every Project
            </h2>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => (
              <div key={val.title} className="border-t border-[#06162D]/15 pt-5 space-y-2.5">
                <span className="font-mono text-xs font-semibold text-[#168BFF]">{val.number}</span>
                <h3 className="text-lg font-semibold text-[#06162D]">{val.title}</h3>
                <p className="text-sm leading-relaxed text-[#06162D]/75">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Why Work With Us */}
      <section className="bg-[#F3FBFF] py-20 sm:py-24 border-t border-[#06162D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                Technology Stack
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
                Proven Tools Chosen for Maintainability
              </h2>
              <p className="text-sm leading-relaxed text-[#06162D]/75">
                We match the technical stack to your operational needs rather than forcing every client onto one platform.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#06162D]/12 border-t border-[#06162D]/15">
              {TECH_PILLARS.map((pillar) => (
                <div key={pillar.area} className="py-5 grid gap-3 sm:grid-cols-12 sm:items-center">
                  <h3 className="sm:col-span-5 text-base font-semibold text-[#06162D]">
                    {pillar.area}
                  </h3>
                  <div className="sm:col-span-7 flex flex-wrap gap-2">
                    {pillar.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white border border-[#06162D]/12 px-2.5 py-1 text-xs font-medium text-[#06162D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#06162D]/12 pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
                  Why Work With Us
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#06162D]">
                  What You Can Expect
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:text-[#06162D]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.id} className="space-y-2">
                  <h3 className="text-base font-semibold text-[#06162D]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#06162D]/75">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
