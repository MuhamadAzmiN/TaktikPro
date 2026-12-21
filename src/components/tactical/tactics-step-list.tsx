"use client";

import {
  formatInstructionForMode,
  formatTacticFormationLabel,
} from "@/data/mock/arsenal-avatars";
import type { TacticTemplate } from "@/components/tactical/types";
import { cn } from "@/lib/utils";

interface TacticsStepListProps {
  template: TacticTemplate;
  activeStepIndex: number;
  onSelectStep: (index: number) => void;
  photoMode?: boolean;
}

function cleanTitle(raw: string): string {
  const cleaned = raw.replace(/^STEP\s*\d+\s*[:—-]?\s*/i, "").trim();
  if (!cleaned) return raw;
  return cleaned
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

export function TacticsStepList({
  template,
  activeStepIndex,
  onSelectStep,
  photoMode = false,
}: TacticsStepListProps) {
  const formationLabel = formatTacticFormationLabel(template.formation, template.players);
  return (
    <div className="grid gap-10 border-t border-line pt-8 lg:grid-cols-12">
      {/* Left: Editorial Sequence List (flat rows with hairline dividers) */}
      <section className="space-y-4 lg:col-span-7" aria-labelledby="steps-list-heading">
        <div>
          <h2 id="steps-list-heading" className="font-display text-lg font-bold tracking-tight text-ink">
            Rangkaian Langkah
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Pilih satu baris untuk langsung melompat ke momen animasinya.
          </p>
        </div>

        <ol className="divide-y divide-line border-t border-line">
          {template.steps.map((step, idx) => {
            const active = idx === activeStepIndex;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "group flex w-full items-start gap-4 py-4 text-left transition-colors",
                    active ? "text-ink" : "text-ink-secondary hover:text-ink"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 font-display text-sm font-bold tabular-nums",
                      active ? "text-[#2563EB]" : "text-ink-muted"
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className={cn("text-sm text-ink", active ? "font-bold" : "font-semibold")}>
                        {cleanTitle(step.title)}
                      </h3>
                      <span className="shrink-0 text-[11px] text-ink-muted tabular-nums">
                        {(step.durationMs / 1000).toFixed(1)} dtk
                      </span>
                    </div>
                    <p className="text-[13px] leading-relaxed text-ink-secondary">
                      {formatInstructionForMode(step.explanation, template.players, photoMode)}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Right: Calm, unboxed Strategy Notes */}
      <aside className="space-y-6 lg:col-span-5 lg:border-l lg:border-line lg:pl-8">
        <div className="space-y-1.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Tujuan Strategi
          </h3>
          <p className="text-[13.5px] leading-relaxed text-ink">
            {template.objective}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-4 border-y border-line py-4 text-xs">
          <div>
            <dt className="text-ink-muted">Formasi Dasar</dt>
            <dd className="mt-0.5 font-semibold text-ink tabular-nums">
              {formationLabel}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">Usia Direkomendasikan</dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {template.recommendedAge}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-ink-muted">Posisi Terlibat</dt>
            <dd className="mt-1 font-medium text-ink">
              {template.involvedPositions.join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Hindari Kesalahan Ini
          </h3>
          <ul className="space-y-2 text-[13px] leading-relaxed text-ink-secondary">
            {template.commonMistakes.map((mistake, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red-600" aria-hidden="true" />
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Tips Mengajar Pelatih
          </h3>
          <ul className="space-y-2 text-[13px] leading-relaxed text-ink-secondary">
            {template.coachTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
