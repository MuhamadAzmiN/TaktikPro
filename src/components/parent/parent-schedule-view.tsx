"use client";

import { useState } from "react";
import { Calendar, Check, Clock, MapPin, User } from "lucide-react";
import {
  PARENT_SCHEDULE_EVENTS,
  type ParentScheduleEvent,
  type RsvpStatus,
} from "@/data/mock/parent-portal";
import { useParentStore } from "@/lib/parent-store";
import { useLanguage } from "@/lib/i18n";
import { getActiveChild, RsvpBadge } from "@/components/parent/parent-helpers";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FilterOption = "all" | "Training" | "Match" | "Meeting" | "pending";

export function ParentScheduleView() {
  const { t } = useLanguage();
  const activeChildId = useParentStore((s) => s.activeChildId);
  const rsvps = useParentStore((s) => s.rsvps);
  const setRsvp = useParentStore((s) => s.setRsvp);

  const [filter, setFilter] = useState<FilterOption>("all");
  const [reasonModal, setReasonModal] = useState<{
    event: ParentScheduleEvent;
    status: "excused" | "sick";
  } | null>(null);
  const [reasonText, setReasonText] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const child = getActiveChild(activeChildId);
  const events = PARENT_SCHEDULE_EVENTS.filter((ev) =>
    ev.childIds.includes(child.id)
  );

  const filtered = events.filter((ev) => {
    const rec = rsvps[`${child.id}:${ev.id}`];
    if (filter === "all") return true;
    if (filter === "pending") return !rec || rec.status === "pending";
    return ev.type === filter;
  });

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleRsvpClick = (ev: ParentScheduleEvent, status: RsvpStatus) => {
    if (status === "going") {
      setRsvp(child.id, ev.id, "going");
      flash(`${child.shortName} marked as Going for ${ev.title}.`);
      return;
    }
    if (status === "excused" || status === "sick") {
      const existing = rsvps[`${child.id}:${ev.id}`]?.reason ?? "";
      setReasonText(existing);
      setReasonModal({ event: ev, status });
    }
  };

  const submitReason = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reasonModal) return;
    setRsvp(child.id, reasonModal.event.id, reasonModal.status, reasonText);
    flash(
      `Attendance note (${reasonModal.status}) saved for ${reasonModal.event.title}.`
    );
    setReasonModal(null);
    setReasonText("");
  };

  const tabs: { id: FilterOption; label: string }[] = [
    { id: "all", label: t("Semua Sesi", "All Sessions") },
    { id: "Training", label: t("Latihan", "Training") },
    { id: "Match", label: t("Pertandingan", "Matches") },
    { id: "Meeting", label: t("Pertemuan", "Meetings") },
    { id: "pending", label: t("Perlu RSVP", "Needs RSVP") },
  ];

  return (
    <div className="mx-auto max-w-[1160px] space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-ink">
            {t("Jadwal & RSVP", "Schedule & RSVP")} · {child.name}
          </h1>
          <p className="text-sm text-ink-secondary">
            {t(
              "Konfirmasi kehadiran agar pelatih dapat mengatur kelompok latihan dan susunan pemain.",
              "Confirm attendance so coaches can plan training groups and matchday line-ups."
            )}
          </p>
        </div>

        {toast && (
          <div
            role="status"
            className="tp-popover-in inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-medium text-brand-fg"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {toast}
          </div>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              filter === tab.id
                ? "border-brand bg-brand text-brand-fg"
                : "border-line bg-surface text-ink-secondary hover:bg-surface-hover hover:text-ink"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Schedule List */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-ink-muted">
            No sessions match this filter right now.
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {filtered.map((ev) => {
              const rec = rsvps[`${child.id}:${ev.id}`];
              const status: RsvpStatus = rec?.status ?? "pending";

              return (
                <li
                  key={ev.id}
                  className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink">
                        {ev.type}
                      </span>
                      <RsvpBadge status={status} />
                      {rec?.updatedAt && (
                        <span className="text-[11px] text-ink-muted">
                          Updated {rec.updatedAt}
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-base font-bold text-ink">
                      {ev.title}
                    </h2>

                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-secondary">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {ev.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {ev.timeRange} (Meet {ev.meetTime})
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {ev.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        {ev.coach}
                      </span>
                    </div>

                    <p className="text-xs text-ink-secondary">{ev.notes}</p>
                    {rec?.reason && (
                      <p className="rounded-lg border border-line bg-surface-subtle px-3 py-2 text-xs text-ink">
                        Note sent: {rec.reason}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {(["going", "excused", "sick"] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => handleRsvpClick(ev, choice)}
                        className={cn(
                          "rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors",
                          status === choice
                            ? "border-brand bg-brand text-brand-fg"
                            : "border-line bg-surface text-ink hover:bg-surface-hover"
                        )}
                      >
                        {choice === "going"
                          ? t("Hadir", "Going")
                          : choice === "excused"
                            ? t("Izin", "Excused")
                            : t("Sakit", "Sick")}
                      </button>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Reason Dialog */}
      <Dialog
        open={Boolean(reasonModal)}
        onOpenChange={(open) => !open && setReasonModal(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="capitalize">
              Mark {reasonModal?.status} · {child.shortName}
            </DialogTitle>
            <DialogDescription>
              {reasonModal?.event.title} ({reasonModal?.event.date})
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={submitReason} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="rsvp-reason">Reason for coach (optional)</Label>
              <textarea
                id="rsvp-reason"
                rows={3}
                placeholder={
                  reasonModal?.status === "sick"
                    ? "e.g. Fever since morning, resting at home."
                    : "e.g. Family commitment / school exam."
                }
                value={reasonText}
                onChange={(e) => setReasonText(e.target.value)}
                className="w-full rounded-lg border border-line bg-surface p-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setReasonModal(null)}
              >
                Cancel
              </Button>
              <Button type="submit">Confirm RSVP</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
