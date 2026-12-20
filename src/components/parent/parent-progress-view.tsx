"use client";

import { Lock, ShieldCheck } from "lucide-react";
import { useParentStore } from "@/lib/parent-store";
import { useLanguage } from "@/lib/i18n";
import { getActiveChild, ParentEvalChart } from "@/components/parent/parent-helpers";
import { cn } from "@/lib/utils";

export function ParentProgressView() {
  const { t } = useLanguage();
  const activeChildId = useParentStore((s) => s.activeChildId);
  const child = getActiveChild(activeChildId);

  return (
    <div className="mx-auto max-w-[1280px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-ink">
            {t("Laporan Perkembangan", "Development Report")} · {child.name}
          </h1>
          <p className="text-sm text-ink-secondary">
            #{child.number} {child.positionFull} · {child.clubName}
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-secondary">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          {t("Privat untuk wali & pelatih", "Private to parent & coaches")}
        </span>
      </div>

      {/* Top Row: Eval Trend + Attributes */}
      <div className="grid gap-4 lg:grid-cols-12">
        <section className="rounded-xl border border-line bg-surface p-5 lg:col-span-7">
          <h2 className="font-display text-base font-bold text-ink">
            {t("Riwayat Evaluasi", "Evaluation History")}
          </h2>
          <p className="mb-4 text-xs text-ink-secondary">
            {t("Skor pertandingan & latihan bulanan (skala 1.0 - 10.0)", "Monthly match & training rating scale (1.0 - 10.0)")}
          </p>
          <ParentEvalChart data={child.evalHistory} height={240} />
          <div className="mt-4 grid grid-cols-3 divide-x divide-line border-t border-line pt-4 text-center">
            <div>
              <p className="text-[11px] text-ink-muted">{t("Penampilan", "Appearances")}</p>
              <p className="mt-0.5 font-display text-lg font-bold text-ink tabular-nums">
                {child.appearances}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-ink-muted">{t("Gol / Asis", "Goals / Assists")}</p>
              <p className="mt-0.5 font-display text-lg font-bold text-ink tabular-nums">
                {child.goals} / {child.assists}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-ink-muted">{t("Kehadiran", "Attendance")}</p>
              <p className="mt-0.5 font-display text-lg font-bold text-ink tabular-nums">
                {child.attendanceRate}%
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-line bg-surface p-5 lg:col-span-5">
          <h2 className="font-display text-base font-bold text-ink">
            {t("Atribut Utama (1-20)", "Key Attributes (1-20)")}
          </h2>
          <p className="mb-4 text-xs text-ink-secondary">
            Coach snapshot for {child.positionFull.toLowerCase()} focus areas
          </p>
          <ul className="space-y-3">
            {child.attributes.map((attr) => (
              <li key={attr.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">{attr.label}</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {attr.value}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                  <div
                    className="h-full rounded-full bg-ink transition-all"
                    style={{ width: `${(attr.value / 20) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Bottom Row: Attendance Table + Coach Feedback */}
      <div className="grid gap-4 lg:grid-cols-12">
        <section className="overflow-hidden rounded-xl border border-line bg-surface lg:col-span-7">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-base font-bold text-ink">
              {t("Riwayat Kehadiran", "Attendance History")}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-surface-subtle text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
                <tr>
                  <th className="px-5 py-3">{t("Tanggal", "Date")}</th>
                  <th className="px-4 py-3">{t("Sesi", "Session")}</th>
                  <th className="px-4 py-3">{t("Jenis", "Type")}</th>
                  <th className="px-5 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {child.attendanceHistory.map((row) => (
                  <tr key={row.id} className="hover:bg-surface-hover">
                    <td className="whitespace-nowrap px-5 py-3 font-medium text-ink tabular-nums">
                      {row.date}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{row.session}</p>
                      {row.note && (
                        <p className="mt-0.5 text-[11px] text-ink-muted">
                          {row.note}
                        </p>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-ink-secondary">
                      {row.type}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right">
                      <span
                        className={cn(
                          "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                          row.mark === "Present"
                            ? "border-brand bg-brand text-brand-fg"
                            : "border-line bg-surface-subtle text-ink"
                        )}
                      >
                        {row.mark}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-line bg-surface lg:col-span-5">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-display text-base font-bold text-ink">
              {t("Catatan Pelatih", "Coach Feedback")}
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t("Terlihat oleh wali", "Parent-visible")}
            </span>
          </div>
          <ul className="divide-y divide-line">
            {child.feedback.map((item) => (
              <li key={item.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink">{item.category}</span>
                  <span className="text-ink-muted">{item.date}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
                <p className="mt-2 text-[11px] text-ink-muted">
                  {item.coachName} · {item.coachRole}
                </p>
              </li>
            ))}
          </ul>
          <p className="border-t border-line bg-surface-subtle px-5 py-3 text-[11px] text-ink-muted">
            Internal tactical and comparison notes remain private to coaching staff.
          </p>
        </section>
      </div>
    </div>
  );
}
