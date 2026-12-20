"use client";

import { useMemo, useState } from "react";
import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { enUS, id as idLocale } from "date-fns/locale";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Plus,
  Trash2,
  User,
} from "lucide-react";
import type { CalendarEvent, CalendarEventType } from "@/data/mock/team-management";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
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

const TODAY_ISO = "2026-12-20";

const EVENT_STYLES: Record<
  CalendarEventType,
  { pill: string; badge: "brand" | "navy" | "warning" | "neutral" }
> = {
  Training: {
    pill: "bg-brand-soft text-ink border border-brand-border",
    badge: "brand",
  },
  Match: {
    pill: "bg-brand text-brand-fg border border-brand",
    badge: "navy",
  },
  Meeting: {
    pill: "bg-surface-subtle text-ink border border-line",
    badge: "neutral",
  },
  Recovery: {
    pill: "bg-amber-50 text-amber-900 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/60",
    badge: "warning",
  },
};

export function CalendarView() {
  const { lang, t } = useLanguage();
  const dateLocale = lang === "id" ? idLocale : enUS;
  const teams = useTaktikStore((s) => s.teams);
  const activeTeamId = useTaktikStore((s) => s.activeTeamId);
  const calendarEvents = useTaktikStore((s) => s.calendarEvents);
  const addCalendarEvent = useTaktikStore((s) => s.addCalendarEvent);
  const removeCalendarEvent = useTaktikStore((s) => s.removeCalendarEvent);

  const activeTeam = teams.find((t) => t.id === activeTeamId) ?? teams[0];

  const [viewMode, setViewMode] = useState<"month" | "week" | "agenda">("month");
  const [cursorDate, setCursorDate] = useState<Date>(() => parseISO(TODAY_ISO));
  const [selectedDate, setSelectedDate] = useState<string>(TODAY_ISO);
  const [typeFilter, setTypeFilter] = useState<CalendarEventType | "ALL">("ALL");
  const [createOpen, setCreateOpen] = useState(false);

  // Create form state
  const [title, setTitle] = useState("");
  const [type, setType] = useState<CalendarEventType>("Training");
  const [date, setDate] = useState(TODAY_ISO);
  const [time, setTime] = useState("16:00");
  const [durationMin, setDurationMin] = useState("90");
  const [venue, setVenue] = useState("Sobha Realty Training Centre");
  const [coach, setCoach] = useState("Andi Pratama");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const teamEvents = useMemo(() => {
    return calendarEvents.filter((ev) => {
      if (ev.teamId !== activeTeam?.id) return false;
      if (typeFilter !== "ALL" && ev.type !== typeFilter) return false;
      return true;
    });
  }, [calendarEvents, activeTeam, typeFilter]);

  const monthCells = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursorDate), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursorDate), { weekStartsOn: 1 });
    const days: Date[] = [];
    let current = start;
    while (current <= end) {
      days.push(current);
      current = addDays(current, 1);
    }
    return days;
  }, [cursorDate]);

  const weekCells = useMemo(() => {
    const start = startOfWeek(cursorDate, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [cursorDate]);

  const selectedDayEvents = useMemo(
    () => teamEvents.filter((e) => e.date === selectedDate),
    [teamEvents, selectedDate]
  );

  const handleOpenCreate = (prefillDate?: string) => {
    setDate(prefillDate ?? selectedDate);
    setTitle("");
    setNotes("");
    setFormError(null);
    setCreateOpen(true);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date || !time || !venue.trim()) {
      setFormError("Please complete title, date, time, and venue.");
      return;
    }
    if (!activeTeam) return;
    const newEvent: CalendarEvent = {
      id: `ev-${Date.now()}`,
      teamId: activeTeam.id,
      title: title.trim(),
      type,
      date,
      time,
      durationMin: Math.max(15, Number(durationMin) || 60),
      venue: venue.trim(),
      coach: coach.trim() || "Head Coach",
      notes: notes.trim() || undefined,
    };
    addCalendarEvent(newEvent);
    setSelectedDate(date);
    setCursorDate(parseISO(date));
    setCreateOpen(false);
  };

  const upcomingCount = teamEvents.filter((e) => e.date >= TODAY_ISO).length;
  const matchCount = teamEvents.filter((e) => e.type === "Match").length;
  const trainingCount = teamEvents.filter((e) => e.type === "Training").length;

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Ringkasan", "Overview")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {t("Kalender Tim", "Team Calendar")}
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {t("Jadwal", "Schedule")} {activeTeam?.name}: {trainingCount}{" "}
            {t("latihan", "trainings")}, {matchCount}{" "}
            {t("pertandingan", "matches")}, {upcomingCount}{" "}
            {t("agenda mendatang", "upcoming events")}.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="rounded-full self-start sm:self-auto"
          onClick={() => handleOpenCreate()}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("Tambah agenda", "Add event")}
        </Button>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous period"
            onClick={() =>
              setCursorDate((d) =>
                viewMode === "week" ? addDays(d, -7) : subMonths(d, 1)
              )
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-surface-subtle"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <h2 className="min-w-[148px] text-center font-display text-sm font-semibold text-ink">
            {viewMode === "week"
              ? `${format(weekCells[0], "d MMM", { locale: dateLocale })} - ${format(weekCells[6], "d MMM yyyy", { locale: dateLocale })}`
              : format(cursorDate, "MMMM yyyy", { locale: dateLocale })}
          </h2>
          <button
            type="button"
            aria-label="Next period"
            onClick={() =>
              setCursorDate((d) =>
                viewMode === "week" ? addDays(d, 7) : addMonths(d, 1)
              )
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-surface-subtle"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Button
            variant="secondary"
            size="sm"
            className="rounded-full ml-1"
            onClick={() => {
              setCursorDate(parseISO(TODAY_ISO));
              setSelectedDate(TODAY_ISO);
            }}
          >
            {t("Hari ini", "Today")}
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-line bg-surface-subtle p-1">
            {(["ALL", "Training", "Match", "Meeting", "Recovery"] as const).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setTypeFilter(f)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                    typeFilter === f
                      ? "bg-brand text-brand-fg"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {f === "ALL"
                    ? t("Semua", "All")
                    : f === "Training"
                      ? t("Latihan", "Training")
                      : f === "Match"
                        ? t("Laga", "Match")
                        : f === "Meeting"
                          ? t("Rapat", "Meeting")
                          : t("Pemulihan", "Recovery")}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-1 rounded-full border border-line bg-surface-subtle p-1">
            {(["month", "week", "agenda"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                  viewMode === mode
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {mode === "month"
                  ? t("Bulan", "Month")
                  : mode === "week"
                    ? t("Minggu", "Week")
                    : "Agenda"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Split: Calendar Grid + Selected Day Inspector */}
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="overflow-hidden rounded-xl border border-line bg-surface xl:col-span-8">
          {viewMode === "month" && (
            <div>
              <div className="grid grid-cols-7 border-b border-line bg-surface-subtle/70 text-center text-[11px] font-medium text-ink-secondary">
                {(lang === "id"
                  ? ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
                  : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                ).map((d) => (
                  <div key={d} className="py-2.5">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 divide-x divide-y divide-line">
                {monthCells.map((day) => {
                  const iso = format(day, "yyyy-MM-dd");
                  const inMonth = isSameMonth(day, cursorDate);
                  const isToday = iso === TODAY_ISO;
                  const isSelected = iso === selectedDate;
                  const dayEvents = teamEvents.filter((e) => e.date === iso);
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => setSelectedDate(iso)}
                      className={cn(
                        "flex min-h-[84px] flex-col items-start p-1.5 text-left transition-colors sm:min-h-[104px] sm:p-2",
                        !inMonth && "bg-surface-subtle/50 text-ink-muted",
                        isSelected
                          ? "bg-brand-soft/65 ring-1 ring-inset ring-brand"
                          : "hover:bg-surface-subtle/60"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
                          isToday
                            ? "bg-brand text-brand-fg"
                            : inMonth
                            ? "text-ink"
                            : "text-ink-muted"
                        )}
                      >
                        {format(day, "d")}
                      </span>

                      <div className="mt-1.5 flex w-full flex-col gap-1">
                        {dayEvents.slice(0, 2).map((ev) => (
                          <span
                            key={ev.id}
                            className={cn(
                              "w-full truncate rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                              EVENT_STYLES[ev.type].pill
                            )}
                          >
                            <span className="hidden sm:inline">{ev.time} </span>
                            {ev.title}
                          </span>
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="px-1 text-[10px] font-medium text-ink-secondary">
                            +{dayEvents.length - 2} more
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {viewMode === "week" && (
            <div className="divide-y divide-line">
              {weekCells.map((day) => {
                const iso = format(day, "yyyy-MM-dd");
                const dayEvents = teamEvents.filter((e) => e.date === iso);
                const isToday = isSameDay(day, parseISO(TODAY_ISO));
                return (
                  <div
                    key={iso}
                    className={cn(
                      "flex flex-col gap-3 p-4 sm:flex-row sm:items-start",
                      selectedDate === iso && "bg-brand-soft/35"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedDate(iso)}
                      className="flex w-28 shrink-0 items-center gap-2 text-left"
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold tabular-nums",
                          isToday
                            ? "bg-brand text-brand-fg"
                            : "bg-surface-subtle text-ink"
                        )}
                      >
                        {format(day, "d")}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">
                          {format(day, "EEE")}
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          {format(day, "MMM")}
                        </p>
                      </div>
                    </button>
                    <div className="flex-1 space-y-2">
                      {dayEvents.length === 0 ? (
                        <p className="py-2 text-xs text-ink-muted">No events scheduled</p>
                      ) : (
                        dayEvents.map((ev) => (
                          <div
                            key={ev.id}
                            onClick={() => setSelectedDate(iso)}
                            className={cn(
                              "flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs",
                              EVENT_STYLES[ev.type].pill
                            )}
                          >
                            <span className="font-semibold">{ev.title}</span>
                            <span className="tabular-nums">
                              {ev.time} · {ev.durationMin}m · {ev.venue}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {viewMode === "agenda" && (
            <ul className="divide-y divide-line">
              {teamEvents.length === 0 ? (
                <li className="px-6 py-12 text-center text-sm text-ink-secondary">
                  No events found for this filter.
                </li>
              ) : (
                teamEvents.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-surface-subtle/70"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedDate(ev.date)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <div className="flex h-11 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-surface-subtle text-ink">
                        <span className="text-[10px] font-medium text-ink-secondary">
                          {format(parseISO(ev.date), "MMM")}
                        </span>
                        <span className="text-sm font-bold tabular-nums leading-tight">
                          {format(parseISO(ev.date), "d")}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {ev.title}
                        </p>
                        <p className="text-xs text-ink-secondary">
                          {ev.time} · {ev.durationMin} min · {ev.venue}
                        </p>
                      </div>
                    </button>
                    <Badge variant={EVENT_STYLES[ev.type].badge}>
                      {ev.type}
                    </Badge>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>

        {/* Selected Day Inspector */}
        <aside className="overflow-hidden rounded-xl border border-line bg-surface xl:col-span-4">
          <div className="flex items-center justify-between border-b border-line bg-brand-soft px-5 py-4">
            <div>
              <p className="text-[11px] font-medium text-brand-hover">
                {t("Hari dipilih", "Selected day")}
              </p>
              <h3 className="font-display text-base font-bold text-ink">
                {format(parseISO(selectedDate), "EEEE, d MMM yyyy", { locale: dateLocale })}
              </h3>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full bg-surface"
              onClick={() => handleOpenCreate(selectedDate)}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {t("Tambah", "Add")}
            </Button>
          </div>

          <div className="p-5">
            {selectedDayEvents.length === 0 ? (
              <div className="rounded-2xl bg-surface-subtle px-4 py-10 text-center">
                <p className="text-sm font-medium text-ink">
                  {t("Tidak ada agenda di hari ini", "No events on this day")}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {t("Tambahkan sesi latihan, pertandingan, atau rapat tim.", "Add a training session, match, or team meeting.")}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedDayEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl border border-line bg-surface-subtle/60 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <Badge variant={EVENT_STYLES[ev.type].badge}>
                        {ev.type}
                      </Badge>
                      <button
                        type="button"
                        aria-label={`Delete ${ev.title}`}
                        onClick={() => removeCalendarEvent(ev.id)}
                        className="rounded-full p-1 text-ink-muted hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <h4 className="mt-2.5 font-display text-sm font-bold text-ink">
                      {ev.title}
                    </h4>
                    <div className="mt-2 space-y-1 text-xs text-ink-secondary">
                      <p className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {ev.time} ({ev.durationMin} min)
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {ev.venue}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        {t("Penanggung jawab", "Lead")}: {ev.coach}
                      </p>
                    </div>
                    {ev.notes && (
                      <p className="mt-3 border-t border-line pt-2.5 text-xs leading-relaxed text-ink-secondary">
                        {ev.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Add Event Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add calendar event</DialogTitle>
            <DialogDescription>
              Schedule a session, fixture, recovery block, or meeting for{" "}
              {activeTeam?.name}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="ev-title">Event title</Label>
              <Input
                id="ev-title"
                placeholder="e.g. Tactical Pressing Session"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ev-type">Type</Label>
                <select
                  id="ev-type"
                  value={type}
                  onChange={(e) => setType(e.target.value as CalendarEventType)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
                >
                  <option value="Training">Training</option>
                  <option value="Match">Match</option>
                  <option value="Meeting">Meeting</option>
                  <option value="Recovery">Recovery</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ev-date">Date</Label>
                <Input
                  id="ev-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ev-time">Start time</Label>
                <Input
                  id="ev-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ev-dur">Duration (min)</Label>
                <Input
                  id="ev-dur"
                  type="number"
                  min={15}
                  max={240}
                  value={durationMin}
                  onChange={(e) => setDurationMin(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ev-venue">Venue</Label>
                <Input
                  id="ev-venue"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ev-coach">Coach in charge</Label>
                <Input
                  id="ev-coach"
                  value={coach}
                  onChange={(e) => setCoach(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ev-notes">Notes (optional)</Label>
              <textarea
                id="ev-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Objectives, kit color, or arrival instructions"
                className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/15"
              />
            </div>
            {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save event
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
