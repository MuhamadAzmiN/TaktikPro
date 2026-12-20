"use client";

import { useState } from "react";
import { BarChart3, Calendar, Check, ChevronDown, Trophy, Users } from "lucide-react";
import { MONO_CLUBS, type MonoClub } from "@/data/mock/monochrome-dashboard";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function StatSummary({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  value: string;
  label: string;
}) {
  return (
    <div className="flex min-w-[138px] items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-line-strong">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-ink">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="font-display text-lg font-bold text-ink tabular-nums sm:text-[19px]">
          {value}
        </p>
        <p className="mt-0.5 truncate text-[12px] text-ink-secondary">{label}</p>
      </div>
    </div>
  );
}

export function TeamHeader({
  activeClub,
  onSelectClub,
}: {
  activeClub: MonoClub;
  onSelectClub: (clubId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const winRate = activeClub.matchesCount
    ? Math.round((activeClub.wins / activeClub.matchesCount) * 100)
    : 0;

  return (
    <section className="flex flex-col gap-5 pb-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative flex items-center gap-3.5">
        <ClubCrest shortName={activeClub.shortName} size="xl" variant="dark" />
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[26px]">
              {activeClub.name}
            </h1>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label="Switch active club"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-hover"
            >
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
                aria-hidden="true"
              />
            </button>
          </div>
          <p className="mt-0.5 text-[13px] text-ink-secondary">
            {activeClub.category} · {activeClub.formatLabel} · {t("Musim", "Season")}{" "}
            {activeClub.season}
          </p>
        </div>

        {open && (
          <div className="tp-popover-in origin-top-left absolute left-0 top-[calc(100%+8px)] z-30 w-64 overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-lg">
            {MONO_CLUBS.map((club) => {
              const selected = club.id === activeClub.id;
              return (
                <button
                  key={club.id}
                  type="button"
                  onClick={() => {
                    onSelectClub(club.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors",
                    selected
                      ? "bg-brand text-brand-fg font-semibold"
                      : "text-ink hover:bg-surface-hover"
                  )}
                >
                  <div>
                    <p>{club.name}</p>
                    <p
                      className={cn(
                        "text-[11px] font-normal",
                        selected ? "opacity-80" : "text-ink-muted"
                      )}
                    >
                      {club.formatLabel}
                    </p>
                  </div>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatSummary icon={Users} value={String(activeClub.playersCount)} label={t("Pemain", "Players")} />
        <StatSummary icon={Calendar} value={String(activeClub.trainingCount)} label={t("Latihan", "Training")} />
        <StatSummary icon={Trophy} value={String(activeClub.matchesCount)} label={t("Pertandingan", "Matches")} />
        <StatSummary icon={BarChart3} value={`${winRate}%`} label={t("Rasio Menang", "Win Rate")} />
      </div>
    </section>
  );
}
