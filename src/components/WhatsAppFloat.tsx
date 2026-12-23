"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export function WhatsAppFloat() {
  const pathname = usePathname();
  const [hiddenBySection, setHiddenBySection] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const targets: Element[] = [];
    const cta = document.getElementById("bottom-cta");
    const footer = document.querySelector("footer");
    if (cta) targets.push(cta);
    if (footer) targets.push(footer);
    if (targets.length === 0) return;

    const visibleMap = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target, entry.isIntersecting);
        }
        const anyVisible = Array.from(visibleMap.values()).some(Boolean);
        setHiddenBySection(anyVisible);
      },
      { threshold: 0.05 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Hide on /contact where WhatsApp is already shown inline in Direct Channels
  if (pathname === "/contact") return null;

  return (
    <a
      href={SITE_CONFIG.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hyvion Technologies on WhatsApp"
      aria-hidden={hiddenBySection}
      tabIndex={hiddenBySection ? -1 : 0}
      className={cn(
        "fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-[#0E7A3E] p-3 sm:px-4 sm:py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(6,22,45,0.55)] ring-1 ring-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A6432] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06162D]",
        hiddenBySection
          ? "pointer-events-none translate-y-3 opacity-0"
          : "translate-y-0 opacity-100"
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
      >
        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
