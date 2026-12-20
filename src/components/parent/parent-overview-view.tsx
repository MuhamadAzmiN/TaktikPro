"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  HeartPulse,
  MapPin,
  MessageSquare,
  Plus,
  ShieldCheck,
} from "lucide-react";
import {
  PARENT_SCHEDULE_EVENTS,
  type RsvpStatus,
} from "@/data/mock/parent-portal";
import { useParentStore } from "@/lib/parent-store";
import { useLanguage } from "@/lib/i18n";
import {
  formatIdr,
  getActiveChild,
  ParentEvalChart,
  RsvpBadge,
} from "@/components/parent/parent-helpers";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ParentOverviewView() {
  const { t } = useLanguage();
  const activeChildId = useParentStore((s) => s.activeChildId);
  const rsvps = useParentStore((s) => s.rsvps);
  const setRsvp = useParentStore((s) => s.setRsvp);
  const healthReports = useParentStore((s) => s.healthReports);
  const addHealthReport = useParentStore((s) => s.addHealthReport);
  const messages = useParentStore((s) => s.messages);
  const invoices = useParentStore((s) => s.invoices);

  const [healthOpen, setHealthOpen] = useState(false);
  const [condition, setCondition] = useState("");
  const [severity, setSeverity] = useState<"Info" | "Mild" | "Attention">("Info");
  const [healthNotes, setHealthNotes] = useState("");
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const child = getActiveChild(activeChildId);
  const childEvents = PARENT_SCHEDULE_EVENTS.filter((ev) =>
    ev.childIds.includes(child.id)
  );
  const pendingRsvpCount = childEvents.filter((ev) => {
    const rec = rsvps[`${child.id}:${ev.id}`];
    return !rec || rec.status === "pending";
  }).length;
  const openDues = invoices
    .filter((i) => i.childId === child.id && i.status === "Unpaid")
    .reduce((sum, i) => sum + i.amountIdr, 0);
  const childHealth = healthReports.filter((h) => h.childId === child.id);
  const nextMatch = child.matches.find((m) => m.status === "Upcoming");
  const nextEvent = childEvents[0];
  const nextEventRsvp: RsvpStatus =
    (nextEvent && rsvps[`${child.id}:${nextEvent.id}`]?.status) || "pending";

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2400);
  };

  const handleQuickRsvp = (eventId: string, status: RsvpStatus) => {
    setRsvp(child.id, eventId, status);
    flashNotice(`RSVP updated to ${status} for ${child.shortName}.`);
  };

  const handleHealthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!condition.trim()) return;
    addHealthReport({
      childId: child.id,
      severity,
      condition,
      notes: healthNotes,
    });
    setCondition("");
    setHealthNotes("");
    setSeverity("Info");
    setHealthOpen(false);
    flashNotice("Health note sent to coach & medical staff.");
  };

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      {/* Child Header */}
      <section className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={child.name} bgColor={child.shade} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
                {child.name}
              </h1>
              <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-ink">
                #{child.number} · {child.position}
              </span>
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                {child.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-ink-secondary">
              {child.clubName} · {child.category} · {child.preferredFoot} foot · Age {child.age}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setHealthOpen(true)}
            className="gap-1.5"
          >
            <HeartPulse className="h-4 w-4" aria-hidden="true" />
            {t("Lapor Kondisi", "Report Condition")}
          </Button>
          <Button asChild size="sm" className="gap-1.5">
            <Link href="/parent/schedule">
              {t("Atur RSVP", "Manage RSVP")}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      {savedNotice && (
        <div
          role="status"
          className="tp-popover-in inline-flex items-center gap-2 rounded-full border border-line bg-brand px-3.5 py-1.5 text-xs font-medium text-brand-fg"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          {savedNotice}
        </div>
      )}

      {/* Flat KPI Strip */}
      <div className="grid grid-cols-2 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-4">
          <p className="text-xs font-medium text-ink-muted">{t("Kehadiran", "Attendance")}</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {child.attendanceRate}%
          </p>
          <p className="mt-0.5 text-xs text-ink-secondary">{t("30 hari terakhir", "Last 30 days")}</p>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-ink-muted">{t("Rata-rata Nilai", "Avg Rating")}</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {child.avgRating.toFixed(1)}
          </p>
          <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
            {child.trend >= 0 ? `+${child.trend.toFixed(1)}` : child.trend.toFixed(1)} {t("bulan ini", "this month")}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-ink-muted">{t("Menunggu RSVP", "Pending RSVP")}</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {pendingRsvpCount}
          </p>
          <p className="mt-0.5 text-xs text-ink-secondary">{t("Sesi mendatang", "Upcoming sessions")}</p>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-ink-muted">{t("Iuran Belum Lunas", "Open Dues")}</p>
          <p className="mt-1 font-display text-xl font-bold text-ink tabular-nums sm:text-2xl">
            {openDues > 0 ? formatIdr(openDues) : t("Lunas", "Settled")}
          </p>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {openDues > 0 ? t("Jatuh tempo 15 Jul 2025", "Due 15 Jul 2025") : t("Semua terbayar", "All paid")}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-4 xl:grid-cols-12">
        {/* Left 8 cols */}
        <div className="flex flex-col gap-4 xl:col-span-8">
          {/* Next Event + Quick RSVP */}
          {nextEvent && (
            <section className="rounded-xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                      {t("Sesi Berikutnya", "Next Session")}
                    </span>
                    <RsvpBadge status={nextEventRsvp} />
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-ink">
                    {nextEvent.title}
                  </h2>
                </div>
                <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                  {nextEvent.type}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {nextEvent.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {nextEvent.timeRange} (Meet {nextEvent.meetTime})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {nextEvent.venue}
                </span>
              </div>

              <p className="mt-3 text-sm text-ink-secondary">{nextEvent.notes}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                <span className="mr-1 text-xs font-medium text-ink-muted">
                  {t("Konfirmasi kehadiran:", "Confirm attendance:")}
                </span>
                {(["going", "excused", "sick"] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleQuickRsvp(nextEvent.id, status)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                      nextEventRsvp === status
                        ? "border-brand bg-brand text-brand-fg"
                        : "border-line bg-surface text-ink hover:bg-surface-hover"
                    )}
                  >
                    {status === "going"
                      ? t("Hadir", "Going")
                      : status === "excused"
                        ? t("Izin", "Excused")
                        : t("Sakit", "Sick")}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Development Chart */}
          <section className="rounded-xl border border-line bg-surface p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold text-ink">
                  {t("Tren Perkembangan", "Development Trend")}
                </h2>
                <p className="text-xs text-ink-secondary">
                  {t("Skor evaluasi pelatih selama 6 bulan terakhir", "Coach match evaluation score over the last 6 months")}
                </p>
              </div>
              <Link
                href="/parent/progress"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:underline"
              >
                {t("Laporan lengkap", "Full report")}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ParentEvalChart data={child.evalHistory} height={220} />
          </section>

          {/* Shared Coach Feedback */}
          <section className="rounded-xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-bold text-ink">
                  {t("Catatan Pelatih", "Coach Feedback")}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  {t("Dibagikan ke wali", "Shared with parent")}
                </span>
              </div>
              <Link
                href="/parent/progress"
                className="text-xs font-medium text-ink hover:underline"
              >
                {t("Lihat semua", "View all")}
              </Link>
            </div>
            <ul className="divide-y divide-line">
              {child.feedback.slice(0, 2).map((item) => (
                <li key={item.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-ink">
                      {item.coachName}{" "}
                      <span className="font-normal text-ink-muted">
                        · {item.coachRole}
                      </span>
                    </span>
                    <span className="text-ink-muted">
                      {item.category} · {item.date}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right 4 cols */}
        <div className="flex flex-col gap-4 xl:col-span-4">
          {/* Next Match Call-up */}
          {nextMatch && (
            <section className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-bold text-ink">
                  {t("Pemanggilan Laga Berikutnya", "Next Match Call-up")}
                </h2>
                <span className="rounded-full border border-brand bg-brand px-2.5 py-0.5 text-[11px] font-medium text-brand-fg">
                  {nextMatch.callup}
                </span>
              </div>
              <p className="mt-3 font-display text-lg font-bold text-ink">
                vs {nextMatch.opponent}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                {nextMatch.date} · Kickoff {nextMatch.kickoff}
              </p>
              <p className="mt-0.5 text-xs text-ink-secondary">
                Meet {nextMatch.meetTime} at {nextMatch.venue}
              </p>
              {nextMatch.coachSummary && (
                <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink-secondary">
                  {nextMatch.coachSummary}
                </p>
              )}
              <Link
                href="/parent/matches"
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-ink hover:underline"
              >
                All matches
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </section>
          )}

          {/* Health & Condition Log */}
          <section className="rounded-xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <h2 className="font-display text-sm font-bold text-ink">
                {t("Catatan Kesehatan & Kondisi", "Health & Condition Notes")}
              </h2>
              <button
                type="button"
                onClick={() => setHealthOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:underline"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </button>
            </div>
            {childHealth.length === 0 ? (
              <p className="px-5 py-6 text-xs text-ink-muted">
                No condition notes submitted yet.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {childHealth.slice(0, 3).map((report) => (
                  <li key={report.id} className="px-5 py-3.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-ink">{report.severity}</span>
                      <span className="text-ink-muted">{report.date}</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink">
                      {report.condition}
                    </p>
                    {report.notes && (
                      <p className="mt-0.5 text-xs text-ink-secondary">{report.notes}</p>
                    )}
                    <p className="mt-1.5 text-[11px] text-ink-muted">
                      {report.acknowledgedBy
                        ? `Reviewed by ${report.acknowledgedBy}`
                        : "Waiting coach review"}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Latest Messages */}
          <section className="rounded-xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <h2 className="font-display text-sm font-bold text-ink">
                {t("Pesan Terbaru", "Recent Messages")}
              </h2>
              <Link
                href="/parent/messages"
                className="text-xs font-medium text-ink hover:underline"
              >
                {t("Buka pesan", "Open inbox")}
              </Link>
            </div>
            <ul className="divide-y divide-line">
              {messages.slice(0, 2).map((msg) => (
                <li key={msg.id} className="px-5 py-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-ink">{msg.subject}</p>
                    <span className="shrink-0 text-[11px] text-ink-muted">{msg.time}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-secondary">
                    {msg.body}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-ink-muted">
                    <MessageSquare className="h-3 w-3" aria-hidden="true" />
                    {msg.sender}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Report Condition Dialog */}
      <Dialog open={healthOpen} onOpenChange={setHealthOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Report Condition for {child.name}</DialogTitle>
            <DialogDescription>
              Sent directly to the head coach and team medical staff.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleHealthSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="health-severity">Priority</Label>
              <select
                id="health-severity"
                value={severity}
                onChange={(e) =>
                  setSeverity(e.target.value as "Info" | "Mild" | "Attention")
                }
                className="flex h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink focus:border-ink focus:outline-none"
              >
                <option value="Info">Info (schedule / fatigue)</option>
                <option value="Mild">Mild (minor soreness / cold)</option>
                <option value="Attention">Attention (injury / needs rest)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="health-condition">Summary</Label>
              <Input
                id="health-condition"
                required
                placeholder="e.g. Light ankle soreness after school PE"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="health-notes">Details for coach</Label>
              <textarea
                id="health-notes"
                rows={3}
                placeholder="Add recovery notes, medication, or rest recommendation..."
                value={healthNotes}
                onChange={(e) => setHealthNotes(e.target.value)}
                className="w-full rounded-lg border border-line bg-surface p-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setHealthOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Send to Coach</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
