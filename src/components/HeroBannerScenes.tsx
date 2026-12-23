"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Search, ShoppingBag } from "lucide-react";
import { WEBSITE_PACKAGES } from "@/data/pricing";
import { cn } from "@/lib/utils";

export interface HeroSceneProps {
  isActive: boolean;
  reducedMotion: boolean;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* -------------------------------------------------------------------------- */
/* BANNER 1: "BLUEPRINT TO LIVE"                                              */
/* Thin cyan blueprint lines draw a browser wireframe, then blocks fill in.   */
/* -------------------------------------------------------------------------- */
export function BlueprintToLiveScene({ isActive, reducedMotion }: HeroSceneProps) {
  const [filled, setFilled] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setFilled(true);
      return;
    }
    if (!isActive) {
      setFilled(false);
      return;
    }
    setFilled(false);
    const fillTimer = setTimeout(() => setFilled(true), 1450);
    return () => clearTimeout(fillTimer);
  }, [isActive, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[560px] h-[296px] sm:h-[340px] lg:h-[370px] rounded-2xl border border-[#8EDBFF]/25 bg-[#081C38]/95 shadow-[0_28px_70px_-24px_rgba(0,217,255,0.22)] overflow-hidden p-3 sm:p-5 flex flex-col justify-between"
    >
      {/* Subtle blueprint measurement grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,217,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,217,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Browser Chrome */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#8EDBFF]/15 pb-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#8EDBFF]/35" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#168BFF]/55" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D9FF]/80" />
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px]">
          <span className="text-[#8EDBFF]/80">hyviontechnologies.com</span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500",
              filled
                ? "bg-[#00D9FF]/20 text-[#00D9FF] border border-[#00D9FF]/40"
                : "bg-[#168BFF]/15 text-[#8EDBFF] border border-[#8EDBFF]/25"
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                filled ? "bg-[#00D9FF]" : "bg-[#8EDBFF]"
              )}
            />
            {filled ? "LIVE" : "BLUEPRINT"}
          </span>
        </div>
      </div>

      {/* Layered SVG Wireframe + Morphing Finished Website */}
      <div className="relative z-10 flex-1 min-h-0 mt-2 sm:mt-3">
        {/* Layer A: Cyan Blueprint SVG strokes drawing the wireframe */}
        <svg
          viewBox="0 0 480 260"
          fill="none"
          aria-hidden="true"
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-700",
            filled ? "opacity-20" : "opacity-100"
          )}
        >
          {/* Top nav wireframe */}
          <motion.rect
            x="6"
            y="6"
            width="468"
            height="34"
            rx="8"
            stroke="#00D9FF"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
            animate={isActive ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
            transition={{ duration: 0.7, ease: EASE_SMOOTH }}
          />
          {/* Left hero copy wireframe */}
          <motion.rect
            x="6"
            y="54"
            width="255"
            height="112"
            rx="10"
            stroke="#00D9FF"
            strokeWidth="1.25"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={isActive ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_SMOOTH }}
          />
          {/* Right preview card wireframe */}
          <motion.rect
            x="275"
            y="54"
            width="199"
            height="112"
            rx="10"
            stroke="#8EDBFF"
            strokeWidth="1.25"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={isActive ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE_SMOOTH }}
          />
          {/* 3 bottom feature cards */}
          {[6, 166, 326].map((x, idx) => (
            <motion.rect
              key={x}
              x={x}
              y="180"
              width="148"
              height="74"
              rx="10"
              stroke="#168BFF"
              strokeWidth="1.25"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={isActive ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.75, delay: 0.35 + idx * 0.1, ease: EASE_SMOOTH }}
            />
          ))}
        </svg>

        {/* Layer B: Finished Website Blocks Filling In */}
        <div className="relative flex h-full flex-col justify-between gap-1.5 sm:gap-2.5 p-0.5 sm:p-1">
          {/* Mini Navbar */}
          <motion.div
            initial={false}
            animate={{ opacity: filled ? 1 : 0.12, y: filled ? 0 : 4 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            className="flex items-center justify-between rounded-lg border border-[#8EDBFF]/20 bg-[#0B2242]/90 px-2.5 sm:px-3 py-1.5 sm:py-2"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-gradient-to-br from-[#168BFF] to-[#00D9FF]" />
              <span className="font-display text-[11px] font-semibold text-white">
                Hyvion Build
              </span>
            </span>
            <span className="hidden sm:flex items-center gap-3 text-[10px] text-[#8EDBFF]/80">
              <span>Services</span>
              <span>Work</span>
              <span>Pricing</span>
            </span>
            <span className="rounded bg-[#0F6FE0] px-2 py-0.5 text-[9px] font-semibold text-white">
              Get Quote
            </span>
          </motion.div>

          {/* Mini Hero Split */}
          <div className="grid grid-cols-12 gap-2 sm:gap-2.5 flex-1 min-h-0">
            <motion.div
              initial={false}
              animate={{ opacity: filled ? 1 : 0.08, scale: filled ? 1 : 0.98 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_SMOOTH }}
              className="col-span-7 rounded-xl border border-[#8EDBFF]/20 bg-gradient-to-br from-[#0B2242] to-[#06162D] p-2 sm:p-3 flex flex-col justify-between"
            >
              <div className="space-y-1 sm:space-y-1.5">
                <span className="inline-block rounded bg-[#00D9FF]/15 px-1.5 py-0.5 font-mono text-[8px] sm:text-[9px] text-[#00D9FF]">
                  CUSTOM NEXT.JS
                </span>
                <p className="font-display text-[11px] sm:text-sm font-semibold text-white leading-snug">
                  Fast, Clean &amp; Ready to Convert
                </p>
                <div className="h-1.5 w-4/5 rounded-full bg-[#8EDBFF]/35" />
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 pt-1.5 sm:pt-2">
                <span className="rounded-md bg-[#0F6FE0] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[9px] font-semibold text-white">
                  Start Project
                </span>
                <span className="rounded-md border border-[#8EDBFF]/30 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[8px] sm:text-[9px] text-[#8EDBFF]">
                  Portfolio
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={false}
              animate={{ opacity: filled ? 1 : 0.08, scale: filled ? 1 : 0.98 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_SMOOTH }}
              className="col-span-5 rounded-xl border border-[#00D9FF]/30 bg-gradient-to-br from-[#168BFF]/25 via-[#0B2242] to-[#06162D] p-2 sm:p-3 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-[#8EDBFF]">STATUS</span>
                <span className="h-2 w-2 rounded-full bg-[#00D9FF]" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded-full bg-[#00D9FF]/35 overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-[#00D9FF]" />
                </div>
                <div className="h-2 w-3/4 rounded-full bg-[#168BFF]/35 overflow-hidden">
                  <div className="h-full w-5/6 rounded-full bg-[#8EDBFF]" />
                </div>
              </div>
              <p className="font-mono text-[9px] text-[#E6F7FF]/85">
                Mobile-First · SEO
              </p>
            </motion.div>
          </div>

          {/* 3 Mini Feature Cards */}
          <div className="grid grid-cols-3 gap-2">
            {["Custom UI", "Fast Load", "Clean SEO"].map((label, idx) => (
              <motion.div
                key={label}
                initial={false}
                animate={{ opacity: filled ? 1 : 0.08, y: filled ? 0 : 8 }}
                transition={{
                  duration: 0.55,
                  delay: 0.22 + idx * 0.08,
                  ease: EASE_SMOOTH,
                }}
                className="rounded-lg border border-[#8EDBFF]/18 bg-[#0B2242]/80 px-2.5 py-2 flex items-center gap-1.5"
              >
                <Check className="h-3 w-3 shrink-0 text-[#00D9FF]" />
                <span className="text-[10px] font-medium text-white truncate">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BANNER 2: "THE LIVE STORE"                                                 */
/* Phone storefront: product slides to cart, count increments, order confirms */
/* -------------------------------------------------------------------------- */
export function LiveStoreScene({ isActive, reducedMotion }: HeroSceneProps) {
  // Phases: 0 = browse, 1 = sliding into cart, 2 = cart updated, 3 = order confirmed
  const [phase, setPhase] = useState(reducedMotion ? 3 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setPhase(3);
      return;
    }
    if (!isActive) {
      setPhase(0);
      return;
    }
    setPhase(0);
    const t1 = setTimeout(() => setPhase(1), 700);
    const t2 = setTimeout(() => setPhase(2), 1650);
    const t3 = setTimeout(() => setPhase(3), 2450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isActive, reducedMotion]);

  const cartCount = phase >= 2 ? 1 : 0;

  return (
    <div className="relative mx-auto w-full max-w-[560px] h-[296px] sm:h-[340px] lg:h-[370px] rounded-2xl border border-[#8EDBFF]/25 bg-[#081C38]/95 shadow-[0_28px_70px_-24px_rgba(0,217,255,0.22)] overflow-hidden p-4 sm:p-5 flex items-center justify-center">
      {/* Subtle Storefront Phone Frame */}
      <div className="relative w-full max-w-[270px] sm:max-w-[295px] h-full rounded-[24px] border border-[#8EDBFF]/30 bg-[#06162D] p-3.5 shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Phone Top Bar */}
        <div className="flex items-center justify-between border-b border-[#8EDBFF]/15 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#00D9FF]" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-white">
              24/7 Storefront
            </span>
          </div>
          <motion.div
            animate={
              !reducedMotion && phase === 2
                ? { scale: [1, 1.24, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00D9FF]/35 bg-[#0B2242] px-2.5 py-1 text-[10px] font-semibold text-white"
          >
            <ShoppingBag className="h-3 w-3 text-[#00D9FF]" />
            <span aria-label={`Cart items: ${cartCount}`}>{cartCount}</span>
          </motion.div>
        </div>

        {/* Product Card Area */}
        <div className="relative flex-1 flex flex-col justify-center gap-2.5 py-2">
          <div className="rounded-xl border border-[#8EDBFF]/20 bg-[#0B2242]/90 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="h-11 w-11 rounded-lg bg-gradient-to-br from-[#168BFF]/40 via-[#00D9FF]/25 to-[#06162D] border border-[#8EDBFF]/25 flex items-center justify-center shrink-0">
                <ShoppingBag className="h-5 w-5 text-[#8EDBFF]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-white truncate">
                  Signature Pret Suit
                </p>
                <p className="text-[10px] text-[#8EDBFF]/75">
                  Size M &middot; In Stock
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#00D9FF] shrink-0">
                PKR 7,490
              </span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-[#8EDBFF]/75">
                COD &middot; Card &middot; Bank
              </span>
              <span
                className={cn(
                  "rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors duration-300",
                  phase >= 2
                    ? "bg-[#00D9FF] text-[#06162D]"
                    : "bg-[#0F6FE0] text-white"
                )}
              >
                {phase >= 2 ? "Added ✓" : "Add to Cart"}
              </span>
            </div>
          </div>

          {/* Sliding flying item chip toward top-right cart */}
          {!reducedMotion && phase === 1 && (
            <motion.div
              aria-hidden="true"
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x: 96, y: -92, scale: 0.45, opacity: 0 }}
              transition={{ duration: 0.75, ease: EASE_SMOOTH }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D9FF] px-3 py-1 text-[10px] font-semibold text-[#06162D] shadow-lg"
            >
              +1 Item
            </motion.div>
          )}

          {/* Order Confirmed Toast Card */}
          <motion.div
            initial={false}
            animate={{
              opacity: phase >= 3 ? 1 : 0,
              y: phase >= 3 ? 0 : 18,
              scale: phase >= 3 ? 1 : 0.96,
            }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            className="rounded-xl border border-[#00D9FF]/45 bg-gradient-to-r from-[#0B2242] to-[#0E2F5A] p-3 flex items-center gap-2.5 shadow-lg"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00D9FF] text-[#06162D]">
              <Check className="h-4 w-4 stroke-[2.5]" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white">Order confirmed</p>
              <p className="text-[10px] text-[#8EDBFF]/85 truncate">
                Stock updated &middot; WhatsApp receipt sent
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Store Footer */}
        <div className="flex items-center justify-between border-t border-[#8EDBFF]/12 pt-2 font-mono text-[9px] text-[#8EDBFF]/70">
          <span>PER-SIZE STOCK</span>
          <span className="text-[#00D9FF]">CHECKOUT READY</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BANNER 3: "CLIMB THE SEARCH"                                               */
/* Generic search box types "best shop near me"; result card climbs list.     */
/* -------------------------------------------------------------------------- */
const SEARCH_QUERY = "best shop near me";

export function ClimbSearchScene({ isActive, reducedMotion }: HeroSceneProps) {
  const [typedLen, setTypedLen] = useState(
    reducedMotion ? SEARCH_QUERY.length : 0
  );
  const [climbed, setClimbed] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setTypedLen(SEARCH_QUERY.length);
      setClimbed(true);
      return;
    }
    if (!isActive) {
      setTypedLen(0);
      setClimbed(false);
      return;
    }

    setTypedLen(0);
    setClimbed(false);
    let idx = 0;
    const typeInterval = setInterval(() => {
      idx += 1;
      setTypedLen(idx);
      if (idx >= SEARCH_QUERY.length) {
        clearInterval(typeInterval);
      }
    }, 80);

    const climbTimer = setTimeout(() => setClimbed(true), 1850);

    return () => {
      clearInterval(typeInterval);
      clearTimeout(climbTimer);
    };
  }, [isActive, reducedMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[560px] h-[296px] sm:h-[340px] lg:h-[370px] rounded-2xl border border-[#8EDBFF]/25 bg-[#081C38]/95 shadow-[0_28px_70px_-24px_rgba(0,217,255,0.22)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between">
      {/* Top Bar with mandatory "Illustration" label */}
      <div className="flex items-center justify-between gap-2 border-b border-[#8EDBFF]/15 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8EDBFF]/80">
          Search Visibility Flow
        </span>
        <span className="rounded-md border border-[#8EDBFF]/25 bg-[#0B2242] px-2 py-0.5 font-mono text-[10px] text-[#8EDBFF]">
          Illustration
        </span>
      </div>

      {/* Generic Search Bar (no Google logo) */}
      <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#8EDBFF]/30 bg-[#06162D] px-3.5 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
        <span className="font-mono text-xs sm:text-sm text-white">
          {SEARCH_QUERY.slice(0, typedLen)}
          {!reducedMotion && isActive && typedLen < SEARCH_QUERY.length && (
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-3.5 w-[2px] align-middle bg-[#00D9FF] animate-pulse"
            />
          )}
        </span>
      </div>

      {/* Animated Search Results List — highlighted card smoothly rises */}
      <div className="relative mt-3 flex-1 overflow-hidden">
        {/* Static background competitor row 1 */}
        <motion.div
          initial={false}
          animate={{ y: climbed ? 62 : 0 }}
          transition={{ duration: 0.75, ease: EASE_SMOOTH }}
          className="absolute inset-x-0 top-0 rounded-xl border border-[#8EDBFF]/12 bg-[#0B2242]/55 px-3.5 py-2.5 flex items-center justify-between gap-3"
        >
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="h-2 w-2/5 rounded-full bg-[#8EDBFF]/30" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] text-[#8EDBFF]/45 shrink-0">
            Result
          </span>
        </motion.div>

        {/* Static background competitor row 2 */}
        <motion.div
          initial={false}
          animate={{ y: climbed ? 124 : 62 }}
          transition={{ duration: 0.75, ease: EASE_SMOOTH }}
          className="absolute inset-x-0 top-0 rounded-xl border border-[#8EDBFF]/12 bg-[#0B2242]/45 px-3.5 py-2.5 flex items-center justify-between gap-3"
        >
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="h-2 w-1/3 rounded-full bg-[#8EDBFF]/25" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] text-[#8EDBFF]/45 shrink-0">
            Result
          </span>
        </motion.div>

        {/* Highlighted Client Site Result Card — moves up cleanly */}
        <motion.div
          initial={false}
          animate={{
            y: climbed ? 0 : 124,
            scale: climbed ? 1 : 0.98,
          }}
          transition={{ duration: 0.75, ease: EASE_SMOOTH }}
          className="absolute inset-x-0 top-0 z-10 rounded-xl border border-[#00D9FF]/55 bg-gradient-to-r from-[#0B2242] to-[#0F2D57] px-3.5 py-2.5 shadow-[0_12px_30px_-10px_rgba(0,217,255,0.35)]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-semibold text-white truncate">
              Your Business Website
            </p>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#00D9FF]/20 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#00D9FF] shrink-0">
              <Check className="h-2.5 w-2.5" />
              Structured SEO
            </span>
          </div>
          <p className="mt-1 text-[10px] sm:text-[11px] text-[#8EDBFF]/85 truncate">
            Fast mobile pages &middot; Clean headings &middot; Schema metadata
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BANNER 4: "REAL WORK"                                                      */
/* Layered browser cards using the 4 pre-optimised client screenshots.        */
/* -------------------------------------------------------------------------- */
const CLIENT_CARDS = [
  {
    slug: "rang-e-rosh-ecommerce",
    title: "Rang e Rosh",
    domain: "rangerosh.com",
    image: "/portfolio/rang-e-rosh-home.webp",
    alt: "Rang e Rosh custom e-commerce storefront screenshot",
  },
  {
    slug: "asghar-engineering-works",
    title: "Asghar Engineering Works",
    domain: "asgharengineeringworks.com",
    image: "/portfolio/asghar-engineering-works-home.webp",
    alt: "Asghar Engineering Works corporate website screenshot",
  },
  {
    slug: "earthlink-broadband",
    title: "Earthlink Broadband",
    domain: "Live preview",
    image: "/portfolio/earthlink-broadband-home.webp",
    alt: "Earthlink Broadband enterprise telecom website screenshot",
  },
  {
    slug: "zcom-networks",
    title: "Z COM Networks",
    domain: "zcomnetworks.com.pk",
    image: "/portfolio/zcom-networks-home.webp",
    alt: "Z COM Networks fiber ISP website screenshot",
  },
] as const;

export function RealWorkScene({ isActive, reducedMotion }: HeroSceneProps) {
  const [frontIndex, setFrontIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || !isActive) return;
    const timer = setInterval(() => {
      setFrontIndex((prev) => (prev + 1) % CLIENT_CARDS.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [isActive, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[560px] h-[296px] sm:h-[340px] lg:h-[370px] flex items-center justify-center"
    >
      {CLIENT_CARDS.map((card, idx) => {
        const offset = (idx - frontIndex + CLIENT_CARDS.length) % CLIENT_CARDS.length;
        const isFront = offset === 0;
        const yOffset = offset * 12;
        const scale = 1 - offset * 0.045;
        const opacity = offset === 0 ? 1 : offset === 1 ? 0.72 : offset === 2 ? 0.42 : 0.2;
        const zIndex = CLIENT_CARDS.length - offset;

        return (
          <motion.div
            key={card.slug}
            initial={false}
            animate={{
              y: -yOffset + 16,
              scale,
              opacity,
            }}
            transition={{ duration: 0.65, ease: EASE_SMOOTH }}
            style={{ zIndex }}
            className="absolute inset-x-0 top-3 bottom-3 overflow-hidden rounded-2xl border border-[#8EDBFF]/25 bg-[#081C38] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.75)] flex flex-col"
            aria-hidden={!isFront}
          >
            {/* Browser bar */}
            <div className="flex items-center justify-between gap-2 border-b border-[#8EDBFF]/15 px-3.5 py-2 text-[11px]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
              <span className="font-mono text-[10px] text-[#00D9FF] truncate">
                {card.domain}
              </span>
            </div>

            {/* Screenshot */}
            <div className="relative flex-1 bg-[#06162D]">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#06162D]/90 to-transparent"
              />
              <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#06162D]/85 border border-[#8EDBFF]/20 px-2.5 py-1 text-xs font-semibold text-white truncate">
                  {card.title}
                </span>
                {isFront && (
                  <Link
                    href={`/portfolio/${card.slug}`}
                    className="inline-flex items-center gap-1 rounded-md bg-[#0F6FE0] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#00D9FF] hover:text-[#06162D] transition-colors shrink-0"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BANNER 5: "CLEAR PRICING"                                                  */
/* Three glass price cards fan out from live WEBSITE_PACKAGES pricing data.   */
/* -------------------------------------------------------------------------- */
export function ClearPricingScene({ isActive, reducedMotion }: HeroSceneProps) {
  const [fanned, setFanned] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setFanned(true);
      return;
    }
    if (!isActive) {
      setFanned(false);
      return;
    }
    setFanned(false);
    const t = setTimeout(() => setFanned(true), 220);
    return () => clearTimeout(t);
  }, [isActive, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[560px] h-[296px] sm:h-[340px] lg:h-[370px] rounded-2xl border border-[#8EDBFF]/25 bg-[#081C38]/95 shadow-[0_28px_70px_-24px_rgba(0,217,255,0.22)] overflow-hidden p-3 sm:p-5 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#8EDBFF]/15 pb-2">
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#8EDBFF]/80">
          Transparent Packages (PKR &amp; USD)
        </span>
        <span className="font-mono text-[9px] sm:text-[10px] text-[#00D9FF]">
          50% Advance &middot; 50% Launch
        </span>
      </div>

      {/* 3 Fanning Glass Price Cards */}
      <div className="relative flex-1 min-h-0 grid grid-cols-3 items-center gap-1.5 sm:gap-3 py-2 sm:py-3">
        {WEBSITE_PACKAGES.map((pkg, idx) => {
          const isMiddle = idx === 1;
          const xStart = idx === 0 ? 32 : idx === 2 ? -32 : 0;
          const rotateEnd = idx === 0 ? -2 : idx === 2 ? 2 : 0;

          return (
            <motion.div
              key={pkg.id}
              initial={false}
              animate={{
                x: fanned ? 0 : xStart,
                y: fanned ? (isMiddle ? -4 : 3) : 12,
                rotate: fanned ? rotateEnd : 0,
                opacity: fanned ? 1 : 0.35,
              }}
              transition={{
                duration: 0.72,
                delay: idx * 0.08,
                ease: EASE_SMOOTH,
              }}
              className={cn(
                "rounded-xl border p-2 sm:p-3.5 backdrop-blur-md flex flex-col justify-between h-full",
                isMiddle
                  ? "border-[#00D9FF]/60 bg-gradient-to-b from-[#0F2D57] to-[#06162D] shadow-[0_14px_34px_-12px_rgba(0,217,255,0.35)] z-10"
                  : "border-[#8EDBFF]/20 bg-[#0B2242]/80"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <p className="font-display text-[11px] sm:text-sm font-semibold text-white">
                    {pkg.name}
                  </p>
                  {isMiddle && (
                    <span className="inline-block rounded-full bg-[#00D9FF] px-1.5 py-0.5 font-mono text-[7px] sm:text-[8px] font-bold uppercase text-[#06162D]">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[8.5px] sm:text-[10px] leading-tight text-[#8EDBFF]/80">
                  {pkg.subtitle}
                </p>
              </div>

              <div className="my-1.5 sm:my-2 border-y border-[#8EDBFF]/15 py-1.5 sm:py-2">
                <p className="font-display text-[10px] sm:text-xs font-semibold text-white leading-snug">
                  {pkg.price.pkr}
                </p>
                <p className="mt-0.5 font-mono text-[8.5px] sm:text-[10px] text-[#00D9FF]">
                  {pkg.price.usd}
                </p>
              </div>

              <p className="font-mono text-[8.5px] sm:text-[9px] text-[#8EDBFF]/80">
                {pkg.timeline}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Required small note */}
      <p className="shrink-0 pt-1 text-center font-mono text-[9.5px] sm:text-[10px] text-[#8EDBFF]/85">
        Final quote depends on scope
      </p>
    </div>
  );
}
