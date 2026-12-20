"use client";

import { useState } from "react";
import { Info, MessageSquare } from "lucide-react";
import { DEMO_AI_RESPONSES } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function AiCoachShowcase() {
  const [activeId, setActiveId] = useState(DEMO_AI_RESPONSES[0].id);
  const current =
    DEMO_AI_RESPONSES.find((item) => item.id === activeId) ?? DEMO_AI_RESPONSES[0];

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-subtle px-5 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="AI Coach demos">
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
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-navy text-white"
                    : "text-ink-secondary hover:bg-slate-200/70 hover:text-ink"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <Badge variant="warning" className="text-[11px]">
          <Info className="h-3 w-3" />
          Demonstration Data
        </Badge>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Sample Coach Prompt
          </p>
          <div className="mt-2 rounded-lg border border-line bg-surface-subtle p-4 text-sm leading-relaxed text-ink">
            &ldquo;{current.prompt}&rdquo;
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-secondary">
            These responses are static demonstration data designed to preview the
            TaktikPro workflow. No live AI model analysis is performed in this
            frontend milestone; the service layer is ready for future API
            integration.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold text-brand">
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sample Structured Output</span>
          </div>
          <p className="mt-1.5 font-display text-base font-semibold text-ink">
            {current.summary}
          </p>

          <div className="mt-4 divide-y divide-line rounded-lg border border-line">
            {current.blocks.map((block) => (
              <div
                key={block.title}
                className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{block.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                    {block.detail}
                  </p>
                </div>
                <span className="inline-flex shrink-0 self-start rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-ink tabular-nums">
                  {block.duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
