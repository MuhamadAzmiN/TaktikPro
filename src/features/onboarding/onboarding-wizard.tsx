"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useTaktikStore } from "@/lib/store";
import { ONBOARDING_STEPS } from "@/features/onboarding/constants";
import { StepTeamMode } from "@/features/onboarding/step-team-mode";
import { StepSportFormat } from "@/features/onboarding/step-sport-format";
import { StepTeamConfig } from "@/features/onboarding/step-team-config";
import { StepRoleSelect } from "@/features/onboarding/step-role-select";
import { StepSquadSetup } from "@/features/onboarding/step-squad-setup";
import { StepComplete } from "@/features/onboarding/step-complete";
import { BrandLogo } from "@/components/layout/brand-logo";
import { cn } from "@/lib/utils";

export function OnboardingWizard() {
  const step = useTaktikStore((s) => s.onboarding.step);
  const completed = useTaktikStore((s) => s.onboarding.completed);
  const demoUser = useTaktikStore((s) => s.demoUser);
  const setStep = useTaktikStore((s) => s.setOnboardingStep);

  const goNext = () => setStep(step + 1);
  const goBack = () => setStep(step - 1);

  return (
    <div className="grid min-h-screen lg:grid-cols-12">
      {/* Persistent dark navy step rail */}
      <aside className="flex flex-col justify-between bg-sidebar p-6 text-slate-300 lg:col-span-4 xl:col-span-3 lg:p-8 border-b lg:border-b-0 lg:border-r border-sidebar-border">
        <div>
          <Link href="/" className="inline-flex">
            <BrandLogo variant="light" />
          </Link>

          <p className="mt-8 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            Workspace Setup
          </p>

          <ol className="mt-4 space-y-1.5">
            {ONBOARDING_STEPS.map((item) => {
              const isActive = item.id === step;
              const isDone = item.id < step || completed;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={item.id > step && !completed}
                    onClick={() => setStep(item.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                      isActive
                        ? "bg-white/10 text-white"
                        : isDone
                        ? "text-slate-200 hover:bg-white/5 cursor-pointer"
                        : "text-slate-500 cursor-not-allowed"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                        isActive
                          ? "bg-brand text-white"
                          : isDone
                          ? "bg-white/15 text-white border border-white/30"
                          : "border border-sidebar-border text-slate-500"
                      )}
                    >
                      {isDone && !isActive ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        item.id + 1
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold leading-tight">
                        {item.title}
                      </p>
                      <p className="truncate text-[11px] text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 hidden border-t border-sidebar-border pt-4 lg:block">
          <p className="text-xs font-medium text-white">
            {demoUser ? demoUser.name : "Guest Coach"}
          </p>
          <p className="text-[11px] text-slate-400">
            {demoUser ? demoUser.email : "Demo session (saved locally)"}
          </p>
        </div>
      </aside>

      {/* Main light content area */}
      <main className="flex flex-col bg-canvas px-4 py-8 sm:px-8 lg:col-span-8 xl:col-span-9 lg:px-12 lg:py-12">
        <div className="mx-auto w-full max-w-3xl">
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:p-8">
            {step === 0 && <StepTeamMode onNext={goNext} />}
            {step === 1 && <StepSportFormat onBack={goBack} onNext={goNext} />}
            {step === 2 && <StepTeamConfig onBack={goBack} onNext={goNext} />}
            {step === 3 && <StepRoleSelect onBack={goBack} onNext={goNext} />}
            {step === 4 && <StepSquadSetup onBack={goBack} onNext={goNext} />}
            {step === 5 && <StepComplete onBack={goBack} />}
          </div>
        </div>
      </main>
    </div>
  );
}
