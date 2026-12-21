"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, Copy, Edit3, Play, Plus, Search, Trash2 } from "lucide-react";
import { TacticsPreview } from "@/components/tactical/tactics-preview";
import {
  CATEGORY_META,
  customTacticToTemplate,
  type SavedCustomTactic,
  type TacticTemplate,
} from "@/components/tactical/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MyTacticsCollectionProps {
  customTactics: SavedCustomTactic[];
  bookmarkedTemplates: TacticTemplate[];
  onPlayCustom: (tactic: SavedCustomTactic) => void;
  onEditCustom: (tactic: SavedCustomTactic) => void;
  onDuplicateCustom: (id: string) => void;
  onDeleteCustom: (id: string) => void;
  onSelectTemplate: (template: TacticTemplate) => void;
  onRemoveBookmark: (templateId: string) => void;
  onCreateNew: () => void;
}

type CollectionFilter = "all" | "saved" | "draft" | "bookmarked";

export function MyTacticsCollection({
  customTactics,
  bookmarkedTemplates,
  onPlayCustom,
  onEditCustom,
  onDuplicateCustom,
  onDeleteCustom,
  onSelectTemplate,
  onRemoveBookmark,
  onCreateNew,
}: MyTacticsCollectionProps) {
  const [filter, setFilter] = useState<CollectionFilter>("all");
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();

  const filteredCustom = useMemo(() => {
    if (filter === "bookmarked") return [];
    return customTactics.filter((t) => {
      if (filter === "saved" && t.status !== "saved") return false;
      if (filter === "draft" && t.status !== "draft") return false;
      if (!q) return true;
      return (
        t.settings.name.toLowerCase().includes(q) ||
        t.settings.description.toLowerCase().includes(q)
      );
    });
  }, [customTactics, filter, q]);

  const filteredBookmarks = useMemo(() => {
    if (filter === "saved" || filter === "draft") return [];
    return bookmarkedTemplates.filter((t) => {
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [bookmarkedTemplates, filter, q]);

  const totalShown = filteredCustom.length + filteredBookmarks.length;

  const tabs: { id: CollectionFilter; label: string; count: number }[] = [
    { id: "all", label: "Semua", count: customTactics.length + bookmarkedTemplates.length },
    { id: "saved", label: "Tersimpan", count: customTactics.filter((c) => c.status === "saved").length },
    { id: "draft", label: "Draft", count: customTactics.filter((c) => c.status === "draft").length },
    { id: "bookmarked", label: "Favorit", count: bookmarkedTemplates.length },
  ];

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  return (
    <div className="space-y-8">
      {/* Quiet Pill Filter & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="soft-scroll flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-colors whitespace-nowrap",
                  active
                    ? "bg-brand font-medium text-brand-fg"
                    : "text-ink-secondary hover:bg-surface hover:text-ink"
                )}
              >
                <span>{tab.label}</span>
                <span className={cn("tabular-nums text-[11px]", active ? "opacity-75" : "text-ink-muted")}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari di koleksi saya"
            placeholder="Cari koleksi..."
            className="h-9 w-full rounded-lg border border-line bg-surface pl-8 pr-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      {totalShown === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-surface px-6 py-16 text-center">
          <p className="text-sm font-semibold text-ink">Koleksi masih kosong</p>
          <p className="mt-1 max-w-sm text-xs text-ink-secondary">
            Buat taktik kustom baru atau simpan template pilihan agar mudah diakses saat sesi latihan.
          </p>
          <Button type="button" variant="primary" size="sm" onClick={onCreateNew} className="mt-4">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Buat Taktik Pertama
          </Button>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Custom Tactics */}
          {filteredCustom.length > 0 && (
            <section className="space-y-5">
              <div className="flex items-end justify-between border-b border-line pb-3">
                <h2 className="font-display text-lg font-bold tracking-tight text-ink">
                  Taktik Buatan Pelatih
                </h2>
                <span className="text-xs text-ink-muted tabular-nums">
                  {filteredCustom.length} taktik
                </span>
              </div>

              <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCustom.map((item) => {
                  const previewModel = customTacticToTemplate(item);
                  return (
                    <article key={item.id} className="group flex flex-col">
                      <div className="overflow-hidden rounded-xl bg-surface p-1.5 transition-shadow duration-200 group-hover:shadow-md">
                        <button
                          type="button"
                          onClick={() => onPlayCustom(item)}
                          className="block w-full overflow-hidden rounded-lg text-left"
                          aria-label={`Putar taktik ${item.settings.name}`}
                        >
                          <TacticsPreview
                            template={previewModel}
                            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-1 flex-col px-0.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                          <span>
                            {CATEGORY_META[item.settings.category].label} · {item.settings.formation}
                          </span>
                          <span
                            className={cn(
                              "font-semibold",
                              item.status === "saved" ? "text-emerald-700 dark:text-emerald-400" : "text-ink-muted"
                            )}
                          >
                            {item.status === "saved" ? "Tersimpan" : "Draft"}
                          </span>
                        </div>

                        <h3 className="mt-1 font-display text-[16px] font-bold text-ink">
                          {item.settings.name || "Taktik Tanpa Nama"}
                        </h3>
                        <p className="mt-1 line-clamp-2 flex-1 text-[12.5px] leading-relaxed text-ink-secondary">
                          {item.settings.description || "Belum ada deskripsi."}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5">
                          <div className="flex items-center gap-3 text-xs">
                            <button
                              type="button"
                              onClick={() => onPlayCustom(item)}
                              className="inline-flex items-center gap-1 font-semibold text-ink hover:underline"
                            >
                              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                              Putar
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditCustom(item)}
                              className="inline-flex items-center gap-1 font-medium text-ink-secondary hover:text-ink"
                            >
                              <Edit3 className="h-3 w-3" aria-hidden="true" />
                              Edit
                            </button>
                            <span className="text-[11px] text-ink-muted tabular-nums">
                              {formatDate(item.updatedAt)}
                            </span>
                          </div>
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => onDuplicateCustom(item.id)}
                              aria-label={`Duplikasi ${item.settings.name}`}
                              title="Duplikasi"
                              className="rounded-md p-1.5 text-ink-muted hover:bg-surface hover:text-ink"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteCustom(item.id)}
                              aria-label={`Hapus ${item.settings.name}`}
                              title="Hapus"
                              className="rounded-md p-1.5 text-ink-muted hover:bg-surface hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Bookmarked Templates */}
          {filteredBookmarks.length > 0 && (
            <section className="space-y-5">
              <div className="flex items-end justify-between border-b border-line pb-3">
                <h2 className="font-display text-lg font-bold tracking-tight text-ink">
                  Template Favorit
                </h2>
                <span className="text-xs text-ink-muted tabular-nums">
                  {filteredBookmarks.length} template
                </span>
              </div>

              <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBookmarks.map((tpl) => (
                  <article key={tpl.id} className="group flex flex-col">
                    <div className="relative overflow-hidden rounded-xl bg-surface p-1.5 transition-shadow duration-200 group-hover:shadow-md">
                      <button
                        type="button"
                        onClick={() => onSelectTemplate(tpl)}
                        className="block w-full overflow-hidden rounded-lg text-left"
                        aria-label={`Buka panduan ${tpl.name}`}
                      >
                        <TacticsPreview
                          template={tpl}
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveBookmark(tpl.id)}
                        aria-label={`Hapus ${tpl.name} dari favorit`}
                        className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-ink"
                      >
                        <Bookmark className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-3 px-0.5">
                      <div className="flex items-center justify-between text-[11px] text-ink-muted">
                        <span>{CATEGORY_META[tpl.category].label} · {tpl.difficulty}</span>
                        <span className="tabular-nums">{tpl.durationMinutes} mnt</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectTemplate(tpl)}
                        className="mt-1 flex w-full items-center justify-between gap-2 text-left"
                      >
                        <h3 className="font-display text-[16px] font-bold text-ink">
                          {tpl.name}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </button>
                      <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-ink-secondary">
                        {tpl.shortDescription}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
