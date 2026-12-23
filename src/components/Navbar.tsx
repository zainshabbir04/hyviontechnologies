"use client";

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ServiceIconBadge } from "./ServiceVisual";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const servicesButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMegaLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  // Close on Escape and click outside
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (megaOpen) {
          setMegaOpen(false);
          servicesButtonRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, [megaOpen, mobileOpen]);

  const openMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const handleHeaderBlur = (e: FocusEvent<HTMLElement>) => {
    if (
      megaOpen &&
      headerRef.current &&
      !headerRef.current.contains(e.relatedTarget as Node)
    ) {
      setMegaOpen(false);
    }
  };

  const handleServicesKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setMegaOpen(true);
      requestAnimationFrame(() => firstMegaLinkRef.current?.focus());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setMegaOpen((prev) => !prev);
    }
  };

  return (
    <header
      ref={headerRef}
      onBlur={handleHeaderBlur}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || megaOpen || mobileOpen
          ? "bg-[#06162D]/95 backdrop-blur-xl border-b border-[#8EDBFF]/15 shadow-[0_12px_40px_-12px_rgba(6,22,45,0.65)]"
          : "bg-[#06162D]/70 backdrop-blur-md border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
          aria-label="Hyvion Technologies Home"
        >
          <BrandLogo variant="dark" priority />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {SITE_CONFIG.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            if ("hasMegaMenu" in item && item.hasMegaMenu) {
              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <button
                    ref={servicesButtonRef}
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={megaOpen}
                    aria-controls="desktop-services-menu"
                    onClick={() => setMegaOpen((prev) => !prev)}
                    onKeyDown={handleServicesKeyDown}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive || megaOpen
                        ? "text-[#00D9FF] bg-[#168BFF]/20"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        megaOpen && "rotate-180 text-[#00D9FF]"
                      )}
                    />
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[#00D9FF] bg-[#168BFF]/20"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/contact#project-inquiry"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#0F6FE0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#8EDBFF]/25 bg-[#0B2242]/80 text-white lg:hidden hover:border-[#00D9FF]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Services Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            id="desktop-services-menu"
            role="region"
            aria-label="Services menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className="hidden lg:block border-t border-[#8EDBFF]/15 bg-[#06162D]/98 backdrop-blur-2xl shadow-[0_24px_60px_-15px_rgba(6,22,45,0.85)]"
          >
            <div className="mx-auto max-w-7xl px-8 py-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Left overview column */}
                <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-[#8EDBFF]/15 bg-gradient-to-br from-[#0B2242] to-[#06162D] p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
                      Capabilities
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      Web, Commerce &amp; Growth Under One Roof
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#8EDBFF]/85">
                      Custom Next.js sites, bespoke e-commerce stores, Shopify, WordPress, technical SEO, and marketing.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      ref={firstMegaLinkRef}
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F6FE0] px-4 py-2 text-sm font-semibold text-white hover:bg-[#00D9FF] hover:text-[#06162D] transition-colors"
                    >
                      All Services
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/pricing"
                      onClick={() => setMegaOpen(false)}
                      className="text-sm font-semibold text-[#8EDBFF] hover:text-white transition-colors"
                    >
                      View Pricing
                    </Link>
                  </div>
                </div>

                {/* Right 6 services grid */}
                <div className="col-span-8 grid grid-cols-2 gap-3">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3.5 transition-all hover:border-[#00D9FF]/30 hover:bg-[#0B2242]/80"
                    >
                      <ServiceIconBadge
                        variant={service.visualVariant}
                        className="h-10 w-10 shrink-0 rounded-xl"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white group-hover:text-[#00D9FF] transition-colors">
                          {service.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#8EDBFF]/80 line-clamp-2">
                          {service.shortDescription}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#8EDBFF]/15 bg-[#06162D] lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-h-[calc(100vh-5rem)] overflow-y-auto px-4 py-6 space-y-2"
            >
              {SITE_CONFIG.navigation.map((item) => {
                if ("hasMegaMenu" in item && item.hasMegaMenu) {
                  return (
                    <div
                      key={item.href}
                      className="rounded-xl border border-[#8EDBFF]/15 bg-[#0B2242]/60"
                    >
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((p) => !p)}
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-base font-medium text-white"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-5 w-5 text-[#8EDBFF] transition-transform",
                            mobileServicesOpen && "rotate-180 text-[#00D9FF]"
                          )}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="border-t border-[#8EDBFF]/10 px-3 py-2 space-y-1">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#00D9FF] hover:bg-[#168BFF]/20"
                          >
                            All Services →
                          </Link>
                          {SERVICES.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 text-sm text-[#8EDBFF] hover:bg-[#168BFF]/20 hover:text-white"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-white/95 hover:bg-[#0B2242] hover:text-[#00D9FF]"
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4 grid gap-2.5">
                <Link
                  href="/contact#project-inquiry"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F6FE0] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#00D9FF] hover:text-[#06162D] transition-colors"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/30 px-6 py-3 text-sm font-semibold text-white hover:border-[#00D9FF] transition-colors"
                >
                  Compare Packages
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
