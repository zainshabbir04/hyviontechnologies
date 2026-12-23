import { TechBrandIcon } from "./BrandIcons";

const STACK_LOGOS = [
  "Next.js",
  "React",
  "TypeScript",
  "Shopify",
  "WordPress",
  "Tailwind CSS",
  "Node.js",
  "Google Analytics",
  "Stripe",
  "Meta Ads",
] as const;

export function TechStackStrip() {
  return (
    <section
      aria-label="Platforms and tools we work with"
      className="bg-white border-b border-[#06162D]/10 py-5 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#06162D]/65 shrink-0">
            Tools &amp; Platforms
          </p>

          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3 lg:flex lg:flex-wrap lg:items-center lg:gap-x-5 lg:gap-y-3">
            {STACK_LOGOS.map((tool) => (
              <li
                key={tool}
                className="inline-flex items-center gap-2 rounded-lg border border-[#06162D]/10 bg-[#F8FCFF] px-3 py-2 text-[#06162D]"
              >
                <TechBrandIcon name={tool} className="h-4 w-4" />
                <span className="font-display text-xs sm:text-sm font-semibold whitespace-nowrap">
                  {tool}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
