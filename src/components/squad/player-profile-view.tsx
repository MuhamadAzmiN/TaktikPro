"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowLeft, MessageSquarePlus } from "lucide-react";
import {
  buildEvaluationHistory,
  buildPlayerAttributes,
} from "@/data/mock/team-management";
import { SPORT_FORMATS } from "@/lib/sport-formats";
import { useTaktikStore } from "@/lib/store";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ui/theme-provider";
import { cn } from "@/lib/utils";

function attrColor(value: number) {
  if (value >= 15) return "bg-brand";
  if (value >= 12) return "bg-accent-blue";
  return "bg-amber-500";
}

export function PlayerProfileView({ playerId }: { playerId: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const teams = useTaktikStore((s) => s.teams);
  const squadByTeam = useTaktikStore((s) => s.squadByTeam);
  const attendanceSessions = useTaktikStore((s) => s.attendanceSessions);
  const playerNotes = useTaktikStore((s) => s.playerNotes);
  const addPlayerNote = useTaktikStore((s) => s.addPlayerNote);
  const demoUser = useTaktikStore((s) => s.demoUser);

  const [noteText, setNoteText] = useState("");

  // Find player across all teams so direct URL always works
  let found: { team: (typeof teams)[number]; player: NonNullable<typeof squadByTeam[string]>[number] } | null = null;
  for (const team of teams) {
    const player = (squadByTeam[team.id] ?? []).find((p) => p.id === playerId);
    if (player) {
      found = { team, player };
      break;
    }
  }

  if (!found) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center">
        <div className="rounded-xl border border-line bg-surface p-8">
          <h1 className="font-display text-xl font-bold text-ink">
            Player not found
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">
            This player may have been removed from the squad.
          </p>
          <Button variant="primary" size="sm" className="mt-5 rounded-full" asChild>
            <Link href="/squad">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Squad
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const { team, player } = found;
  const format = SPORT_FORMATS[team.formatId];
  const attrs = buildPlayerAttributes(player.id, player.rating, player.position);
  const evalHistory = buildEvaluationHistory(player.id, player.rating);
  const notes = playerNotes[player.id] ?? [];

  const playerAttendance = attendanceSessions
    .filter((s) => s.teamId === team.id && player.id in s.marks)
    .map((s) => ({
      id: s.id,
      title: s.title,
      date: s.date,
      type: s.type,
      mark: s.marks[player.id],
    }));

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addPlayerNote(player.id, {
      id: `note-${crypto.randomUUID()}`,
      author: demoUser?.name ?? "Coach Andi",
      date: "20 Dec 2026",
      text: noteText.trim(),
    });
    setNoteText("");
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <Link
        href="/squad"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Squad
      </Link>

      {/* Profile Header */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-brand-soft/60 px-6 py-5">
          <div className="flex items-center gap-4">
            <Avatar name={player.name} bgColor={player.avatarBg} size="lg" className="h-14 w-14 text-base" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-bold text-ink">
                  {player.name}
                </h1>
                <span className="rounded-md bg-brand px-2 py-0.5 text-xs font-bold text-brand-fg tabular-nums">
                  #{player.number}
                </span>
                <Badge
                  variant={
                    player.status === "Fit"
                      ? "brand"
                      : player.status === "Doubtful"
                      ? "warning"
                      : player.status === "Injured" || player.status === "Suspended"
                      ? "danger"
                      : "neutral"
                  }
                >
                  {player.status}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-ink-secondary">
                {player.position} · {team.name} · {format.name}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[11px] font-medium text-ink-muted">Evaluation Score</p>
            <p className="font-display text-3xl font-bold text-brand-hover tabular-nums">
              {player.rating.toFixed(1)}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
          {[
            { label: "Age", value: `${player.age} yrs` },
            { label: "Preferred Foot", value: player.foot },
            { label: "Appearances", value: String(player.appearances) },
            { label: "Goals", value: String(player.goals) },
            { label: "Assists", value: String(player.assists) },
            { label: "Attendance", value: `${player.attendance}%` },
          ].map((item) => (
            <div key={item.label} className="px-5 py-3.5">
              <dt className="text-[11px] font-medium text-ink-muted">{item.label}</dt>
              <dd className="mt-0.5 font-display text-base font-bold text-ink tabular-nums">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* FM-style 1-20 Attributes */}
        <section className="rounded-xl border border-line bg-surface p-5 sm:p-6 xl:col-span-7">
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold text-ink">
                Attributes (Scale 1 to 20)
              </h2>
              <p className="text-xs text-ink-secondary">
                Sample demonstration profile adapted for {player.position}
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {(
              [
                { key: "technical", title: "Technical" },
                { key: "tactical", title: "Tactical" },
                { key: "physical", title: "Physical" },
                { key: "mental", title: "Mental" },
              ] as const
            ).map((group) => (
              <div key={group.key}>
                <h3 className="mb-2.5 border-b border-line pb-1.5 text-xs font-semibold text-ink">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {attrs[group.key].map((stat) => (
                    <li key={stat.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-ink-secondary">{stat.label}</span>
                        <span className="font-semibold text-ink tabular-nums">
                          {stat.value}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                        <div
                          className={cn("h-full rounded-full", attrColor(stat.value))}
                          style={{ width: `${(stat.value / 20) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation Chart & Attendance History */}
        <div className="space-y-5 xl:col-span-5">
          <section className="rounded-xl border border-line bg-surface p-5">
            <h2 className="font-display text-base font-semibold text-ink">
              Evaluation History
            </h2>
            <p className="text-xs text-ink-secondary">Last 6 match ratings</p>
            <div className="mt-3 h-44 w-full rounded-[16px] bg-surface-subtle/70 p-2.5">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={evalHistory} margin={{ top: 8, right: 10, left: -24, bottom: 0 }}>
                  <CartesianGrid stroke={isDark ? "#262626" : "#E5E5E5"} vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="match" axisLine={false} tickLine={false} tick={{ fill: isDark ? "#A3A3A3" : "#737373", fontSize: 11 }} />
                  <YAxis domain={[5.5, 9.5]} axisLine={false} tickLine={false} tick={{ fill: isDark ? "#A3A3A3" : "#737373", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#F5F5F5" : "#050505",
                      border: "none",
                      borderRadius: "9999px",
                      color: isDark ? "#0A0A0A" : "#FFFFFF",
                      fontSize: "12px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="rating"
                    stroke={isDark ? "#F5F5F5" : "#111111"}
                    strokeWidth={2}
                    dot={{ r: 3, fill: isDark ? "#F5F5F5" : "#111111" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="border-b border-line bg-accent-blue-soft px-5 py-3.5">
              <h2 className="font-display text-base font-semibold text-ink">
                Attendance History
              </h2>
            </div>
            <ul className="divide-y divide-line">
              {playerAttendance.length === 0 ? (
                <li className="px-5 py-6 text-center text-xs text-ink-secondary">
                  No attendance sessions logged yet.
                </li>
              ) : (
                playerAttendance.map((row) => (
                  <li
                    key={row.id}
                    className="flex items-center justify-between gap-2 px-5 py-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{row.title}</p>
                      <p className="text-ink-secondary">
                        {row.date} · {row.type}
                      </p>
                    </div>
                    <Badge
                      variant={
                        row.mark === "Present"
                          ? "brand"
                          : row.mark === "Late"
                          ? "warning"
                          : row.mark === "Absent"
                          ? "danger"
                          : "neutral"
                      }
                    >
                      {row.mark}
                    </Badge>
                  </li>
                ))
              )}
            </ul>
          </section>
        </div>
      </div>

      {/* Coach Notes */}
      <section className="rounded-xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-ink">
          Coach Notes
        </h2>
        <form onSubmit={handleAddNote} className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            aria-label="Add a coach note"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write a tactical, fitness, or development note..."
            className="h-10 flex-1 rounded-full border border-line bg-surface-subtle px-4 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none"
          />
          <Button type="submit" variant="primary" className="rounded-full">
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            Save note
          </Button>
        </form>

        <ul className="mt-4 divide-y divide-line">
          {notes.length === 0 ? (
            <li className="py-4 text-xs text-ink-secondary">
              No coach notes recorded for {player.name} yet.
            </li>
          ) : (
            notes.map((n) => (
              <li key={n.id} className="py-3 text-sm">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink">{n.author}</span>
                  <span className="text-ink-muted">{n.date}</span>
                </div>
                <p className="mt-1 text-ink-secondary leading-relaxed">{n.text}</p>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
