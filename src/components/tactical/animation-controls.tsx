"use client";

import {
  GraduationCap,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import type { PlaybackMode, PlaybackSpeed } from "@/components/tactical/types";
import { cn } from "@/lib/utils";

interface AnimationControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onRestart: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  canPrev: boolean;
  canNext: boolean;
  speed: PlaybackSpeed;
  onSpeedChange: (speed: PlaybackSpeed) => void;
  mode: PlaybackMode;
  onModeChange: (mode: PlaybackMode) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  learningMode: boolean;
  onToggleLearningMode: () => void;
  currentTimeLabel?: string;
  totalTimeLabel?: string;
  timeLabelRef?: React.RefObject<HTMLSpanElement | null>;
}

const SPEEDS: PlaybackSpeed[] = [0.5, 1, 1.5];

export function AnimationControls({
  isPlaying,
  onPlayPause,
  onRestart,
  onPrevStep,
  onNextStep,
  canPrev,
  canNext,
  speed,
  onSpeedChange,
  mode,
  onModeChange,
  isFullscreen,
  onToggleFullscreen,
  learningMode,
  onToggleLearningMode,
  currentTimeLabel,
  totalTimeLabel,
  timeLabelRef,
}: AnimationControlsProps) {
  const cycleSpeed = () => {
    const idx = SPEEDS.indexOf(speed);
    onSpeedChange(SPEEDS[(idx + 1) % SPEEDS.length]);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0E0F10] px-4 py-3 text-white">
      {/* Left: Transport */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onPlayPause}
          aria-label={isPlaying ? "Jeda animasi" : "Putar animasi"}
          className="mr-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111111] transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px] fill-current" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onPrevStep}
          disabled={!canPrev}
          aria-label="Langkah sebelumnya"
          title="Sebelumnya"
          className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-300 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30"
        >
          <SkipBack className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onNextStep}
          disabled={!canNext}
          aria-label="Langkah berikutnya"
          title="Berikutnya"
          className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-300 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30"
        >
          <SkipForward className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onRestart}
          aria-label="Ulangi dari awal"
          title="Ulangi"
          className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {currentTimeLabel && totalTimeLabel && (
          <span
            ref={timeLabelRef}
            className="ml-2 hidden text-[11.5px] font-medium text-neutral-400 tabular-nums sm:inline"
          >
            {currentTimeLabel} / {totalTimeLabel}
          </span>
        )}
      </div>

      {/* Right: Mode, Speed, Learning Mode, Fullscreen */}
      <div className="flex flex-wrap items-center gap-1.5">
        <div
          role="group"
          aria-label="Mode pemutaran"
          className="hidden items-center rounded-md bg-white/10 p-0.5 sm:flex"
        >
          {(
            [
              { id: "auto", label: "Otomatis" },
              { id: "step", label: "Per Langkah" },
            ] as const
          ).map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => onModeChange(m.id)}
                className={cn(
                  "h-7 rounded px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap",
                  active
                    ? "bg-white text-[#111111]"
                    : "text-neutral-300 hover:text-white"
                )}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={mode === "loop"}
          onClick={() => onModeChange(mode === "loop" ? "auto" : "loop")}
          aria-label="Putar berulang (Loop)"
          title="Loop"
          className={cn(
            "flex h-8 items-center gap-1 rounded-md px-2 text-[11px] font-medium transition-colors",
            mode === "loop"
              ? "bg-white text-[#111111]"
              : "text-neutral-300 hover:bg-white/10 hover:text-white"
          )}
        >
          <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden md:inline">Loop</span>
        </button>

        <button
          type="button"
          onClick={cycleSpeed}
          aria-label={`Kecepatan ${speed}x. Klik untuk mengubah.`}
          title="Ganti kecepatan"
          className="h-8 min-w-[42px] rounded-md px-2 text-[11.5px] font-semibold text-neutral-200 tabular-nums transition-colors hover:bg-white/10 hover:text-white"
        >
          {speed}x
        </button>

        <span className="mx-1 hidden h-4 w-px bg-white/15 sm:inline-block" />

        <button
          type="button"
          onClick={onToggleLearningMode}
          aria-pressed={learningMode}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-[11.5px] font-semibold transition-colors whitespace-nowrap",
            learningMode
              ? "bg-[#FACC15] text-[#111111]"
              : "bg-white/10 text-white hover:bg-white/20"
          )}
        >
          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Mode Belajar</span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? "Keluar layar penuh" : "Tampilkan layar penuh"}
          title={isFullscreen ? "Keluar layar penuh" : "Layar penuh"}
          className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
