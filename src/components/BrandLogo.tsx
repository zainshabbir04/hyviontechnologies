import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
}

/**
 * Displays the official Hyvion Technologies logo (/brand/hyvion-logo.png)
 * preserving its original proportions (898x496).
 */
export function BrandLogo({
  variant = "dark",
  className,
  priority = false,
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center shrink-0 select-none",
        variant === "dark" && "rounded-lg bg-white px-3 py-1.5",
        className
      )}
    >
      <Image
        src="/brand/hyvion-logo.png"
        alt="Hyvion Technologies logo"
        width={360}
        height={199}
        priority={priority}
        className="h-9 min-h-[36px] w-auto sm:h-10 sm:min-h-[40px] object-contain"
      />
    </span>
  );
}
