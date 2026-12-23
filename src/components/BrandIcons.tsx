import {
  BarChart3,
  Code2,
  CreditCard,
  Database,
  Globe,
  Layers,
  Megaphone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Crisp brand icons for social profiles (LinkedIn, GitHub, Facebook, WhatsApp).
 */
export function SocialIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const key = name.toLowerCase();

  if (key.includes("linkedin")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-current", className)}>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }

  if (key.includes("github")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-current", className)}>
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  if (key.includes("facebook")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-current", className)}>
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
      </svg>
    );
  }

  if (key.includes("instagram")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-current", className)}>
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    );
  }

  if (key.includes("whatsapp")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-current", className)}>
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    );
  }

  return <Globe className={className} aria-hidden="true" />;
}

/**
 * Recognizable brand logos and icons for platforms, frameworks, and tools.
 */
export function TechBrandIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const key = name.toLowerCase();

  if (key.includes("next")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-current shrink-0", className)}>
        <path d="M12 2a10 10 0 1 0 7.77 16.29L9.82 6.8H8.2v10.4h1.45V9.25l8.83 10.17A10 10 0 0 0 12 2Zm3.95 4.8h-1.45v6.42l1.45 1.68V6.8Z" />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn("stroke-[#0EA5E9] fill-none shrink-0", className)}
        strokeWidth="1.6"
      >
        <circle cx="12" cy="12" r="2.1" className="fill-[#0EA5E9]" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key.includes("typescript")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("shrink-0", className)}>
        <rect width="22" height="22" x="1" y="1" rx="4" fill="#3178C6" />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          TS
        </text>
      </svg>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-[#06B6D4] shrink-0", className)}>
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
      </svg>
    );
  }

  if (key.includes("shopify") || key.includes("liquid") || key.includes("metafield")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-[#65A30D] shrink-0", className)}>
        <path d="M18.6 6.2a.75.75 0 0 0-.68-.55l-1.95-.14c-.34-1.2-1.16-2.51-2.55-2.51-.12 0-.24.02-.36.05C12.64 2.38 12.06 2 11.4 2 9.48 2 8.48 4.2 8.15 5.45l-2.17.67c-.45.14-.77.54-.8 1.01L4 20.6c-.04.45.31.85.77.85h14.46c.45 0 .8-.39.77-.84L18.6 6.2ZM11.4 3.4c.31 0 .56.18.78.5-.92.28-1.92.59-2.54.78.31-1.08.92-1.28 1.76-1.28Zm1.74 1.05c.58.13 1.03.69 1.24 1.38l-3.07.94c.23-.84.82-2.08 1.83-2.32Z" />
      </svg>
    );
  }

  if (key.includes("wordpress")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-[#21759B] shrink-0", className)}>
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.2 10c0-1.2.26-2.34.72-3.37l3.97 10.87A8.22 8.22 0 0 1 3.8 12Zm8.2 8.2c-.8 0-1.57-.12-2.3-.33l2.44-7.09 2.5 6.84c-.83.37-1.71.58-2.64.58Zm1.13-12.06c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1-.8 0-2.14-.1-2.14-.1-.44-.03-.49.65-.05.67 0 0 .42.05.86.08l1.28 3.5-1.8 5.4-3-8.9c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1-.15 0-.33 0-.52-.01A8.2 8.2 0 0 1 18.8 7.5c-.62.03-1.12.54-1.12 1.27 0 .59.34 1.09.7 1.68.27.47.59 1.08.59 1.96 0 .61-.23 1.32-.54 2.3l-.71 2.37-2.59-7.94Zm4.29 10.17 2.4-6.94c.45-1.12.6-2.02.6-2.82 0-.29-.02-.56-.05-.81a8.18 8.18 0 0 1-2.95 10.57Z" />
      </svg>
    );
  }

  if (key.includes("elementor")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("shrink-0", className)}>
        <circle cx="12" cy="12" r="10" fill="#92003B" />
        <rect x="7.5" y="7.5" width="2.2" height="9" fill="#FFFFFF" />
        <rect x="11.5" y="7.5" width="5" height="2" fill="#FFFFFF" />
        <rect x="11.5" y="11" width="5" height="2" fill="#FFFFFF" />
        <rect x="11.5" y="14.5" width="5" height="2" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key.includes("node") || key.includes("express")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-[#339933] shrink-0", className)}>
        <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.8 8 12 11.7 5.2 8 12 4.3Zm-7 5.5 6 3.3v6.5l-6-3.3V9.8Zm8 9.8v-6.5l6-3.3v6.5l-6 3.3Z" />
      </svg>
    );
  }

  if (key.includes("ga4") || key.includes("analytics")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-[#F59E0B] shrink-0", className)}>
        <rect x="16.5" y="3.5" width="4" height="17" rx="2" />
        <rect x="10" y="9.5" width="4" height="11" rx="2" />
        <circle cx="5.5" cy="18.5" r="2.2" />
      </svg>
    );
  }

  if (key.includes("google") || key.includes("search console")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("shrink-0", className)}>
        <path fill="#4285F4" d="M21.8 12.23c0-.72-.06-1.4-.18-2.06H12v3.9h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.48Z" />
        <path fill="#34A853" d="M12 22c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z" />
        <path fill="#FBBC05" d="M6.3 13.75a5.98 5.98 0 0 1 0-3.5V7.61H2.89a10 10 0 0 0 0 8.78l3.41-2.64Z" />
        <path fill="#EA4335" d="M12 6.05c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 3.01 14.75 2 12 2a10 10 0 0 0-9.11 5.61l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z" />
      </svg>
    );
  }

  if (key.includes("meta") || key.includes("facebook")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-[#1877F2] shrink-0", className)}>
        <path d="M12 2a10 10 0 1 0 1.56 19.88v-6.99h2.34l.44-2.89h-2.78V10.1c0-.79.39-1.56 1.63-1.56h1.26V6.08s-1.15-.2-2.24-.2c-2.28 0-3.77 1.39-3.77 3.89V12H7.9v2.89h2.54v6.99A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  if (key.includes("linkedin")) {
    return <SocialIcon name="linkedin" className={cn("text-[#0A66C2]", className)} />;
  }

  if (key.includes("stripe") || key.includes("payment") || key.includes("jazzcash")) {
    return <CreditCard className={cn("text-[#635BFF] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("cloudflare")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-[#F38020] shrink-0", className)}>
        <path d="M16.5 18H7.2a4.2 4.2 0 0 1-.4-8.38A5.5 5.5 0 0 1 17.5 11h.2a3.5 3.5 0 0 1-1.2 7Z" />
      </svg>
    );
  }

  if (key.includes("vite")) {
    return <Zap className={cn("text-[#8B5CF6] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("woo") || key.includes("commerce")) {
    return <ShoppingBag className={cn("text-[#7F54B3] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("sql") || key.includes("postgres") || key.includes("database")) {
    return <Database className={cn("text-[#0B5FC7] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("seo") || key.includes("audit") || key.includes("schema")) {
    return <Search className={cn("text-[#168BFF] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("vitals") || key.includes("caching")) {
    return <BarChart3 className={cn("text-[#10B981] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("security")) {
    return <ShieldCheck className={cn("text-[#10B981] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("ad") || key.includes("paid") || key.includes("marketing")) {
    return <Megaphone className={cn("text-[#168BFF] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("acf") || key.includes("cms")) {
    return <Layers className={cn("text-[#0B5FC7] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("api") || key.includes("php") || key.includes("rest")) {
    return <Terminal className={cn("text-[#0B5FC7] shrink-0", className)} aria-hidden="true" />;
  }

  if (key.includes("gsap") || key.includes("three")) {
    return <Layers className={cn("text-[#168BFF] shrink-0", className)} aria-hidden="true" />;
  }

  return <Code2 className={cn("text-[#168BFF] shrink-0", className)} aria-hidden="true" />;
}

/**
 * Pill badge displaying a technology name with its matching icon/logo.
 */
export function TechLogoBadge({
  name,
  tone = "light",
  className,
}: {
  name: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium",
        tone === "dark"
          ? "border-[#8EDBFF]/20 bg-[#0B2242] text-white"
          : "border-[#06162D]/12 bg-white text-[#06162D]",
        className
      )}
    >
      <TechBrandIcon name={name} className="h-3.5 w-3.5" />
      <span>{name}</span>
    </span>
  );
}
