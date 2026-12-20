"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { DEMO_AI_RESPONSES } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function AiCoachView() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(DEMO_AI_RESPONSES[0].id);
  const current =
    DEMO_AI_RESPONSES.find((r) => r.id === activeId) ?? DEMO_AI_RESPONSES[0];

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Asisten", "Assistant")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            AI Coach
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {t(
              "Contoh alur prompt untuk rencana sesi latihan dan persiapan taktik.",
              "Sample prompt workflows for training sessions and tactical preparation."
            )}
          </p>
        </div>
        <Badge variant="warning">
          <Info className="h-3 w-3" aria-hidden="true" />
          {t("Hanya Data Demo", "Demonstration Data Only")}
        </Badge>
      </div>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-wrap items-center gap-6 border-b border-line px-5" role="tablist">
          {DEMO_AI_RESPONSES.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "relative shrink-0 py-3.5 text-[13.5px] transition-colors",
                  active
                    ? "font-semibold text-ink"
                    : "font-medium text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-ink" />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-ink-muted">{t("Contoh Prompt", "Sample Prompt")}</p>
            <p className="mt-1.5 rounded-lg border border-line bg-surface-subtle p-4 text-sm text-ink">
              &ldquo;{current.prompt}&rdquo;
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-ink-muted">{t("Contoh Output", "Sample Output")}</p>
            <h2 className="mt-1 font-display text-base font-bold text-ink">
              {current.summary}
            </h2>

            <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line">
              {current.blocks.map((b) => (
                <li
                  key={b.title}
                  className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{b.title}</p>
                    <p className="mt-0.5 text-xs text-ink-secondary">{b.detail}</p>
                  </div>
                  <span className="shrink-0 self-start rounded bg-surface-subtle border border-line px-2 py-0.5 text-[11px] font-medium text-ink tabular-nums">
                    {b.duration}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
