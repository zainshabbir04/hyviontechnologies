import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";
import { SocialIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Start a conversation with Hyvion Technologies. Request a quote for custom websites, e-commerce, Shopify, WordPress, SEO, or digital marketing.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${SITE_CONFIG.url}/contact`,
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
            src="/hero/contact-banner.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(6,22,45,0.82) 0%, rgba(6,22,45,0.58) 50%, rgba(6,22,45,0.30) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,22,45,0.45) 0%, transparent 22%, transparent 78%, rgba(6,22,45,0.86) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EDBFF]">
              Contact Hyvion Technologies
            </p>
            <h1 className="text-3xl font-semibold sm:text-5xl leading-[1.12]">
              Start a Conversation About Your Next Project
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#E6F7FF]/88">
              Share your goals, budget range, and timeline. We will review your note and reply with clear next steps.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="project-inquiry" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 items-start">
            {/* Left Direct Contact Rail */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                  Direct Channels
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#06162D]">
                  Contact Information
                </h2>
                <p className="text-sm leading-relaxed text-[#06162D]/75">
                  Reach out directly via email or WhatsApp, or submit the project inquiry form for a tailored estimate.
                </p>
              </div>

              <div className="divide-y divide-[#06162D]/12 border-t border-b border-[#06162D]/12">
                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#0B5CC2] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block text-sm font-medium text-[#06162D] hover:text-[#0B5CC2] break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#0B5CC2] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Phone &amp; WhatsApp
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-3">
                      <a
                        href={SITE_CONFIG.contact.phoneHref}
                        className="text-sm font-medium text-[#06162D] hover:text-[#0B5CC2]"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                      <a
                        href={SITE_CONFIG.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-[#E6F7FF] px-2.5 py-1 text-xs font-semibold text-[#0B5CC2] hover:bg-[#06162D] hover:text-white transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0B5CC2] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#06162D]">
                      {SITE_CONFIG.contact.location}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#0B5CC2] mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#06162D]/60">
                      Business Hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#06162D]">
                      {SITE_CONFIG.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#06162D]/60">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.social.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#06162D]/15 bg-[#F3FBFF] px-3.5 py-1.5 text-xs font-medium text-[#06162D] transition-colors hover:border-[#0B5CC2] hover:text-[#0B5CC2]"
                    >
                      <SocialIcon name={soc.name} className="h-3.5 w-3.5" />
                      <span>{soc.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#06162D]/12 bg-white p-7 sm:p-10">
                <div className="mb-8">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0B5CC2]">
                    Project Inquiry
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#06162D]">
                    Tell Us About Your Project
                  </h2>
                  <p className="mt-2 text-sm text-[#06162D]/75">
                    Complete the form below to request a proposal or schedule an introductory call.
                  </p>
                </div>

                <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-[#F3FBFF]" />}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
