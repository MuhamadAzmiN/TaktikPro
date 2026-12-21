"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, Play, RotateCcw } from "lucide-react";
import { TacticsCategoryFilter } from "@/components/tactical/tactics-category-filter";
import { TacticsPreview } from "@/components/tactical/tactics-preview";
import {
  CATEGORY_META,
  type TacticCategory,
  type TacticDifficulty,
  type TacticTemplate,
} from "@/components/tactical/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TacticsTemplateLibraryProps {
  templates: TacticTemplate[];
  bookmarkedIds: string[];
  onSelectTemplate: (template: TacticTemplate) => void;
  onToggleBookmark: (templateId: string) => void;
}

const CATEGORY_ORDER: TacticCategory[] = [
  "menyerang",
  "bertahan",
  "transisi",
  "bola-mati",
];

const CATEGORY_NUM: Record<TacticCategory, string> = {
  menyerang: "01",
  bertahan: "02",
  transisi: "03",
  "bola-mati": "04",
};

export function TacticsTemplateLibrary({
  templates,
  bookmarkedIds,
  onSelectTemplate,
  onToggleBookmark,
}: TacticsTemplateLibraryProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<TacticCategory | "all">("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<TacticDifficulty | "all">("all");

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: templates.length };
    for (const cat of CATEGORY_ORDER) {
      counts[cat] = templates.filter((t) => t.category === cat).length;
    }
    return counts;
  }, [templates]);

  const showSpotlight =
    !search.trim() && selectedCategory === "all" && selectedDifficulty === "all";
  const featuredTemplate = showSpotlight ? templates[0] : null;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return templates.filter((t) => {
      if (selectedCategory !== "all" && t.category !== selectedCategory) return false;
      if (selectedDifficulty !== "all" && t.difficulty !== selectedDifficulty) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        CATEGORY_META[t.category].label.toLowerCase().includes(q) ||
        t.difficulty.toLowerCase().includes(q)
      );
    });
  }, [templates, search, selectedCategory, selectedDifficulty]);

  const grouped = useMemo(() => {
    if (selectedCategory !== "all") {
      return [{ category: selectedCategory, items: filtered }].filter(
        (g) => g.items.length > 0
      );
    }
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: filtered.filter(
        (t) =>
          t.category === category &&
          (!featuredTemplate || t.id !== featuredTemplate.id)
      ),
    })).filter((g) => g.items.length > 0);
  }, [filtered, selectedCategory, featuredTemplate]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
  };

  return (
    <div className="space-y-8">
      {/* Spotlight Hero: single calm focal point before the catalog */}
      {featuredTemplate && (
        <section
          aria-labelledby="spotlight-heading"
          className="grid items-center gap-6 rounded-2xl bg-surface p-5 shadow-xs sm:p-7 lg:grid-cols-12 lg:gap-10"
        >
          <button
            type="button"
            onClick={() => onSelectTemplate(featuredTemplate)}
            className="group relative block overflow-hidden rounded-xl text-left lg:col-span-7 focus-visible:outline-none"
            aria-label={`Putar simulasi ${featuredTemplate.name}`}
          >
            <TacticsPreview
              template={featuredTemplate}
              featured
              className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </button>

          <div className="flex flex-col justify-center space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-medium text-ink">Pilihan Pelatih</span>
              <span aria-hidden="true">/</span>
              <span>{CATEGORY_META[featuredTemplate.category].label}</span>
              <span aria-hidden="true">/</span>
              <span>{featuredTemplate.difficulty}</span>
            </div>

            <div className="space-y-2.5">
              <h2
                id="spotlight-heading"
                className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[30px] sm:leading-[1.15]"
              >
                {featuredTemplate.name}
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {featuredTemplate.shortDescription}
              </p>
            </div>

            <dl className="flex flex-wrap gap-x-6 gap-y-2 border-y border-line py-3.5 text-xs">
              <div>
                <dt className="text-ink-muted">Durasi</dt>
                <dd className="mt-0.5 font-semibold text-ink tabular-nums">
                  {featuredTemplate.durationMinutes} menit
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Tahapan</dt>
                <dd className="mt-0.5 font-semibold text-ink tabular-nums">
                  {featuredTemplate.steps.length} langkah
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Usia</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {featuredTemplate.recommendedAge}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button
                type="button"
                variant="primary"
                size="default"
                className="h-10 px-5"
                onClick={() => onSelectTemplate(featuredTemplate)}
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Putar Simulasi
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="default"
                className="h-10"
                onClick={() => onToggleBookmark(featuredTemplate.id)}
              >
                <Bookmark
                  className={cn(
                    "h-4 w-4",
                    bookmarkedIds.includes(featuredTemplate.id) && "fill-current"
                  )}
                  aria-hidden="true"
                />
                {bookmarkedIds.includes(featuredTemplate.id) ? "Tersimpan" : "Simpan"}
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Clean Filter Row */}
      <TacticsCategoryFilter
        search={search}
        onSearchChange={setSearch}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        countsByCategory={countsByCategory}
      />

      {/* Grouped Editorial Catalog */}
      {grouped.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-surface px-6 py-16 text-center">
          <p className="text-sm font-semibold text-ink">
            Tidak ada template taktik yang cocok
          </p>
          <p className="mt-1 max-w-sm text-xs text-ink-secondary">
            Ubah kata kunci pencarian atau pilih filter kategori dan level lain.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={resetFilters}
            className="mt-4"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filter
          </Button>
        </div>
      ) : (
        <div className="space-y-12">
          {grouped.map(({ category, items }) => {
            const meta = CATEGORY_META[category];
            return (
              <section
                key={category}
                aria-labelledby={`cat-heading-${category}`}
                className="space-y-5"
              >
                <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xs font-bold tracking-wider text-ink-muted tabular-nums">
                      {CATEGORY_NUM[category]}
                    </span>
                    <div>
                      <h2
                        id={`cat-heading-${category}`}
                        className="font-display text-lg font-bold tracking-tight text-ink"
                      >
                        {meta.label}
                      </h2>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        {meta.description}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-ink-muted tabular-nums">
                    {items.length} strategi
                  </span>
                </div>

                {/* Borderless editorial cards seated directly on the canvas */}
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((tpl) => {
                    const saved = bookmarkedIds.includes(tpl.id);
                    return (
                      <article key={tpl.id} className="group flex flex-col">
                        <div className="relative overflow-hidden rounded-xl bg-surface p-1.5 transition-shadow duration-200 group-hover:shadow-md">
                          <button
                            type="button"
                            onClick={() => onSelectTemplate(tpl)}
                            className="block w-full overflow-hidden rounded-lg text-left focus-visible:outline-none"
                            aria-label={`Lihat panduan ${tpl.name}`}
                          >
                            <TacticsPreview
                              template={tpl}
                              className="rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleBookmark(tpl.id)}
                            aria-label={
                              saved
                                ? `Hapus ${tpl.name} dari Koleksi Saya`
                                : `Simpan ${tpl.name} ke Koleksi Saya`
                            }
                            aria-pressed={saved}
                            className={cn(
                              "absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-ink transition-opacity",
                              saved
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                            )}
                          >
                            <Bookmark
                              className={cn("h-3.5 w-3.5", saved && "fill-current")}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <div className="mt-3 flex flex-1 flex-col px-0.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                            <span>{tpl.difficulty}</span>
                            <span className="tabular-nums">
                              {tpl.durationMinutes} mnt · {tpl.steps.length} langkah
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectTemplate(tpl)}
                            className="mt-1 flex items-center justify-between gap-2 text-left"
                          >
                            <h3 className="font-display text-[16px] font-bold leading-snug text-ink transition-colors group-hover:text-ink/80">
                              {tpl.name}
                            </h3>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-ink-muted opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </button>

                          <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-ink-secondary">
                            {tpl.shortDescription}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
