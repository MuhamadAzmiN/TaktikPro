"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import { useParentStore } from "@/lib/parent-store";
import { useLanguage } from "@/lib/i18n";
import { getActiveChild } from "@/components/parent/parent-helpers";
import { cn } from "@/lib/utils";

export function ParentMatchesView() {
  const { t } = useLanguage();
  const activeChildId = useParentStore((s) => s.activeChildId);
  const child = getActiveChild(activeChildId);

  const upcoming = child.matches.filter((m) => m.status === "Upcoming");
  const completed = child.matches.filter((m) => m.status === "Completed");

  return (
    <div className="mx-auto max-w-[1160px] space-y-6">
      <div>
        <h1 className="font-display text-xl font-bold text-ink">
          {t("Pertandingan & Pemanggilan", "Matches & Call-ups")} · {child.name}
        </h1>
        <p className="text-sm text-ink-secondary">
          {t(
            "Pantau status seleksi, jam kumpul, lokasi, dan kontribusi pertandingan.",
            "Track selection status, meeting times, venues, and matchday contribution."
          )}
        </p>
      </div>

      {/* Upcoming */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
          {t("Pertandingan Mendatang", "Upcoming Matches")} ({upcoming.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {upcoming.map((match) => (
            <article
              key={match.id}
              className="rounded-xl border border-line bg-surface p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                  {match.competition}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                    match.callup === "Starter"
                      ? "border-brand bg-brand text-brand-fg"
                      : "border-line bg-surface-subtle text-ink"
                  )}
                >
                  {match.callup}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-ink">
                {child.clubName} vs {match.opponent}
              </h3>

              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {match.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Meet {match.meetTime} · KO {match.kickoff}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {match.venue}
                </span>
              </div>

              {match.coachSummary && (
                <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink-secondary">
                  {match.coachSummary}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Completed */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-base font-bold text-ink">
            {t("Pertandingan Selesai", "Completed Matches")} ({completed.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-surface-subtle text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
              <tr>
                <th className="px-5 py-3">{t("Laga", "Match")}</th>
                <th className="px-4 py-3">{t("Hasil", "Result")}</th>
                <th className="px-4 py-3">{t("Status", "Call-up")}</th>
                <th className="px-4 py-3 text-right">{t("Menit", "Mins")}</th>
                <th className="px-4 py-3 text-right">G / A</th>
                <th className="px-5 py-3 text-right">{t("Nilai", "Rating")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {completed.map((match) => (
                <tr key={match.id} className="hover:bg-surface-hover">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-ink">
                      vs {match.opponent}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      {match.date} · {match.competition}
                    </p>
                    {match.coachSummary && (
                      <p className="mt-1 text-[11px] text-ink-secondary">
                        {match.coachSummary}
                      </p>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-ink tabular-nums">
                    {match.score ?? "-"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-ink-secondary">
                    {match.callup}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right text-ink tabular-nums">
                    {typeof match.minutes === "number" ? `${match.minutes}'` : "-"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right text-ink tabular-nums">
                    {match.goals ?? 0} / {match.assists ?? 0}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold text-ink tabular-nums">
                    {typeof match.rating === "number" ? match.rating.toFixed(1) : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
