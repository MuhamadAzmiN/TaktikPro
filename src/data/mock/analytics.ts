import { MONO_PLAYERS } from "@/data/mock/monochrome-dashboard";
import { PORTAL_RECENT_RESULTS } from "@/data/mock/portal";

export type TimeframeKey = "season" | "last5" | "last30";

export const MATCH_GOALS_SERIES = PORTAL_RECENT_RESULTS.slice()
  .reverse()
  .map((m) => ({
    match: m.short,
    opponent: m.opponent,
    date: m.date,
    scored: m.scoreFor,
    conceded: m.scoreAgainst,
    result: m.result,
  }));

export const ATTENDANCE_BY_WEEK = [
  { week: "W1", rate: 76, sessions: 3 },
  { week: "W2", rate: 82, sessions: 3 },
  { week: "W3", rate: 79, sessions: 2 },
  { week: "W4", rate: 86, sessions: 3 },
  { week: "W5", rate: 90, sessions: 3 },
  { week: "W6", rate: 88, sessions: 3 },
  { week: "W7", rate: 92, sessions: 3 },
  { week: "W8", rate: 91, sessions: 3 },
];

export const TRAINING_MIX_SERIES = [
  { category: "Tactical", sessions: 10, minutes: 840 },
  { category: "Technical", sessions: 7, minutes: 560 },
  { category: "Physical", sessions: 4, minutes: 300 },
  { category: "Recovery", sessions: 2, minutes: 100 },
];

export const POSITION_SUMMARY = (["Goalkeeper", "Defender", "Midfielder", "Forward"] as const).map(
  (category) => {
    const group = MONO_PLAYERS.filter((p) => p.category === category);
    const avgRating = group.length
      ? Number((group.reduce((s, p) => s + p.rating, 0) / group.length).toFixed(2))
      : 0;
    const avgAttendance = group.length
      ? Math.round(group.reduce((s, p) => s + p.attendance, 0) / group.length)
      : 0;
    const goals = group.reduce((s, p) => s + p.goals, 0);
    const assists = group.reduce((s, p) => s + p.assists, 0);
    return {
      category,
      count: group.length,
      avgRating,
      avgAttendance,
      goals,
      assists,
    };
  }
);

export const TIMEFRAME_LABELS: Record<TimeframeKey, string> = {
  season: "Season 2025/2026",
  last5: "Last 5 Matches",
  last30: "Last 30 Days",
};
