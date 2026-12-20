import { MONO_PLAYERS } from "@/data/mock/monochrome-dashboard";
import type { MatchSummary, SquadPlayer, TeamConfig } from "@/types";

export interface TrainingSessionItem {
  id: string;
  title: string;
  category: "Tactical" | "Technical" | "Physical" | "Goalkeeper" | "Recovery";
  date: string;
  dayShort: string;
  time: string;
  durationMin: number;
  venue: string;
  coach: string;
  attendanceConfirmed: number;
  attendanceTotal: number;
}

export interface ActivityItem {
  id: string;
  type: "match" | "training" | "player" | "tactic" | "evaluation";
  title: string;
  detail: string;
  timeAgo: string;
}

export interface AttendanceTrendPoint {
  week: string;
  attendance: number;
  target: number;
}

export interface TeamNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export const SEEDED_TEAMS: TeamConfig[] = [
  {
    id: "team-garuda-fc",
    name: "Arsenal",
    shortName: "ARS",
    formatId: "football-11",
    category: "Premier League",
    location: "Bandung, ID",
    primaryColor: "#111111",
    secondaryColor: "#F5F5F5",
    defaultFormation: "4-3-3",
    season: "2025/2026",
  },
  {
    id: "team-senayan-7",
    name: "Senayan United 7",
    shortName: "SU7",
    formatId: "mini-7",
    category: "Corporate / Mini Soccer League",
    location: "Jakarta Selatan, ID",
    primaryColor: "#1D4ED8",
    secondaryColor: "#111827",
    defaultFormation: "2-3-1",
    season: "2026",
  },
  {
    id: "team-pelita-futsal",
    name: "Pelita Court Futsal",
    shortName: "PCF",
    formatId: "futsal-5",
    category: "City Futsal League",
    location: "Surabaya, ID",
    primaryColor: "#111827",
    secondaryColor: "#16803C",
    defaultFormation: "1-2-1",
    season: "2026",
  },
  {
    id: "team-garuda-hoops",
    name: "Golden State Warriors",
    shortName: "GSW",
    formatId: "basketball-5",
    category: "NBA Western Conference",
    location: "Bandung, ID",
    primaryColor: "#111111",
    secondaryColor: "#F5F5F5",
    defaultFormation: "5-out",
    season: "2025/2026",
  },
];

export const SEEDED_SQUADS: Record<string, SquadPlayer[]> = {
  "team-garuda-fc": MONO_PLAYERS.map((p) => ({
    id: p.id,
    name: p.name,
    number: p.number,
    position: p.position,
    age: p.age,
    foot: p.number % 3 === 0 ? "Left" : p.number === 6 ? "Both" : "Right",
    status: p.status,
    attendance: p.attendance,
    rating: p.rating,
    avatarBg: p.shade,
    appearances: p.status === "Injured" ? 2 : 5,
    goals: p.goals,
    assists: p.assists,
  })),
  "team-senayan-7": [
    { id: "su-1", name: "Aditya Kurniawan", number: 1, position: "GK", age: 27, foot: "Right", status: "Fit", attendance: 95, rating: 7.6, avatarBg: "#151D2B", appearances: 9, goals: 0, assists: 2 },
    { id: "su-2", name: "Galih Santoso", number: 5, position: "LD", age: 26, foot: "Left", status: "Fit", attendance: 90, rating: 7.5, avatarBg: "#1E3A5F", appearances: 9, goals: 3, assists: 4 },
    { id: "su-3", name: "Agung Wijaya", number: 4, position: "RD", age: 28, foot: "Right", status: "Fit", attendance: 89, rating: 7.3, avatarBg: "#334155", appearances: 8, goals: 1, assists: 2 },
    { id: "su-4", name: "Naufal Hidayat", number: 8, position: "CM", age: 24, foot: "Right", status: "Fit", attendance: 100, rating: 8.2, avatarBg: "#16803C", appearances: 9, goals: 6, assists: 7 },
    { id: "su-5", name: "Kevin Susilo", number: 7, position: "LW", age: 25, foot: "Left", status: "Fit", attendance: 88, rating: 7.4, avatarBg: "#0F766E", appearances: 8, goals: 5, assists: 3 },
    { id: "su-6", name: "Tegar Firmansyah", number: 11, position: "RW", age: 23, foot: "Right", status: "Fit", attendance: 85, rating: 7.7, avatarBg: "#111827", appearances: 8, goals: 8, assists: 3 },
    { id: "su-7", name: "Bima Kusuma", number: 9, position: "FW", age: 25, foot: "Both", status: "Rest", attendance: 92, rating: 7.8, avatarBg: "#16803C", appearances: 8, goals: 10, assists: 1 },
  ],
  "team-pelita-futsal": [
    { id: "pf-1", name: "Wahyu Gunawan", number: 1, position: "GK", age: 26, foot: "Right", status: "Fit", attendance: 96, rating: 7.8, avatarBg: "#151D2B", appearances: 13, goals: 1, assists: 3 },
    { id: "pf-2", name: "Farhan Hakim", number: 4, position: "FIXO", age: 25, foot: "Right", status: "Fit", attendance: 94, rating: 8.0, avatarBg: "#16803C", appearances: 13, goals: 7, assists: 9 },
    { id: "pf-3", name: "Iqbal Permana", number: 7, position: "ALA L", age: 22, foot: "Left", status: "Fit", attendance: 92, rating: 8.3, avatarBg: "#1E3A5F", appearances: 13, goals: 14, assists: 8 },
    { id: "pf-4", name: "Yoga Pratama", number: 10, position: "ALA R", age: 23, foot: "Right", status: "Doubtful", attendance: 86, rating: 7.6, avatarBg: "#334155", appearances: 11, goals: 9, assists: 6 },
    { id: "pf-5", name: "Bayu Setiadi", number: 9, position: "PIVO", age: 24, foot: "Both", status: "Fit", attendance: 95, rating: 8.2, avatarBg: "#111827", appearances: 12, goals: 18, assists: 5 },
    { id: "pf-6", name: "Alif Darmawan", number: 11, position: "ALA L", age: 21, foot: "Left", status: "Fit", attendance: 90, rating: 7.4, avatarBg: "#0F766E", appearances: 10, goals: 5, assists: 4 },
  ],
  "team-garuda-hoops": [
    { id: "gsw-30", name: "Stephen Curry", number: 30, position: "PG", age: 37, foot: "Right", status: "Fit", attendance: 96, rating: 8.4, avatarBg: "#0A0A0A", appearances: 10, goals: 162, assists: 61 },
    { id: "gsw-2", name: "Brandin Podziemski", number: 2, position: "SG", age: 22, foot: "Right", status: "Fit", attendance: 95, rating: 7.6, avatarBg: "#262626", appearances: 10, goals: 84, assists: 30 },
    { id: "gsw-10", name: "Jimmy Butler", number: 10, position: "SF", age: 35, foot: "Right", status: "Fit", attendance: 92, rating: 8.0, avatarBg: "#171717", appearances: 10, goals: 118, assists: 45 },
    { id: "gsw-23", name: "Draymond Green", number: 23, position: "PF", age: 35, foot: "Right", status: "Fit", attendance: 94, rating: 7.9, avatarBg: "#2B2B2B", appearances: 10, goals: 64, assists: 68 },
    { id: "gsw-32", name: "Trayce Jackson-Davis", number: 32, position: "C", age: 25, foot: "Right", status: "Fit", attendance: 97, rating: 7.7, avatarBg: "#1F1F1F", appearances: 10, goals: 70, assists: 10 },
    { id: "gsw-7", name: "Buddy Hield", number: 7, position: "SG", age: 32, foot: "Right", status: "Fit", attendance: 90, rating: 7.3, avatarBg: "#3A3A3A", appearances: 10, goals: 72, assists: 12 },
    { id: "gsw-4", name: "Moses Moody", number: 4, position: "SF", age: 23, foot: "Right", status: "Fit", attendance: 93, rating: 7.2, avatarBg: "#404040", appearances: 10, goals: 48, assists: 9 },
    { id: "gsw-8", name: "De'Anthony Melton", number: 8, position: "PG", age: 27, foot: "Right", status: "Fit", attendance: 89, rating: 7.1, avatarBg: "#333333", appearances: 9, goals: 40, assists: 15 },
    { id: "gsw-0", name: "Gary Payton II", number: 0, position: "PG", age: 32, foot: "Right", status: "Fit", attendance: 91, rating: 7.0, avatarBg: "#4D4D4D", appearances: 9, goals: 26, assists: 18 },
    { id: "gsw-20", name: "Al Horford", number: 20, position: "C", age: 39, foot: "Right", status: "Fit", attendance: 88, rating: 7.2, avatarBg: "#525252", appearances: 8, goals: 30, assists: 14 },
    { id: "gsw-21", name: "Quinten Post", number: 21, position: "C", age: 25, foot: "Right", status: "Fit", attendance: 94, rating: 6.9, avatarBg: "#595959", appearances: 6, goals: 16, assists: 3 },
    { id: "gsw-15", name: "Gui Santos", number: 15, position: "SF", age: 23, foot: "Right", status: "Fit", attendance: 92, rating: 6.8, avatarBg: "#1A1A1A", appearances: 5, goals: 12, assists: 5 },
  ],
};

export const SEEDED_MATCHES: Record<string, MatchSummary[]> = {
  "team-garuda-fc": [
    { id: "m-gp-1", date: "Sat, 26 Dec", time: "15:30", opponent: "Newcastle United", opponentShort: "NEW", competition: "Premier League", venue: "Emirates Stadium", isHome: true, status: "Scheduled" },
    { id: "m-gp-2", date: "Sun, 03 Jan", time: "16:00", opponent: "West Ham United", opponentShort: "WHU", competition: "Premier League", venue: "London Stadium", isHome: false, status: "Scheduled" },
    { id: "m-gp-3", date: "Sat, 19 Dec", time: "15:30", opponent: "Manchester United", opponentShort: "MUN", competition: "Premier League", venue: "Old Trafford", isHome: false, status: "Finished", score: { for: 3, against: 1 } },
    { id: "m-gp-4", date: "Sat, 12 Dec", time: "16:00", opponent: "Brighton & Hove Albion", opponentShort: "BHA", competition: "Carabao Cup", venue: "Emirates Stadium", isHome: true, status: "Finished", score: { for: 2, against: 0 } },
  ],
  "team-senayan-7": [
    { id: "m-su-1", date: "Tue, 22 Dec", time: "20:00", opponent: "SCBD Athletic", opponentShort: "SCA", competition: "Mini Soccer Premier", venue: "Pancoran Field B", isHome: true, status: "Scheduled" },
    { id: "m-su-2", date: "Tue, 15 Dec", time: "20:00", opponent: "Kemang Rovers", opponentShort: "KMR", competition: "Mini Soccer Premier", venue: "Pancoran Field A", isHome: false, status: "Finished", score: { for: 4, against: 2 } },
  ],
  "team-pelita-futsal": [
    { id: "m-pf-1", date: "Wed, 23 Dec", time: "19:30", opponent: "Tunjungan Five", opponentShort: "TFV", competition: "City Futsal League", venue: "GOR Kertajaya", isHome: true, status: "Scheduled" },
    { id: "m-pf-2", date: "Wed, 16 Dec", time: "19:30", opponent: "Rungkut Court", opponentShort: "RKC", competition: "City Futsal League", venue: "GOR Pancasila", isHome: false, status: "Finished", score: { for: 5, against: 2 } },
  ],
};

export const SEEDED_TRAININGS: TrainingSessionItem[] = [
  {
    id: "tr-1",
    title: "High-Press Transition & 4-3-3 Compactness",
    category: "Tactical",
    date: "Mon, 21 Dec",
    dayShort: "MON",
    time: "16:00",
    durationMin: 90,
    venue: "Emirates Stadium",
    coach: "Coach Andi",
    attendanceConfirmed: 18,
    attendanceTotal: 24,
  },
  {
    id: "tr-2",
    title: "Finishing Under Pressure & Wide Crosses",
    category: "Technical",
    date: "Wed, 23 Dec",
    dayShort: "WED",
    time: "16:00",
    durationMin: 75,
    venue: "Lap. Sabuga Turf",
    coach: "Coach Bimo",
    attendanceConfirmed: 16,
    attendanceTotal: 24,
  },
  {
    id: "tr-3",
    title: "Matchday -1 Set Pieces & Activation",
    category: "Tactical",
    date: "Fri, 25 Dec",
    dayShort: "FRI",
    time: "15:30",
    durationMin: 60,
    venue: "Emirates Stadium",
    coach: "Coach Andi",
    attendanceConfirmed: 21,
    attendanceTotal: 24,
  },
];

export const SEEDED_ATTENDANCE_TREND: AttendanceTrendPoint[] = [
  { week: "W1", attendance: 74, target: 85 },
  { week: "W2", attendance: 79, target: 85 },
  { week: "W3", attendance: 76, target: 85 },
  { week: "W4", attendance: 84, target: 85 },
  { week: "W5", attendance: 88, target: 85 },
  { week: "W6", attendance: 86, target: 85 },
  { week: "W7", attendance: 91, target: 85 },
  { week: "W8", attendance: 90, target: 85 },
];

export interface RatingTrendPoint {
  week: string;
  rating: number;
}

export const SEEDED_RATING_TREND: RatingTrendPoint[] = [
  { week: "W1", rating: 6.9 },
  { week: "W2", rating: 7.1 },
  { week: "W3", rating: 7.0 },
  { week: "W4", rating: 7.3 },
  { week: "W5", rating: 7.4 },
  { week: "W6", rating: 7.3 },
  { week: "W7", rating: 7.7 },
  { week: "W8", rating: 7.6 },
];

export const SEEDED_ACTIVITIES: ActivityItem[] = [
  { id: "ac-1", type: "match", title: "Result recorded: 3–1 win vs Manchester United", detail: "V. Gyökeres (2) and D. Rice scored in Regional League.", timeAgo: "2h ago" },
  { id: "ac-2", type: "training", title: "Attendance logged for Friday Tactical Prep", detail: "21 of 24 players present (88% squad availability).", timeAgo: "1d ago" },
  { id: "ac-3", type: "evaluation", title: "Monthly evaluation updated", detail: "D. Rice reached 8.0 average rating (+0.5).", timeAgo: "2d ago" },
  { id: "ac-4", type: "tactic", title: "Tactical project saved: 4-3-3 Press Trap", detail: "Updated pressing triggers for upcoming match vs Newcastle United.", timeAgo: "3d ago" },
  { id: "ac-5", type: "player", title: "Squad availability updated", detail: "All 24 players marked available for Saturday.", timeAgo: "4d ago" },
];

export const SEEDED_NOTIFICATIONS: TeamNotification[] = [
  { id: "n-1", title: "Matchday reminder: vs Newcastle United", detail: "Sat, 26 Dec · 15:30 at Emirates Stadium. Starting XI draft ready.", time: "10m ago", unread: true },
  { id: "n-2", title: "Fajar Nugroho marked Doubtful", detail: "Minor calf tightness reported after Saturday match.", time: "3h ago", unread: true },
  { id: "n-3", title: "Weekly attendance crossed 90%", detail: "Best training consistency of the 2026/27 season.", time: "1d ago", unread: false },
];

export const TEAM_RECORDS: Record<
  string,
  { w: number; d: number; l: number; gf: number; ga: number; cs: number; registered: number }
> = {
  "team-garuda-fc": { w: 9, d: 3, l: 2, gf: 28, ga: 12, cs: 6, registered: 24 },
  "team-senayan-7": { w: 7, d: 1, l: 1, gf: 31, ga: 14, cs: 3, registered: 14 },
  "team-pelita-futsal": { w: 10, d: 2, l: 1, gf: 49, ga: 22, cs: 2, registered: 12 },
};
