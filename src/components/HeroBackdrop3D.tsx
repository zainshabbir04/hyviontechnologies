"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export const HERO_BANNER_BACKGROUNDS = [
  { src: "/hero/banner-01.webp", position: "object-[65%_center] sm:object-center" },
  { src: "/hero/banner-02.webp", position: "object-center" },
  { src: "/hero/banner-03.webp", position: "object-center" },
  { src: "/hero/banner-04.webp", position: "object-[60%_center] sm:object-center" },
  { src: "/hero/banner-05.webp", position: "object-[60%_center] sm:object-center" },
  { src: "/hero/banner-06.webp", position: "object-center" },
  { src: "/hero/banner-07.webp", position: "object-center" },
  { src: "/hero/banner-08.webp", position: "object-center" },
] as const;

interface HeroBackdrop3DProps {
  /** Cycles through all 8 enhanced background banner images seamlessly */
  activeSlideIndex?: number;
}

/**
 * Full-bleed enhanced hero background cycling through all 8 Hyvion banner images.
 * Uses responsive focal framing + an asymmetric dark-navy readability scrim so
 * the artwork stays vivid and clearly visible on all screen sizes while keeping
 * left-column hero text WCAG AA+ crisp.
 */
export function HeroBackdrop3D({ activeSlideIndex = 0 }: HeroBackdrop3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeIndex =
    ((activeSlideIndex % HERO_BANNER_BACKGROUNDS.length) +
      HERO_BANNER_BACKGROUNDS.length) %
    HERO_BANNER_BACKGROUNDS.length;
  const active = HERO_BANNER_BACKGROUNDS[safeIndex];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#06162D]"
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={active.src}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{
            opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 6, ease: "easeOut" },
          }}
          className="absolute inset-0"
        >
          <Image
            src={active.src}
            alt=""
            fill
            priority={safeIndex === 0}
            loading={safeIndex === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className={`object-cover ${active.position} opacity-85 brightness-105 contrast-105`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Desktop asymmetric scrim: crisp dark backdrop behind left text, vivid open artwork on the right */}
      <div
        className="hidden lg:block absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(6,22,45,0.82) 0%, rgba(6,22,45,0.62) 42%, rgba(6,22,45,0.22) 76%, rgba(6,22,45,0.34) 100%)",
        }}
      />

      {/* Mobile / Tablet balanced scrim: readable headline & controls while keeping banner art visible */}
      <div
        className="lg:hidden absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,22,45,0.72) 0%, rgba(6,22,45,0.52) 45%, rgba(6,22,45,0.42) 75%, rgba(6,22,45,0.84) 100%)",
        }}
      />

      {/* Subtle top navbar & bottom edge blend into deep navy #06162D */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,22,45,0.48) 0%, transparent 18%, transparent 82%, rgba(6,22,45,0.88) 100%)",
        }}
      />
    </div>
  );
}
