import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const heightClasses = {
  sm: "h-7",
  md: "h-8",
  lg: "h-10",
};

/** Official TaktikPro monochrome brand mark & wordmark. */
export function BrandLogo({
  variant = "dark",
  size = "md",
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/taktikpro-logo.png"
        alt="TaktikPro Sports Team Management"
        className={cn(
          "w-auto object-contain",
          heightClasses[size],
          variant === "light" ? "invert" : "dark:invert"
        )}
      />
    </span>
  );
}
