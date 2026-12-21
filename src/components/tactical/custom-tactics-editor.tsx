"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Copy,
  Eraser,
  Minus,
  MousePointer2,
  MoveUpRight,
  Pause,
  Play,
  Plus,
  Presentation,
  Save,
  Square,
  StickyNote,
  Trash2,
  Undo2,
  Users,
  Waves,
} from "lucide-react";
import {
  FootballPitch,
  type FootballPitchHandle,
} from "@/components/tactical/football-pitch";
import {
  ARSENAL_ROSTER_LIST,
  resolveArsenalAvatar,
} from "@/data/mock/arsenal-avatars";
import {
  CATEGORY_META,
  DIFFICULTY_OPTIONS,
  easeInOutCubic,
  FORMATION_PRESETS,
  lerp,
  type CustomTacticFrame,
  type CustomTacticSettings,
  type EditorTool,
  type PitchTheme,
  type PlayerDisplayMode,
  type Point2D,
  type SavedCustomTactic,
  type TacticArrow,
  type TacticCategory,
  type TacticDefenseLine,
  type TacticDifficulty,
  type TacticPlayer,
  type TacticZone,
} from "@/components/tactical/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface CustomTacticsEditorProps {
  initialTactic?: SavedCustomTactic | null;
  onSave: (tactic: SavedCustomTactic) => void;
  onPreview: (tactic: SavedCustomTactic, autoPlay: boolean, learningMode: boolean) => void;
}

let editorIdSeq = 0;
function nextEditorId(prefix: string): string {
  editorIdSeq += 1;
  return `${prefix}-${Date.now()}-${editorIdSeq}`;
}

function createFromFormation(formationKey: string): {
  players: TacticPlayer[];
  positions: Record<string, Point2D>;
} {
  const preset = FORMATION_PRESETS[formationKey] ?? FORMATION_PRESETS["4-3-3"];
  const players: TacticPlayer[] = preset.players.map((p) => ({
    id: p.id,
    team: p.team,
    number: p.number,
    position: p.position,
    label: p.position,
  }));
  const positions: Record<string, Point2D> = {};
  for (const p of preset.players) {
    positions[p.id] = { x: p.x, y: p.y };
  }
  return { players, positions };
}

function buildBlankDraft(): SavedCustomTactic {
  const { players, positions } = createFromFormation("4-3-3");
  return {
    id: `custom-${Date.now()}`,
    status: "draft",
    updatedAt: new Date().toISOString(),
    settings: {
      name: "",
      category: "menyerang",
      formation: "4-3-3",
      difficulty: "Pemula",
      description: "",
      trainingGoal: "",
      playerInstruction: "",
      recommendedAge: "U-10 s.d. U-14",
    },
    players,
    frames: [
      {
        id: `frame-${Date.now()}-1`,
        title: "Langkah 1: Posisi Awal",
        instruction: "Atur posisi awal pemain dan mulai pergerakan dari lini belakang.",
        coachTip: "Pastikan jarak antarpemain seimbang sebelum bola mulai bergerak.",
        durationMs: 2600,
        activePlayerIds: ["h-1", "h-4"],
        playerPositions: positions,
        ball: { x: 100, y: 310 },
        arrows: [],
        zones: [],
        defenseLines: [],
        notes: [],
      },
    ],
  };
}

export function CustomTacticsEditor({
  initialTactic,
  onSave,
  onPreview,
}: CustomTacticsEditorProps) {
  const [draft, setDraft] = useState<SavedCustomTactic>(() =>
    initialTactic ? JSON.parse(JSON.stringify(initialTactic)) : buildBlankDraft()
  );
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [selectedTool, setSelectedTool] = useState<EditorTool>("select");
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [pitchTheme, setPitchTheme] = useState<PitchTheme>("grass");
  const [displayMode, setDisplayMode] = useState<PlayerDisplayMode>("photo");
  const [showAway, setShowAway] = useState(true);
  const [rightTab, setRightTab] = useState<"players" | "settings">("players");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState("");
  const [undoStack, setUndoStack] = useState<SavedCustomTactic[]>([]);

  // Inline preview playback across frames (direct DOM ref for zero-lag 60fps)
  const pitchRef = useRef<FootballPitchHandle>(null);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const previewProgressRef = useRef(0);
  const previewIdxRef = useRef(0);
  const spinRef = useRef(0);
  const scratchPosRef = useRef<Record<string, Point2D>>({});

  const safeIdx = Math.min(activeFrameIdx, Math.max(0, draft.frames.length - 1));
  const currentFrame = draft.frames[safeIdx];

  const flash = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg((prev) => (prev === msg ? null : prev)), 2400);
  };

  const pushUndo = () => {
    setUndoStack((stack) => [...stack.slice(-19), JSON.parse(JSON.stringify(draft))]);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setDraft(prev);
    setUndoStack((s) => s.slice(0, -1));
    flash("Perubahan dibatalkan");
  };

  // Inline preview loop (zero React re-renders per frame)
  useEffect(() => {
    previewIdxRef.current = safeIdx;
  }, [safeIdx]);

  useEffect(() => {
    if (!isPreviewPlaying || draft.frames.length < 2) {
      lastTimeRef.current = null;
      return;
    }
    const tick = (now: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = Math.min(50, now - lastTimeRef.current);
      lastTimeRef.current = now;
      const idx = previewIdxRef.current;
      const cur = draft.frames[idx];
      const prev = idx > 0 ? draft.frames[idx - 1] : cur;
      const dur = cur?.durationMs ?? 2500;
      const next = previewProgressRef.current + dt / dur;
      const clamped = Math.min(1, next);
      const t = easeInOutCubic(clamped);

      const posBuf = scratchPosRef.current;
      for (const p of draft.players) {
        const start = prev.playerPositions[p.id] ?? { x: 500, y: 310 };
        const end = cur.playerPositions[p.id] ?? start;
        posBuf[p.id] = { x: lerp(start.x, end.x, t), y: lerp(start.y, end.y, t) };
      }
      const ballFrom = prev.ball;
      const ballTo = cur.ball;
      const dist = Math.hypot(ballTo.x - ballFrom.x, ballTo.y - ballFrom.y);
      const ballT = 1 - Math.pow(1 - clamped, 3);
      const ballPt = { x: lerp(ballFrom.x, ballTo.x, ballT), y: lerp(ballFrom.y, ballTo.y, ballT) };
      const lift = dist > 100 ? Math.sin(Math.PI * clamped) * Math.min(8, dist * 0.025) : 0;
      pitchRef.current?.setFrame(posBuf, ballPt, spinRef.current + dist * 2 * ballT, lift);

      if (next >= 1) {
        spinRef.current += dist * 2;
        if (idx < draft.frames.length - 1) {
          previewIdxRef.current = idx + 1;
          previewProgressRef.current = 0;
          setActiveFrameIdx(idx + 1);
        } else {
          previewProgressRef.current = 1;
          setIsPreviewPlaying(false);
          return;
        }
      } else {
        previewProgressRef.current = next;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isPreviewPlaying, draft.frames, draft.players]);

  const updateSettings = (patch: Partial<CustomTacticSettings>) => {
    setDraft((d) => ({ ...d, settings: { ...d.settings, ...patch } }));
  };

  const updateCurrentFrame = (updater: (f: CustomTacticFrame) => CustomTacticFrame) => {
    setDraft((d) => ({
      ...d,
      frames: d.frames.map((f, idx) => (idx === safeIdx ? updater(f) : f)),
    }));
  };

  const handleApplyFormation = (formationKey: string) => {
    pushUndo();
    const { players, positions } = createFromFormation(formationKey);
    setDraft((d) => ({
      ...d,
      settings: { ...d.settings, formation: formationKey },
      players,
      frames: d.frames.map((f, idx) =>
        idx === safeIdx ? { ...f, playerPositions: positions } : f
      ),
    }));
    setSelectedPlayerId(null);
    flash(`Formasi ${formationKey} diterapkan`);
  };

  const handleAddPlayer = (team: "home" | "away") => {
    pushUndo();
    const teamPlayers = draft.players.filter((p) => p.team === team);
    const maxNum = teamPlayers.reduce((m, p) => Math.max(m, p.number), 0);
    const id = `${team === "home" ? "h" : "a"}-${Date.now()}`;
    const newPlayer: TacticPlayer = {
      id,
      team,
      number: maxNum + 1,
      position: team === "home" ? "CM" : "OPP",
      label: team === "home" ? "CM" : `Lawan ${maxNum + 1}`,
    };
    const spawnPos: Point2D = {
      x: team === "home" ? 420 : 620,
      y: 260 + ((teamPlayers.length * 32) % 120),
    };
    setDraft((d) => ({
      ...d,
      players: [...d.players, newPlayer],
      frames: d.frames.map((f) => ({
        ...f,
        playerPositions: { ...f.playerPositions, [id]: { ...spawnPos } },
      })),
    }));
    setSelectedPlayerId(id);
    flash(`Pemain ${team === "home" ? "Tim Kita" : "Lawan"} #${newPlayer.number} ditambahkan`);
  };

  const handleDeleteSelectedPlayer = () => {
    if (!selectedPlayerId) return;
    pushUndo();
    setDraft((d) => ({
      ...d,
      players: d.players.filter((p) => p.id !== selectedPlayerId),
      frames: d.frames.map((f) => {
        const nextPos = { ...f.playerPositions };
        delete nextPos[selectedPlayerId];
        return {
          ...f,
          playerPositions: nextPos,
          activePlayerIds: f.activePlayerIds.filter((id) => id !== selectedPlayerId),
        };
      }),
    }));
    setSelectedPlayerId(null);
    flash("Pemain dihapus");
  };

  const handleUpdatePlayerMeta = (
    playerId: string,
    patch: Partial<Pick<TacticPlayer, "number" | "position" | "label" | "fullName" | "photoUrl">>
  ) => {
    setDraft((d) => ({
      ...d,
      players: d.players.map((p) => (p.id === playerId ? { ...p, ...patch } : p)),
    }));
  };

  const handleToggleActivePlayer = (playerId: string) => {
    updateCurrentFrame((f) => {
      const exists = f.activePlayerIds.includes(playerId);
      return {
        ...f,
        activePlayerIds: exists
          ? f.activePlayerIds.filter((id) => id !== playerId)
          : [...f.activePlayerIds, playerId],
      };
    });
  };

  const handleMovePlayer = (playerId: string, pt: Point2D) => {
    updateCurrentFrame((f) => ({
      ...f,
      playerPositions: { ...f.playerPositions, [playerId]: pt },
    }));
  };

  const handleMoveBall = (pt: Point2D) => {
    updateCurrentFrame((f) => ({ ...f, ball: pt }));
  };

  const handleAddArrow = (arrow: TacticArrow) => {
    pushUndo();
    updateCurrentFrame((f) => ({ ...f, arrows: [...f.arrows, arrow] }));
  };

  const handleAddZone = (zone: TacticZone) => {
    pushUndo();
    updateCurrentFrame((f) => ({ ...f, zones: [...f.zones, zone] }));
  };

  const handleAddDefenseLine = (line: TacticDefenseLine) => {
    pushUndo();
    updateCurrentFrame((f) => ({ ...f, defenseLines: [...f.defenseLines, line] }));
  };

  const handleAddNote = (pt: Point2D) => {
    const text = noteInput.trim() || "Catatan";
    pushUndo();
    updateCurrentFrame((f) => ({
      ...f,
      notes: [...f.notes, { id: `note-${Date.now()}`, x: pt.x, y: pt.y, text }],
    }));
    setNoteInput("");
  };

  const handleDeleteNote = (noteId: string) => {
    pushUndo();
    updateCurrentFrame((f) => ({
      ...f,
      notes: f.notes.filter((n) => n.id !== noteId),
    }));
  };

  const handleClearDrawings = () => {
    pushUndo();
    updateCurrentFrame((f) => ({
      ...f,
      arrows: [],
      zones: [],
      defenseLines: [],
      notes: [],
    }));
    flash("Coretan frame dibersihkan");
  };

  // Frame Animation Management
  const handleAddFrame = () => {
    pushUndo();
    const clonedPositions = Object.fromEntries(
      Object.entries(currentFrame.playerPositions).map(([k, v]) => [k, { ...v }])
    );
    const nextIdx = draft.frames.length + 1;
    const newFrame: CustomTacticFrame = {
      id: `frame-${Date.now()}`,
      title: `Langkah ${nextIdx}`,
      instruction: "",
      coachTip: "",
      durationMs: 2600,
      activePlayerIds: [...currentFrame.activePlayerIds],
      playerPositions: clonedPositions,
      ball: { ...currentFrame.ball },
      arrows: [],
      zones: [],
      defenseLines: currentFrame.defenseLines.map((dl) => ({
        ...dl,
        points: [{ ...dl.points[0] }, { ...dl.points[1] }],
      })),
      notes: [],
    };
    setDraft((d) => ({ ...d, frames: [...d.frames, newFrame] }));
    setActiveFrameIdx(draft.frames.length);
    previewProgressRef.current = 0;
    flash(`Frame ${nextIdx} dibuat`);
  };

  const handleDuplicateFrame = (idx: number) => {
    pushUndo();
    const src = draft.frames[idx];
    const copy: CustomTacticFrame = {
      ...JSON.parse(JSON.stringify(src)),
      id: nextEditorId("frame"),
      title: `${src.title} (Salinan)`,
    };
    const nextFrames = [...draft.frames];
    nextFrames.splice(idx + 1, 0, copy);
    setDraft((d) => ({ ...d, frames: nextFrames }));
    setActiveFrameIdx(idx + 1);
    flash("Frame diduplikasi");
  };

  const handleDeleteFrame = (idx: number) => {
    if (draft.frames.length <= 1) return;
    pushUndo();
    setDraft((d) => ({
      ...d,
      frames: d.frames.filter((_, i) => i !== idx),
    }));
    setActiveFrameIdx((prev) => Math.max(0, Math.min(prev, draft.frames.length - 2)));
    flash("Frame dihapus");
  };

  const handleSaveStatus = (status: "draft" | "saved") => {
    const resolvedName =
      draft.settings.name.trim() ||
      (status === "draft" ? "Draft Taktik Baru" : `Taktik ${draft.settings.formation}`);
    const payload: SavedCustomTactic = {
      ...draft,
      status,
      settings: { ...draft.settings, name: resolvedName },
      updatedAt: new Date().toISOString(),
    };
    setDraft(payload);
    onSave(payload);
    flash(status === "draft" ? "Draft disimpan" : `Taktik "${resolvedName}" tersimpan`);
  };

  const displayedPositions = currentFrame.playerPositions;
  const displayedBall = currentFrame.ball;

  const selectedPlayer = draft.players.find((p) => p.id === selectedPlayerId) ?? null;

  const toolItems: { id: EditorTool; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "select", label: "Geser", icon: MousePointer2 },
    { id: "pass", label: "Passing", icon: ArrowRight },
    { id: "run", label: "Lari", icon: MoveUpRight },
    { id: "dribble", label: "Dribble", icon: Waves },
    { id: "zone", label: "Area", icon: Square },
    { id: "defenseLine", label: "Garis Bek", icon: Minus },
    { id: "note", label: "Catatan", icon: StickyNote },
  ];

  return (
    <div className="space-y-4">
      {/* Clean Single-Row Top Action Bar on Desktop */}
      <div className="flex flex-col gap-2.5 border-b border-line pb-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-2 min-w-0 xl:flex-nowrap">
          <Input
            value={draft.settings.name}
            onChange={(e) => updateSettings({ name: e.target.value })}
            placeholder="Nama taktik..."
            aria-label="Nama taktik"
            className="h-9 w-full sm:w-48 bg-surface text-xs font-medium shrink-0"
          />
          <select
            aria-label="Pilih formasi awal"
            value={draft.settings.formation}
            onChange={(e) => handleApplyFormation(e.target.value)}
            className="h-9 shrink-0 rounded-md border border-line bg-surface px-2 text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {Object.entries(FORMATION_PRESETS).map(([key, def]) => (
              <option key={key} value={key}>
                {def.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() =>
              setDisplayMode((m) => (m === "photo" ? "marker" : "photo"))
            }
            aria-pressed={displayMode === "photo"}
            className={cn(
              "h-9 shrink-0 rounded-md border px-2.5 text-xs font-medium transition-colors whitespace-nowrap",
              displayMode === "photo"
                ? "border-brand bg-brand text-brand-fg font-semibold"
                : "border-line bg-surface text-ink hover:bg-surface-subtle"
            )}
          >
            {displayMode === "photo" ? "Foto Arsenal" : "Marker"}
          </button>
          <button
            type="button"
            onClick={() => setPitchTheme((t) => (t === "grass" ? "slate" : "grass"))}
            className="h-9 shrink-0 rounded-md border border-line bg-surface px-2.5 text-xs font-medium text-ink hover:bg-surface-subtle"
          >
            {pitchTheme === "grass" ? "Hijau" : "Slate"}
          </button>
          <button
            type="button"
            onClick={() => setShowAway((p) => !p)}
            aria-pressed={showAway}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2.5 text-xs font-medium text-ink hover:bg-surface-subtle whitespace-nowrap"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showAway ? "Lawan" : "Lawan Off"}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 xl:flex-nowrap">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9 px-2.5 text-xs"
            onClick={() => handleSaveStatus("draft")}
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            Draft
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9 px-2.5 text-xs"
            onClick={() => onPreview(draft, true, false)}
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Preview
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9 px-2.5 text-xs"
            onClick={() => onPreview(draft, true, true)}
          >
            <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
            Presentasi
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="h-9 px-3 text-xs"
            onClick={() => handleSaveStatus("saved")}
          >
            Simpan
          </Button>
        </div>
      </div>

      {statusMsg && (
        <p role="status" className="inline-block rounded-md bg-brand px-3 py-1 text-xs font-medium text-brand-fg">
          {statusMsg}
        </p>
      )}

      {/* Drawing Tools Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2">
        <div className="soft-scroll flex items-center gap-1 overflow-x-auto">
          {toolItems.map((tool) => {
            const Icon = tool.icon;
            const active = selectedTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setIsPreviewPlaying(false);
                  setSelectedTool(tool.id);
                }}
                className={cn(
                  "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap",
                  active
                    ? "border-brand bg-brand text-brand-fg"
                    : "border-transparent bg-surface-subtle text-ink-secondary hover:border-line hover:text-ink"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tool.label}</span>
              </button>
            );
          })}
          {selectedTool === "note" && (
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Teks marker lalu klik lapangan..."
              aria-label="Teks marker catatan"
              className="ml-2 h-8 w-52 rounded-md border border-line bg-surface px-2.5 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={undoStack.length === 0}
            aria-label="Batalkan perubahan"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-line px-2.5 text-xs font-medium text-ink hover:bg-surface-subtle disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Undo</span>
          </button>
          <button
            type="button"
            onClick={handleClearDrawings}
            aria-label="Hapus semua coretan di frame ini"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-line px-2.5 text-xs font-medium text-ink hover:bg-surface-subtle"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Bersihkan</span>
          </button>
        </div>
      </div>

      {/* Main Editor Grid */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Left: Pitch + Frame Timeline */}
        <div className="min-w-0 space-y-3 xl:col-span-8">
          <div className="overflow-hidden rounded-2xl shadow-md">
            <FootballPitch
              ref={pitchRef}
              players={draft.players}
              positions={displayedPositions}
              ball={displayedBall}
              arrows={currentFrame.arrows}
              zones={currentFrame.zones}
              defenseLines={currentFrame.defenseLines}
              notes={currentFrame.notes}
              activePlayerIds={currentFrame.activePlayerIds}
              selectedPlayerId={selectedPlayerId}
              displayMode={displayMode}
              pitchTheme={pitchTheme}
              showAway={showAway}
              isEditor={!isPreviewPlaying}
              editorTool={selectedTool}
              onSelectPlayer={setSelectedPlayerId}
              onMovePlayer={handleMovePlayer}
              onMoveBall={handleMoveBall}
              onAddArrow={handleAddArrow}
              onAddZone={handleAddZone}
              onAddDefenseLine={handleAddDefenseLine}
              onAddNote={handleAddNote}
              onDeleteNote={handleDeleteNote}
              className="rounded-none border-0"
            />
          </div>

          <p className="px-1 text-[11px] text-ink-muted">
            {selectedTool === "select"
              ? "Geser pemain atau bola langsung di lapangan. Posisi tersimpan otomatis ke frame yang sedang dipilih."
              : selectedTool === "note"
                ? "Ketik teks marker di toolbar, lalu klik area lapangan untuk menempel catatan. Klik catatan untuk menghapus."
                : "Klik dan tarik di atas lapangan untuk menambahkan elemen taktik pada frame ini."}
          </p>

          {/* Animation Frame Editor Strip */}
          <div className="rounded-xl border border-line bg-surface p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wide text-ink">
                  Frame Animasi ({draft.frames.length})
                </h3>
                <button
                  type="button"
                  disabled={draft.frames.length < 2}
                  onClick={() => {
                    if (!isPreviewPlaying) {
                      previewIdxRef.current = 0;
                      previewProgressRef.current = 0;
                      spinRef.current = 0;
                      setActiveFrameIdx(0);
                    }
                    setIsPreviewPlaying((p) => !p);
                  }}
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-line bg-surface-subtle px-2 text-[11px] font-semibold text-ink hover:bg-surface-hover disabled:opacity-40"
                >
                  {isPreviewPlaying ? (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" /> Stop
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" /> Putar Frame
                    </>
                  )}
                </button>
              </div>
              <Button type="button" variant="outline" size="sm" className="h-8" onClick={handleAddFrame}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Frame Baru
              </Button>
            </div>

            {/* Frame pills */}
            <div className="soft-scroll flex items-stretch gap-2 overflow-x-auto pb-1">
              {draft.frames.map((frame, idx) => {
                const active = idx === safeIdx;
                return (
                  <div
                    key={frame.id}
                    className={cn(
                      "flex shrink-0 flex-col justify-between rounded-lg border p-2.5 min-w-[155px] transition-colors",
                      active
                        ? "border-ink bg-surface"
                        : "border-line bg-surface-subtle hover:border-line-strong"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsPreviewPlaying(false);
                        previewProgressRef.current = 0;
                        setActiveFrameIdx(idx);
                      }}
                      className="text-left"
                    >
                      <p className="text-[11px] font-bold text-ink tabular-nums">
                        Frame {idx + 1}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-ink-secondary max-w-[130px]">
                        {frame.title || `Langkah ${idx + 1}`}
                      </p>
                    </button>
                    <div className="mt-2 flex items-center justify-between gap-1 border-t border-line pt-1.5 text-[10px] text-ink-muted">
                      <span className="tabular-nums">{(frame.durationMs / 1000).toFixed(1)} dtk</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDuplicateFrame(idx)}
                          aria-label={`Duplikasi frame ${idx + 1}`}
                          title="Duplikasi frame"
                          className="rounded p-1 hover:bg-surface-hover hover:text-ink"
                        >
                          <Copy className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={draft.frames.length <= 1}
                          onClick={() => handleDeleteFrame(idx)}
                          aria-label={`Hapus frame ${idx + 1}`}
                          title="Hapus frame"
                          className="rounded p-1 hover:bg-surface-hover hover:text-red-600 disabled:opacity-30"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Active frame metadata editor */}
            <div className="grid gap-3 border-t border-line pt-3 sm:grid-cols-12">
              <div className="space-y-1 sm:col-span-5">
                <Label htmlFor="frame-title" className="text-[11px] text-ink-secondary">
                  Judul Frame {safeIdx + 1}
                </Label>
                <Input
                  id="frame-title"
                  value={currentFrame.title}
                  onChange={(e) =>
                    updateCurrentFrame((f) => ({ ...f, title: e.target.value }))
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-1 sm:col-span-2">
                <Label htmlFor="frame-dur" className="text-[11px] text-ink-secondary">
                  Durasi (dtk)
                </Label>
                <Input
                  id="frame-dur"
                  type="number"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={(currentFrame.durationMs / 1000).toFixed(1)}
                  onChange={(e) => {
                    const sec = Math.max(0.5, Math.min(10, Number(e.target.value) || 2.5));
                    updateCurrentFrame((f) => ({ ...f, durationMs: sec * 1000 }));
                  }}
                  className="h-8 text-xs tabular-nums"
                />
              </div>
              <div className="space-y-1 sm:col-span-5">
                <Label htmlFor="frame-inst" className="text-[11px] text-ink-secondary">
                  Instruksi Anak pada Frame Ini
                </Label>
                <Input
                  id="frame-inst"
                  value={currentFrame.instruction}
                  onChange={(e) =>
                    updateCurrentFrame((f) => ({ ...f, instruction: e.target.value }))
                  }
                  placeholder="Mis. Nomor 6, mendekat minta bola!"
                  className="h-8 text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Players & Settings Inspector */}
        <aside className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface xl:col-span-4">
          <div role="tablist" className="grid grid-cols-2 border-b border-line text-xs font-medium">
            <button
              role="tab"
              type="button"
              aria-selected={rightTab === "players"}
              onClick={() => setRightTab("players")}
              className={cn(
                "py-3 transition-colors",
                rightTab === "players"
                  ? "border-b-2 border-ink font-semibold text-ink"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              Kelola Pemain ({draft.players.length})
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={rightTab === "settings"}
              onClick={() => setRightTab("settings")}
              className={cn(
                "py-3 transition-colors",
                rightTab === "settings"
                  ? "border-b-2 border-ink font-semibold text-ink"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              Pengaturan Taktik
            </button>
          </div>

          {rightTab === "players" ? (
            <div className="flex flex-1 flex-col">
              {/* Add Player Buttons */}
              <div className="grid grid-cols-2 gap-2 border-b border-line p-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs"
                  onClick={() => handleAddPlayer("home")}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                  + Tim Kita
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs"
                  onClick={() => handleAddPlayer("away")}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                  + Lawan
                </Button>
              </div>

              {/* Selected Player Editor */}
              {selectedPlayer && (
                <div className="space-y-3 border-b border-line bg-surface-subtle p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-ink">
                      Edit #{selectedPlayer.number} ({selectedPlayer.team === "home" ? "Biru" : "Merah"})
                    </span>
                    <button
                      type="button"
                      onClick={handleDeleteSelectedPlayer}
                      aria-label="Hapus pemain terpilih"
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      Hapus
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label htmlFor="ed-num" className="text-[11px] text-ink-secondary">
                        Nomor
                      </Label>
                      <Input
                        id="ed-num"
                        type="number"
                        min={1}
                        max={99}
                        value={selectedPlayer.number}
                        onChange={(e) =>
                          handleUpdatePlayerMeta(selectedPlayer.id, {
                            number: Math.max(1, Math.min(99, Number(e.target.value) || 1)),
                          })
                        }
                        className="h-8 text-xs tabular-nums"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="ed-pos" className="text-[11px] text-ink-secondary">
                        Posisi
                      </Label>
                      <Input
                        id="ed-pos"
                        value={selectedPlayer.position}
                        onChange={(e) =>
                          handleUpdatePlayerMeta(selectedPlayer.id, {
                            position: e.target.value.slice(0, 6).toUpperCase(),
                            label: e.target.value.slice(0, 12),
                          })
                        }
                        className="h-8 text-xs"
                      />
                    </div>
                  </div>

                  {selectedPlayer.team === "home" && (
                    <div className="space-y-1">
                      <Label htmlFor="ed-arsenal" className="text-[11px] text-ink-secondary">
                        Pilih Pemain Arsenal
                      </Label>
                      <select
                        id="ed-arsenal"
                        defaultValue=""
                        onChange={(e) => {
                          const picked = ARSENAL_ROSTER_LIST.find(
                            (a) => a.fullName === e.target.value
                          );
                          if (picked) {
                            handleUpdatePlayerMeta(selectedPlayer.id, {
                              number: picked.number,
                              position: picked.position,
                              label: picked.shortName,
                              fullName: picked.fullName,
                              photoUrl: picked.photoUrl,
                            });
                            e.target.value = "";
                          }
                        }}
                        className="h-8 w-full rounded-md border border-line bg-surface px-2 text-xs text-ink focus:border-ink focus:outline-none"
                      >
                        <option value="">Ganti dengan pemain Arsenal...</option>
                        {ARSENAL_ROSTER_LIST.map((a) => (
                          <option key={a.fullName} value={a.fullName}>
                            #{a.number} {a.fullName} ({a.position})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-ink">
                    <input
                      type="checkbox"
                      checked={currentFrame.activePlayerIds.includes(selectedPlayer.id)}
                      onChange={() => handleToggleActivePlayer(selectedPlayer.id)}
                      className="h-4 w-4 rounded border-line"
                    />
                    <span>Highlight sebagai pemain aktif pada frame ini</span>
                  </label>
                </div>
              )}

              {/* Player Roster List */}
              <ul className="soft-scroll flex-1 divide-y divide-line overflow-y-auto max-h-[420px]">
                {draft.players.map((p) => {
                  const selected = p.id === selectedPlayerId;
                  const active = currentFrame.activePlayerIds.includes(p.id);
                  const avatar = displayMode === "photo" ? resolveArsenalAvatar(p) : null;
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedPlayerId(p.id)}
                        className={cn(
                          "flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-xs transition-colors",
                          selected ? "bg-surface-hover font-semibold" : "hover:bg-surface-subtle"
                        )}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {avatar ? (
                            <Image
                              src={avatar.photoUrl}
                              alt={avatar.fullName}
                              width={28}
                              height={28}
                              className={cn(
                                "h-7 w-7 shrink-0 rounded-full border-2 border-[#2563EB] object-cover object-top",
                                active && "ring-2 ring-[#FACC15]"
                              )}
                            />
                          ) : (
                            <span
                              className={cn(
                                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white tabular-nums",
                                p.team === "home" ? "bg-[#2563EB]" : "bg-[#DC2626]",
                                active && "ring-2 ring-[#FACC15]"
                              )}
                            >
                              {p.number}
                            </span>
                          )}
                          <span className="truncate text-ink">
                            {avatar
                              ? `${avatar.shortName} (#${avatar.number} ${p.position})`
                              : `${p.team === "home" ? "Tim Kita" : "Lawan"} (${p.position})`}
                          </span>
                        </span>
                        {active && (
                          <span className="shrink-0 rounded bg-[#FEF9C3] px-1.5 py-0.5 text-[10px] font-bold text-[#111111]">
                            Aktif
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="soft-scroll flex-1 space-y-3.5 overflow-y-auto p-4 text-xs">
              <div className="space-y-1">
                <Label htmlFor="st-name" className="text-[11px] text-ink-secondary">
                  Nama Taktik
                </Label>
                <Input
                  id="st-name"
                  value={draft.settings.name}
                  onChange={(e) => updateSettings({ name: e.target.value })}
                  placeholder="Contoh: Build Up Cepat U-12"
                  className="h-9 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <Label htmlFor="st-cat" className="text-[11px] text-ink-secondary">
                    Kategori
                  </Label>
                  <select
                    id="st-cat"
                    value={draft.settings.category}
                    onChange={(e) =>
                      updateSettings({ category: e.target.value as TacticCategory })
                    }
                    className="h-9 w-full rounded-md border border-line bg-surface px-2 text-xs text-ink focus:border-ink focus:outline-none"
                  >
                    {Object.values(CATEGORY_META).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="st-diff" className="text-[11px] text-ink-secondary">
                    Kesulitan
                  </Label>
                  <select
                    id="st-diff"
                    value={draft.settings.difficulty}
                    onChange={(e) =>
                      updateSettings({ difficulty: e.target.value as TacticDifficulty })
                    }
                    className="h-9 w-full rounded-md border border-line bg-surface px-2 text-xs text-ink focus:border-ink focus:outline-none"
                  >
                    {DIFFICULTY_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="st-age" className="text-[11px] text-ink-secondary">
                  Rekomendasi Usia
                </Label>
                <Input
                  id="st-age"
                  value={draft.settings.recommendedAge}
                  onChange={(e) => updateSettings({ recommendedAge: e.target.value })}
                  placeholder="Contoh: U-10 s.d. U-14"
                  className="h-9 text-xs"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="st-desc" className="text-[11px] text-ink-secondary">
                  Deskripsi Taktik
                </Label>
                <textarea
                  id="st-desc"
                  rows={2}
                  value={draft.settings.description}
                  onChange={(e) => updateSettings({ description: e.target.value })}
                  placeholder="Jelaskan ide utama taktik ini secara singkat..."
                  className="w-full rounded-md border border-line bg-surface px-2.5 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="st-goal" className="text-[11px] text-ink-secondary">
                  Tujuan Latihan
                </Label>
                <textarea
                  id="st-goal"
                  rows={2}
                  value={draft.settings.trainingGoal}
                  onChange={(e) => updateSettings({ trainingGoal: e.target.value })}
                  placeholder="Apa yang ingin dicapai pemain dari latihan ini?"
                  className="w-full rounded-md border border-line bg-surface px-2.5 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="st-inst" className="text-[11px] text-ink-secondary">
                  Instruksi Utama untuk Pemain
                </Label>
                <textarea
                  id="st-inst"
                  rows={2}
                  value={draft.settings.playerInstruction}
                  onChange={(e) => updateSettings({ playerInstruction: e.target.value })}
                  placeholder="Kalimat singkat yang mudah dipahami anak-anak..."
                  className="w-full rounded-md border border-line bg-surface px-2.5 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
