"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
} from "lucide-react";
import type {
  AttendanceMark,
  AttendanceSession,
} from "@/data/mock/team-management";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { Avatar } from "@/components/ui/avatar";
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

const MARK_OPTIONS: AttendanceMark[] = ["Present", "Late", "Excused", "Absent"];

const MARK_STYLE: Record<AttendanceMark, string> = {
  Present: "bg-brand text-brand-fg border-brand",
  Late: "bg-amber-600 text-white border-amber-600",
  Excused: "bg-surface-hover text-ink border-line-strong",
  Absent: "bg-red-700 text-white border-red-700",
};

export function AttendanceView() {
  const { t } = useLanguage();
  const teams = useTaktikStore((s) => s.teams);
  const activeTeamId = useTaktikStore((s) => s.activeTeamId);
  const squadByTeam = useTaktikStore((s) => s.squadByTeam);
  const attendanceSessions = useTaktikStore((s) => s.attendanceSessions);
  const addAttendanceSession = useTaktikStore((s) => s.addAttendanceSession);
  const setAttendanceMark = useTaktikStore((s) => s.setAttendanceMark);
  const markAllPresent = useTaktikStore((s) => s.markAllPresent);

  const activeTeam = teams.find((t) => t.id === activeTeamId) ?? teams[0];
  const squad = useMemo(
    () => (activeTeam ? squadByTeam[activeTeam.id] ?? [] : []),
    [activeTeam, squadByTeam]
  );

  const teamSessions = useMemo(
    () => attendanceSessions.filter((s) => s.teamId === activeTeam?.id),
    [attendanceSessions, activeTeam]
  );

  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [type, setType] = useState<"Training" | "Match">("Training");
  const [date, setDate] = useState("2026-12-20");
  const [time, setTime] = useState("16:00");
  const [venue, setVenue] = useState("Sobha Realty Training Centre");
  const [formError, setFormError] = useState<string | null>(null);

  const activeSession =
    teamSessions.find((s) => s.id === selectedSessionId) ??
    teamSessions[0] ??
    null;

  const sessionStats = useMemo(() => {
    if (!activeSession || squad.length === 0) {
      return { present: 0, late: 0, excused: 0, absent: 0, rate: 0 };
    }
    let present = 0;
    let late = 0;
    let excused = 0;
    let absent = 0;
    for (const p of squad) {
      const m = activeSession.marks[p.id] ?? "Absent";
      if (m === "Present") present++;
      else if (m === "Late") late++;
      else if (m === "Excused") excused++;
      else absent++;
    }
    const rate = Math.round(((present + late) / squad.length) * 100);
    return { present, late, excused, absent, rate };
  }, [activeSession, squad]);

  const overallAvg = useMemo(() => {
    if (teamSessions.length === 0 || squad.length === 0) return 0;
    let totalChecks = 0;
    let attended = 0;
    for (const session of teamSessions) {
      for (const p of squad) {
        totalChecks++;
        const m = session.marks[p.id];
        if (m === "Present" || m === "Late") attended++;
      }
    }
    return totalChecks ? Math.round((attended / totalChecks) * 100) : 0;
  }, [teamSessions, squad]);

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTeam) return;
    if (!title.trim() || !date || !venue.trim()) {
      setFormError("Please enter session title, date, and venue.");
      return;
    }
    const marks: Record<string, AttendanceMark> = {};
    for (const p of squad) marks[p.id] = "Present";
    const newSession: AttendanceSession = {
      id: `att-${Date.now()}`,
      teamId: activeTeam.id,
      title: title.trim(),
      type,
      date,
      time,
      venue: venue.trim(),
      marks,
    };
    addAttendanceSession(newSession);
    setSelectedSessionId(newSession.id);
    setTitle("");
    setFormError(null);
    setCreateOpen(false);
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Manajemen Tim", "Team Management")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {t("Absensi", "Attendance")}
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {t(
              "Catat kehadiran untuk sesi latihan dan pertandingan. Perubahan langsung tersimpan di demo ini.",
              "Take roll call for training sessions and matches. Changes save immediately to this demo workspace."
            )}
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="rounded-full self-start sm:self-auto"
          onClick={() => {
            setFormError(null);
            setCreateOpen(true);
          }}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("Absensi baru", "New roll call")}
        </Button>
      </div>

      {/* Unified Summary Strip */}
      <section className="grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-4 sm:divide-y-0">
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Tingkat Keseluruhan", "Overall Rate")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {overallAvg}%
          </p>
        </div>
        <div className="bg-brand-soft/60 px-5 py-3.5">
          <p className="text-[11px] font-medium text-brand-hover">{t("Hadir (Sesi Ini)", "Present (Selected)")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-brand-hover tabular-nums">
            {sessionStats.present}
          </p>
        </div>
        <div className="bg-accent-blue-soft/65 px-5 py-3.5">
          <p className="text-[11px] font-medium text-accent-blue">{t("Terlambat / Izin", "Late / Excused")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-accent-blue tabular-nums">
            {sessionStats.late + sessionStats.excused}
          </p>
        </div>
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Tidak Hadir", "Absent")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {sessionStats.absent}
          </p>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* Session Selector */}
        <aside className="overflow-hidden rounded-xl border border-line bg-surface xl:col-span-4">
          <div className="border-b border-line bg-surface-subtle/80 px-5 py-3.5">
            <h2 className="font-display text-sm font-semibold text-ink">
              {t("Sesi Tercatat", "Logged Sessions")} ({teamSessions.length})
            </h2>
          </div>

          <ul className="divide-y divide-line">
            {teamSessions.length === 0 ? (
              <li className="px-5 py-8 text-center text-xs text-ink-secondary">
                {t("Belum ada sesi tercatat. Buat absensi baru di atas.", "No sessions logged yet. Start a new roll call above.")}
              </li>
            ) : (
              teamSessions.map((session) => {
                const isSelected = activeSession?.id === session.id;
                const presentCount = squad.filter((p) => {
                  const m = session.marks[p.id];
                  return m === "Present" || m === "Late";
                }).length;
                const pct = squad.length
                  ? Math.round((presentCount / squad.length) * 100)
                  : 0;
                return (
                  <li key={session.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedSessionId(session.id)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors",
                        isSelected
                          ? "bg-brand-soft/65"
                          : "hover:bg-surface-subtle/70"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-xs font-semibold text-ink">
                            {session.title}
                          </p>
                          <Badge
                            variant={session.type === "Match" ? "navy" : "brand"}
                            className="px-1.5 py-0 text-[10px]"
                          >
                            {session.type}
                          </Badge>
                        </div>
                        <p className="mt-1 text-[11px] text-ink-secondary">
                          {session.date} · {session.time}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-ink tabular-nums">
                        {pct}%
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </aside>

        {/* Interactive Roll Call Sheet */}
        <section className="overflow-hidden rounded-xl border border-line bg-surface xl:col-span-8">
          {activeSession ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-brand-soft/55 px-5 py-4">
                <div>
                  <h2 className="font-display text-base font-bold text-ink">
                    {activeSession.title}
                  </h2>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {activeSession.date} · {activeSession.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {activeSession.venue}
                    </span>
                    <span className="font-semibold text-brand-hover tabular-nums">
                      {sessionStats.rate}% attendance
                    </span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-surface"
                  onClick={() =>
                    markAllPresent(
                      activeSession.id,
                      squad.map((p) => p.id)
                    )
                  }
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Mark all present
                </Button>
              </div>

              <div className="divide-y divide-line">
                {squad.map((player) => {
                  const mark: AttendanceMark =
                    activeSession.marks[player.id] ?? "Absent";
                  return (
                    <div
                      key={player.id}
                      className="flex flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar
                          name={player.name}
                          bgColor={player.avatarBg}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">
                            {player.name}
                          </p>
                          <p className="text-[11px] text-ink-secondary">
                            #{player.number} · {player.position} · {player.status}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex flex-wrap items-center gap-1.5"
                        role="group"
                        aria-label={`Attendance for ${player.name}`}
                      >
                        {MARK_OPTIONS.map((option) => {
                          const active = mark === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setAttendanceMark(activeSession.id, player.id, option)
                              }
                              className={cn(
                                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                                active
                                  ? MARK_STYLE[option]
                                  : "border-line bg-surface-subtle text-ink-secondary hover:bg-surface-hover hover:text-ink"
                              )}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="px-6 py-16 text-center text-sm text-ink-secondary">
              Create your first roll call session to track player attendance.
            </div>
          )}
        </section>
      </div>

      {/* New Session Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New attendance roll call</DialogTitle>
            <DialogDescription>
              Create a session for {activeTeam?.name}. Players default to Present so
              you only toggle exceptions.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateSession} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="att-title">Session title</Label>
              <Input
                id="att-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Monday High-Press Training"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="att-type">Type</Label>
                <select
                  id="att-type"
                  value={type}
                  onChange={(e) => setType(e.target.value as "Training" | "Match")}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
                >
                  <option value="Training">Training</option>
                  <option value="Match">Match</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="att-date">Date</Label>
                <Input
                  id="att-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="att-time">Time</Label>
                <Input
                  id="att-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="att-venue">Venue</Label>
                <Input
                  id="att-venue"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                />
              </div>
            </div>
            {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Create roll call
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
