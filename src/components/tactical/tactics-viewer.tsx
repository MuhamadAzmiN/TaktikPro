"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Bookmark, Edit3 } from "lucide-react";
import {
  FootballPitch,
  type FootballPitchHandle,
} from "@/components/tactical/football-pitch";
import { AnimationControls } from "@/components/tactical/animation-controls";
import { TacticsTimeline } from "@/components/tactical/tactics-timeline";
import { CoachInstruction } from "@/components/tactical/coach-instruction";
import { TacticsStepList } from "@/components/tactical/tactics-step-list";
import { formatTacticFormationLabel } from "@/data/mock/arsenal-avatars";
import {
  CATEGORY_META,
  easeInOutCubic,
  lerp,
  type PitchTheme,
  type PlayerDisplayMode,
  type PlaybackMode,
  type PlaybackSpeed,
  type Point2D,
  type TacticTemplate,
} from "@/components/tactical/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TacticsViewerProps {
  template: TacticTemplate;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  onBack: () => void;
  onEditCopy: () => void;
  backLabel?: string;
  initialLearningMode?: boolean;
  initialAutoPlay?: boolean;
}

/** Natural ball release easing: snappy initial kick, smooth deceleration into teammate's feet. */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** Evaluates a point along a quadratic Bezier curve from A to B with subtle lateral bend. */
function evalCurvedPoint(
  from: Point2D,
  to: Point2D,
  t: number,
  bend: number
): Point2D {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (from.x + to.x) / 2 + nx * bend;
  const cy = (from.y + to.y) / 2 + ny * bend;
  const inv = 1 - t;
  return {
    x: inv * inv * from.x + 2 * inv * t * cx + t * t * to.x,
    y: inv * inv * from.y + 2 * inv * t * cy + t * t * to.y,
  };
}

/** Builds a short fading trailing arc behind the ball during a pass or shot. */
function buildBallTrailPath(
  from: Point2D,
  to: Point2D,
  ballT: number,
  bend: number
): string {
  const tailStart = Math.max(0, ballT - 0.34);
  if (ballT - tailStart < 0.02) return "";
  const segs = 6;
  let d = "";
  for (let i = 0; i <= segs; i++) {
    const u = lerp(tailStart, ballT, i / segs);
    const pt = evalCurvedPoint(from, to, u, bend);
    d += i === 0 ? `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}` : ` L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
  }
  return d;
}

export function TacticsViewer({
  template,
  isBookmarked = false,
  onToggleBookmark,
  onBack,
  onEditCopy,
  backLabel = "Template",
  initialLearningMode = false,
  initialAutoPlay = false,
}: TacticsViewerProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const pitchRef = useRef<FootballPitchHandle>(null);
  const activeBarRef = useRef<HTMLDivElement>(null);
  const timeLabelRef = useRef<HTMLSpanElement>(null);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const stepIndexRef = useRef(0);
  const spinAccumRef = useRef(0);
  const scratchPositionsRef = useRef<Record<string, Point2D>>({});

  const [stepIndex, setStepIndex] = useState(0);
  const [staticProgress, setStaticProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(initialAutoPlay);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [mode, setMode] = useState<PlaybackMode>("auto");
  const [learningMode, setLearningMode] = useState(initialLearningMode);
  const [displayMode, setDisplayMode] = useState<PlayerDisplayMode>(
    initialLearningMode ? "learning" : "photo"
  );
  const [pitchTheme, setPitchTheme] = useState<PitchTheme>("grass");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const steps = template.steps;
  const safeStepIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIndex];
  const prevStep = safeStepIndex > 0 ? steps[safeStepIndex - 1] : currentStep;

  const totalMs = useMemo(
    () => steps.reduce((acc, s) => acc + (s.durationMs || 2500), 0),
    [steps]
  );

  const formatSec = (ms: number) => `${(ms / 1000).toFixed(1)}d`;

  /** Computes player poses, continuous ball coordinate, spin, and lift for (idx, p). */
  const applyFrameAt = useCallback(
    (idx: number, rawP: number) => {
      const clamped = Math.max(0, Math.min(1, rawP));
      const cur = steps[idx];
      if (!cur) return;
      const prev = idx > 0 ? steps[idx - 1] : cur;

      // Players begin opening up first (0..0.9) for natural anticipation
      const playerT = Math.min(1, clamped / 0.9);
      const playerEase = easeInOutCubic(playerT);
      const posBuf = scratchPositionsRef.current;
      for (const player of template.players) {
        const target = cur.playerPositions[player.id] ?? { x: 500, y: 310 };
        const start = idx === 0 ? target : prev.playerPositions[player.id] ?? target;
        const existing = posBuf[player.id];
        if (existing) {
          existing.x = lerp(start.x, target.x, playerEase);
          existing.y = lerp(start.y, target.y, playerEase);
        } else {
          posBuf[player.id] = {
            x: lerp(start.x, target.x, playerEase),
            y: lerp(start.y, target.y, playerEase),
          };
        }
      }

      // Seamless continuous ball start (avoid teleport between steps)
      const ballFrom = idx === 0 ? cur.ballStart : prev.ballEnd;
      const ballTo = cur.ballEnd;
      const dist = Math.hypot(ballTo.x - ballFrom.x, ballTo.y - ballFrom.y);

      const isPassOrShoot = cur.ballAction === "pass" || cur.ballAction === "shoot";
      // Stagger ball release: passer sets up (0..0.14), releases smoothly (0.14..0.86), receiver cushions (0.86..1.0)
      const releaseNorm = isPassOrShoot
        ? Math.max(0, Math.min(1, (clamped - 0.14) / 0.72))
        : clamped;
      const ballEase = isPassOrShoot ? easeOutCubic(releaseNorm) : playerEase;

      // Subtle lateral curve on longer passes/crosses/shots so trajectories feel alive
      const curveBend =
        isPassOrShoot && dist > 120
          ? (ballTo.y < ballFrom.y ? -1 : 1) * Math.min(20, dist * 0.085)
          : 0;
      const ballPt = evalCurvedPoint(ballFrom, ballTo, ballEase, curveBend);

      // Subtle natural loft & rotation proportional to travel distance
      const lift =
        isPassOrShoot && dist > 110 && releaseNorm > 0 && releaseNorm < 1
          ? Math.sin(Math.PI * releaseNorm) * Math.min(10, dist * 0.032)
          : 0;
      const spin = spinAccumRef.current + dist * 2.2 * ballEase;

      const trailPath =
        isPassOrShoot && dist > 60 && releaseNorm > 0.02
          ? buildBallTrailPath(ballFrom, ballTo, ballEase, curveBend)
          : "";
      const trailOpacity =
        trailPath && releaseNorm < 0.99 ? Math.sin(Math.PI * Math.min(1, releaseNorm)) * 0.9 : 0;

      pitchRef.current?.setFrame(posBuf, ballPt, spin, lift, trailPath, trailOpacity);

      if (activeBarRef.current) {
        activeBarRef.current.style.width = `${(clamped * 100).toFixed(2)}%`;
      }
      if (timeLabelRef.current) {
        let elapsed = 0;
        for (let i = 0; i < idx; i++) elapsed += steps[i]?.durationMs || 2500;
        elapsed += (cur.durationMs || 2500) * clamped;
        timeLabelRef.current.textContent = `${(elapsed / 1000).toFixed(1)}d / ${(totalMs / 1000).toFixed(1)}d`;
      }
    },
    [steps, template.players, totalMs]
  );

  // Sync refs when step index changes
  useEffect(() => {
    stepIndexRef.current = safeStepIndex;
    applyFrameAt(safeStepIndex, progressRef.current);
  }, [safeStepIndex, applyFrameAt, displayMode, learningMode, pitchTheme]);

  // Ultra-smooth 60-120fps animation loop with ZERO React re-renders per frame
  useEffect(() => {
    if (!isPlaying || steps.length === 0) {
      lastTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      // Clamp frame delta (max 50ms) to avoid huge jumps after tab switching
      const deltaMs = Math.min(50, now - lastTimeRef.current);
      lastTimeRef.current = now;

      const idx = stepIndexRef.current;
      const cur = steps[idx];
      const stepDuration = cur?.durationMs ?? 2800;
      const next = progressRef.current + (deltaMs * speed) / stepDuration;

      if (next >= 1) {
        // Carry over ball spin cleanly across step transition
        const prev = idx > 0 ? steps[idx - 1] : cur;
        const from = idx === 0 ? cur.ballStart : prev.ballEnd;
        spinAccumRef.current += Math.hypot(cur.ballEnd.x - from.x, cur.ballEnd.y - from.y) * 2.1;

        if (mode === "step") {
          progressRef.current = 1;
          applyFrameAt(idx, 1);
          setStaticProgress(1);
          setIsPlaying(false);
          return;
        }
        if (idx < steps.length - 1) {
          const nextIdx = idx + 1;
          stepIndexRef.current = nextIdx;
          progressRef.current = 0;
          setStepIndex(nextIdx);
          setStaticProgress(0);
          applyFrameAt(nextIdx, 0);
        } else if (mode === "loop") {
          stepIndexRef.current = 0;
          progressRef.current = 0;
          spinAccumRef.current = 0;
          setStepIndex(0);
          setStaticProgress(0);
          applyFrameAt(0, 0);
        } else {
          progressRef.current = 1;
          applyFrameAt(idx, 1);
          setStaticProgress(1);
          setIsPlaying(false);
          return;
        }
      } else {
        progressRef.current = next;
        applyFrameAt(idx, next);
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, speed, mode, steps, applyFrameAt]);

  // Keyboard shortcuts for coaches presenting live
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.code === "Space") {
        e.preventDefault();
        if (
          !isPlaying &&
          stepIndexRef.current === steps.length - 1 &&
          progressRef.current >= 0.99
        ) {
          stepIndexRef.current = 0;
          progressRef.current = 0;
          spinAccumRef.current = 0;
          setStepIndex(0);
          setStaticProgress(0);
          applyFrameAt(0, 0);
        }
        setIsPlaying((p) => !p);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        setIsPlaying(false);
        const nextIdx = Math.min(steps.length - 1, stepIndexRef.current + 1);
        stepIndexRef.current = nextIdx;
        progressRef.current = 0;
        setStepIndex(nextIdx);
        setStaticProgress(0);
        applyFrameAt(nextIdx, 0);
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        setIsPlaying(false);
        const prevIdx = Math.max(0, stepIndexRef.current - 1);
        stepIndexRef.current = prevIdx;
        progressRef.current = 0;
        setStepIndex(prevIdx);
        setStaticProgress(0);
        applyFrameAt(prevIdx, 0);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPlaying, steps.length, applyFrameAt]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && viewerRef.current) {
        await viewerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Browser may block fullscreen outside user gesture.
    }
  }, []);

  const handlePlayPause = () => {
    if (!isPlaying && stepIndexRef.current === steps.length - 1 && progressRef.current >= 0.99) {
      stepIndexRef.current = 0;
      progressRef.current = 0;
      spinAccumRef.current = 0;
      setStepIndex(0);
      setStaticProgress(0);
      applyFrameAt(0, 0);
    }
    setIsPlaying((p) => !p);
  };

  const handleRestart = () => {
    stepIndexRef.current = 0;
    progressRef.current = 0;
    spinAccumRef.current = 0;
    setStepIndex(0);
    setStaticProgress(0);
    applyFrameAt(0, 0);
    setIsPlaying(true);
  };

  const handlePrevStep = () => {
    setIsPlaying(false);
    const nextIdx = Math.max(0, safeStepIndex - 1);
    stepIndexRef.current = nextIdx;
    progressRef.current = 0;
    setStepIndex(nextIdx);
    setStaticProgress(0);
    applyFrameAt(nextIdx, 0);
  };

  const handleNextStep = () => {
    setIsPlaying(false);
    const nextIdx = Math.min(steps.length - 1, safeStepIndex + 1);
    stepIndexRef.current = nextIdx;
    progressRef.current = 0;
    setStepIndex(nextIdx);
    setStaticProgress(0);
    applyFrameAt(nextIdx, 0);
  };

  const handleSelectStep = (idx: number) => {
    setIsPlaying(false);
    stepIndexRef.current = idx;
    progressRef.current = 0;
    setStepIndex(idx);
    setStaticProgress(0);
    applyFrameAt(idx, 0);
  };

  const handleScrub = (idx: number, ratio: number) => {
    setIsPlaying(false);
    stepIndexRef.current = idx;
    progressRef.current = ratio;
    setStepIndex(idx);
    setStaticProgress(ratio);
    applyFrameAt(idx, ratio);
  };

  // Initial pose for React render (updated imperatively during playback)
  const initialEased = easeInOutCubic(Math.max(0, Math.min(1, staticProgress)));
  const renderPositions = useMemo(() => {
    const out: Record<string, Point2D> = {};
    for (const player of template.players) {
      const target = currentStep?.playerPositions[player.id] ?? { x: 500, y: 310 };
      const start =
        safeStepIndex === 0
          ? target
          : prevStep?.playerPositions[player.id] ?? target;
      out[player.id] = {
        x: lerp(start.x, target.x, initialEased),
        y: lerp(start.y, target.y, initialEased),
      };
    }
    return out;
  }, [template.players, currentStep, prevStep, safeStepIndex, initialEased]);

  const renderBall = useMemo<Point2D>(() => {
    if (!currentStep) return { x: 500, y: 310 };
    const from = safeStepIndex === 0 ? currentStep.ballStart : prevStep.ballEnd;
    const isPassOrShoot = currentStep.ballAction === "pass" || currentStep.ballAction === "shoot";
    const t = isPassOrShoot ? easeOutCubic(staticProgress) : initialEased;
    return {
      x: lerp(from.x, currentStep.ballEnd.x, t),
      y: lerp(from.y, currentStep.ballEnd.y, t),
    };
  }, [currentStep, prevStep, safeStepIndex, staticProgress, initialEased]);

  const elapsedMs =
    steps.slice(0, safeStepIndex).reduce((acc, s) => acc + (s.durationMs || 2500), 0) +
    (currentStep?.durationMs || 2500) * staticProgress;

  const timelineItems = useMemo(
    () =>
      steps.map((s) => ({
        id: s.id,
        title: s.title,
        durationMs: s.durationMs,
      })),
    [steps]
  );

  if (!currentStep) return null;

  return (
    <div
      ref={viewerRef}
      className={cn(
        "space-y-6",
        isFullscreen && "h-screen overflow-y-auto bg-canvas p-4 sm:p-6"
      )}
    >
      {/* Clean Minimal Top Header */}
      <div className="flex flex-col gap-4 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke {backLabel}</span>
          </button>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
              {template.name}
            </h1>
            <p className="text-xs text-ink-muted tabular-nums">
              {CATEGORY_META[template.category].label} · {template.difficulty} · {formatTacticFormationLabel(template.formation, template.players)} · {template.durationMinutes} mnt
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Mode tampilan pemain"
            className="flex items-center rounded-lg border border-line bg-surface-subtle p-0.5"
          >
            {(
              [
                { id: "photo", label: "Foto Arsenal" },
                { id: "marker", label: "Marker" },
                { id: "learning", label: "Karakter" },
              ] as const
            ).map((opt) => {
              const active = displayMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setDisplayMode(opt.id);
                    if (opt.id === "learning") setLearningMode(true);
                    else if (learningMode) setLearningMode(false);
                  }}
                  className={cn(
                    "h-8 rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-surface text-ink shadow-xs font-semibold"
                      : "text-ink-muted hover:text-ink"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPitchTheme((t) => (t === "grass" ? "slate" : "grass"))}
            className="h-9 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle"
          >
            {pitchTheme === "grass" ? "Slate" : "Hijau"}
          </button>

          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? "Hapus dari Koleksi" : "Simpan ke Koleksi"}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg border transition-colors",
                isBookmarked
                  ? "border-ink bg-surface text-ink"
                  : "border-line bg-surface text-ink-muted hover:text-ink"
              )}
            >
              <Bookmark
                className={cn("h-4 w-4", isBookmarked && "fill-current")}
                aria-hidden="true"
              />
            </button>
          )}

          <Button type="button" variant="outline" size="sm" className="h-9" onClick={onEditCopy}>
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </Button>
        </div>
      </div>

      {/* Mode Belajar Kid-Friendly Prompt */}
      {learningMode && (
        <CoachInstruction
          step={currentStep}
          stepIndex={safeStepIndex}
          totalSteps={steps.length}
          players={template.players}
          learningMode
        />
      )}

      {/* Main Theater + Editorial Side Column */}
      <div className="grid gap-8 xl:grid-cols-12">
        <div
          className={cn(
            "min-w-0 space-y-4",
            learningMode ? "xl:col-span-12" : "xl:col-span-8"
          )}
        >
          <div className="overflow-hidden rounded-2xl bg-[#0E0F10] shadow-md">
            <FootballPitch
              ref={pitchRef}
              players={template.players}
              positions={renderPositions}
              ball={renderBall}
              arrows={currentStep.arrows}
              zones={currentStep.zones}
              defenseLines={currentStep.defenseLines}
              notes={currentStep.notes}
              activePlayerIds={currentStep.activePlayerIds}
              learningMode={learningMode}
              displayMode={displayMode}
              pitchTheme={pitchTheme}
              className="rounded-none border-0"
            />

            <TacticsTimeline
              items={timelineItems}
              activeIndex={safeStepIndex}
              progress={staticProgress}
              onSelectStep={handleSelectStep}
              onScrub={handleScrub}
              activeBarRef={activeBarRef}
              variant="bar"
            />

            <AnimationControls
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onRestart={handleRestart}
              onPrevStep={handlePrevStep}
              onNextStep={handleNextStep}
              canPrev={safeStepIndex > 0}
              canNext={safeStepIndex < steps.length - 1}
              speed={speed}
              onSpeedChange={setSpeed}
              mode={mode}
              onModeChange={setMode}
              isFullscreen={isFullscreen}
              onToggleFullscreen={handleToggleFullscreen}
              learningMode={learningMode}
              onToggleLearningMode={() =>
                setLearningMode((prev) => {
                  const next = !prev;
                  setDisplayMode(next ? "learning" : "photo");
                  return next;
                })
              }
              currentTimeLabel={formatSec(elapsedMs)}
              totalTimeLabel={formatSec(totalMs)}
              timeLabelRef={timeLabelRef}
            />
          </div>

          <TacticsTimeline
            items={timelineItems}
            activeIndex={safeStepIndex}
            progress={staticProgress}
            onSelectStep={handleSelectStep}
            variant="tabs"
          />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" /> Tim Kita
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" /> Lawan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FACC15]" /> Aktif
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-px w-4 bg-ink" /> Umpan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-px w-4 border-t border-dashed border-amber-500" /> Lari
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-px w-4 bg-orange-400" /> Dribble
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-px w-4 bg-red-500" /> Tembak
            </span>
            {displayMode === "photo" && (
              <span className="sm:ml-auto">Foto Arsenal: Wikimedia Commons</span>
            )}
          </div>
        </div>

        {!learningMode && (
          <div className="xl:col-span-4">
            <CoachInstruction
              step={currentStep}
              stepIndex={safeStepIndex}
              totalSteps={steps.length}
              players={template.players}
              learningMode={false}
              photoMode={displayMode === "photo"}
            />
          </div>
        )}
      </div>

      {!learningMode && !isFullscreen && (
        <TacticsStepList
          template={template}
          activeStepIndex={safeStepIndex}
          onSelectStep={handleSelectStep}
          photoMode={displayMode === "photo"}
        />
      )}
    </div>
  );
}
