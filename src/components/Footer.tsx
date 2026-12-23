import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialIcon } from "./BrandIcons";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#06162D] text-white border-t border-[#8EDBFF]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-16">
        {/* Main Columns */}
        <div className="grid grid-cols-2 gap-6 sm:gap-10 lg:grid-cols-12 pb-8 sm:pb-12 border-b border-[#8EDBFF]/15">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-3 sm:space-y-4">
            <Link href="/" aria-label="Hyvion Technologies Home">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#8EDBFF]/85 max-w-sm">
              Web engineering, e-commerce storefronts, and search growth built remotely from Lahore, Pakistan for local and international businesses.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {SITE_CONFIG.social.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8EDBFF]/25 bg-[#0B2242]/75 px-3.5 py-1.5 text-xs font-medium text-[#8EDBFF] transition hover:border-[#00D9FF] hover:text-white"
                >
                  <SocialIcon name={soc.name} className="h-3.5 w-3.5" />
                  <span>{soc.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm text-[#8EDBFF]/85">
              {SITE_CONFIG.footerCompanyLinks.map((nav) => (
                <li key={nav.href}>
                  <Link href={nav.href} className="hover:text-[#00D9FF] transition-colors">
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm text-[#8EDBFF]/85">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#00D9FF] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm text-[#8EDBFF]/85">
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
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8EDBFF]/75">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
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
