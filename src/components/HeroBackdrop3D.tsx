"use client";

const SLIDE_ACCENTS = [
  // 1. Brand — Blueprint to Live
  {
    topGlow: "rgba(22, 139, 255, 0.16)",
    sideGlow: "rgba(0, 217, 255, 0.09)",
    gridTint: "rgba(142, 219, 255, 0.08)",
  },
  // 2. Stores — The Live Store
  {
    topGlow: "rgba(0, 217, 255, 0.14)",
    sideGlow: "rgba(20, 184, 166, 0.09)",
    gridTint: "rgba(142, 219, 255, 0.08)",
  },
  // 3. SEO — Climb the Search
  {
    topGlow: "rgba(56, 189, 248, 0.15)",
    sideGlow: "rgba(22, 139, 255, 0.08)",
    gridTint: "rgba(142, 219, 255, 0.08)",
  },
  // 4. Work — Real Work
  {
    topGlow: "rgba(15, 111, 224, 0.16)",
    sideGlow: "rgba(142, 219, 255, 0.08)",
    gridTint: "rgba(142, 219, 255, 0.07)",
  },
  // 5. Pricing — Clear Pricing
  {
    topGlow: "rgba(22, 139, 255, 0.15)",
    sideGlow: "rgba(99, 102, 241, 0.08)",
    gridTint: "rgba(142, 219, 255, 0.08)",
  },
] as const;

interface HeroBackdrop3DProps {
  activeSlideIndex?: number;
}

/**
 * Clean architectural backdrop for the hero section.
 * Uses subtle radial lighting and a masked architectural line grid —
 * no rotating 3D blobs, orbital rings, or heavy canvas loops.
 */
export function HeroBackdrop3D({ activeSlideIndex = 0 }: HeroBackdrop3DProps) {
  const accent = SLIDE_ACCENTS[activeSlideIndex % SLIDE_ACCENTS.length];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural line grid, softly faded toward edges */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundImage: `linear-gradient(to right, ${accent.gridTint} 1px, transparent 1px), linear-gradient(to bottom, ${accent.gridTint} 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 65% 40%, #000 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 65% 40%, #000 20%, transparent 100%)",
        }}
      />

      {/* Restrained directional spotlight behind the scene column */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(760px 460px at 74% 38%, ${accent.topGlow}, transparent 70%), radial-gradient(560px 380px at 18% 82%, ${accent.sideGlow}, transparent 72%)`,
        }}
      />

      {/* Subtle top hairline & bottom edge blend into deep navy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,22,45,0.28) 0%, transparent 25%, transparent 78%, rgba(6,22,45,0.88) 100%)",
        }}
      />
    </div>
  );
}
