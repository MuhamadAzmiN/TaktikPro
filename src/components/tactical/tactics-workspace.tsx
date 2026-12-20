"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type Konva from "konva";
import {
  ArrowRight,
  Download,
  Eraser,
  FolderOpen,
  Move,
  MoveUpRight,
  PanelRightClose,
  PanelRightOpen,
  Pencil,
  Redo2,
  RotateCcw,
  Save,
  Trash2,
  Undo2,
  Users,
} from "lucide-react";
import { PRIMARY_SPORT_FORMATS } from "@/lib/sport-formats";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { MONO_PLAYERS } from "@/data/mock/monochrome-dashboard";
import type { SportFormatId } from "@/types";
import {
  buildTokensForFormation,
  FORMATIONS_BY_FORMAT,
  INITIAL_SAVED_PROJECTS,
  type BoardAnnotation,
  type PitchStyle,
  type SavedTacticalProject,
  type TacticalSnapshot,
  type TacticalTool,
} from "@/components/tactical/types";
import { Button } from "@/components/ui/button";
import { BrandLoader } from "@/components/ui/brand-loader";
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

const KonvaPitch = dynamic(
  () => import("@/components/tactical/konva-pitch").then((mod) => mod.KonvaPitch),
  {
    ssr: false,
    loading: () => (
      <div className="flex aspect-[1000/620] w-full items-center justify-center rounded-xl border border-line bg-[#161616]">
        <BrandLoader
          compact
          tone="dark"
          label="Loading tactical board"
          className="py-0"
        />
      </div>
    ),
  }
);

const STORAGE_KEY = "taktikpro-tactics-v1";

export function TacticsWorkspace() {
  const stageRef = useRef<Konva.Stage | null>(null);
  const { t } = useLanguage();
  const storeFormat = useTaktikStore((s) => s.activeFormat);
  const initialFormat: Exclude<SportFormatId, "custom"> =
    storeFormat === "custom" ? "football-11" : storeFormat;
  const initialFormation = FORMATIONS_BY_FORMAT[initialFormat][0].id;

  const [formatId, setFormatId] = useState<Exclude<SportFormatId, "custom">>(initialFormat);
  const [formationId, setFormationId] = useState(initialFormation);
  const [pitchStyle, setPitchStyle] = useState<PitchStyle>("slate");
  const [tool, setTool] = useState<TacticalTool>("select");
  const [showAway, setShowAway] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);
  const [panelTab, setPanelTab] = useState<"players" | "projects">("players");
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(
    initialFormat === "basketball-5" ? "h-0" : "h-9"
  );

  const [history, setHistory] = useState<TacticalSnapshot[]>(() => [
    {
      tokens: buildTokensForFormation(initialFormat, initialFormation),
      annotations:
        initialFormat === "basketball-5"
          ? [
              { id: "init-1", kind: "pass", points: [560, 310, 675, 120], color: "#FFFFFF" },
              { id: "init-2", kind: "run", points: [560, 310, 790, 270], color: "#D4D4D4" },
            ]
          : [
              { id: "init-1", kind: "pass", points: [315, 310, 405, 195], color: "#FFFFFF" },
              { id: "init-2", kind: "run", points: [585, 120, 725, 175], color: "#D4D4D4" },
            ],
    },
  ]);
  const [historyIdx, setHistoryIdx] = useState(0);

  const [projects, setProjects] = useState<SavedTacticalProject[]>(INITIAL_SAVED_PROJECTS);
  const [saveOpen, setSaveOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedTacticalProject[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setProjects(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const flash = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 2400);
  };

  const current = history[historyIdx];
  const formations = FORMATIONS_BY_FORMAT[formatId];
  const selectedToken = current.tokens.find((t) => t.id === selectedTokenId) ?? null;

  const pushSnapshot = (next: TacticalSnapshot) => {
    const sliced = history.slice(0, historyIdx + 1);
    setHistory([...sliced, next]);
    setHistoryIdx(sliced.length);
  };

  const handleFormatChange = (nextFormat: Exclude<SportFormatId, "custom">) => {
    const defaultForm = FORMATIONS_BY_FORMAT[nextFormat][0].id;
    setFormatId(nextFormat);
    setFormationId(defaultForm);
    setSelectedTokenId(null);
    pushSnapshot({
      tokens: buildTokensForFormation(nextFormat, defaultForm),
      annotations: [],
    });
  };

  const handleFormationChange = (nextForm: string) => {
    setFormationId(nextForm);
    pushSnapshot({
      tokens: buildTokensForFormation(formatId, nextForm),
      annotations: current.annotations,
    });
  };

  const handleMoveToken = (id: string, x: number, y: number) => {
    pushSnapshot({
      ...current,
      tokens: current.tokens.map((t) => (t.id === id ? { ...t, x, y } : t)),
    });
  };

  const handleAddAnnotation = (annotation: BoardAnnotation) => {
    pushSnapshot({
      ...current,
      annotations: [...current.annotations, annotation],
    });
  };

  const handleClearDrawings = () => {
    if (current.annotations.length === 0) return;
    pushSnapshot({ ...current, annotations: [] });
    flash("Annotations cleared");
  };

  const handleResetFormation = () => {
    pushSnapshot({
      tokens: buildTokensForFormation(formatId, formationId),
      annotations: [],
    });
    flash("Reset to formation preset");
  };

  const handleUndo = () => {
    if (historyIdx > 0) setHistoryIdx(historyIdx - 1);
  };

  const handleRedo = () => {
    if (historyIdx < history.length - 1) setHistoryIdx(historyIdx + 1);
  };

  const handleAssignPlayer = (tokenId: string, playerId: string) => {
    const player = MONO_PLAYERS.find((p) => p.id === playerId);
    if (!player) return;
    pushSnapshot({
      ...current,
      tokens: current.tokens.map((t) =>
        t.id === tokenId
          ? { ...t, number: player.number, label: player.shortName }
          : t
      ),
    });
  };

  const handleUpdateTokenLabel = (tokenId: string, label: string) => {
    pushSnapshot({
      ...current,
      tokens: current.tokens.map((t) => (t.id === tokenId ? { ...t, label } : t)),
    });
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    const title = projectName.trim() || `${formationId} Tactical Plan`;
    const newProject: SavedTacticalProject = {
      id: `tp-${Date.now()}`,
      name: title,
      formatId,
      formation: formationId,
      pitchStyle,
      showAway,
      updatedAt: "Just now",
      notes: projectNotes.trim() || undefined,
      snapshot: current,
    };
    const nextList = [newProject, ...projects];
    setProjects(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }
    setProjectName("");
    setProjectNotes("");
    setSaveOpen(false);
    setPanelOpen(true);
    setPanelTab("projects");
    flash(`Saved "${title}"`);
  };

  const handleLoadProject = (proj: SavedTacticalProject) => {
    const safeFormat: Exclude<SportFormatId, "custom"> =
      proj.formatId === "custom" ? "football-11" : proj.formatId;
    setFormatId(safeFormat);
    setFormationId(proj.formation);
    setPitchStyle(proj.pitchStyle);
    setShowAway(proj.showAway);
    setHistory([proj.snapshot]);
    setHistoryIdx(0);
    setSelectedTokenId(null);
    flash(`Loaded "${proj.name}"`);
  };

  const handleDeleteProject = (id: string) => {
    const nextList = projects.filter((p) => p.id !== id);
    setProjects(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage errors
    }
  };

  const handleExportPng = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const dataUrl = stage.toDataURL({ pixelRatio: 2 });
    const link = document.createElement("a");
    link.download = `taktikpro-${formatId}-${formationId}.png`;
    link.href = dataUrl;
    link.click();
    flash("Exported PNG image");
  };

  const homeTokens = current.tokens.filter((t) => t.team === "home");

  const toolButtons: {
    id: TacticalTool;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
      { id: "select", label: t("Geser", "Move"), icon: Move },
      { id: "pass", label: t("Umpan", "Pass"), icon: ArrowRight },
      { id: "run", label: t("Lari", "Run"), icon: MoveUpRight },
      { id: "draw", label: t("Gambar", "Draw"), icon: Pencil },
    ];

  return (
    <div className="mx-auto flex max-w-[1520px] flex-col gap-3">
      {/* Compact Dark/Neutral Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Format switcher */}
          <div className="flex items-center rounded-lg border border-line bg-surface-subtle p-0.5">
            {PRIMARY_SPORT_FORMATS.map((f) => {
              const id = f.id as Exclude<SportFormatId, "custom">;
              const active = formatId === id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFormatChange(id)}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-brand text-brand-fg"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {f.shortName}
                </button>
              );
            })}
          </div>

          {/* Formation selector */}
          <select
            aria-label="Select formation"
            value={formationId}
            onChange={(e) => handleFormationChange(e.target.value)}
            className="h-8 rounded-lg border border-line bg-surface-subtle px-2.5 text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {formations.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

          <span className="hidden h-5 w-px bg-line sm:inline-block" />

          {/* Drawing Tools */}
          <div className="flex items-center gap-1">
            {toolButtons.map((btn) => {
              const Icon = btn.icon;
              const active = tool === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setTool(btn.id)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                    active
                      ? "border-brand bg-brand text-brand-fg"
                      : "border-line bg-surface text-ink-secondary hover:bg-surface-hover hover:text-ink"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={historyIdx === 0}
            aria-label="Undo"
            title="Undo"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-hover disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={historyIdx >= history.length - 1}
            aria-label="Redo"
            title="Redo"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-hover disabled:opacity-40"
          >
            <Redo2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleClearDrawings}
            aria-label="Clear drawings"
            title="Clear drawings"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-hover"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleResetFormation}
            aria-label="Reset formation"
            title="Reset positions"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setShowAway((prev) => !prev)}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors",
              showAway
                ? "border-line bg-surface-subtle text-ink"
                : "border-line bg-surface text-ink-muted"
            )}
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">{showAway ? t("Lawan Aktif", "Opp On") : t("Lawan Mati", "Opp Off")}</span>
          </button>

          <button
            type="button"
            onClick={() => setPitchStyle((p) => (p === "slate" ? "grass" : "slate"))}
            className="h-8 rounded-lg border border-line bg-surface px-2.5 text-xs font-medium text-ink hover:bg-surface-hover"
          >
            {pitchStyle === "slate"
              ? "Slate"
              : formatId === "basketball-5"
                ? t("Kayu", "Hardwood")
                : t("Rumput", "Grass")}
          </button>

          <Button
            variant="outline"
            size="sm"
            className="h-8"
            onClick={handleExportPng}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">PNG</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="h-8"
            onClick={() => setSaveOpen(true)}
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Save</span>
          </Button>

          <button
            type="button"
            onClick={() => setPanelOpen((prev) => !prev)}
            aria-label={panelOpen ? "Hide side panel" : "Show side panel"}
            title={panelOpen ? "Maximize pitch" : "Show panel"}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-hover"
          >
            {panelOpen ? (
              <PanelRightClose className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelRightOpen className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Live status feedback */}
      {toastMsg && (
        <div
          role="status"
          className="self-start rounded-full border border-line bg-brand px-3 py-1 text-xs font-medium text-brand-fg"
        >
          {toastMsg}
        </div>
      )}

      {/* Main Pitch Workspace */}
      <div className="grid gap-3 xl:grid-cols-12">
        <div className={cn("min-w-0", panelOpen ? "xl:col-span-9" : "xl:col-span-12")}>
          <KonvaPitch
            formatId={formatId}
            pitchStyle={pitchStyle}
            tool={tool}
            showAway={showAway}
            tokens={current.tokens}
            annotations={current.annotations}
            selectedTokenId={selectedTokenId}
            stageRef={stageRef}
            onSelectToken={setSelectedTokenId}
            onMoveToken={handleMoveToken}
            onAddAnnotation={handleAddAnnotation}
          />
          <p className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-ink-muted">
            <span>
              {tool === "select"
                ? t("Geser pemain atau bola untuk mengatur posisi. Klik marker untuk mengganti pemain.", "Drag players or the ball to reposition. Click a marker to assign a squad player.")
                : tool === "pass"
                  ? t("Klik dan tarik di lapangan untuk menggambar panah umpan.", "Click and drag on the pitch to draw a solid passing arrow.")
                  : tool === "run"
                    ? t("Klik dan tarik di lapangan untuk menggambar panah pergerakan.", "Click and drag on the pitch to draw a dashed movement arrow.")
                    : t("Klik dan tarik bebas di lapangan untuk membuat sketsa area.", "Click and drag freely on the pitch to sketch shapes or zones.")}
            </span>
            <span className="tabular-nums">
              {homeTokens.length} {t("marker tim", "home markers")} · {current.annotations.length} {t("coretan", "drawings")}
            </span>
          </p>
        </div>

        {/* Toggleable Compact Right Panel */}
        {panelOpen && (
          <aside className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface xl:col-span-3">
            <div className="grid grid-cols-2 border-b border-line text-xs font-medium">
              <button
                type="button"
                onClick={() => setPanelTab("players")}
                className={cn(
                  "flex items-center justify-center gap-1.5 py-3 transition-colors",
                  panelTab === "players"
                    ? "border-b-2 border-ink font-semibold text-ink"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Pemain", "Players")}
              </button>
              <button
                type="button"
                onClick={() => setPanelTab("projects")}
                className={cn(
                  "flex items-center justify-center gap-1.5 py-3 transition-colors",
                  panelTab === "projects"
                    ? "border-b-2 border-ink font-semibold text-ink"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Tersimpan", "Saved")} ({projects.length})
              </button>
            </div>

            {panelTab === "players" ? (
              <div className="flex flex-1 flex-col">
                {/* Selected token editor */}
                {selectedToken && selectedToken.team !== "ball" && (
                  <div className="space-y-2.5 border-b border-line bg-surface-subtle p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink">
                        {t("Dipilih", "Selected")}: #{selectedToken.number} ({selectedToken.position})
                      </span>
                      <span className="text-[11px] uppercase text-ink-muted">
                        {selectedToken.team}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="tok-label" className="text-[11px] text-ink-secondary">
                        {t("Label tampilan", "Display label")}
                      </Label>
                      <Input
                        id="tok-label"
                        value={selectedToken.label}
                        onChange={(e) =>
                          handleUpdateTokenLabel(selectedToken.id, e.target.value)
                        }
                        className="h-8 text-xs"
                      />
                    </div>

                    {selectedToken.team === "home" && (
                      <div className="space-y-1">
                        <Label htmlFor="tok-assign" className="text-[11px] text-ink-secondary">
                          Assign Arsenal player
                        </Label>
                        <select
                          id="tok-assign"
                          defaultValue=""
                          onChange={(e) => {
                            if (e.target.value) {
                              handleAssignPlayer(selectedToken.id, e.target.value);
                              e.target.value = "";
                            }
                          }}
                          className="flex h-8 w-full rounded-md border border-line bg-surface px-2 text-xs text-ink focus:border-ink focus:outline-none"
                        >
                          <option value="">Choose player...</option>
                          {MONO_PLAYERS.map((p) => (
                            <option key={p.id} value={p.id}>
                              #{p.number} {p.shortName} ({p.position})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                )}

                <ul className="soft-scroll flex-1 divide-y divide-line overflow-y-auto max-h-[420px]">
                  {homeTokens.map((tok) => {
                    const active = tok.id === selectedTokenId;
                    return (
                      <li key={tok.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedTokenId(tok.id)}
                          className={cn(
                            "flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs transition-colors",
                            active ? "bg-surface-hover font-semibold" : "hover:bg-surface-subtle"
                          )}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-strong bg-brand text-[10px] font-bold text-brand-fg tabular-nums">
                              {tok.number}
                            </span>
                            <span className="truncate text-ink">{tok.label}</span>
                          </span>
                          <span className="shrink-0 text-[11px] text-ink-muted">
                            {tok.position}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <ul className="soft-scroll flex-1 divide-y divide-line overflow-y-auto max-h-[520px]">
                {projects.length === 0 ? (
                  <li className="px-4 py-8 text-center text-xs text-ink-muted">
                    No saved projects yet.
                  </li>
                ) : (
                  projects.map((proj) => (
                    <li key={proj.id} className="p-3.5 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleLoadProject(proj)}
                          className="text-left hover:underline"
                        >
                          <p className="text-xs font-semibold text-ink">
                            {proj.name}
                          </p>
                          <p className="text-[11px] text-ink-muted">
                            {proj.formatId} · {proj.formation} · {proj.updatedAt}
                          </p>
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${proj.name}`}
                          onClick={() => handleDeleteProject(proj.id)}
                          className="rounded p-1 text-ink-muted hover:bg-surface-hover hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      {proj.notes && (
                        <p className="text-[11px] leading-relaxed text-ink-secondary">
                          {proj.notes}
                        </p>
                      )}
                    </li>
                  ))
                )}
              </ul>
            )}
          </aside>
        )}
      </div>

      {/* Save Tactical Project Modal */}
      <Dialog open={saveOpen} onOpenChange={setSaveOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("Simpan proyek taktik", "Save tactical project")}</DialogTitle>
            <DialogDescription>
              {t("Menyimpan posisi pemain, bola, dan coretan secara lokal di browser ini.", "Stores your current positions, ball placement, and drawings locally in this browser.")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveProject} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="tp-name">{t("Nama proyek", "Project name")}</Label>
              <Input
                id="tp-name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder={`e.g. ${formationId} High Press vs Real Madrid`}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tp-notes">{t("Catatan taktik (opsional)", "Tactical notes (optional)")}</Label>
              <textarea
                id="tp-notes"
                rows={3}
                value={projectNotes}
                onChange={(e) => setProjectNotes(e.target.value)}
                placeholder="Pressing triggers, rest defense notes, or set-piece roles"
                className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setSaveOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save project
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
