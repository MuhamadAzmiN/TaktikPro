"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  CalendarDays,
  ClipboardList,
  Compass,
  LayoutDashboard,
  MessageSquare,
  Trophy,
  Users,
} from "lucide-react";
import {
  DEMO_MATCHES,
  DEMO_SQUAD_BY_FORMAT,
  DEMO_TEAMS,
  FORM_SPARKLINE_POINTS,
} from "@/data/mock";
import { PRIMARY_SPORT_FORMATS, SPORT_FORMATS } from "@/lib/sport-formats";
import type { PlayerStatus, SportFormatId } from "@/types";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<PlayerStatus, "brand" | "warning" | "danger" | "neutral"> = {
  Fit: "brand",
  Doubtful: "warning",
  Injured: "danger",
  Suspended: "danger",
  Rest: "neutral",
};

const SIDEBAR_LINKS = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Squad", active: false },
  { icon: Trophy, label: "Matches", active: false },
  { icon: CalendarDays, label: "Calendar", active: false },
  { icon: ClipboardList, label: "Training", active: false },
  { icon: Compass, label: "Tactical Board", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: MessageSquare, label: "AI Coach", active: false },
];

export function HeroDashboardPreview() {
  const [formatId, setFormatId] = useState<SportFormatId>("football-11");
  const team = DEMO_TEAMS[formatId];
  const squad = DEMO_SQUAD_BY_FORMAT[formatId];
  const format = SPORT_FORMATS[formatId];
  const nextMatch = DEMO_MATCHES[0];

  // Build SVG polyline for form sparkline
  const width = 220;
  const height = 56;
  const minVal = 58;
  const maxVal = 92;
  const coords = FORM_SPARKLINE_POINTS.map((p, idx) => {
    const x = (idx / (FORM_SPARKLINE_POINTS.length - 1)) * width;
    const y = height - ((p.value - minVal) / (maxVal - minVal)) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const polyline = coords.join(" ");
  const areaPath = `M 0,${height} L ${coords.join(" L ")} L ${width},${height} Z`;

  return (
    <div className="space-y-3">
      {/* Format switcher bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
          <Activity className="h-3.5 w-3.5 text-brand" />
          <span>Interactive preview: switch sport format</span>
        </div>
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-md border border-line bg-surface p-1"
          role="tablist"
          aria-label="Preview sport format"
        >
          {PRIMARY_SPORT_FORMATS.map((f) => {
            const active = f.id === formatId;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFormatId(f.id)}
                className={cn(
                  "rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-brand text-white"
                    : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                )}
              >
                {f.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* App Shell Frame matching reference soft mint + slim black rail */}
      <div className="overflow-hidden rounded-[26px] bg-[#050706] shadow-[0_18px_44px_-16px_rgba(5,7,6,0.28)]">
        <div className="flex flex-col lg:flex-row">
          {/* Slim #050706 icon rail mockup */}
          <aside className="hidden w-16 shrink-0 flex-col items-center justify-between py-5 text-slate-300 lg:flex">
            <div className="flex flex-col items-center gap-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-xs font-bold text-white">
                T
              </span>
              <div className="flex flex-col items-center gap-2.5">
                {SIDEBAR_LINKS.slice(0, 6).map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      title={item.label}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full",
                        item.active
                          ? "bg-white text-[#050706]"
                          : "bg-[#141816] text-[#A3AAB3]"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  );
                })}
              </div>
            </div>
            <Avatar name="Coach Andi" bgColor="#287B4D" size="sm" />
          </aside>

          {/* Soft mint-to-sky rounded main workspace */}
          <div className="app-ambient-surface flex flex-1 flex-col lg:rounded-[24px]">
            {/* Workspace topbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy text-xs font-bold text-white">
                  {team.shortName}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-sm font-bold text-ink">{team.name}</p>
                    <Badge variant="brand" className="text-[10px] px-2 py-0">
                      {format.name}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-ink-secondary">
                    {team.category} · {team.location} · Default {format.defaultFormation}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 text-[11px] font-medium text-ink tabular-nums">
                  W {team.record.w} · D {team.record.d} · L {team.record.l}
                </span>
                <span className="hidden rounded-md bg-navy px-2.5 py-1 text-[11px] font-medium text-white sm:inline-flex">
                  Matchday {team.record.w + team.record.d + team.record.l + 1}
                </span>
              </div>
            </div>

            {/* Structured Football Manager-style content */}
            <div className="grid gap-4 p-4 sm:p-5 xl:grid-cols-12">
              {/* Left: Squad Table */}
              <div className="overflow-hidden rounded-lg border border-line bg-surface xl:col-span-8">
                <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                  <div>
                    <p className="font-display text-xs font-semibold text-ink">
                      Squad Overview ({squad.length} shown · {team.squadCount} registered)
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      Key positions adapted automatically for {format.name}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-brand">
                    {format.dimensionsLabel}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-line bg-surface-subtle text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                      <tr>
                        <th className="px-4 py-2">Player</th>
                        <th className="px-2 py-2 text-center">#</th>
                        <th className="px-2 py-2">Pos</th>
                        <th className="hidden px-2 py-2 sm:table-cell">Foot</th>
                        <th className="px-2 py-2 text-right">Att.</th>
                        <th className="px-2 py-2">Status</th>
                        <th className="px-4 py-2 text-right">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {squad.map((player) => (
                        <tr
                          key={player.id}
                          className="transition-colors hover:bg-surface-subtle/80"
                        >
                          <td className="px-4 py-2">
                            <div className="flex items-center gap-2.5">
                              <Avatar
                                name={player.name}
                                bgColor={player.avatarBg}
                                size="sm"
                              />
                              <span className="font-medium text-ink whitespace-nowrap">
                                {player.name}
                              </span>
                            </div>
                          </td>
                          <td className="px-2 py-2 text-center font-medium text-ink-secondary tabular-nums">
                            {player.number}
                          </td>
                          <td className="px-2 py-2">
                            <span className="inline-flex rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                              {player.position}
                            </span>
                          </td>
                          <td className="hidden px-2 py-2 text-ink-secondary sm:table-cell">
                            {player.foot}
                          </td>
                          <td className="px-2 py-2 text-right text-ink-secondary tabular-nums">
                            {player.attendance}%
                          </td>
                          <td className="px-2 py-2">
                            <Badge
                              variant={STATUS_STYLE[player.status]}
                              className="px-2 py-0 text-[10px]"
                            >
                              {player.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-2 text-right font-semibold text-ink tabular-nums">
                            {player.rating.toFixed(1)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right: Team metrics + Upcoming match + Form sparkline */}
              <div className="flex flex-col gap-3.5 xl:col-span-4">
                <div className="rounded-lg border border-line bg-surface p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                      Team Metrics
                    </span>
                    <span className="text-[11px] font-medium text-brand">
                      {team.season}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-line pt-3">
                    <div>
                      <p className="text-[10px] text-ink-muted">Goals (GF / GA)</p>
                      <p className="font-display text-sm font-bold text-ink tabular-nums">
                        {team.goalsFor} / {team.goalsAgainst}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-ink-muted">Attendance</p>
                      <p className="font-display text-sm font-bold text-brand tabular-nums">
                        {team.attendanceRate}%
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-ink-muted">Clean Sheets</p>
                      <p className="font-display text-sm font-bold text-ink tabular-nums">
                        {team.cleanSheets}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-ink-muted">Avg Eval Score</p>
                      <p className="font-display text-sm font-bold text-ink tabular-nums">
                        {team.avgRating.toFixed(1)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-line bg-surface p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                      Attendance Trend
                    </span>
                    <span className="text-[10px] text-ink-muted">Last 8 weeks</span>
                  </div>
                  <svg
                    viewBox={`0 0 ${width} ${height + 6}`}
                    className="mt-2 h-14 w-full"
                    role="img"
                    aria-label="Squad attendance trend rising from 64% to 88%"
                  >
                    <defs>
                      <linearGradient id="tp-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#16803C" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#16803C" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="url(#tp-area)" />
                    <polyline
                      points={polyline}
                      fill="none"
                      stroke="#16803C"
                      strokeWidth="2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="rounded-lg border border-line bg-surface p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                      Next Fixture
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary">
                      {nextMatch.isHome ? "Home" : "Away"}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-ink">
                    vs {nextMatch.opponent}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-secondary">
                    {nextMatch.date} · {nextMatch.time} · {nextMatch.venue}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
