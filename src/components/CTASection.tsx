import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

interface CTASectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  headline = "Tell Us What You Need. Get a Written Scope and Price.",
  description = "Share your goals and we will reply with a clear scope, timeline, and fixed quote—or compare our starting packages first.",
  primaryLabel = "Start Your Project",
  primaryHref = "/contact#project-inquiry",
  secondaryLabel = "Compare Packages",
  secondaryHref = "/pricing",
}: CTASectionProps) {
  return (
    <section
      id="bottom-cta"
      className="relative bg-[#06162D] py-10 sm:py-20 border-t border-[#8EDBFF]/15 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end border-t border-[#8EDBFF]/20 pt-8 sm:pt-10">
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#8EDBFF]/85">
                Start a conversation
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.15]">
                {headline}
              </h2>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#8EDBFF]/85">
                {description}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
              <Link
                href={primaryHref}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F6FE0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#8EDBFF]/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#8EDBFF] hover:bg-white/5"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
