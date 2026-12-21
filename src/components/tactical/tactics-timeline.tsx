"use client";

import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: string;
  title: string;
  durationMs: number;
}

interface TacticsTimelineProps {
  items: TimelineItem[];
  activeIndex: number;
  progress: number; // 0..1 within current step
  onSelectStep: (index: number) => void;
  onScrub?: (index: number, progress: number) => void;
  /** Optional ref updated directly by requestAnimationFrame for 60fps progress bar motion. */
  activeBarRef?: React.RefObject<HTMLDivElement | null>;
  /** "bar" sits flush inside the dark video theater; "tabs" renders clean numbered step labels below. */
  variant?: "bar" | "tabs";
}

function formatStepTitle(raw: string): string {
  const cleaned = raw.replace(/^STEP\s*\d+\s*[:—-]?\s*/i, "").trim();
  if (!cleaned) return raw;
  return cleaned
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

export function TacticsTimeline({
  items,
  activeIndex,
  progress,
  onSelectStep,
  onScrub,
  activeBarRef,
  variant = "tabs",
}: TacticsTimelineProps) {
  const handleSegmentClick = (e: React.MouseEvent<HTMLButtonElement>, idx: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (onScrub) {
      onScrub(idx, ratio);
    } else {
      onSelectStep(idx);
    }
  };

  if (variant === "bar") {
    return (
      <div
        className="flex w-full items-center gap-[3px] bg-[#0E0F10] px-0"
        role="group"
        aria-label="Timeline animasi"
      >
        {items.map((item, idx) => {
          const isPast = idx < activeIndex;
          const isCurrent = idx === activeIndex;
          const fillPct = isPast ? 100 : isCurrent ? Math.round(progress * 100) : 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => handleSegmentClick(e, idx)}
              aria-label={`Lompat ke langkah ${idx + 1}: ${formatStepTitle(item.title)}`}
              className="group relative flex-1 py-1.5"
              style={{ flexGrow: Math.max(1, item.durationMs / 2000) }}
            >
              <div className="h-[3px] w-full overflow-hidden bg-white/20 transition-all group-hover:h-[5px]">
                <div
                  ref={isCurrent ? activeBarRef : undefined}
                  className={cn(
                    "h-full origin-left",
                    isCurrent ? "bg-[#FACC15]" : "bg-white/80"
                  )}
                  style={{ width: `${fillPct}%`, willChange: isCurrent ? "width" : undefined }}
                />
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className="soft-scroll flex items-stretch gap-5 overflow-x-auto border-b border-line"
      role="tablist"
      aria-label="Daftar langkah taktik"
    >
      {items.map((item, idx) => {
        const isCurrent = idx === activeIndex;
        const label = formatStepTitle(item.title);
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={isCurrent}
            onClick={() => onSelectStep(idx)}
            className={cn(
              "relative flex shrink-0 items-baseline gap-2 pb-3 pt-1 text-left transition-colors whitespace-nowrap",
              isCurrent ? "text-ink" : "text-ink-muted hover:text-ink"
            )}
          >
            <span className="font-display text-[11px] font-bold tabular-nums">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className={cn("text-[13px]", isCurrent ? "font-semibold" : "font-medium")}>
              {label}
            </span>
            {isCurrent && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ink" />
            )}
          </button>
        );
      })}
    </div>
  );
}
