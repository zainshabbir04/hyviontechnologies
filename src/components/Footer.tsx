import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialIcon } from "./BrandIcons";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#040F20] text-white border-t border-[#8EDBFF]/15">
      {/* Crisp top gradient accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0F6FE0] to-transparent opacity-80"
      />

      {/* Subtle ambient top radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        style={{
          background:
            "radial-gradient(60% 100% at 20% 0%, rgba(15,111,224,0.12), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10">
        {/* Main 4-Column Agency Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-10 pb-12 border-b border-[#8EDBFF]/12">
          {/* Col 1: Brand + Clean Social Icon Buttons */}
          <div className="col-span-2 lg:col-span-4 space-y-5">
            <Link
              href="/"
              aria-label="Hyvion Technologies Home"
              className="inline-block"
            >
              <BrandLogo variant="dark" />
            </Link>

            <p className="text-sm leading-relaxed text-[#E6F7FF]/75 max-w-xs">
              Custom websites, e-commerce stores, custom software, and technical SEO crafted by one remote team in Lahore, Pakistan.
            </p>

            {/* Icon-only Social Buttons */}
            <div className="space-y-2.5 pt-1">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8EDBFF]/65">
                Follow Us
              </p>
              <div className="flex items-center gap-2.5">
                {SITE_CONFIG.social.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_CONFIG.name} on ${soc.name}`}
                    title={soc.name}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#8EDBFF]/20 bg-[#081C38] text-[#8EDBFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9FF] hover:bg-[#0F6FE0] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                  >
                    <SocialIcon name={soc.name} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6F7FF]/78">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-block transition-all duration-150 hover:text-white hover:translate-x-0.5"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6F7FF]/78">
              {SITE_CONFIG.footerCompanyLinks.map((nav) => (
                <li key={nav.href}>
                  <Link
                    href={nav.href}
                    className="inline-block transition-all duration-150 hover:text-white hover:translate-x-0.5"
                  >
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="col-span-2 lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#00D9FF]">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#E6F7FF]/82">
              <li className="flex items-start gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#8EDBFF]/15 bg-[#081C38] text-[#00D9FF]">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="pt-1 hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#8EDBFF]/15 bg-[#081C38] text-[#00D9FF]">
                  <Phone className="h-4 w-4" />
                </span>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="pt-1 hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#8EDBFF]/15 bg-[#081C38] text-[#00D9FF]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">{SITE_CONFIG.contact.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#8EDBFF]/15 bg-[#081C38] text-[#00D9FF]">
                  <Clock className="h-4 w-4" />
                </span>
                <span className="pt-1 text-xs text-[#8EDBFF]/75">
                  {SITE_CONFIG.contact.hours}
                </span>
              </li>
            </ul>

            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0E7A3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A6432]"
            >
              <SocialIcon name="WhatsApp" className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8EDBFF]/70">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.2em] text-[#00D9FF]/80">
            {SITE_CONFIG.tagline}
          </p>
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
