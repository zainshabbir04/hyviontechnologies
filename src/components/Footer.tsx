import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialIcon } from "./BrandIcons";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#06162D] text-white border-t border-[#8EDBFF]/15">
      {/* Subtle top cyan hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00D9FF]/55 to-transparent"
      />

      {/* Restrained architectural grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(142,219,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(142,219,255,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 85% 15%, #000 10%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 85% 15%, #000 10%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-14 sm:pb-12">
        {/* Top Row: Brand Identity + Direct Action Buttons */}
        <div className="flex flex-col gap-6 pb-8 sm:pb-10 lg:flex-row lg:items-center lg:justify-between border-b border-[#8EDBFF]/15">
          <div className="space-y-3 max-w-xl">
            <div className="flex flex-wrap items-center gap-3.5">
              <Link href="/" aria-label="Hyvion Technologies Home">
                <BrandLogo variant="dark" />
              </Link>
              <span className="hidden sm:inline-block h-5 w-[1px] bg-[#8EDBFF]/20" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
                {SITE_CONFIG.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#E6F7FF]/78">
              Custom websites, e-commerce stores, custom software, and technical SEO engineered remotely from Lahore, Pakistan for local and international businesses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact#project-inquiry"
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F6FE0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/30 bg-[#0B2242]/70 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#00D9FF] hover:bg-[#0B2242]"
            >
              WhatsApp Chat
              <ArrowUpRight className="h-4 w-4 text-[#00D9FF]" />
            </a>
          </div>
        </div>

        {/* Middle Row: Structured Navigation + Direct Contact Card */}
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-12 py-8 sm:py-10 border-b border-[#8EDBFF]/15">
          {/* Services — 2-column sub-grid on sm+ so all 7 services stay compact */}
          <div className="col-span-1 lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8EDBFF]">
              Services
            </h3>
            <ul className="mt-3.5 grid gap-x-6 gap-y-2 sm:grid-cols-2 text-xs sm:text-sm text-[#E6F7FF]/82">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 py-0.5 hover:text-[#00D9FF] transition-colors"
                  >
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8EDBFF]">
              Company
            </h3>
            <ul className="mt-3.5 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-2 text-xs sm:text-sm text-[#E6F7FF]/82">
              {SITE_CONFIG.footerCompanyLinks.map((nav) => (
                <li key={nav.href}>
                  <Link
                    href={nav.href}
                    className="inline-flex items-center py-0.5 hover:text-[#00D9FF] transition-colors"
                  >
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Panel */}
          <div className="col-span-2 lg:col-span-4">
            <div className="rounded-xl border border-[#8EDBFF]/15 bg-[#081C38]/90 p-5 space-y-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
                Direct Contact
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#E6F7FF]/85">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                  <span>{SITE_CONFIG.contact.location}</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#8EDBFF]/12">
                {SITE_CONFIG.social.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#8EDBFF]/20 bg-[#06162D]/80 px-3 py-1.5 text-xs font-medium text-[#8EDBFF] transition-colors hover:border-[#00D9FF] hover:text-white"
                  >
                    <SocialIcon name={soc.name} className="h-3.5 w-3.5" />
                    <span>{soc.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Location Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8EDBFF]/75">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <span className="hidden sm:inline text-[#8EDBFF]/35" aria-hidden="true">
              &middot;
            </span>
            <p className="text-[#8EDBFF]/65">Lahore, Pakistan &middot; Serving Clients Worldwide</p>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-[44px] items-center hover:text-[#00D9FF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex min-h-[44px] items-center hover:text-[#00D9FF] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
