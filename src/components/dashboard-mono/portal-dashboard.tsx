"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Mail,
  MapPin,
  Plus,
  Shield,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { MONO_CLUBS } from "@/data/mock/monochrome-dashboard";
import { CLUB_SEASONS } from "@/data/mock/club-season";
import { usePortalStore, useClubMessages } from "@/lib/portal-store";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import type { SportFormatId } from "@/types";
import { useTheme } from "@/components/ui/theme-provider";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";
import { TeamHeader } from "@/components/dashboard-mono/team-header";
import { WinRateDonut } from "@/components/dashboard-mono/charts";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

function StadiumBackdrop() {
  return (
    <svg
      viewBox="0 0 800 320"
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="spot-left" cx="18%" cy="0%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="spot-right" cx="82%" cy="0%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pitch-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" />
          <stop offset="62%" stopColor="#0B0B0B" />
          <stop offset="100%" stopColor="#050505" />
        </linearGradient>
      </defs>
      <rect width="800" height="320" fill="url(#pitch-fade)" />
      <path d="M-20 190 Q400 85 820 190 L820 265 Q400 185 -20 265 Z" fill="#1A1A1A" />
      <path d="M-20 218 Q400 120 820 218" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
      <path d="M-20 240 Q400 148 820 240" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="2" />
      <path d="M-20 165 Q400 55 820 165" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
      {[120, 220, 320, 400, 480, 580, 680].map((x) => (
        <line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="135"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1.5"
        />
      ))}
      <path d="M0 320 L160 250 L640 250 L800 320 Z" fill="#121212" />
      <line x1="160" y1="250" x2="640" y2="250" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <ellipse cx="400" cy="292" rx="88" ry="18" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <rect width="800" height="320" fill="url(#spot-left)" />
      <rect width="800" height="320" fill="url(#spot-right)" />
    </svg>
  );
}

export function PortalDashboard() {
  const { theme } = useTheme();
  const { lang, t } = useLanguage();
  const bi = (pair: [string, string]) => (lang === "id" ? pair[0] : pair[1]);
  const isDark = theme === "dark";
  const strokeColor = isDark ? "#F5F5F5" : "#111111";

  const activeFormat = useTaktikStore((s) => s.activeFormat);
  const setActiveFormat = useTaktikStore((s) => s.setActiveFormat);

  const formatToClub: Partial<Record<SportFormatId, string>> = {
    "football-11": "garuda-fc",
    "futsal-5": "garuda-futsal",
    "mini-7": "garuda-mini-7",
    "basketball-5": "garuda-hoops",
  };
  const clubToFormat: Record<string, SportFormatId> = {
    "garuda-fc": "football-11",
    "garuda-futsal": "futsal-5",
    "garuda-mini-7": "mini-7",
    "garuda-hoops": "basketball-5",
  };

  const activeClubId = formatToClub[activeFormat] ?? MONO_CLUBS[0].id;
  const setActiveClubId = (clubId: string) => {
    const nextFormat = clubToFormat[clubId];
    if (nextFormat) setActiveFormat(nextFormat);
  };
  const [centerTab, setCenterTab] = useState<"form" | "results" | "stats">("form");
  const [inboxFilter, setInboxFilter] = useState<"all" | "unread">("all");
  const [selectedLeague, setSelectedLeague] = useState<string>("Premier League");
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const portalTab = usePortalStore((s) => s.activeTab);
  const setPortalTab = usePortalStore((s) => s.setActiveTab);
  const messages = useClubMessages();
  const markMessageRead = usePortalStore((s) => s.markMessageRead);
  const markAllMessagesRead = usePortalStore((s) => s.markAllMessagesRead);
  const tasks = usePortalStore((s) => s.tasks);
  const toggleTask = usePortalStore((s) => s.toggleTask);
  const addTask = usePortalStore((s) => s.addTask);

  const activeClub =
    MONO_CLUBS.find((c) => c.id === activeClubId) ?? MONO_CLUBS[0];
  const winRate = activeClub.matchesCount
    ? Math.round((activeClub.wins / activeClub.matchesCount) * 100)
    : 0;
  const goalDiff = activeClub.goalsFor - activeClub.goalsAgainst;

  const visibleMessages =
    inboxFilter === "unread" ? messages.filter((m) => m.unread) : messages;
  const activeMessage =
    messages.find((m) => m.id === selectedMessageId) ?? messages[0];

  // Every view below reads the active club's own season, so a basketball club never shows football fixtures.
  const isHoops = activeClub.id === "garuda-hoops";
  const season = CLUB_SEASONS[activeClub.id] ?? CLUB_SEASONS["garuda-fc"];
  const leagueNames = Object.keys(season.leagues);
  const currentLeague = leagueNames.includes(selectedLeague) ? selectedLeague : leagueNames[0];
  const leagueRows = season.leagues[currentLeague];

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(newTaskTitle.trim(), "Coaching", "Next week");
    setNewTaskTitle("");
  };

  return (
    <div className="mx-auto max-w-[1460px]">
      <TeamHeader activeClub={activeClub} onSelectClub={setActiveClubId} />

      {/* OVERVIEW */}
      {portalTab === "overview" && (
        <div className="tp-page-enter grid gap-4 xl:grid-cols-12">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-4 xl:col-span-3">
            <section className="flex flex-col rounded-xl border border-line bg-surface">
              <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
                <h2 className="font-display text-[15px] font-bold text-ink">{t("Kotak Masuk", "Inbox")}</h2>
                <button
                  type="button"
                  onClick={() =>
                    setInboxFilter((prev) => (prev === "all" ? "unread" : "all"))
                  }
                  className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink transition-colors hover:bg-surface-hover"
                >
                  {inboxFilter === "all" ? t("Semua", "All") : t("Belum Dibaca", "Unread")}
                </button>
              </div>

              <ul className="divide-y divide-line border-y border-line">
                {visibleMessages.length === 0 ? (
                  <li className="px-4 py-6 text-center text-xs text-ink-secondary">
                    {t("Tidak ada pesan belum dibaca.", "No unread messages.")}
                  </li>
                ) : (
                  visibleMessages.slice(0, 3).map((msg) => (
                    <li key={msg.id}>
                      <button
                        type="button"
                        onClick={() => {
                          markMessageRead(msg.id);
                          setSelectedMessageId(msg.id);
                          setPortalTab("inbox");
                        }}
                        className="flex w-full items-start gap-2.5 px-4 py-3 text-left transition-colors hover:bg-surface-hover"
                      >
                        <span className="mt-1 flex shrink-0 items-center gap-1.5">
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              msg.unread ? "bg-ink" : "bg-transparent"
                            )}
                            aria-hidden="true"
                          />
                          <Mail className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p
                              className={cn(
                                "truncate text-[12.5px] leading-snug text-ink",
                                msg.unread ? "font-semibold" : "font-medium"
                              )}
                            >
                              {msg.title}
                            </p>
                            <span className="shrink-0 text-[10px] text-ink-muted tabular-nums">
                              {msg.time}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-ink-muted">
                            {msg.preview}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))
                )}
              </ul>

              <button
                type="button"
                onClick={() => setPortalTab("inbox")}
                className="flex items-center justify-between rounded-b-xl px-4 py-3 text-[12px] font-medium text-ink transition-colors hover:bg-surface-hover"
              >
                <span>{t("Lihat Semua Pesan", "View All Messages")}</span>
                <ArrowRight className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
              </button>
            </section>

            <section className="flex flex-1 flex-col rounded-xl border border-line bg-surface">
              <div className="px-4 pt-4 pb-3">
                <h2 className="font-display text-[15px] font-bold text-ink">
                  {t("7 Hari Ke Depan", "Next 7 Days")}
                </h2>
              </div>

              <ul className="divide-y divide-line border-y border-line">
                {season.next7.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-hover"
                    >
                      <div className="flex w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-surface-subtle py-1.5 text-center">
                        <span className="text-[10px] font-medium text-ink-secondary">
                          {item.dayLabel}
                        </span>
                        <span className="text-[11px] font-bold text-ink tabular-nums">
                          {item.dateLabel}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-semibold text-ink">
                          {item.type === "Match" ? t("Pertandingan", "Match") : t("Latihan", "Training")}
                        </p>
                        <p className="truncate text-[11px] text-ink-muted">
                          {bi(item.title)}
                        </p>
                      </div>
                      <span className="shrink-0 text-[11px] font-medium text-ink-secondary tabular-nums">
                        {item.time}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href="/calendar"
                className="mt-auto flex items-center justify-between rounded-b-xl px-4 py-3 text-[12px] font-medium text-ink transition-colors hover:bg-surface-hover"
              >
                <span>{t("Lihat Kalender", "View Calendar")}</span>
                <ArrowRight className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
              </Link>
            </section>
          </div>

          {/* CENTER COLUMN */}
          <div className="flex flex-col gap-4 xl:col-span-6">
            <section className="overflow-hidden rounded-xl border border-line bg-surface">
              <div className="relative flex min-h-[212px] flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] px-6 py-7 text-white">
                <StadiumBackdrop />
                <div className="relative z-10 flex w-full flex-col items-center">
                  <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-semibold text-[#111111]">
                    {bi(season.nextMatch.type)}
                  </span>

                  <div className="mt-4 flex w-full max-w-md items-center justify-between gap-4">
                    <div className="flex flex-1 flex-col items-center text-center">
                      <ClubCrest shortName={activeClub.shortName} size="xl" variant="dark" />
                      <p className="mt-2 font-display text-base font-bold text-white sm:text-lg">
                        {activeClub.name}
                      </p>
                    </div>
                    <span className="text-xs font-semibold tracking-widest text-[#D4D4D4]">
                      VS
                    </span>
                    <div className="flex flex-1 flex-col items-center text-center">
                      <ClubCrest shortName={season.nextMatch.short} size="xl" variant="light" />
                      <p className="mt-2 font-display text-base font-bold text-white sm:text-lg">
                        {season.nextMatch.opponent}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[12px] text-ink-secondary">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    {season.nextMatch.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    {season.nextMatch.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    {season.nextMatch.venue}
                  </span>
                </div>

                <Link
                  href="/matches"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[12px] font-semibold text-brand-fg transition-colors hover:bg-brand-hover"
                >
                  {t("Persiapan Pertandingan", "Match Preparation")}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className="flex flex-1 flex-col rounded-xl border border-line bg-surface">
              <div
                className="flex flex-wrap items-center gap-6 border-b border-line px-4"
                role="tablist"
                aria-label="Team performance tabs"
              >
                {(
                  [
                    { id: "form", label: t("Performa Tim", "Team Form") },
                    { id: "results", label: t("Hasil Terakhir", "Recent Results") },
                    { id: "stats", label: t("Statistik Kunci", "Key Stats") },
                  ] as const
                ).map((tab) => {
                  const active = centerTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCenterTab(tab.id)}
                      className={cn(
                        "relative py-3 text-[13.5px] transition-colors",
                        active
                          ? "font-semibold text-ink"
                          : "font-medium text-ink-muted hover:text-ink"
                      )}
                    >
                      {tab.label}
                      {active && (
                        <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-ink" />
                      )}
                    </button>
                  );
                })}
              </div>

              {centerTab === "form" && (
                <div className="grid flex-1 divide-y divide-line md:grid-cols-12 md:divide-x md:divide-y-0">
                  <div className="flex flex-col p-4 md:col-span-7">
                    <div className="flex items-center justify-between gap-2 pb-3">
                      <div className="flex items-center gap-1.5" aria-label="Last five match results">
                        {season.results.slice()
                          .reverse()
                          .map((r) => (
                            <span
                              key={r.id}
                              title={`${r.opponent}: ${r.scoreFor}-${r.scoreAgainst}`}
                              className={cn(
                                "inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold",
                                r.result === "W"
                                  ? "bg-brand text-brand-fg"
                                  : r.result === "D"
                                  ? "bg-[#BDBDBD] text-[#111111] dark:bg-[#525252] dark:text-white"
                                  : "bg-[#E5E5E5] text-[#595959] dark:bg-[#262626] dark:text-[#A3A3A3]"
                              )}
                            >
                              {r.result}
                            </span>
                          ))}
                      </div>
                      <div className="text-right leading-tight">
                        <p className="text-[11px] text-ink-muted">{t("Rasio Menang", "Win Rate")}</p>
                        <p className="font-display text-lg font-bold text-ink tabular-nums">
                          {winRate}%
                        </p>
                      </div>
                    </div>

                    <div className="h-44 w-full flex-1">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={season.form}
                          margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="portalFormFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={strokeColor} stopOpacity={isDark ? 0.2 : 0.14} />
                              <stop offset="100%" stopColor={strokeColor} stopOpacity={0.01} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            stroke={isDark ? "#262626" : "#E5E5E5"}
                            strokeDasharray="3 3"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: isDark ? "#A3A3A3" : "#737373", fontSize: 11 }}
                          />
                          <YAxis
                            domain={[0, 100]}
                            ticks={[0, 20, 40, 60, 80, 100]}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: isDark ? "#A3A3A3" : "#737373", fontSize: 11 }}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: isDark ? "#F5F5F5" : "#050505",
                              border: "none",
                              borderRadius: "8px",
                              color: isDark ? "#0A0A0A" : "#FFFFFF",
                              fontSize: "12px",
                            }}
                            formatter={(val) => [`${val}%`, "Form"]}
                          />
                          <Area
                            type="linear"
                            dataKey="form"
                            stroke={strokeColor}
                            strokeWidth={1.75}
                            fill="url(#portalFormFill)"
                            dot={{
                              r: 3.5,
                              fill: isDark ? "#121212" : "#FFFFFF",
                              stroke: strokeColor,
                              strokeWidth: 2,
                            }}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="p-4 md:col-span-5">
                    <div className="flex items-center justify-between gap-2 pb-2.5">
                      <h3 className="text-[13px] font-bold text-ink">
                        {t("Pemain Kunci", "Key Players")}{" "}
                        <span className="font-normal text-ink-muted">({t("Musim", "Season")})</span>
                      </h3>
                      <Link
                        href="/squad"
                        aria-label="Open full squad"
                        className="text-ink hover:opacity-70"
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <ul className="divide-y divide-line">
                      {season.keyPlayers.map((kp) => {
                        const row = (
                          <>
                            <div className="flex min-w-0 items-center gap-2.5">
                              <Avatar
                                name={kp.name}
                                bgColor={kp.shade}
                                size="sm"
                                className="h-8 w-8 grayscale"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-[12.5px] font-semibold text-ink">
                                  {kp.name}
                                </p>
                                <p className="text-[11px] text-ink-muted">{bi(kp.role)}</p>
                              </div>
                            </div>
                            <span className="shrink-0 text-[12px] font-bold text-ink tabular-nums">
                              {bi(kp.stat)}
                            </span>
                          </>
                        );
                        const rowClass = "flex items-center justify-between gap-2 rounded-md px-1 py-2.5";
                        return (
                          <li key={kp.id}>
                            {kp.playerId ? (
                              <Link
                                href={`/squad/${kp.playerId}`}
                                className={cn(rowClass, "transition-colors hover:bg-surface-hover")}
                              >
                                {row}
                              </Link>
                            ) : (
                              <div className={rowClass}>{row}</div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              )}

              {centerTab === "results" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-line bg-surface-subtle text-[11px] font-medium text-ink-secondary">
                      <tr>
                        <th className="px-4 py-2.5">{t("Tanggal", "Date")}</th>
                        <th className="px-3 py-2.5">{t("Lawan", "Opponent")}</th>
                        <th className="px-3 py-2.5 text-center">{t("Lokasi", "Venue")}</th>
                        <th className="px-3 py-2.5">{t("Kompetisi", "Competition")}</th>
                        <th className="px-4 py-2.5 text-right">{t("Skor", "Score")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {season.results.map((r) => (
                        <tr key={r.id} className="hover:bg-surface-hover">
                          <td className="px-4 py-3 text-ink-secondary tabular-nums">{r.date}</td>
                          <td className="px-3 py-3 font-semibold text-ink">{r.opponent}</td>
                          <td className="px-3 py-3 text-center text-ink-secondary">{r.venue}</td>
                          <td className="px-3 py-3 text-ink-muted">{r.competition}</td>
                          <td className="px-4 py-3 text-right">
                            <span className="inline-flex items-center gap-1.5 font-bold text-ink tabular-nums">
                              <span
                                className={cn(
                                  "inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px]",
                                  r.result === "W"
                                    ? "bg-brand text-brand-fg"
                                    : r.result === "D"
                                    ? "bg-[#BDBDBD] text-[#111111] dark:bg-[#525252] dark:text-white"
                                    : "bg-[#E5E5E5] text-[#595959] dark:bg-[#262626] dark:text-[#A3A3A3]"
                                )}
                              >
                                {r.result}
                              </span>
                              {r.scoreFor} - {r.scoreAgainst}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {centerTab === "stats" && (
                <div className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {[
                    { label: activeClub.id === "garuda-hoops" ? t("Poin per laga", "Points per game") : t("Gol per laga", "Goals per match"), value: (activeClub.goalsFor / activeClub.matchesCount).toFixed(1), sub: `${activeClub.goalsFor} ${t("total cetak", "total scored")}` },
                    { label: activeClub.id === "garuda-hoops" ? t("Kebobolan per laga", "Allowed per game") : t("Kebobolan per laga", "Conceded per match"), value: (activeClub.goalsAgainst / activeClub.matchesCount).toFixed(1), sub: `${activeClub.goalsAgainst} ${t("total kemasukan", "total allowed")}` },
                    { label: t("Poin klasemen/laga", "Points per game"), value: ((activeClub.wins * 3 + activeClub.draws) / activeClub.matchesCount).toFixed(2), sub: `${activeClub.wins * 3 + activeClub.draws} ${t("poin dari", "pts in")} ${activeClub.matchesCount} ${t("laga", "games")}` },
                  ].map((s) => (
                    <div key={s.label} className="p-5">
                      <p className="text-xs text-ink-muted">{s.label}</p>
                      <p className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
                        {s.value}
                      </p>
                      <p className="mt-1 text-xs text-ink-secondary">{s.sub}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-4 xl:col-span-3">
            <section className="rounded-xl border border-line bg-surface p-4">
              <div className="flex items-center justify-between gap-2 pb-3">
                <h2 className="font-display text-[15px] font-bold text-ink">
                  {t("Klasemen Liga", "League Table")}
                </h2>
                <select
                  aria-label="Select competition"
                  value={currentLeague}
                  onChange={(e) => setSelectedLeague(e.target.value)}
                  className="h-7 rounded-md border border-line bg-surface-subtle px-2 text-[11px] font-medium text-ink focus:border-ink focus:outline-none"
                >
                  {leagueNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11.5px]">
                  <thead className="border-b border-line text-[10px] font-semibold text-ink-muted">
                    <tr>
                      <th className="py-2 pr-1">#</th>
                      <th className="py-2 pr-2">{t("Tim", "Team")}</th>
                      <th className="px-1 py-2 text-center">P</th>
                      <th className="px-1 py-2 text-center">W</th>
                      {!isHoops && <th className="px-1 py-2 text-center">D</th>}
                      <th className="px-1 py-2 text-center">L</th>
                      <th className="px-1 py-2 text-right">{isHoops ? "+/-" : "GD"}</th>
                      <th className="py-2 pl-1.5 text-right">Pts</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {leagueRows.map((row) => {
                      const gd = row.gf - row.ga;
                      return (
                        <tr
                          key={row.team}
                          className={cn(
                            row.isCurrentClub
                              ? "bg-surface-hover font-semibold text-ink"
                              : "text-ink-secondary"
                          )}
                        >
                          <td className="py-2.5 pr-1 tabular-nums">{row.pos}</td>
                          <td className="w-full max-w-0 py-2.5 pr-2">
                            <span className="flex min-w-0 items-center gap-1.5">
                              <ClubCrest shortName={row.short} size="sm" variant="light" className="h-5 w-5 shrink-0" />
                              <span className={cn("truncate", row.isCurrentClub && "text-ink")}>
                                {row.team}
                              </span>
                            </span>
                          </td>
                          <td className="px-1 py-2.5 text-center tabular-nums">{row.played}</td>
                          <td className="px-1 py-2.5 text-center tabular-nums">{row.won}</td>
                          {!isHoops && <td className="px-1 py-2.5 text-center tabular-nums">{row.drawn}</td>}
                          <td className="px-1 py-2.5 text-center tabular-nums">{row.lost}</td>
                          <td className="px-1 py-2.5 text-right tabular-nums">
                            {gd >= 0 ? `+${gd}` : gd}
                          </td>
                          <td className="py-2.5 pl-1.5 text-right font-bold text-ink tabular-nums">
                            {row.pts}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="flex flex-1 flex-col rounded-xl border border-line bg-surface p-4">
              <h2 className="font-display text-[15px] font-bold text-ink">
                {t("Ringkasan Tim", "Team Overview")}
              </h2>

              <div className="my-auto flex flex-col items-center gap-4 pt-3 sm:flex-row xl:flex-col 2xl:flex-row">
                <WinRateDonut percentage={winRate} />

                <div className="w-full flex-1 space-y-2.5 text-[12px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                      <Target className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      {activeClub.id === "garuda-hoops" ? t("Poin Masuk", "Points For") : t("Gol Masuk", "Goals For")}
                    </span>
                    <span className="font-bold text-ink tabular-nums">
                      {activeClub.goalsFor}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-line pt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                      <Shield className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      {activeClub.id === "garuda-hoops" ? t("Poin Kemasukan", "Points Against") : t("Kebobolan", "Goals Against")}
                    </span>
                    <span className="font-bold text-ink tabular-nums">
                      {activeClub.goalsAgainst}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-line pt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                      <TrendingUp className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      {activeClub.id === "garuda-hoops" ? t("Selisih Poin", "Point Diff") : t("Selisih Gol", "Goal Difference")}
                    </span>
                    <span className="font-bold text-ink tabular-nums">
                      {goalDiff >= 0 ? `+${goalDiff}` : goalDiff}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* INBOX */}
      {portalTab === "inbox" && (
        <div className="tp-page-enter grid gap-4 lg:grid-cols-12">
          <aside className="overflow-hidden rounded-xl border border-line bg-surface lg:col-span-4">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 className="font-display text-sm font-bold text-ink">
                {t("Pesan", "Messages")} ({messages.length})
              </h2>
              <button
                type="button"
                onClick={() => markAllMessagesRead(activeClubId)}
                className="text-xs font-medium text-ink hover:underline"
              >
                {t("Tandai semua dibaca", "Mark all read")}
              </button>
            </div>
            <ul className="divide-y divide-line">
              {messages.map((msg) => {
                const selected = activeMessage?.id === msg.id;
                return (
                  <li key={msg.id}>
                    <button
                      type="button"
                      onClick={() => {
                        markMessageRead(msg.id);
                        setSelectedMessageId(msg.id);
                      }}
                      className={cn(
                        "block w-full px-4 py-3.5 text-left transition-colors",
                        selected ? "bg-surface-hover" : "hover:bg-surface-subtle"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-ink-secondary">
                          {msg.category}
                        </span>
                        <span className="text-[11px] text-ink-muted tabular-nums">
                          {msg.time}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ink">
                        {msg.unread && (
                          <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
                        )}
                        <span className="truncate">{msg.title}</span>
                      </p>
                      <p className="mt-0.5 truncate text-xs text-ink-muted">
                        {msg.preview}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <section className="rounded-xl border border-line bg-surface p-6 lg:col-span-8">
            {activeMessage && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                      {activeMessage.category}
                    </span>
                    <h2 className="mt-2 font-display text-xl font-bold text-ink">
                      {activeMessage.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      From {activeMessage.sender} · {activeMessage.time}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPortalTab("overview")}
                    className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-hover"
                  >
                    Back to Overview
                  </button>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ink">
                  {activeMessage.body}
                </p>
              </>
            )}
          </section>
        </div>
      )}

      {/* NEWS */}
      {portalTab === "news" && (
        <section className="tp-page-enter overflow-hidden rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-base font-bold text-ink">
              {t("Berita Klub & Liga", "Club & League News")}
            </h2>
          </div>
          <ul className="divide-y divide-line">
            {season.news.map((item) => (
              <li key={item.id} className="px-5 py-4">
                <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>{bi(item.source)}</span>
                  <span className="tabular-nums">{item.date}</span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-ink">
                  {bi(item.title)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {bi(item.summary)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* TASKS */}
      {portalTab === "tasks" && (
        <section className="tp-page-enter overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
            <h2 className="font-display text-base font-bold text-ink">
              {t("Tugas Kepelatihan", "Coaching Tasks")} ({tasks.filter((tk) => !tk.done).length} {t("aktif", "open")})
            </h2>
            <form onSubmit={handleCreateTask} className="flex w-full gap-2 sm:w-auto">
              <input
                type="text"
                aria-label="New task title"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder={t("Tambah tugas latihan...", "Add a coaching task...")}
                className="h-9 flex-1 rounded-lg border border-line bg-surface-subtle px-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none sm:w-64"
              />
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1 rounded-lg bg-brand px-3 text-xs font-semibold text-brand-fg hover:bg-brand-hover"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Tambah", "Add")}
              </button>
            </form>
          </div>
          <ul className="divide-y divide-line">
            {tasks.map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-surface-hover"
                >
                  <span className="flex items-center gap-3 text-sm">
                    {task.done ? (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-ink" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4.5 w-4.5 shrink-0 text-ink-muted" aria-hidden="true" />
                    )}
                    <span
                      className={cn(
                        "font-medium",
                        task.done ? "line-through text-ink-muted" : "text-ink"
                      )}
                    >
                      {task.title}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-ink-muted">
                    <span className="rounded-full border border-line bg-surface-subtle px-2 py-0.5 text-[11px] text-ink-secondary">
                      {task.area}
                    </span>
                    <span className="hidden sm:inline">{task.due}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-ink-muted">
        <span className="inline-flex items-center gap-3">
          <Link href="/squad" className="inline-flex items-center gap-1 hover:text-ink">
            <Users className="h-3 w-3" aria-hidden="true" />
            Full Squad
          </Link>
          <Link href="/staff" className="inline-flex items-center gap-1 hover:text-ink">
            <Shield className="h-3 w-3" aria-hidden="true" />
            Coaches &amp; Staff
          </Link>
          <Link href="/attendance" className="inline-flex items-center gap-1 hover:text-ink">
            <Check className="h-3 w-3" aria-hidden="true" />
            Attendance
          </Link>
        </span>
        <span className="inline-flex items-center gap-1">
          <Trophy className="h-3 w-3" aria-hidden="true" />
          Demo workspace data
        </span>
      </div>
    </div>
  );
}
