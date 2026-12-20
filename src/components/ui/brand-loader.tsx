import { cn } from "@/lib/utils";

interface BrandLoaderProps {
  label?: string;
  compact?: boolean;
  fullScreen?: boolean;
  tone?: "auto" | "dark";
  className?: string;
}

export function BrandLoader({
  label = "Loading workspace",
  compact = false,
  fullScreen = false,
  tone = "auto",
  className,
}: BrandLoaderProps) {
  const isDark = tone === "dark";
  const logoSrc = compact
    ? "/images/taktikpro-mark.png"
    : "/images/taktikpro-logo.png";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={cn(
        "tp-loader-enter flex flex-col items-center justify-center gap-5",
        fullScreen ? "fixed inset-0 z-50 bg-canvas px-6" : "w-full py-20",
        isDark ? "text-white" : "text-ink",
        className
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center",
          compact ? "px-3 py-2" : "px-7 py-5"
        )}
      >
        {!compact && (
          <>
            <span
              aria-hidden="true"
              className={cn(
                "tp-bracket-in pointer-events-none absolute top-0 left-0 h-3 w-3 origin-top-left border-t border-l",
                isDark ? "border-white/30" : "border-line-strong"
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "tp-bracket-in pointer-events-none absolute top-0 right-0 h-3 w-3 origin-top-right border-t border-r",
                isDark ? "border-white/30" : "border-line-strong"
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "tp-bracket-in pointer-events-none absolute bottom-0 left-0 h-3 w-3 origin-bottom-left border-b border-l",
                isDark ? "border-white/30" : "border-line-strong"
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "tp-bracket-in pointer-events-none absolute right-0 bottom-0 h-3 w-3 origin-bottom-right border-r border-b",
                isDark ? "border-white/30" : "border-line-strong"
              )}
            />
          </>
        )}

        <div className="tp-logo-pulse relative inline-flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="TaktikPro"
            className={cn(
              "block w-auto object-contain select-none",
              isDark ? "invert" : "dark:invert",
              compact ? "h-10" : "h-10 sm:h-12"
            )}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{
              WebkitMaskImage: `url(${logoSrc})`,
              maskImage: `url(${logoSrc})`,
              WebkitMaskSize: "contain",
              maskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
            }}
          >
            <span
              className={cn(
                "tp-logo-sheen block h-full w-2/5",
                isDark
                  ? "bg-gradient-to-r from-transparent via-black/40 to-transparent"
                  : "bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-black/40"
              )}
            />
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2.5">
        <div
          className={cn(
            "h-[2px] overflow-hidden rounded-full",
            compact ? "w-32" : "w-44",
            isDark ? "bg-white/20" : "bg-line-strong"
          )}
        >
          <div
            className={cn(
              "tp-loader-bar h-full w-2/5 rounded-full",
              isDark ? "bg-white" : "bg-ink"
            )}
          />
        </div>

        <p
          className={cn(
            "tp-label-pulse text-[11px] font-medium tracking-[0.12em] uppercase",
            isDark ? "text-white/75" : "text-ink-secondary"
          )}
        >
          {label}
        </p>
      </div>
    </div>
  );
}
