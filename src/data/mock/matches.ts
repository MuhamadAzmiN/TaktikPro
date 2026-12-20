export type MatchStatus = "Scheduled" | "Live" | "Completed";
export type MatchCompetitionType = "Friendly" | "Premier League" | "Champions League" | "Tournament";

export interface MatchTimelineEvent {
  id: string;
  minute: number;
  type: "Goal" | "Assist" | "Yellow Card" | "Sub";
  player: string;
  detail: string;
  team: "home" | "away";
}

export interface MatchRecord {
  id: string;
  date: string; // YYYY-MM-DD
  dateLabel: string;
  time: string;
  opponent: string;
  opponentShort: string;
  venue: string;
  isHome: boolean;
  competition: MatchCompetitionType;
  status: MatchStatus;
  score?: { for: number; against: number };
  formation: string;
  lineup: string[]; // player shortNames
  substitutes: string[];
  timeline: MatchTimelineEvent[];
  notes: string;
}

export const INITIAL_MATCHES: MatchRecord[] = [
  {
    id: "m-1",
    date: "2025-07-12",
    dateLabel: "Sat, 12 Jul 2025",
    time: "15:30",
    opponent: "Real Madrid",
    opponentShort: "RMA",
    venue: "Emirates Stadium",
    isHome: true,
    competition: "Friendly",
    status: "Scheduled",
    formation: "4-3-3",
    lineup: [
      "D. Raya",
      "M. Lewis-Skelly",
      "W. Saliba",
      "Gabriel",
      "J. Timber",
      "M. Zubimendi",
      "D. Rice",
      "M. Ødegaard",
      "G. Martinelli",
      "V. Gyökeres",
      "K. Havertz",
    ],
    substitutes: ["Kepa", "P. Hincapié", "M. Merino", "G. Jesus", "N. Madueke"],
    timeline: [],
    notes: "Real Madrid press aggressively on throw-ins. Look for diagonal switches from M. Zubimendi to G. Martinelli after drawing their right-back high.",
  },
  {
    id: "m-2",
    date: "2025-07-19",
    dateLabel: "Sat, 19 Jul 2025",
    time: "15:30",
    opponent: "Manchester City",
    opponentShort: "MCI",
    venue: "Etihad Stadium",
    isHome: false,
    competition: "Premier League",
    status: "Scheduled",
    formation: "4-2-3-1",
    lineup: [
      "D. Raya",
      "M. Lewis-Skelly",
      "W. Saliba",
      "P. Hincapié",
      "J. Timber",
      "M. Zubimendi",
      "C. Nørgaard",
      "G. Martinelli",
      "M. Ødegaard",
      "K. Havertz",
      "V. Gyökeres",
    ],
    substitutes: ["Kepa", "Gabriel", "D. Rice", "G. Jesus"],
    timeline: [],
    notes: "Key away fixture against 2nd place. Compact mid-block priority in the first 25 minutes.",
  },
  {
    id: "m-3",
    date: "2025-07-27",
    dateLabel: "Sun, 27 Jul 2025",
    time: "16:00",
    opponent: "Aston Villa",
    opponentShort: "AVL",
    venue: "Emirates Stadium",
    isHome: true,
    competition: "Tournament",
    status: "Scheduled",
    formation: "4-3-3",
    lineup: [
      "D. Raya",
      "M. Lewis-Skelly",
      "W. Saliba",
      "Gabriel",
      "J. Timber",
      "M. Zubimendi",
      "D. Rice",
      "E. Eze",
      "G. Martinelli",
      "V. Gyökeres",
      "K. Havertz",
    ],
    substitutes: ["Kepa", "B. White", "M. Merino", "E. Nwaneri"],
    timeline: [],
    notes: "Opening group game of the July weekend tournament.",
  },
  {
    id: "m-4",
    date: "2025-07-05",
    dateLabel: "Sat, 5 Jul 2025",
    time: "15:30",
    opponent: "Manchester United",
    opponentShort: "MUN",
    venue: "Emirates Stadium",
    isHome: true,
    competition: "Premier League",
    status: "Completed",
    score: { for: 2, against: 1 },
    formation: "4-3-3",
    lineup: [
      "D. Raya",
      "M. Lewis-Skelly",
      "W. Saliba",
      "Gabriel",
      "J. Timber",
      "M. Zubimendi",
      "D. Rice",
      "M. Ødegaard",
      "G. Martinelli",
      "V. Gyökeres",
      "K. Havertz",
    ],
    substitutes: ["Kepa", "M. Merino", "G. Jesus"],
    timeline: [
      { id: "tl-1", minute: 34, type: "Goal", player: "V. Gyökeres", detail: "Assisted by D. Rice", team: "home" },
      { id: "tl-2", minute: 52, type: "Goal", player: "MUN #10", detail: "Counter-attack finish", team: "away" },
      { id: "tl-3", minute: 61, type: "Yellow Card", player: "MUN #6", detail: "Tactical foul at midfield", team: "away" },
      { id: "tl-4", minute: 67, type: "Goal", player: "D. Rice", detail: "Edge-of-box shot", team: "home" },
      { id: "tl-5", minute: 76, type: "Sub", player: "G. Jesus", detail: "Replaced K. Havertz", team: "home" },
    ],
    notes: "Controlled possession well after conceding. Set-piece marking remains sharp.",
  },
  {
    id: "m-5",
    date: "2025-06-28",
    dateLabel: "Sat, 28 Jun 2025",
    time: "15:30",
    opponent: "Newcastle United",
    opponentShort: "NEW",
    venue: "St James\' Park",
    isHome: false,
    competition: "Premier League",
    status: "Completed",
    score: { for: 1, against: 2 },
    formation: "4-4-2",
    lineup: [
      "D. Raya",
      "R. Calafiori",
      "W. Saliba",
      "P. Hincapié",
      "J. Timber",
      "G. Martinelli",
      "M. Zubimendi",
      "C. Nørgaard",
      "N. Madueke",
      "V. Gyökeres",
      "G. Jesus",
    ],
    substitutes: ["Kepa", "M. Ødegaard", "K. Havertz"],
    timeline: [
      { id: "tl-6", minute: 19, type: "Goal", player: "NEW #9", detail: "Near-post header", team: "away" },
      { id: "tl-7", minute: 41, type: "Goal", player: "V. Gyökeres", detail: "Penalty kick", team: "home" },
      { id: "tl-8", minute: 82, type: "Goal", player: "NEW #7", detail: "Late breakaway", team: "away" },
    ],
    notes: "Struggled against transitions after pushing both full-backs high in final 15 minutes.",
  },
  {
    id: "m-6",
    date: "2025-06-21",
    dateLabel: "Sat, 21 Jun 2025",
    time: "15:30",
    opponent: "Tottenham Hotspur",
    opponentShort: "TOT",
    venue: "Emirates Stadium",
    isHome: true,
    competition: "Premier League",
    status: "Completed",
    score: { for: 3, against: 0 },
    formation: "4-3-3",
    lineup: [
      "D. Raya",
      "M. Lewis-Skelly",
      "W. Saliba",
      "Gabriel",
      "J. Timber",
      "M. Zubimendi",
      "D. Rice",
      "M. Ødegaard",
      "G. Martinelli",
      "V. Gyökeres",
      "K. Havertz",
    ],
    substitutes: ["Kepa", "E. Eze", "E. Nwaneri"],
    timeline: [
      { id: "tl-9", minute: 14, type: "Goal", player: "K. Havertz", detail: "Cut-back finish", team: "home" },
      { id: "tl-10", minute: 48, type: "Goal", player: "V. Gyökeres", detail: "Through ball run", team: "home" },
      { id: "tl-11", minute: 79, type: "Goal", player: "W. Saliba", detail: "Corner header", team: "home" },
    ],
    notes: "Complete team performance and clean sheet.",
  },
];
