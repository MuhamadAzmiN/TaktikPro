"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, PlusCircle, Users } from "lucide-react";
import { useTaktikStore } from "@/lib/store";
import { DEMO_INVITE_CODES } from "@/features/onboarding/constants";
import { SPORT_FORMATS } from "@/lib/sport-formats";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StepTeamModeProps {
  onNext: () => void;
}

export function StepTeamMode({ onNext }: StepTeamModeProps) {
  const onboarding = useTaktikStore((s) => s.onboarding);
  const updateOnboarding = useTaktikStore((s) => s.updateOnboarding);
  const [error, setError] = useState<string | null>(null);

  const normalizedCode = onboarding.inviteCode.trim().toUpperCase();
  const matchedClub = DEMO_INVITE_CODES[normalizedCode];

  const handleContinue = () => {
    setError(null);
    if (onboarding.mode === "join") {
      if (!normalizedCode) {
        setError("Enter a team invite code, or choose one of the demo codes below.");
        return;
      }
      if (!matchedClub) {
        setError("Invite code not found in demo registry. Try GPFC26, SU7PRO, or FUTSAL5.");
        return;
      }
      updateOnboarding({
        teamName: matchedClub.name,
        formatId: matchedClub.formatId,
        category: matchedClub.category,
        location: matchedClub.location,
        season: matchedClub.season,
      });
    }
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">
          Step 1 of 6
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
          How would you like to start?
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Create a new club workspace from scratch, or join an existing team with an
          invite code.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            updateOnboarding({ mode: "create" });
            setError(null);
          }}
          className={cn(
            "flex flex-col items-start rounded-xl border p-5 text-left transition-colors cursor-pointer",
            onboarding.mode === "create"
              ? "border-brand bg-brand-soft/45 ring-1 ring-brand/20"
              : "border-line bg-surface hover:border-line-strong hover:bg-surface-subtle"
          )}
        >
          <div
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-md",
              onboarding.mode === "create"
                ? "bg-brand text-white"
                : "bg-slate-100 text-ink-secondary"
            )}
          >
            <PlusCircle className="h-5 w-5" />
          </div>
          <p className="mt-4 font-display text-base font-bold text-ink">
            Create a new team
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Choose your sport format, configure jersey colors, formation, and build
            your initial squad.
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            updateOnboarding({ mode: "join" });
            setError(null);
          }}
          className={cn(
            "flex flex-col items-start rounded-xl border p-5 text-left transition-colors cursor-pointer",
            onboarding.mode === "join"
              ? "border-brand bg-brand-soft/45 ring-1 ring-brand/20"
              : "border-line bg-surface hover:border-line-strong hover:bg-surface-subtle"
          )}
        >
          <div
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-md",
              onboarding.mode === "join"
                ? "bg-brand text-white"
                : "bg-slate-100 text-ink-secondary"
            )}
          >
            <Users className="h-5 w-5" />
          </div>
          <p className="mt-4 font-display text-base font-bold text-ink">
            Join an existing team
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Use a club invite code shared by your Head Coach or Team Manager.
          </p>
        </button>
      </div>

      {onboarding.mode === "join" && (
        <div className="space-y-4 rounded-xl border border-line bg-surface-subtle p-5">
          <div className="space-y-1.5">
            <Label htmlFor="invite-code">Team invite code</Label>
            <Input
              id="invite-code"
              placeholder="e.g. GPFC26"
              value={onboarding.inviteCode}
              onChange={(e) => {
                updateOnboarding({ inviteCode: e.target.value.toUpperCase() });
                setError(null);
              }}
              className="uppercase tracking-wider font-mono bg-surface"
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
            <span>Demo codes:</span>
            {Object.keys(DEMO_INVITE_CODES).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  updateOnboarding({ inviteCode: code });
                  setError(null);
                }}
                className={cn(
                  "rounded border px-2 py-0.5 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                  normalizedCode === code
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-ink hover:border-brand/50"
                )}
              >
                {code}
              </button>
            ))}
          </div>

          {matchedClub && (
            <div className="flex items-start gap-3 rounded-lg border border-brand-border bg-brand-soft p-3.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-ink">{matchedClub.name}</p>
                  <Badge variant="brand" className="text-[10px]">
                    {SPORT_FORMATS[matchedClub.formatId].name}
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {matchedClub.category} · {matchedClub.location} · Season{" "}
                  {matchedClub.season}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-end border-t border-line pt-5">
        <Button variant="primary" onClick={handleContinue}>
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
