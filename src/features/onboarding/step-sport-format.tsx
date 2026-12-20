"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { ALL_SPORT_FORMATS } from "@/lib/sport-formats";
import { useTaktikStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface StepSportFormatProps {
  onBack: () => void;
  onNext: () => void;
}

export function StepSportFormat({ onBack, onNext }: StepSportFormatProps) {
  const formatId = useTaktikStore((s) => s.onboarding.formatId);
  const customPlayersOnField = useTaktikStore(
    (s) => s.onboarding.customPlayersOnField
  );
  const updateOnboarding = useTaktikStore((s) => s.updateOnboarding);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">
          Step 2 of 6
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
          Select your sport format
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          This sets your pitch dimensions, position codes, default formations, and
          match lineup slots across the app.
        </p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {ALL_SPORT_FORMATS.map((format) => {
          const selected = format.id === formatId;
          return (
            <button
              key={format.id}
              type="button"
              onClick={() => updateOnboarding({ formatId: format.id })}
              className={cn(
                "relative flex flex-col items-start rounded-xl border p-4 text-left transition-colors cursor-pointer",
                selected
                  ? "border-brand bg-brand-soft/45 ring-1 ring-brand/20"
                  : "border-line bg-surface hover:border-line-strong hover:bg-surface-subtle"
              )}
            >
              <div className="flex w-full items-start justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    {format.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-brand">
                    {format.pitchLabel} · {format.dimensionsLabel}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                    selected
                      ? "border-brand bg-brand text-white"
                      : "border-line-strong bg-surface"
                  )}
                >
                  {selected && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                {format.description}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-1 border-t border-line pt-2.5 w-full">
                <span className="mr-1 text-[10px] font-semibold text-ink-muted">
                  {format.playersOnField} on pitch:
                </span>
                {format.positions.slice(0, 5).map((pos) => (
                  <span
                    key={pos}
                    className="rounded bg-surface border border-line px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary"
                  >
                    {pos}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {formatId === "custom" && (
        <div className="rounded-xl border border-line bg-surface-subtle p-4">
          <div className="max-w-xs space-y-1.5">
            <Label htmlFor="custom-players">Players on field (per side)</Label>
            <Input
              id="custom-players"
              type="number"
              min={3}
              max={15}
              value={customPlayersOnField}
              onChange={(e) => {
                const value = Number(e.target.value);
                if (!Number.isNaN(value)) {
                  updateOnboarding({
                    customPlayersOnField: Math.max(3, Math.min(15, value)),
                  });
                }
              }}
              className="bg-surface tabular-nums"
            />
            <p className="text-[11px] text-ink-secondary">
              Common custom formats: 6v6, 9v9, or school festival rules.
            </p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-line pt-5">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button variant="primary" onClick={onNext}>
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
