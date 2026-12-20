"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Clock,
  Plus,
  Search,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import {
  INITIAL_DRILLS,
  INITIAL_PROGRAMS,
  type DrillCategory,
  type DrillDifficulty,
  type DrillItem,
} from "@/data/mock/training";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface PlannerBlock {
  uid: string;
  title: string;
  category: DrillCategory;
  durationMin: number;
}

export function TrainingView({
  defaultTab = "programs",
}: {
  defaultTab?: "programs" | "drills" | "planner";
}) {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"programs" | "drills" | "planner">(defaultTab);
  const [drills, setDrills] = useState<DrillItem[]>(INITIAL_DRILLS);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<DrillCategory | "ALL">("ALL");
  const [diffFilter, setDiffFilter] = useState<DrillDifficulty | "ALL">("ALL");

  // Session Planner state
  const [sessionTitle, setSessionTitle] = useState("Thursday Tactical & Build Up");
  const [blocks, setBlocks] = useState<PlannerBlock[]>([
    { uid: "b-1", title: "Directional 6v2 Rondo", category: "Technical", durationMin: 15 },
    { uid: "b-2", title: "Half-Pitch 8v8 Pressing Trap", category: "Tactical", durationMin: 25 },
    { uid: "b-3", title: "Conditioned 9v9 Transition Game", category: "Tactical", durationMin: 30 },
  ]);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  // Create drill dialog
  const [drillModalOpen, setDrillModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCat, setNewCat] = useState<DrillCategory>("Tactical");
  const [newDiff, setNewDiff] = useState<DrillDifficulty>("Intermediate");
  const [newDur, setNewDur] = useState("20");
  const [newDesc, setNewDesc] = useState("");

  const totalMinutes = blocks.reduce((sum, b) => sum + b.durationMin, 0);

  const filteredDrills = drills.filter((d) => {
    if (categoryFilter !== "ALL" && d.category !== categoryFilter) return false;
    if (diffFilter !== "ALL" && d.difficulty !== diffFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q)
    );
  });

  const toggleFavorite = (id: string) => {
    setDrills((prev) =>
      prev.map((d) => (d.id === id ? { ...d, favorite: !d.favorite } : d))
    );
  };

  const addToPlanner = (drill: DrillItem) => {
    setBlocks((prev) => [
      ...prev,
      {
        uid: `b-${Date.now()}-${Math.floor(Math.random() * 100)}`,
        title: drill.title,
        category: drill.category,
        durationMin: drill.durationMin,
      },
    ]);
    setTab("planner");
  };

  const moveBlock = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setBlocks(copy);
  };

  const handleCreateDrill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const created: DrillItem = {
      id: `dr-${Date.now()}`,
      title: newTitle.trim(),
      category: newCat,
      difficulty: newDiff,
      durationMin: Math.max(5, Number(newDur) || 15),
      minPlayers: 6,
      maxPlayers: 18,
      description: newDesc.trim() || "Custom coaching exercise.",
    };
    setDrills((prev) => [created, ...prev]);
    setNewTitle("");
    setNewDesc("");
    setDrillModalOpen(false);
  };

  const handleSaveSession = () => {
    setSavedToast(`Saved "${sessionTitle}" (${totalMinutes} min)`);
    window.setTimeout(() => setSavedToast(null), 2400);
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Pusat Latihan", "Training Center")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {t("Latihan", "Training")}
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {t(
              "Program latihan terstruktur, pustaka drill yang mudah dicari, dan perencana durasi sesi.",
              "Structured coaching programs, searchable drill library, and timed session planner."
            )}
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="self-start sm:self-auto"
          onClick={() => setDrillModalOpen(true)}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("Drill kustom baru", "New custom drill")}
        </Button>
      </div>

      {/* Tabs inside single surface */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-6 border-b border-line px-5" role="tablist">
          {(
            [
              { id: "programs", label: t("Program Latihan", "Training Programs") },
              { id: "drills", label: `${t("Pustaka Drill", "Drill Library")} (${drills.length})` },
              { id: "planner", label: `${t("Perencana Sesi", "Session Planner")} (${totalMinutes}m)` },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative shrink-0 py-3.5 text-[13.5px] transition-colors",
                  active
                    ? "font-semibold text-ink"
                    : "font-medium text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-ink" />
                )}
              </button>
            );
          })}
        </div>

        {tab === "programs" && (
          <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x">
            {INITIAL_PROGRAMS.map((prog) => (
              <div key={prog.id} className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral">{prog.category}</Badge>
                  <span className="text-xs text-ink-muted tabular-nums">
                    {prog.weeks} weeks · {prog.sessionsPerWeek}x / week
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold text-ink">
                  {prog.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {prog.objective}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-ink-muted">{prog.level}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter(prog.category);
                      setTab("drills");
                    }}
                    className="font-semibold text-ink hover:underline"
                  >
                    View {prog.category} drills
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "drills" && (
          <div>
            <div className="flex flex-col gap-3 border-b border-line bg-surface-subtle/60 px-5 py-3.5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                {(["ALL", "Tactical", "Technical", "Physical", "Goalkeeper"] as const).map(
                  (c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategoryFilter(c)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                        categoryFilter === c
                          ? "bg-brand text-brand-fg"
                          : "border border-line bg-surface text-ink-secondary hover:text-ink"
                      )}
                    >
                      {c === "ALL" ? "All" : c}
                    </button>
                  )
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by difficulty"
                  value={diffFilter}
                  onChange={(e) => setDiffFilter(e.target.value as DrillDifficulty | "ALL")}
                  className="h-9 rounded-lg border border-line bg-surface px-2.5 text-xs text-ink"
                >
                  <option value="ALL">All levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <div className="relative w-full sm:w-52">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search drills..."
                    className="h-9 w-full rounded-lg border border-line bg-surface pl-8 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <ul className="divide-y divide-line">
              {filteredDrills.map((drill) => (
                <li
                  key={drill.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        aria-label={drill.favorite ? "Remove favorite" : "Save favorite"}
                        onClick={() => toggleFavorite(drill.id)}
                        className="text-ink-muted hover:text-ink"
                      >
                        <Star
                          className={cn(
                            "h-4 w-4",
                            drill.favorite && "fill-ink text-ink"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      <h3 className="font-display text-sm font-bold text-ink">
                        {drill.title}
                      </h3>
                      <Badge variant="neutral">{drill.category}</Badge>
                      <Badge variant="neutral">{drill.difficulty}</Badge>
                    </div>
                    <p className="mt-1 pl-6 text-xs leading-relaxed text-ink-secondary">
                      {drill.description}
                    </p>
                    <div className="mt-1.5 flex items-center gap-4 pl-6 text-[11px] text-ink-muted tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {drill.durationMin} min
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3" aria-hidden="true" />
                        {drill.minPlayers} - {drill.maxPlayers} players
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addToPlanner(drill)}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add to session
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "planner" && (
          <div className="p-5 space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex-1 max-w-md space-y-1">
                <Label htmlFor="sess-title" className="text-xs">
                  Session title
                </Label>
                <Input
                  id="sess-title"
                  value={sessionTitle}
                  onChange={(e) => setSessionTitle(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[11px] text-ink-muted">Total duration</p>
                  <p className="font-display text-xl font-bold text-ink tabular-nums">
                    {totalMinutes} min
                  </p>
                </div>
                <Button variant="primary" size="sm" onClick={handleSaveSession}>
                  Save session
                </Button>
              </div>
            </div>

            {savedToast && (
              <p role="status" className="text-xs font-medium text-ink">
                {savedToast}
              </p>
            )}

            <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
              {blocks.length === 0 ? (
                <li className="px-5 py-10 text-center text-sm text-ink-secondary">
                  Add drills from the Drill Library tab to build your session.
                </li>
              ) : (
                blocks.map((block, idx) => (
                  <li
                    key={block.uid}
                    className="flex flex-wrap items-center justify-between gap-3 bg-surface-subtle/40 px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-brand-fg tabular-nums">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {block.title}
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          {block.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min={5}
                        max={90}
                        aria-label={`Duration for ${block.title}`}
                        value={block.durationMin}
                        onChange={(e) => {
                          const val = Math.max(5, Number(e.target.value) || 5);
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.uid === block.uid ? { ...b, durationMin: val } : b
                            )
                          );
                        }}
                        className="h-8 w-16 text-center text-xs tabular-nums"
                      />
                      <span className="text-xs text-ink-muted">min</span>
                      <button
                        type="button"
                        aria-label="Move up"
                        disabled={idx === 0}
                        onClick={() => moveBlock(idx, -1)}
                        className="rounded p-1.5 text-ink-secondary hover:bg-surface-hover disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move down"
                        disabled={idx === blocks.length - 1}
                        onClick={() => moveBlock(idx, 1)}
                        className="rounded p-1.5 text-ink-secondary hover:bg-surface-hover disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Remove activity"
                        onClick={() =>
                          setBlocks((prev) =>
                            prev.filter((b) => b.uid !== block.uid)
                          )
                        }
                        className="rounded p-1.5 text-ink-secondary hover:bg-surface-hover hover:text-ink"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
      </section>

      <Dialog open={drillModalOpen} onOpenChange={setDrillModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create custom drill</DialogTitle>
            <DialogDescription>
              Add an exercise to your Drill Library and reuse it in Session Planner.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateDrill} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="dr-title">Drill title</Label>
              <Input
                id="dr-title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. 4v4 + 2 Wide Overloads"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="dr-cat">Category</Label>
                <select
                  id="dr-cat"
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value as DrillCategory)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-2.5 text-sm text-ink"
                >
                  <option value="Tactical">Tactical</option>
                  <option value="Technical">Technical</option>
                  <option value="Physical">Physical</option>
                  <option value="Goalkeeper">Goalkeeper</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dr-diff">Difficulty</Label>
                <select
                  id="dr-diff"
                  value={newDiff}
                  onChange={(e) => setNewDiff(e.target.value as DrillDifficulty)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-2.5 text-sm text-ink"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dr-dur">Minutes</Label>
                <Input
                  id="dr-dur"
                  type="number"
                  min={5}
                  max={90}
                  value={newDur}
                  onChange={(e) => setNewDur(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dr-desc">Description</Label>
              <textarea
                id="dr-desc"
                rows={3}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Pitch size, rules, and coaching points"
                className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDrillModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save drill
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
