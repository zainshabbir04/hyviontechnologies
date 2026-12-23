"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { HeroBackdrop3D } from "./HeroBackdrop3D";
import {
  BlueprintToLiveScene,
  ClearPricingScene,
  ClimbSearchScene,
  LiveStoreScene,
  RealWorkScene,
} from "./HeroBannerScenes";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

interface HeroSlideCta {
  label: string;
  href: string;
  external?: boolean;
}

interface HeroBannerSlide {
  id: "brand" | "stores" | "seo" | "work" | "pricing";
  navLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  primaryCta: HeroSlideCta;
  secondaryCta: HeroSlideCta;
  accentGlow: string;
}

const SLIDE_INTERVAL_MS = 6000;
const TRANSITION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HERO_SLIDES: readonly HeroBannerSlide[] = [
  {
    id: "brand",
    navLabel: "Brand",
    eyebrow: `Hyvion Technologies — ${SITE_CONFIG.tagline}`,
    headline: "Websites & Online Stores Built to Load Fast and Sell",
    description:
      "Custom websites, online stores and technical SEO from one team in Lahore.",
    primaryCta: {
      label: "Start Your Project",
      href: "/contact#project-inquiry",
    },
    secondaryCta: {
      label: "View Our Work",
      href: "/portfolio",
    },
    accentGlow:
      "radial-gradient(ellipse 62% 50% at 85% 0%, rgba(22, 139, 255, 0.18), transparent 65%)",
  },
  {
    id: "stores",
    navLabel: "Stores",
    eyebrow: "The Live Store",
    headline: "Your Store, Open 24/7",
    description:
      "Custom e-commerce and Shopify stores with simple checkout and stock control.",
    primaryCta: {
      label: "Build My Store",
      href: "/services/ecommerce-development",
    },
    secondaryCta: {
      label: "See Pricing",
      href: "/pricing",
    },
    accentGlow:
      "radial-gradient(ellipse 62% 50% at 80% 10%, rgba(0, 217, 255, 0.16), transparent 65%)",
  },
  {
    id: "seo",
    navLabel: "SEO",
    eyebrow: "Climb the Search",
    headline: "Get Found by the People Already Searching",
    description:
      "Technical SEO, clean structure and content built for search visibility.",
    primaryCta: {
      label: "Explore SEO",
      href: "/services/seo",
    },
    secondaryCta: {
      label: "Get a Quote",
      href: "/contact#project-inquiry",
    },
    accentGlow:
      "radial-gradient(ellipse 62% 50% at 22% 5%, rgba(56, 189, 248, 0.18), transparent 65%)",
  },
  {
    id: "work",
    navLabel: "Work",
    eyebrow: "Real Work",
    headline: "Real Businesses. Real Websites. Live Now.",
    description: "See the work we have delivered for our clients.",
    primaryCta: {
      label: "View Portfolio",
      href: "/portfolio",
    },
    secondaryCta: {
      label: "Start Yours",
      href: "/contact#project-inquiry",
    },
    accentGlow:
      "radial-gradient(ellipse 62% 50% at 78% 12%, rgba(15, 111, 224, 0.2), transparent 65%)",
  },
  {
    id: "pricing",
    navLabel: "Pricing",
    eyebrow: "Clear Pricing",
    headline: "Websites From PKR 25,000",
    description:
      "Clear packages, a written scope and no hidden retainer lock-ins.",
    primaryCta: {
      label: "Compare Packages",
      href: "/pricing",
    },
    secondaryCta: {
      label: "Chat on WhatsApp",
      href: SITE_CONFIG.contact.whatsappUrl,
      external: true,
    },
    accentGlow:
      "radial-gradient(ellipse 62% 50% at 50% 0%, rgba(99, 102, 241, 0.16), transparent 65%)",
  },
];

function renderScene(
  id: HeroBannerSlide["id"],
  isActive: boolean,
  reducedMotion: boolean
) {
  switch (id) {
    case "brand":
      return (
        <BlueprintToLiveScene isActive={isActive} reducedMotion={reducedMotion} />
      );
    case "stores":
      return <LiveStoreScene isActive={isActive} reducedMotion={reducedMotion} />;
    case "seo":
      return <ClimbSearchScene isActive={isActive} reducedMotion={reducedMotion} />;
    case "work":
      return <RealWorkScene isActive={isActive} reducedMotion={reducedMotion} />;
    case "pricing":
      return (
        <ClearPricingScene isActive={isActive} reducedMotion={reducedMotion} />
      );
  }
}

export function HeroBannerSlider() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [loopTick, setLoopTick] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const autoPlayActive =
    !isPaused &&
    !isHovered &&
    !isFocused &&
    !isTabHidden &&
    !prefersReducedMotion;

  // Pause automatically when browser tab is hidden
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Seamless endless 6-second loop (5 -> 1 always moves forward with no rewind)
  useEffect(() => {
    if (!autoPlayActive) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slideCount);
      setLoopTick((t) => t + 1);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [autoPlayActive, slideCount]);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (nextIdx === activeIndex) return;
      const forward =
        (nextIdx > activeIndex && !(activeIndex === 0 && nextIdx === slideCount - 1)) ||
        (activeIndex === slideCount - 1 && nextIdx === 0);
      setDirection(forward ? 1 : -1);
      setActiveIndex(nextIdx);
      setLoopTick((t) => t + 1);
    },
    [activeIndex, slideCount]
  );

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
    setLoopTick((t) => t + 1);
  }, [slideCount]);

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % slideCount);
    setLoopTick((t) => t + 1);
  }, [slideCount]);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const HeadingTag = activeIndex === 0 ? "h1" : "h2";

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Hyvion Technologies featured banners"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#06162D] pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-16 text-white"
      style={{
        backgroundImage: `${activeSlide.accentGlow}, linear-gradient(180deg, #06162D 0%, #081C38 100%)`,
      }}
    >
      <HeroBackdrop3D activeSlideIndex={activeIndex} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Fixed-height stage per breakpoint to prevent layout shift */}
        <div className="min-h-[675px] sm:min-h-[680px] lg:min-h-[430px] flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeSlide.id}-${loopTick}`}
              role="tabpanel"
              id={`hero-panel-${activeSlide.id}`}
              aria-labelledby={`hero-tab-${activeSlide.id}`}
              className="w-full grid items-center gap-7 lg:grid-cols-12 lg:gap-10 xl:gap-12"
            >
              {/* Left Copy Column — fixed min-height on mobile so slide changes never shift vertical height */}
              <div className="lg:col-span-6 min-w-0 min-h-[364px] sm:min-h-[300px] lg:min-h-0 flex flex-col justify-center space-y-5">
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.65, delay: 0, ease: TRANSITION_EASE }}
                  className="font-mono text-xs uppercase tracking-[0.18em] text-[#8EDBFF]"
                >
                  {activeSlide.eyebrow}
                </motion.p>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{
                    duration: 0.7,
                    delay: prefersReducedMotion ? 0 : 0.07,
                    ease: TRANSITION_EASE,
                  }}
                >
                  <HeadingTag className="text-[clamp(2rem,3.1vw+0.6rem,3.45rem)] font-semibold tracking-tight text-white leading-[1.08] break-words">
                    {activeSlide.headline}
                  </HeadingTag>
                </motion.div>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.7,
                    delay: prefersReducedMotion ? 0 : 0.14,
                    ease: TRANSITION_EASE,
                  }}
                  className="max-w-xl text-base sm:text-lg leading-relaxed text-[#E6F7FF]/88"
                >
                  {activeSlide.description}
                </motion.p>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.68,
                    delay: prefersReducedMotion ? 0 : 0.2,
                    ease: TRANSITION_EASE,
                  }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
                >
                  <Link
                    href={activeSlide.primaryCta.href}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F6FE0] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#00D9FF] hover:text-[#06162D] hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    {activeSlide.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  {activeSlide.secondaryCta.external ? (
                    <a
                      href={activeSlide.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/35 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8EDBFF] hover:bg-white/5 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      {activeSlide.secondaryCta.label}
                    </a>
                  ) : (
                    <Link
                      href={activeSlide.secondaryCta.href}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/35 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8EDBFF] hover:bg-white/5 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      {activeSlide.secondaryCta.label}
                    </Link>
                  )}
                </motion.div>
              </div>

              {/* Right Scene Column — moves slightly slower for parallax depth */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: direction * 26, scale: 0.98 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, x: direction * -20, scale: 0.98 }
                }
                transition={{
                  duration: 0.78,
                  delay: prefersReducedMotion ? 0 : 0.08,
                  ease: TRANSITION_EASE,
                }}
                className="lg:col-span-6 min-w-0"
              >
                {renderScene(activeSlide.id, !isTabHidden, prefersReducedMotion)}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation Bar — clears the fixed WhatsApp button on mobile and desktop */}
        <div className="mt-8 sm:mt-10 border-t border-[#8EDBFF]/15 pt-5 pr-16 sm:pr-44 min-[1680px]:pr-0 flex items-center justify-between gap-4">
          {/* Desktop / Tablet: 5 short labels with 6s filling progress line */}
          <div
            role="tablist"
            aria-label="Choose hero banner slide"
            className="hidden sm:flex items-center gap-2.5"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  id={`hero-tab-${slide.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`hero-panel-${slide.id}`}
                  onClick={() => goToSlide(idx)}
                  className={cn(
                    "relative overflow-hidden rounded-lg border px-4 py-2 text-xs font-semibold tracking-wide transition-colors",
                    isActive
                      ? "border-[#00D9FF]/50 bg-[#0B2242]/95 text-white"
                      : "border-[#8EDBFF]/15 bg-[#06162D]/55 text-[#8EDBFF]/80 hover:border-[#8EDBFF]/35 hover:text-white"
                  )}
                >
                  <span>{slide.navLabel}</span>

                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8EDBFF]/20"
                    >
                      {autoPlayActive ? (
                        <motion.span
                          key={`${slide.id}-progress-${loopTick}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: SLIDE_INTERVAL_MS / 1000,
                            ease: "linear",
                          }}
                          className="block h-full w-full origin-left bg-[#00D9FF]"
                        />
                      ) : (
                        <span className="block h-full w-full bg-[#00D9FF]" />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile: Compact dots */}
          <div
            role="tablist"
            aria-label="Choose hero banner slide"
            className="flex sm:hidden items-center gap-2"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}: ${slide.navLabel}`}
                  onClick={() => goToSlide(idx)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    isActive
                      ? "w-7 bg-[#00D9FF]"
                      : "w-2.5 bg-[#8EDBFF]/35 hover:bg-[#8EDBFF]/65"
                  )}
                />
              );
            })}
          </div>

          {/* Prev / Next / Pause-Play Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline font-mono text-xs text-[#8EDBFF]/75 mr-1">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(slideCount).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={
                isPaused
                  ? "Resume banner autoplay"
                  : "Pause banner autoplay"
              }
              aria-pressed={isPaused}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EDBFF]/25 bg-[#0B2242]/80 text-[#8EDBFF] transition-colors hover:border-[#00D9FF] hover:text-white"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous hero banner"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EDBFF]/25 bg-[#0B2242]/80 text-white transition-colors hover:border-[#00D9FF] hover:bg-[#0F6FE0]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next hero banner"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EDBFF]/25 bg-[#0B2242]/80 text-white transition-colors hover:border-[#00D9FF] hover:bg-[#0F6FE0]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
