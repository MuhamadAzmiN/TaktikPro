import Image from "next/image";
import { cn } from "@/lib/utils";

/** Real logo files for the demo clubs that have one, keyed by short name. */
const CLUB_LOGOS: Record<string, { src: string; width: number; height: number }> = {
  ARS: { src: "/images/clubs/arsenal.png", width: 1280, height: 1507 },
  RMA: { src: "/images/clubs/real-madrid.png", width: 960, height: 1291 },
  GSW: { src: "/images/clubs/golden-state-warriors.png", width: 250, height: 302 },
  LIV: { src: "/images/clubs/liv.png", width: 330, height: 451 },
  MCI: { src: "/images/clubs/mci.png", width: 330, height: 330 },
  CHE: { src: "/images/clubs/che.png", width: 330, height: 330 },
  NEW: { src: "/images/clubs/new.png", width: 330, height: 332 },
  AVL: { src: "/images/clubs/avl.png", width: 330, height: 449 },
  TOT: { src: "/images/clubs/tot.png", width: 330, height: 680 },
  MUN: { src: "/images/clubs/mun.png", width: 330, height: 335 },
  BAY: { src: "/images/clubs/bay.png", width: 330, height: 330 },
  LAL: { src: "/images/clubs/lal.png", width: 330, height: 205 },
  DEN: { src: "/images/clubs/den.png", width: 330, height: 330 },
  HOU: { src: "/images/clubs/hou.png", width: 330, height: 438 },
  LAC: { src: "/images/clubs/lac.png", width: 330, height: 330 },
  PHX: { src: "/images/clubs/phx.png", width: 330, height: 335 },
};

interface ClubCrestProps {
  shortName: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "dark" | "light";
  className?: string;
}

const sizeMap = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-12 w-12",
  xl: "h-14 w-14",
};

/** Crisp geometric monochrome club crest matching the reference aesthetic. */
export function ClubCrest({
  shortName,
  size = "md",
  variant = "dark",
  className,
}: ClubCrestProps) {
  const logo = CLUB_LOGOS[shortName.toUpperCase()];
  if (logo) {
    return (
      <span
        className={cn("inline-flex shrink-0 items-center justify-center select-none", sizeMap[size], className)}
        aria-hidden="true"
      >
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          sizes="112px"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  const isGaruda = shortName.toUpperCase().startsWith("G");
  const isDark = variant === "dark";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center select-none",
        sizeMap[size],
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 52" className="h-full w-full" fill="none">
        <path
          d="M24 2L44 9V25C44 37.2 35.5 46.2 24 50C12.5 46.2 4 37.2 4 25V9L24 2Z"
          fill={isDark ? "#111111" : "#FFFFFF"}
          stroke={isDark ? "#FFFFFF" : "#111111"}
          strokeWidth={isDark ? "2" : "2.4"}
        />
        <path
          d="M24 6.5L39.5 12V24.5C39.5 34.4 32.8 41.9 24 45.2C15.2 41.9 8.5 34.4 8.5 24.5V12L24 6.5Z"
          fill="none"
          stroke={isDark ? "rgba(255,255,255,0.45)" : "rgba(17,17,17,0.28)"}
          strokeWidth="1.2"
        />
        {isGaruda ? (
          <>
            <path
              d="M24 16L31 20L28 28L24 31L20 28L17 20L24 16Z"
              fill={isDark ? "#FFFFFF" : "#111111"}
              fillOpacity="0.92"
            />
            <path
              d="M12.5 18.5C15.5 18.5 18 20.5 19.5 23L15.5 26C13.5 23.8 12.5 21.4 12.5 18.5Z"
              fill={isDark ? "#FFFFFF" : "#111111"}
            />
            <path
              d="M35.5 18.5C32.5 18.5 30 20.5 28.5 23L32.5 26C34.5 23.8 35.5 21.4 35.5 18.5Z"
              fill={isDark ? "#FFFFFF" : "#111111"}
            />
            <circle cx="24" cy="37" r="3.4" fill={isDark ? "#FFFFFF" : "#111111"} />
          </>
        ) : (
          <>
            <circle
              cx="24"
              cy="24"
              r="8.5"
              stroke={isDark ? "#FFFFFF" : "#111111"}
              strokeWidth="1.8"
            />
            <text
              x="24"
              y="27.2"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill={isDark ? "#FFFFFF" : "#111111"}
              fontFamily="system-ui, sans-serif"
            >
              {shortName.slice(0, 2).toUpperCase()}
            </text>
            <path
              d="M15 36.5H33"
              stroke={isDark ? "#FFFFFF" : "#111111"}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </span>
  );
}
