export type PositionCategory = "Goalkeeper" | "Defender" | "Midfielder" | "Forward";

export interface MonoPlayer {
  id: string;
  number: number;
  name: string;
  shortName: string;
  position: string;
  category: PositionCategory;
  age: number;
  rating: number;
  attendance: number;
  trend: number; // delta rating e.g. +0.4
  goals: number;
  assists: number;
  status: "Fit" | "Doubtful" | "Injured";
  shade: string;
}

export interface MonoMatch {
  id: string;
  homeTeam: string;
  homeShort: string;
  awayTeam: string;
  awayShort: string;
  date: string;
  time: string;
  venue: string;
  type: "Friendly" | "League" | "Tournament";
  status: "Upcoming" | "Completed";
  score?: { home: number; away: number };
  scorers?: { name: string; minute: string }[];
}

export interface MonoClub {
  id: string;
  name: string;
  shortName: string;
  category: string;
  formatLabel: string;
  season: string;
  playersCount: number;
  trainingCount: number;
  matchesCount: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  nextTraining: {
    title: string;
    category: string;
    date: string;
    timeRange: string;
    location: string;
  };
}

export const MONO_CLUBS: MonoClub[] = [
  {
    id: "garuda-fc",
    name: "Arsenal",
    shortName: "ARS",
    category: "Premier League",
    formatLabel: "Football 11v11",
    season: "2025/2026",
    playersCount: 24,
    trainingCount: 3,
    matchesCount: 5,
    wins: 3,
    draws: 1,
    losses: 1,
    goalsFor: 11,
    goalsAgainst: 5,
    nextTraining: {
      title: "Tactical & Build Up",
      category: "Training",
      date: "Thu, 10 Jul 2025",
      timeRange: "16:00 - 18:00",
      location: "Sobha Realty Training Centre",
    },
  },
  {
    id: "garuda-futsal",
    name: "Garuda Futsal",
    shortName: "GFT",
    category: "Amateur",
    formatLabel: "Futsal 5v5",
    season: "2025/2026",
    playersCount: 12,
    trainingCount: 2,
    matchesCount: 6,
    wins: 4,
    draws: 1,
    losses: 1,
    goalsFor: 22,
    goalsAgainst: 11,
    nextTraining: {
      title: "Diamond 1-2-1 Rotation",
      category: "Training",
      date: "Fri, 11 Jul 2025",
      timeRange: "19:30 - 21:00",
      location: "GOR Kertajaya",
    },
  },
  {
    id: "garuda-mini-7",
    name: "Garuda Mini 7",
    shortName: "GM7",
    category: "Community",
    formatLabel: "Mini Soccer 7v7",
    season: "2025/2026",
    playersCount: 14,
    trainingCount: 2,
    matchesCount: 4,
    wins: 3,
    draws: 0,
    losses: 1,
    goalsFor: 14,
    goalsAgainst: 6,
    nextTraining: {
      title: "Transition & Finishing",
      category: "Training",
      date: "Wed, 9 Jul 2025",
      timeRange: "20:00 - 21:30",
      location: "Lap. Senayan B",
    },
  },
  {
    id: "garuda-hoops",
    name: "Golden State Warriors",
    shortName: "GSW",
    category: "NBA",
    formatLabel: "Basketball 5v5",
    season: "2025/2026",
    playersCount: 12,
    trainingCount: 3,
    matchesCount: 10,
    wins: 8,
    draws: 0,
    losses: 2,
    goalsFor: 742,
    goalsAgainst: 688,
    nextTraining: {
      title: "5-Out Spacing & Pick-and-Roll",
      category: "Training",
      date: "Fri, 11 Jul 2025",
      timeRange: "18:30 - 20:30",
      location: "Chase Center",
    },
  },
];

export const MONO_PLAYERS: MonoPlayer[] = [
  // Goalkeepers (2)
  { id: "mp-1", number: 22, name: "David Raya", shortName: "D. Raya", position: "GK", category: "Goalkeeper", age: 29, rating: 7.6, attendance: 96, trend: 0.2, goals: 0, assists: 0, status: "Fit", shade: "#1A1A1A" },
  { id: "mp-2", number: 13, name: "Kepa Arrizabalaga", shortName: "Kepa", position: "GK", category: "Goalkeeper", age: 30, rating: 7.0, attendance: 88, trend: 0.1, goals: 0, assists: 0, status: "Fit", shade: "#404040" },

  // Defenders (8)
  { id: "mp-3", number: 2, name: "William Saliba", shortName: "W. Saliba", position: "CB", category: "Defender", age: 24, rating: 7.8, attendance: 95, trend: 0.3, goals: 1, assists: 0, status: "Fit", shade: "#171717" },
  { id: "mp-4", number: 6, name: "Gabriel Magalhães", shortName: "Gabriel", position: "CB", category: "Defender", age: 27, rating: 7.5, attendance: 92, trend: 0.2, goals: 0, assists: 0, status: "Fit", shade: "#2E2E2E" },
  { id: "mp-5", number: 5, name: "Piero Hincapié", shortName: "P. Hincapié", position: "CB", category: "Defender", age: 23, rating: 7.4, attendance: 89, trend: 0.1, goals: 0, assists: 0, status: "Fit", shade: "#404040" },
  { id: "mp-6", number: 49, name: "Myles Lewis-Skelly", shortName: "M. Lewis-Skelly", position: "LB", category: "Defender", age: 18, rating: 7.3, attendance: 90, trend: 0.4, goals: 0, assists: 2, status: "Fit", shade: "#525252" },
  { id: "mp-7", number: 12, name: "Jurriën Timber", shortName: "J. Timber", position: "RB", category: "Defender", age: 24, rating: 7.4, attendance: 91, trend: 0.1, goals: 0, assists: 1, status: "Fit", shade: "#262626" },
  { id: "mp-8", number: 33, name: "Riccardo Calafiori", shortName: "R. Calafiori", position: "LB", category: "Defender", age: 23, rating: 6.9, attendance: 90, trend: 0.2, goals: 0, assists: 0, status: "Fit", shade: "#4D4D4D" },
  { id: "mp-9", number: 3, name: "Cristhian Mosquera", shortName: "C. Mosquera", position: "CB", category: "Defender", age: 21, rating: 7.1, attendance: 86, trend: 0.1, goals: 0, assists: 0, status: "Fit", shade: "#333333" },
  { id: "mp-10", number: 4, name: "Ben White", shortName: "B. White", position: "RB", category: "Defender", age: 27, rating: 7.0, attendance: 86, trend: 0.3, goals: 0, assists: 0, status: "Fit", shade: "#1F1F1F" },

  // Midfielders (6)
  { id: "mp-11", number: 36, name: "Martín Zubimendi", shortName: "M. Zubimendi", position: "DM", category: "Midfielder", age: 26, rating: 7.9, attendance: 96, trend: 0.3, goals: 0, assists: 0, status: "Fit", shade: "#111111" },
  { id: "mp-12", number: 41, name: "Declan Rice", shortName: "D. Rice", position: "CM", category: "Midfielder", age: 26, rating: 8.0, attendance: 94, trend: 0.5, goals: 2, assists: 3, status: "Fit", shade: "#262626" },
  { id: "mp-13", number: 8, name: "Martin Ødegaard", shortName: "M. Ødegaard", position: "AM", category: "Midfielder", age: 26, rating: 7.7, attendance: 92, trend: 0.2, goals: 1, assists: 2, status: "Fit", shade: "#3A3A3A" },
  { id: "mp-14", number: 23, name: "Mikel Merino", shortName: "M. Merino", position: "CM", category: "Midfielder", age: 29, rating: 7.2, attendance: 88, trend: 0.1, goals: 0, assists: 0, status: "Fit", shade: "#4D4D4D" },
  { id: "mp-15", number: 16, name: "Christian Nørgaard", shortName: "C. Nørgaard", position: "DM", category: "Midfielder", age: 31, rating: 7.3, attendance: 89, trend: 0.1, goals: 0, assists: 0, status: "Fit", shade: "#1F1F1F" },
  { id: "mp-16", number: 10, name: "Eberechi Eze", shortName: "E. Eze", position: "AM", category: "Midfielder", age: 27, rating: 7.1, attendance: 90, trend: 0.6, goals: 0, assists: 0, status: "Fit", shade: "#404040" },

  // Forwards (8)
  { id: "mp-17", number: 14, name: "Viktor Gyökeres", shortName: "V. Gyökeres", position: "ST", category: "Forward", age: 27, rating: 8.2, attendance: 95, trend: 0.4, goals: 4, assists: 1, status: "Fit", shade: "#0A0A0A" },
  { id: "mp-18", number: 29, name: "Kai Havertz", shortName: "K. Havertz", position: "FW", category: "Forward", age: 26, rating: 7.7, attendance: 91, trend: 0.3, goals: 2, assists: 1, status: "Fit", shade: "#2B2B2B" },
  { id: "mp-19", number: 7, name: "Bukayo Saka", shortName: "B. Saka", position: "RW", category: "Forward", age: 23, rating: 7.4, attendance: 90, trend: 0.1, goals: 0, assists: 0, status: "Fit", shade: "#525252" },
  { id: "mp-20", number: 11, name: "Gabriel Martinelli", shortName: "G. Martinelli", position: "LW", category: "Forward", age: 24, rating: 7.5, attendance: 93, trend: 0.4, goals: 1, assists: 0, status: "Fit", shade: "#1F1F1F" },
  { id: "mp-21", number: 9, name: "Gabriel Jesus", shortName: "G. Jesus", position: "ST", category: "Forward", age: 28, rating: 7.2, attendance: 87, trend: 0.2, goals: 0, assists: 0, status: "Fit", shade: "#3A3A3A" },
  { id: "mp-22", number: 20, name: "Noni Madueke", shortName: "N. Madueke", position: "RW", category: "Forward", age: 23, rating: 7.0, attendance: 86, trend: 0.1, goals: 0, assists: 0, status: "Fit", shade: "#404040" },
  { id: "mp-23", number: 19, name: "Leandro Trossard", shortName: "L. Trossard", position: "LW", category: "Forward", age: 30, rating: 6.9, attendance: 88, trend: 0.2, goals: 0, assists: 0, status: "Fit", shade: "#595959" },
  { id: "mp-24", number: 53, name: "Ethan Nwaneri", shortName: "E. Nwaneri", position: "ST", category: "Forward", age: 18, rating: 7.0, attendance: 94, trend: 0.5, goals: 0, assists: 0, status: "Fit", shade: "#262626" },
];

export const MONO_NEXT_MATCH: MonoMatch = {
  id: "nm-1",
  homeTeam: "Arsenal",
  homeShort: "ARS",
  awayTeam: "Real Madrid",
  awayShort: "RMA",
  date: "Sat, 12 Jul 2025",
  time: "15:30",
  venue: "Emirates Stadium",
  type: "Friendly",
  status: "Upcoming",
};

export const MONO_LAST_MATCH: MonoMatch = {
  id: "lm-1",
  homeTeam: "Arsenal",
  homeShort: "ARS",
  awayTeam: "Manchester United",
  awayShort: "MUN",
  date: "Sat, 5 Jul 2025",
  time: "15:30",
  venue: "Emirates Stadium",
  type: "League",
  status: "Completed",
  score: { home: 2, away: 1 },
  scorers: [
    { name: "V. Gyökeres", minute: "34'" },
    { name: "D. Rice", minute: "67'" },
  ],
};

export const MONO_MATCH_PERFORMANCE = [
  { label: "W", opponent: "vs AVL", value: 100, result: "Win" as const },
  { label: "D", opponent: "vs CHE", value: 58, result: "Draw" as const },
  { label: "W", opponent: "vs TOT", value: 100, result: "Win" as const },
  { label: "L", opponent: "vs NEW", value: 38, result: "Loss" as const },
  { label: "W", opponent: "vs MUN", value: 100, result: "Win" as const },
];

export const MONO_TEAM_FORM = [
  { month: "Feb", form: 45 },
  { month: "Mar", form: 60 },
  { month: "Apr", form: 48 },
  { month: "May", form: 68 },
  { month: "Jun", form: 61 },
  { month: "Jul", form: 84 },
];

export const MONO_UPCOMING_SCHEDULE = [
  { id: "us-1", date: "Sat, 12 Jul 2025", time: "15:30", opponent: "vs Real Madrid", short: "RMA", type: "Friendly" as const },
  { id: "us-2", date: "Sat, 19 Jul 2025", time: "15:30", opponent: "vs Manchester City", short: "MCI", type: "Friendly" as const },
  { id: "us-3", date: "Sun, 27 Jul 2025", time: "16:00", opponent: "vs Aston Villa", short: "AVL", type: "Tournament" as const },
];

export const MONO_RECENT_ACTIVITY = [
  { id: "ra-1", icon: "users" as const, text: "You added 2 new players to the squad", time: "2 hours ago" },
  { id: "ra-2", icon: "calendar" as const, text: 'Training "Tactical & Build Up" was created', time: "5 hours ago" },
  { id: "ra-3", icon: "trophy" as const, text: "Match result updated: Arsenal 2 - 1 Manchester United", time: "1 day ago" },
];

export const MONO_NOTIFICATIONS = [
  { id: "mn-1", title: "Friendly match vs Real Madrid", detail: "Sat, 12 Jul 2025 at 15:30, Emirates Stadium.", time: "1h ago", unread: true },
  { id: "mn-2", title: "2 new players registered", detail: "Roster updated to 24 active players for 2025/2026.", time: "2h ago", unread: true },
  { id: "mn-3", title: "Training session scheduled", detail: "Tactical & Build Up confirmed for Thu, 10 Jul.", time: "5h ago", unread: false },
];
