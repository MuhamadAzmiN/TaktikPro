"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Filter, Search } from "lucide-react";
import {
  MONO_PLAYERS,
  type MonoPlayer,
  type PositionCategory,
} from "@/data/mock/monochrome-dashboard";
import { Avatar } from "@/components/ui/avatar";
import { useTaktikStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const CATEGORIES: {
  key: PositionCategory;
  plural: string;
  previewCount: number;
}[] = [
  { key: "Goalkeeper", plural: "goalkeepers", previewCount: 2 },
  { key: "Defender", plural: "defenders", previewCount: 5 },
  { key: "Midfielder", plural: "midfielders", previewCount: 2 },
  { key: "Forward", plural: "forwards", previewCount: 2 },
];

export function PlayerRow({ player }: { player: MonoPlayer }) {
  return (
    <li>
      <Link
        href="/squad"
        className="flex items-center justify-between gap-2 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-[#F5F5F5]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Avatar
            name={player.name}
            bgColor={player.shade}
            size="sm"
            className="h-7 w-7 text-[10px] grayscale"
          />
          <span className="w-5 shrink-0 text-center text-[12px] font-medium text-[#595959] tabular-nums">
            {player.number}
          </span>
          <span className="truncate text-[13px] font-medium text-[#111111]">
            {player.shortName}
          </span>
        </div>
        <span className="shrink-0 text-[11px] font-medium text-[#737373]">
          {player.position}
        </span>
      </Link>
    </li>
  );
}

export function SquadPanel({ totalCount }: { totalCount: number }) {
  const globalSearch = useTaktikStore((s) => s.globalSearch);
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<PositionCategory | "ALL">("ALL");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const query = (search || globalSearch).trim().toLowerCase();

  const grouped = useMemo(() => {
    const filtered = MONO_PLAYERS.filter((p) => {
      if (selectedCategory !== "ALL" && p.category !== selectedCategory) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.shortName.toLowerCase().includes(query) ||
        p.position.toLowerCase().includes(query) ||
        String(p.number).includes(query)
      );
    });

    return CATEGORIES.filter(
      (cat) => selectedCategory === "ALL" || cat.key === selectedCategory
    ).map((cat) => ({
      ...cat,
      players: filtered.filter((p) => p.category === cat.key),
    }));
  }, [query, selectedCategory]);

  const toggleCollapse = (key: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleShowAll = (key: string) => {
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      aria-label="Squad overview"
      className="flex h-full flex-col rounded-xl border border-[#E5E5E5] bg-white p-4"
    >
      <div className="flex items-baseline justify-between gap-2 pb-3">
        <h2 className="font-display text-[17px] font-bold text-[#111111]">
          Squad
        </h2>
        <span className="text-xs font-medium text-[#737373] tabular-nums">
          {totalCount} Players
        </span>
      </div>

      {/* Search + Filter */}
      <div className="relative flex items-center gap-2 pb-3">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search player"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search player..."
            className="h-9 w-full rounded-lg border border-[#E5E5E5] bg-[#F8F8F8] pl-9 pr-3 text-[13px] text-[#111111] placeholder:text-[#737373] focus:border-[#111111] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setFilterOpen((prev) => !prev)}
          aria-expanded={filterOpen}
          aria-label="Filter by position category"
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
            selectedCategory !== "ALL"
              ? "border-[#111111] bg-[#111111] text-white"
              : "border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#F5F5F5]"
          )}
        >
          <Filter className="h-4 w-4" aria-hidden="true" />
        </button>

        {filterOpen && (
          <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-[#E5E5E5] bg-white p-1.5 shadow-lg">
            {(["ALL", "Goalkeeper", "Defender", "Midfielder", "Forward"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setFilterOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs",
                    selectedCategory === cat
                      ? "bg-[#111111] text-white font-semibold"
                      : "text-[#111111] hover:bg-[#F5F5F5]"
                  )}
                >
                  {cat === "ALL" ? "All Positions" : `${cat}s`}
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Expandable Position Groups */}
      <div className="soft-scroll flex-1 space-y-3 overflow-y-auto pr-0.5">
        {grouped.every((g) => g.players.length === 0) ? (
          <div className="rounded-lg bg-[#F8F8F8] px-4 py-8 text-center text-xs text-[#595959]">
            No players match your search.
          </div>
        ) : (
          grouped.map((group) => {
            if (group.players.length === 0) return null;
            const isCollapsed = Boolean(collapsedGroups[group.key]);
            const isShowingAll =
              Boolean(expandedGroups[group.key]) || Boolean(query);
            const visible = isShowingAll
              ? group.players
              : group.players.slice(0, group.previewCount);
            const hasMore = group.players.length > group.previewCount && !query;

            return (
              <div key={group.key}>
                <button
                  type="button"
                  onClick={() => toggleCollapse(group.key)}
                  aria-expanded={!isCollapsed}
                  className="mb-1 flex w-full items-center justify-between px-1 py-1 text-left"
                >
                  <span className="text-[12px] font-semibold text-[#111111]">
                    {group.key} ({group.players.length})
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-[#737373] transition-transform",
                      isCollapsed && "-rotate-90"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {!isCollapsed && (
                  <>
                    <ul className="space-y-0.5">
                      {visible.map((player) => (
                        <PlayerRow key={player.id} player={player} />
                      ))}
                    </ul>

                    {hasMore && (
                      <button
                        type="button"
                        onClick={() => toggleShowAll(group.key)}
                        className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-[#E5E5E5] bg-[#F8F8F8] px-3 py-1.5 text-[11px] font-medium text-[#111111] transition-colors hover:bg-[#EFEFEF]"
                      >
                        <span>
                          {isShowingAll
                            ? `Show fewer ${group.plural}`
                            : `See all ${group.plural} (${group.players.length})`}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 text-[#595959]" aria-hidden="true" />
                      </button>
                    )}
                  </>
                )}
              </div>
            );
          })
        )}
      </div>

      <Link
        href="/squad"
        className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#F5F5F5]"
      >
        See All Players
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </section>
  );
}
