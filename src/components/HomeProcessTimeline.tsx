"use client";

import { useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { PROCESS_STEPS } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Renders all 6 process step descriptions, activities, and deliverables in the
 * initial server-rendered HTML, collapsing inactive stages via CSS / hidden state
 * so every step is present in the raw HTML before any click.
 */
export function HomeProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % PROCESS_STEPS.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = PROCESS_STEPS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      const nextStep = PROCESS_STEPS[nextIdx];
      document.getElementById(`process-tab-${nextStep.number}`)?.focus();
    }
  };

  return (
    <div className="space-y-6">
      {/* Mobile Accordion (< md) — all 6 panels present in SSR HTML */}
      <div className="space-y-2.5 md:hidden">
        {PROCESS_STEPS.map((step, idx) => {
          const isOpen = idx === activeIndex;
          const panelId = `process-mobile-panel-${step.number}`;
          const triggerId = `process-mobile-trigger-${step.number}`;
          return (
            <div
              key={step.number}
              className={cn(
                "rounded-xl border transition-colors overflow-hidden",
                isOpen
                  ? "border-[#00D9FF]/45 bg-[#0B2242]"
                  : "border-[#8EDBFF]/15 bg-[#081C38]"
              )}
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActiveIndex(idx)}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#00D9FF]">
                    {step.number}
                  </span>
                  <span className="font-display text-base font-semibold text-white">
                    {step.title}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 text-[#8EDBFF] transition-transform",
                    isOpen && "rotate-180 text-[#00D9FF]"
                  )}
                />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                  isOpen
                    ? "grid-rows-[1fr] opacity-100 visible"
                    : "grid-rows-[0fr] opacity-0 invisible"
                )}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-[#8EDBFF]/12 px-4 py-4 space-y-3">
                    <p className="text-sm leading-relaxed text-[#8EDBFF]/90">
                      {step.description}
                    </p>
                    <div className="rounded-lg border border-[#8EDBFF]/15 bg-[#06162D]/70 p-3">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8EDBFF]/75">
                        Deliverable
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white">
                        <Check
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#00D9FF]"
                        />
                        <span>{step.deliverable}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop / Tablet Interactive Tabs (md+) — all 6 panels present in SSR HTML */}
      <div className="hidden md:block space-y-6">
        <div
          role="tablist"
          aria-label="Hyvion six-step delivery process"
          className="grid grid-cols-3 lg:grid-cols-6 border border-[#8EDBFF]/15 rounded-xl overflow-hidden divide-x divide-[#8EDBFF]/15 bg-[#081C38]"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.number}
                id={`process-tab-${step.number}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`process-panel-${step.number}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={cn(
                  "relative flex flex-col items-start text-left p-4 lg:p-5 transition-colors",
                  isActive ? "bg-[#168BFF]/20" : "hover:bg-white/[0.04]"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs font-semibold transition-colors",
                    isActive ? "text-[#00D9FF]" : "text-[#8EDBFF]/65"
                  )}
                >
                  {step.number}
                </span>
                <span
                  className={cn(
                    "mt-2 font-display text-base font-semibold transition-colors",
                    isActive ? "text-white" : "text-[#8EDBFF]/85"
                  )}
                >
                  {step.title}
                </span>
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "process-active-underline"
                    }
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00D9FF]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* All 6 Stage Panels rendered in SSR HTML; inactive panels hidden */}
        <div>
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={step.number}
                id={`process-panel-${step.number}`}
                role="tabpanel"
                aria-labelledby={`process-tab-${step.number}`}
                hidden={!isActive}
                tabIndex={0}
                className={cn(
                  "grid gap-8 rounded-xl border border-[#8EDBFF]/18 bg-[#081C38] p-6 sm:p-8 lg:grid-cols-12 lg:items-start transition-opacity duration-200 motion-reduce:transition-none",
                  !isActive && "hidden"
                )}
              >
                <div className="lg:col-span-7 space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
                    Phase {step.number} Focus
                  </p>
                  <p className="text-base leading-relaxed text-white/95">
                    {step.description}
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-1 pt-1 text-sm text-[#8EDBFF]/85">
                    {step.activities.map((activity) => (
                      <li key={activity} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-5 lg:border-l lg:border-[#8EDBFF]/15 lg:pl-8 flex flex-col justify-center h-full">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8EDBFF]/75">
                    Key Deliverable
                  </p>
                  <p className="mt-2.5 flex items-start gap-2.5 font-display text-lg font-semibold text-white">
                    <Check
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 shrink-0 text-[#00D9FF]"
                    />
                    <span>{step.deliverable}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
