"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { USER_ROLE_OPTIONS } from "@/features/onboarding/constants";
import { useTaktikStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface StepRoleSelectProps {
  onBack: () => void;
  onNext: () => void;
}

export function StepRoleSelect({ onBack, onNext }: StepRoleSelectProps) {
  const role = useTaktikStore((s) => s.onboarding.role);
  const updateOnboarding = useTaktikStore((s) => s.updateOnboarding);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">
          Step 4 of 6
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
          Choose your role in the team
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Select the role that best describes how you manage the squad. You can
          adjust staff permissions later in Settings.
        </p>
      </div>

      <div className="space-y-3">
        {USER_ROLE_OPTIONS.map((option) => {
          const selected = option.id === role;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => updateOnboarding({ role: option.id })}
              className={cn(
                "flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors cursor-pointer",
                selected
                  ? "border-brand bg-brand-soft/45 ring-1 ring-brand/20"
                  : "border-line bg-surface hover:border-line-strong hover:bg-surface-subtle"
              )}
            >
              <div>
                <p className="font-display text-sm font-bold text-ink">
                  {option.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                  {option.description}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {option.permissions.map((perm) => (
                    <span
                      key={perm}
                      className="rounded border border-line bg-surface px-2 py-0.5 text-[10px] font-medium text-ink-secondary"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
              <span
                className={cn(
                  "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                  selected
                    ? "border-brand bg-brand text-white"
                    : "border-line-strong bg-surface"
                )}
              >
                {selected && <Check className="h-3 w-3 stroke-[3]" />}
              </span>
            </button>
          );
        })}
      </div>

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
