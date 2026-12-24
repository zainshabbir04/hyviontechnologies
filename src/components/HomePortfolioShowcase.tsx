"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  getPublishableProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import { ProjectMockup } from "./ProjectMockup";
import { TechLogoBadge } from "./BrandIcons";
import { cn } from "@/lib/utils";

const SLIDE_DURATION_MS = 5500;

function ProjectCardVisual({ project }: { project: PortfolioProject }) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const rawSlides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [{ src: project.image, caption: project.title }]
        : [];

  const slides = rawSlides.filter((s) => s.src && !failedSrcs[s.src]);
  const slideCount = slides.length;
  const safeIndex = slideCount > 0 ? activeSlide % slideCount : 0;

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      slideCount <= 1 ||
      isHovered ||
      isFocused ||
      !isInView ||
      prefersReducedMotion
    ) {
      return;
    }
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [slideCount, isHovered, isFocused, isInView, prefersReducedMotion]);

  const badgeLabel = project.isDemo ? "Concept" : "Client Project";

  if (slideCount === 0) {
    return (
      <div className="relative overflow-hidden border-b border-[#06162D]/10">
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          <ProjectMockup project={project} className="rounded-none border-0" />
        </div>
        <span
          className={cn(
            "pointer-events-none absolute left-3 top-3 rounded-md px-2.5 py-1 font-mono text-xs font-semibold tracking-wide backdrop-blur-md",
            project.isDemo
              ? "bg-[#06162D]/85 text-[#8EDBFF] border border-[#8EDBFF]/30"
              : "bg-[#0F6FE0]/95 text-white"
          )}
        >
          {badgeLabel}
        </span>
      </div>
    );
  }

  const current = slides[safeIndex];

  const goPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % slideCount);
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF4FF] border-b border-[#06162D]/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.src}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full bg-[#EAF4FF]"
        >
          <Image
            src={current.src}
            alt={`${project.title} — ${current.caption}`}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [current.src]: true }))
            }
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Clear Client Project / Concept badge on the image */}
      <span
        className={cn(
          "pointer-events-none absolute left-3 top-3 rounded-md px-2.5 py-1 font-mono text-xs font-semibold tracking-wide backdrop-blur-md",
          project.isDemo
            ? "bg-[#06162D]/85 text-[#8EDBFF] border border-[#8EDBFF]/30"
            : "bg-[#0F6FE0]/95 text-white shadow-sm"
        )}
      >
        {badgeLabel}
      </span>

      {slideCount > 1 && (
        <span
          aria-label={`Screenshot ${safeIndex + 1} of ${slideCount} for ${project.title}`}
          className="pointer-events-none absolute right-3 top-3 rounded-md bg-[#06162D]/85 px-2.5 py-1 font-mono text-xs font-medium tracking-wider text-[#E6F7FF] border border-[#8EDBFF]/25 backdrop-blur-md"
        >
          Screen {String(safeIndex + 1).padStart(2, "0")} /{" "}
          {String(slideCount).padStart(2, "0")}
        </span>
      )}

      {slideCount > 1 && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06162D]/85 via-[#06162D]/35 to-transparent"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous screenshot for ${project.title}`}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#06162D]/85 text-white border border-[#8EDBFF]/30 backdrop-blur-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all hover:bg-[#0F6FE0] hover:border-[#00D9FF]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next screenshot for ${project.title}`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#06162D]/85 text-white border border-[#8EDBFF]/30 backdrop-blur-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all hover:bg-[#0F6FE0] hover:border-[#00D9FF]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-3 bottom-1.5 flex items-center justify-between gap-2">
            <span className="truncate rounded-md bg-[#06162D]/85 px-2.5 py-1 font-mono text-xs text-[#E6F7FF] backdrop-blur-md">
              {current.caption}
            </span>
            <div className="flex items-center shrink-0">
              {slides.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`View slide ${idx + 1} of ${slideCount}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveSlide(idx);
                  }}
                  className="inline-flex min-h-[44px] min-w-[24px] items-center justify-center px-1"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-1.5 rounded-full transition-all",
                      idx === safeIndex
                        ? "w-5 bg-[#00D9FF]"
                        : "w-1.5 bg-white/60 hover:bg-white"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function getProjectHref(project: PortfolioProject): {
  href: string;
  external: boolean;
  displayLabel?: string;
} {
  const raw = project.url?.trim() || "";
  if (raw) {
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      if (project.liveLabel) {
        return { href: raw, external: true, displayLabel: project.liveLabel };
      }
      try {
        const host = new URL(raw).hostname.replace(/^www\./, "");
        const displayLabel = host.endsWith(".vercel.app") ? "Live preview" : host;
        return { href: raw, external: true, displayLabel };
      } catch {
        return { href: raw, external: true, displayLabel: "Live preview" };
      }
    }
    if (raw.startsWith("/")) {
      return { href: raw, external: false };
    }
  }
  return { href: `/portfolio/${project.slug}`, external: false };
}

export function HomePortfolioShowcase({
  limit,
  mobileInitialLimit,
}: {
  limit?: number;
  mobileInitialLimit?: number;
}) {
  const [selected, setSelected] = useState<PortfolioCategory>("All");
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const publishable = getPublishableProjects();
  const filtered = (
    selected === "All"
      ? publishable
      : publishable.filter((p) => p.category === selected)
  )
    .slice()
    .sort((a, b) => Number(a.isDemo) - Number(b.isDemo));

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;
  const hasMobileCollapse =
    typeof mobileInitialLimit === "number" &&
    visibleProjects.length > mobileInitialLimit;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Category Filter Pills — single horizontal row on mobile to keep page compact */}
      <div
        className="flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-2 pb-1 sm:pb-0"
        role="group"
        aria-label="Filter projects by category"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelected(category);
                setMobileExpanded(false);
              }}
              className={cn(
                "relative shrink-0 inline-flex min-h-[44px] items-center justify-center rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors",
                active
                  ? "text-white"
                  : "bg-[#F3FBFF] text-[#06162D]/85 hover:bg-[#E6F7FF] hover:text-[#06162D]"
              )}
            >
              {active && (
                <motion.span
                  layoutId={
                    prefersReducedMotion ? undefined : "portfolio-filter-active"
                  }
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-lg bg-[#06162D]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Project Cards Grid — hidden mobile items remain in DOM for SEO */}
      <div className="grid gap-5 sm:gap-8 md:grid-cols-2">
        {visibleProjects.map((project, idx) => {
          const target = getProjectHref(project);
          const hiddenOnMobile =
            hasMobileCollapse &&
            !mobileExpanded &&
            idx >= (mobileInitialLimit ?? 0);

          return (
            <article
              key={project.slug}
              className={cn(
                "group flex-col overflow-hidden rounded-2xl border border-[#06162D]/12 bg-white shadow-[0_8px_30px_-20px_rgba(6,22,45,0.22)] transition-all duration-300 hover:border-[#0F6FE0]/50 hover:-translate-y-1 hover:shadow-[0_24px_54px_-24px_rgba(6,22,45,0.28)]",
                hiddenOnMobile ? "hidden md:flex" : "flex"
              )}
            >
              <ProjectCardVisual project={project} />

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#E6F7FF] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0B5CC2]">
                        {project.category}
                      </span>
                      <span
                        className={cn(
                          "rounded-md px-2.5 py-1 font-mono text-xs font-semibold",
                          project.isDemo
                            ? "border border-[#06162D]/15 bg-[#F3FBFF] text-[#06162D]/75"
                            : "bg-[#06162D] text-[#8EDBFF]"
                        )}
                      >
                        {project.isDemo ? "Concept" : "Client Project"}
                      </span>
                    </div>
                    {!project.isDemo && target.displayLabel && (
                      <span className="font-mono text-xs text-[#06162D]/65 truncate max-w-[190px]">
                        {target.displayLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl sm:text-[1.35rem] font-semibold text-[#06162D] group-hover:text-[#0B5CC2] transition-colors leading-snug">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-block py-1"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  {project.result && (
                    <p className="mt-2 inline-flex items-center rounded-md bg-[#E6F7FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#0B5CC2]">
                      {project.result}
                    </p>
                  )}

                  <p className="mt-2 text-sm leading-relaxed text-[#06162D]/78">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-3 sm:mt-6 space-y-3 sm:space-y-4">
                  <div className="hidden sm:flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <TechLogoBadge
                        key={tech}
                        name={tech}
                        tone="light"
                        className={tIdx === 3 ? "hidden sm:inline-flex" : undefined}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#06162D]/10 pt-3">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#06162D] hover:text-[#0B5CC2] transition-colors"
                    >
                      {project.isDemo ? "View Concept" : "View Case Study"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    {target.external && (
                      <a
                        href={target.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#06162D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F6FE0]"
                      >
                        {target.displayLabel === "Live preview"
                          ? "Live preview"
                          : "Live Site"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile Show More / Less Toggle */}
      {hasMobileCollapse && (
        <div className="flex justify-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            aria-expanded={mobileExpanded}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#06162D]/20 bg-[#F3FBFF] px-5 py-2.5 text-sm font-semibold text-[#06162D] transition-colors hover:bg-[#E6F7FF]"
          >
            {mobileExpanded ? (
              <>
                Show fewer projects
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show more projects ({visibleProjects.length - (mobileInitialLimit ?? 0)} more)
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
