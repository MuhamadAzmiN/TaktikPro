"use client";

import { Search, X } from "lucide-react";
import {
  CATEGORY_META,
  DIFFICULTY_OPTIONS,
  type TacticCategory,
  type TacticDifficulty,
} from "@/components/tactical/types";
import { cn } from "@/lib/utils";

interface TacticsCategoryFilterProps {
  search: string;
  onSearchChange: (val: string) => void;
  selectedCategory: TacticCategory | "all";
  onCategoryChange: (cat: TacticCategory | "all") => void;
  selectedDifficulty: TacticDifficulty | "all";
  onDifficultyChange: (diff: TacticDifficulty | "all") => void;
  countsByCategory: Record<string, number>;
}

const CATEGORIES: (TacticCategory | "all")[] = [
  "all",
  "menyerang",
  "bertahan",
  "transisi",
  "bola-mati",
];

export function TacticsCategoryFilter({
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  countsByCategory,
}: TacticsCategoryFilterProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* Category Pills: quiet, single surface */}
      <div
        role="tablist"
        aria-label="Filter kategori taktik"
        className="soft-scroll flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          const label = cat === "all" ? "Semua" : CATEGORY_META[cat].label;
          const count = countsByCategory[cat] ?? 0;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => onCategoryChange(cat)}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-colors whitespace-nowrap",
                active
                  ? "bg-brand font-medium text-brand-fg"
                  : "text-ink-secondary hover:bg-surface hover:text-ink"
              )}
            >
              <span>{label}</span>
              <span
                className={cn(
                  "tabular-nums text-[11px]",
                  active ? "opacity-75" : "text-ink-muted"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Difficulty select + minimal search */}
      <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
        <select
          aria-label="Filter tingkat kesulitan"
          value={selectedDifficulty}
          onChange={(e) =>
            onDifficultyChange(e.target.value as TacticDifficulty | "all")
          }
          className="h-9 rounded-lg border border-line bg-surface px-3 text-[13px] text-ink transition-colors hover:border-line-strong focus:border-ink focus:outline-none"
        >
          <option value="all">Semua Level</option>
          {DIFFICULTY_OPTIONS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <div className="relative flex-1 sm:w-64 sm:flex-none">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Cari template taktik"
            placeholder="Cari taktik..."
            className="h-9 w-full rounded-lg border border-line bg-surface pl-8 pr-8 text-[13px] text-ink placeholder:text-ink-muted transition-colors hover:border-line-strong focus:border-ink focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
