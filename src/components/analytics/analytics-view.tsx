"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { MONO_PLAYERS } from "@/data/mock/monochrome-dashboard";
import { PORTAL_RECENT_RESULTS } from "@/data/mock/portal";
import {
  ATTENDANCE_BY_WEEK,
  MATCH_GOALS_SERIES,
  POSITION_SUMMARY,
  TIMEFRAME_LABELS,
  TRAINING_MIX_SERIES,
  type TimeframeKey,
} from "@/data/mock/analytics";
import { useTheme } from "@/components/ui/theme-provider";
import { useLanguage } from "@/lib/i18n";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AnalysisTab = "overview" | "attendance" | "players" | "matches";

const TABS: { id: AnalysisTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "attendance", label: "Attendance" },
  { id: "players", label: "Player Development" },
  { id: "matches", label: "Match Analysis" },
];

export function AnalyticsView() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  const [tab, setTab] = useState<AnalysisTab>("overview");
  const [timeframe, setTimeframe] = useState<TimeframeKey>("season");
  const [posFilter, setPosFilter] = useState<string>("ALL");

  const primaryStroke = isDark ? "#F5F5F5" : "#111111";
  const secondaryBar = isDark ? "#666666" : "#BDBDBD";
  const gridColor = isDark ? "#262626" : "#E5E5E5";
  const tickColor = isDark ? "#A3A3A3" : "#737373";
  const tooltipStyle = {
    backgroundColor: isDark ? "#F5F5F5" : "#050505",
    border: "none",
    borderRadius: "8px",
    color: isDark ? "#0A0A0A" : "#FFFFFF",
    fontSize: "12px",
    padding: "6px 10px",
  };

  const matchSubset = useMemo(() => {
    if (timeframe === "last30") return PORTAL_RECENT_RESULTS.slice(0, 4);
    return PORTAL_RECENT_RESULTS;
  }, [timeframe]);

  const goalsSeries = useMemo(() => {
    if (timeframe === "last30") return MATCH_GOALS_SERIES.slice(-4);
    return MATCH_GOALS_SERIES;
  }, [timeframe]);

  const attendanceSeries = useMemo(() => {
    if (timeframe === "last30") return ATTENDANCE_BY_WEEK.slice(-4);
    if (timeframe === "last5") return ATTENDANCE_BY_WEEK.slice(-5);
    return ATTENDANCE_BY_WEEK;
  }, [timeframe]);

  const wins = matchSubset.filter((m) => m.result === "W").length;
  const draws = matchSubset.filter((m) => m.result === "D").length;
  const losses = matchSubset.filter((m) => m.result === "L").length;
  const gf = matchSubset.reduce((s, m) => s + m.scoreFor, 0);
  const ga = matchSubset.reduce((s, m) => s + m.scoreAgainst, 0);
  const winRate = matchSubset.length
    ? Math.round((wins / matchSubset.length) * 100)
    : 0;
  const avgAttendance = attendanceSeries.length
    ? Math.round(
        attendanceSeries.reduce((s, w) => s + w.rate, 0) / attendanceSeries.length
      )
    : 0;
  const totalTrainingSessions = attendanceSeries.reduce(
    (s, w) => s + w.sessions,
    0
  );

  const filteredPlayers = useMemo(() => {
    return MONO_PLAYERS.filter(
      (p) => posFilter === "ALL" || p.category === posFilter
    ).sort((a, b) => b.rating - a.rating);
  }, [posFilter]);

  const scatterData = useMemo(
    () =>
      filteredPlayers.map((p) => ({
        name: p.shortName,
        attendance: p.attendance,
        rating: p.rating,
        position: p.position,
      })),
    [filteredPlayers]
  );

  const avgSquadRating = MONO_PLAYERS.length
    ? (
        MONO_PLAYERS.reduce((s, p) => s + p.rating, 0) / MONO_PLAYERS.length
      ).toFixed(2)
    : "0.00";

  const handleExportCsv = () => {
    const header = [
      "Number",
      "Name",
      "Position",
      "Category",
      "Age",
      "Attendance%",
      "Rating",
      "Trend",
      "Goals",
      "Assists",
      "Status",
    ];
    const rows = filteredPlayers.map((p) => [
      p.number,
      `"${p.name}"`,
      p.position,
      p.category,
      p.age,
      p.attendance,
      p.rating.toFixed(1),
      p.trend >= 0 ? `+${p.trend.toFixed(1)}` : p.trend.toFixed(1),
      p.goals,
      p.assists,
      p.status,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `taktikpro-analysis-${timeframe}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1460px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Performa", "Performance")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {t("Analisis Tim", "Team Analysis")}
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {t(
              "Rincian performa tim dihitung dari pertandingan dan kehadiran latihan yang tercatat.",
              "Arsenal performance breakdown calculated from logged matches and training attendance."
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select analysis timeframe"
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value as TimeframeKey)}
            className="h-9 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {(Object.keys(TIMEFRAME_LABELS) as TimeframeKey[]).map((key) => (
              <option key={key} value={key}>
                {TIMEFRAME_LABELS[key]}
              </option>
            ))}
          </select>

          <Button variant="outline" size="sm" className="h-9" onClick={handleExportCsv}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Unified KPI Strip */}
      <section
        aria-label="Key analysis metrics"
        className="grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0"
      >
        <div className="px-5 py-4">
          <p className="text-[11px] font-medium text-ink-muted">Win Rate</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {winRate}%
          </p>
          <p className="text-[11px] text-ink-secondary tabular-nums">
            {wins}W {draws}D {losses}L ({matchSubset.length} played)
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="text-[11px] font-medium text-ink-muted">Goals (GF / GA)</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {gf}
            <span className="text-base font-medium text-ink-muted">/{ga}</span>
          </p>
          <p className="text-[11px] text-ink-secondary tabular-nums">
            GD {gf - ga >= 0 ? `+${gf - ga}` : gf - ga}
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="text-[11px] font-medium text-ink-muted">Avg Attendance</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {avgAttendance}%
          </p>
          <p className="text-[11px] text-ink-secondary">Target 85%</p>
        </div>
        <div className="px-5 py-4">
          <p className="text-[11px] font-medium text-ink-muted">Squad Rating</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {avgSquadRating}
          </p>
          <p className="text-[11px] text-ink-secondary">
            {MONO_PLAYERS.length} active players
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="text-[11px] font-medium text-ink-muted">Training Volume</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
            {totalTrainingSessions}
          </p>
          <p className="text-[11px] text-ink-secondary">
            sessions in {attendanceSeries.length} weeks
          </p>
        </div>
      </section>

      {/* Main Tabbed Surface */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div
          className="soft-scroll flex items-center gap-6 overflow-x-auto border-b border-line px-5"
          role="tablist"
          aria-label="Analysis views"
        >
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative shrink-0 py-3.5 text-[13.5px] transition-colors",
                  active
                    ? "font-semibold text-ink"
                    : "font-medium text-ink-muted hover:text-ink"
                )}
              >
                {item.id === "overview"
                  ? t("Ringkasan", "Overview")
                  : item.id === "attendance"
                    ? t("Absensi", "Attendance")
                    : item.id === "players"
                      ? t("Perkembangan Pemain", "Player Development")
                      : t("Analisis Laga", "Match Analysis")}
                {active && (
                  <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-ink" />
                )}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div className="grid divide-y divide-line lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="p-5 lg:col-span-6">
              <div className="mb-3 flex items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-[15px] font-bold text-ink">
                    Goals Scored vs Conceded
                  </h2>
                  <p className="text-xs text-ink-secondary">
                    Match-by-match scoring output ({TIMEFRAME_LABELS[timeframe]})
                  </p>
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={goalsSeries}
                    margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="match" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 11 }} />
                    <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 11 }} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: isDark ? "#1A1A1A" : "#F5F5F5" }} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Bar dataKey="scored" name="Goals For" fill={primaryStroke} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="conceded" name="Goals Against" fill={secondaryBar} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-5 lg:col-span-6">
              <div className="mb-3">
                <h2 className="font-display text-[15px] font-bold text-ink">
                  Weekly Attendance Rate
                </h2>
                <p className="text-xs text-ink-secondary">
                  Participation trend compared to 85% club target
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={attendanceSeries}
                    margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="anaAttFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={primaryStroke} stopOpacity={isDark ? 0.2 : 0.14} />
                        <stop offset="100%" stopColor={primaryStroke} stopOpacity={0.01} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 11 }} />
                    <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "Attendance"]} />
                    <ReferenceLine y={85} stroke={tickColor} strokeDasharray="4 4" />
                    <Area
                      type="monotone"
                      dataKey="rate"
                      stroke={primaryStroke}
                      strokeWidth={1.75}
                      fill="url(#anaAttFill)"
                      dot={{ r: 3, fill: isDark ? "#121212" : "#FFFFFF", stroke: primaryStroke, strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ATTENDANCE TAB */}
        {tab === "attendance" && (
          <div className="grid divide-y divide-line lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="p-5 lg:col-span-7">
              <h2 className="font-display text-[15px] font-bold text-ink">
                Training Program Mix
              </h2>
              <p className="mb-4 text-xs text-ink-secondary">
                Total sessions delivered by focus category
              </p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={TRAINING_MIX_SERIES}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 10, bottom: 0 }}
                  >
                    <CartesianGrid stroke={gridColor} strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 11 }} />
                    <YAxis type="category" dataKey="category" axisLine={false} tickLine={false} tick={{ fill: primaryStroke, fontSize: 12 }} width={72} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: isDark ? "#1A1A1A" : "#F5F5F5" }} />
                    <Bar dataKey="sessions" name="Sessions" fill={primaryStroke} radius={[0, 4, 4, 0]} barSize={22} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-5 lg:col-span-5">
              <h2 className="font-display text-[15px] font-bold text-ink">
                Attendance by Position Group
              </h2>
              <p className="mb-4 text-xs text-ink-secondary">
                Average commitment across active squad units
              </p>
              <ul className="space-y-4">
                {POSITION_SUMMARY.map((row) => (
                  <li key={row.category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink">
                        {row.category}s ({row.count})
                      </span>
                      <span className="font-semibold text-ink tabular-nums">
                        {row.avgAttendance}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                      <div
                        className="h-full rounded-full bg-brand"
                        style={{ width: `${row.avgAttendance}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* PLAYER DEVELOPMENT TAB */}
        {tab === "players" && (
          <div className="space-y-0 divide-y divide-line">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-surface-subtle/60">
              <div className="flex flex-wrap items-center gap-1.5">
                {(["ALL", "Goalkeeper", "Defender", "Midfielder", "Forward"] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPosFilter(cat)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                        posFilter === cat
                          ? "bg-brand text-brand-fg"
                          : "border border-line bg-surface text-ink-secondary hover:text-ink"
                      )}
                    >
                      {cat === "ALL" ? "All Positions" : `${cat}s`}
                    </button>
                  )
                )}
              </div>
              <span className="text-xs text-ink-muted tabular-nums">
                {filteredPlayers.length} players shown
              </span>
            </div>

            <div className="grid divide-y divide-line xl:grid-cols-12 xl:divide-x xl:divide-y-0">
              <div className="p-5 xl:col-span-5">
                <h2 className="font-display text-[15px] font-bold text-ink">
                  Attendance vs Rating
                </h2>
                <p className="mb-3 text-xs text-ink-secondary">
                  Spot consistent high performers and low-attendance risks
                </p>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 10, right: 12, left: -16, bottom: 4 }}>
                      <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
                      <XAxis
                        type="number"
                        dataKey="attendance"
                        name="Attendance"
                        domain={[70, 100]}
                        tick={{ fill: tickColor, fontSize: 11 }}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <YAxis
                        type="number"
                        dataKey="rating"
                        name="Rating"
                        domain={[6.5, 8.6]}
                        tick={{ fill: tickColor, fontSize: 11 }}
                      />
                      <ZAxis range={[64, 64]} />
                      <Tooltip
                        cursor={{ strokeDasharray: "3 3" }}
                        contentStyle={tooltipStyle}
                        formatter={(val, name) => [
                          name === "Attendance" ? `${val}%` : val,
                          name,
                        ]}
                      />
                      <Scatter data={scatterData} fill={primaryStroke} />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="overflow-x-auto xl:col-span-7">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-line bg-surface-subtle text-[11px] font-medium text-ink-secondary">
                    <tr>
                      <th className="px-4 py-2.5">Player</th>
                      <th className="px-2 py-2.5">Pos</th>
                      <th className="px-2 py-2.5 text-center">Att.</th>
                      <th className="px-2 py-2.5 text-center">G / A</th>
                      <th className="px-2 py-2.5 text-right">Rating</th>
                      <th className="px-4 py-2.5 text-right">Delta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filteredPlayers.slice(0, 10).map((p) => (
                      <tr key={p.id} className="hover:bg-surface-hover">
                        <td className="px-4 py-2.5">
                          <Link href="/squad" className="flex items-center gap-2.5 hover:underline">
                            <Avatar name={p.name} bgColor={p.shade} size="sm" className="grayscale" />
                            <span className="font-semibold text-ink">{p.shortName}</span>
                          </Link>
                        </td>
                        <td className="px-2 py-2.5 text-ink-secondary">{p.position}</td>
                        <td className="px-2 py-2.5 text-center text-ink tabular-nums">{p.attendance}%</td>
                        <td className="px-2 py-2.5 text-center text-ink-secondary tabular-nums">
                          {p.goals} / {p.assists}
                        </td>
                        <td className="px-2 py-2.5 text-right font-bold text-ink tabular-nums">
                          {p.rating.toFixed(1)}
                        </td>
                        <td className="px-4 py-2.5 text-right tabular-nums">
                          <span className="inline-flex items-center gap-0.5 rounded-full border border-line bg-surface-subtle px-2 py-0.5 text-[11px] font-semibold text-ink">
                            {p.trend >= 0 ? (
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
                            )}
                            {p.trend >= 0 ? `+${p.trend.toFixed(1)}` : p.trend.toFixed(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* MATCH ANALYSIS TAB */}
        {tab === "matches" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-surface-subtle text-[11px] font-medium text-ink-secondary">
                <tr>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-3 py-3">Opponent</th>
                  <th className="px-3 py-3 text-center">Venue</th>
                  <th className="px-3 py-3">Competition</th>
                  <th className="px-3 py-3 text-center">GF / GA</th>
                  <th className="px-3 py-3 text-center">GD</th>
                  <th className="px-5 py-3 text-right">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {matchSubset.map((m) => {
                  const gd = m.scoreFor - m.scoreAgainst;
                  return (
                    <tr key={m.id} className="hover:bg-surface-hover">
                      <td className="px-5 py-3 text-ink-secondary tabular-nums">{m.date}</td>
                      <td className="px-3 py-3 font-semibold text-ink">{m.opponent}</td>
                      <td className="px-3 py-3 text-center text-ink-secondary">
                        {m.venue === "H" ? "Home" : "Away"}
                      </td>
                      <td className="px-3 py-3 text-ink-muted">{m.competition}</td>
                      <td className="px-3 py-3 text-center font-semibold text-ink tabular-nums">
                        {m.scoreFor} - {m.scoreAgainst}
                      </td>
                      <td className="px-3 py-3 text-center text-ink-secondary tabular-nums">
                        {gd >= 0 ? `+${gd}` : gd}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <span
                          className={cn(
                            "inline-flex min-w-[3.5rem] justify-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                            m.result === "W"
                              ? "bg-brand text-brand-fg"
                              : m.result === "D"
                              ? "bg-surface-subtle text-ink border border-line"
                              : "bg-surface-subtle text-ink-muted border border-line"
                          )}
                        >
                          {m.result === "W" ? "Win" : m.result === "D" ? "Draw" : "Loss"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Position Unit Breakdown Strip */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3.5">
          <h2 className="font-display text-[15px] font-bold text-ink">
            Squad Unit Comparison
          </h2>
        </div>
        <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 lg:grid-cols-4 sm:divide-x lg:divide-y-0">
          {POSITION_SUMMARY.map((unit) => (
            <div key={unit.category} className="p-5">
              <p className="text-xs font-semibold text-ink">{unit.category}s</p>
              <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
                {unit.avgRating.toFixed(2)}
                <span className="ml-1.5 text-xs font-normal text-ink-muted">avg</span>
              </p>
              <p className="mt-1 text-xs text-ink-secondary tabular-nums">
                {unit.count} players · {unit.avgAttendance}% att · {unit.goals}G / {unit.assists}A
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
