"use client";

import { useState, type KeyboardEvent } from "react";
import { HelpCircle } from "lucide-react";
import type { FAQItem } from "@/data/faq";
import { cn } from "@/lib/utils";

/**
 * Renders all FAQ answers in the initial server-rendered HTML and toggles
 * visibility smoothly with CSS grid rows so every answer is indexable before click.
 */
export function FaqAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % faqs.length;
      document.getElementById(`faq-trigger-${next}`)?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + faqs.length) % faqs.length;
      document.getElementById(`faq-trigger-${prev}`)?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      document.getElementById("faq-trigger-0")?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      document.getElementById(`faq-trigger-${faqs.length - 1}`)?.focus();
    }
  };

  return (
    <div className="space-y-2 sm:space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;

        return (
          <div
            key={faq.question}
            className={cn(
              "rounded-xl border border-[#06162D]/12 transition-colors overflow-hidden",
              isOpen
                ? "bg-white border-[#168BFF]/35"
                : "bg-[#F3FBFF]/65 hover:border-[#168BFF]/25"
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3 sm:p-6 text-left font-display text-sm sm:text-lg font-semibold text-[#06162D]"
              >
                <span className="flex items-center gap-3">
                  <HelpCircle
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#0B5CC2]"
                  />
                  <span>{faq.question}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "text-xl text-[#0B5CC2] transition-transform duration-200 shrink-0",
                    isOpen && "rotate-45"
                  )}
                >
                  +
                </span>
              </button>
            </h3>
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
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 pl-11 sm:pl-14 text-sm sm:text-base leading-relaxed text-[#06162D]/78">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
