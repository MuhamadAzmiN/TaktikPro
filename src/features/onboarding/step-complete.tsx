"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";
import { SPORT_FORMATS } from "@/lib/sport-formats";
import { USER_ROLE_OPTIONS } from "@/features/onboarding/constants";
import { useTaktikStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/utils";

interface StepCompleteProps {
  onBack: () => void;
}

export function StepComplete({ onBack }: StepCompleteProps) {
  const onboarding = useTaktikStore((s) => s.onboarding);
  const completeOnboarding = useTaktikStore((s) => s.completeOnboarding);
  const resetOnboarding = useTaktikStore((s) => s.resetOnboarding);

  const format = SPORT_FORMATS[onboarding.formatId];
  const roleLabel =
    USER_ROLE_OPTIONS.find((r) => r.id === onboarding.role)?.title ?? "Head Coach";

  const handleSave = () => {
    completeOnboarding();
  };

  return (
    <div className="space-y-6">
      {onboarding.completed ? (
        <div className="rounded-xl border border-brand-border bg-brand-soft p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
            <div>
              <h1 className="font-display text-xl font-bold text-ink">
                Your team workspace is saved
              </h1>
              <p className="mt-1 text-sm text-ink-secondary">
                {onboarding.teamName || "Your Club"} has been saved locally and
                added to your team switcher in the dashboard.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Step 6 of 6
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
            Review your team setup
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Everything below is persisted locally in your browser so you can jump
            straight into the dashboard once Phase 3 is active.
          </p>
        </div>
      )}

      {/* Team summary card */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface-subtle p-5">
          <div className="flex items-center gap-3.5">
            {onboarding.logoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={onboarding.logoDataUrl}
                alt="Team badge"
                className="h-12 w-12 rounded-lg border border-line object-cover bg-white"
              />
            ) : (
              <div
                className="flex h-12 w-12 items-center justify-center rounded-lg font-display text-base font-bold border border-black/10"
                style={{
                  backgroundColor: onboarding.primaryColor,
                  color:
                    onboarding.primaryColor === "#F1F5F9" ? "#111827" : "#FFFFFF",
                }}
              >
                {getInitials(onboarding.teamName || "TP")}
              </div>
            )}
            <div>
              <p className="font-display text-lg font-bold text-ink">
                {onboarding.teamName.trim() || "Garuda Putra FC"}
              </p>
              <p className="text-xs text-ink-secondary">
                {onboarding.category} · {onboarding.location || "Bandung, ID"}
              </p>
            </div>
          </div>

          <Badge variant="brand">{format.name}</Badge>
        </div>

        <dl className="grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="space-y-3 p-5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Setup mode</dt>
              <dd className="font-medium text-ink capitalize">
                {onboarding.mode === "join"
                  ? `Joined (${onboarding.inviteCode})`
                  : "Created new team"}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Your role</dt>
              <dd className="font-medium text-ink">{roleLabel}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Season</dt>
              <dd className="font-medium text-ink">{onboarding.season}</dd>
            </div>
          </div>

          <div className="space-y-3 p-5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Default formation</dt>
              <dd className="font-medium text-ink">{onboarding.defaultFormation}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Players registered</dt>
              <dd className="font-medium text-ink tabular-nums">
                {onboarding.players.length} players
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Kit colors</dt>
              <dd className="inline-flex items-center gap-1.5">
                <span
                  className="h-4 w-4 rounded-full border border-black/15"
                  style={{ backgroundColor: onboarding.primaryColor }}
                />
                <span
                  className="h-4 w-4 rounded-full border border-black/15"
                  style={{ backgroundColor: onboarding.secondaryColor }}
                />
              </dd>
            </div>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        {onboarding.completed ? (
          <>
            <Button variant="outline" onClick={resetOnboarding}>
              <RotateCcw className="h-4 w-4" />
              Set up another team
            </Button>
            <Button variant="primary" asChild>
              <Link href="/dashboard">Open dashboard</Link>
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Complete onboarding
              <CheckCircle2 className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
