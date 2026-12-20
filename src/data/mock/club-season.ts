import type { LeagueRow, PortalResult, PortalScheduleItem } from "@/data/mock/portal";

/** [Bahasa Indonesia, English] pair for demo text shown in the UI. */
export type Bi = [string, string];

export interface ClubKeyPlayer {
  id: string;
  name: string;
  role: Bi;
  stat: Bi;
  shade: string;
  /** Squad profile id, or null when the club has no seeded profile pages. */
  playerId: string | null;
}

export interface ClubNextMatch {
  opponent: string;
  short: string;
  date: string;
  time: string;
  venue: string;
  type: Bi;
}

export interface ClubNewsItem {
  id: string;
  title: Bi;
  summary: Bi;
  date: string;
  source: Bi;
}

export interface ClubSeason {
  nextMatch: ClubNextMatch;
  next7: (Omit<PortalScheduleItem, "title"> & { title: Bi })[];
  /** Newest first. */
  results: PortalResult[];
  keyPlayers: ClubKeyPlayer[];
  form: { month: string; form: number }[];
  leagues: Record<string, LeagueRow[]>;
  news: ClubNewsItem[];
}

/*
 * Every club's numbers add up:
 * - results match the club record in MONO_CLUBS (W/D/L, goals or points for and against);
 * - each league table balances (total wins = total losses, goals for = goals against);
 * - every opponent in the results appears in that club's league table.
 */
export const CLUB_SEASONS: Record<string, ClubSeason> = {
  // Arsenal: 5 league games, 3W 1D 1L, 11 scored, 5 conceded.
  "garuda-fc": {
    nextMatch: {
      opponent: "Real Madrid",
      short: "RMA",
      date: "Sat, 12 Jul 2025",
      time: "15:30",
      venue: "Emirates Stadium",
      type: ["Laga Persahabatan", "Friendly"],
    },
    next7: [
      { id: "gfc-n1", dayLabel: "Thu", dateLabel: "10 Jul", type: "Training", title: ["Taktik & build up", "Tactical & build up"], time: "16:00", venue: "Sobha Realty Training Centre", href: "/calendar" },
      { id: "gfc-n2", dayLabel: "Sat", dateLabel: "12 Jul", type: "Match", title: ["vs Real Madrid (persahabatan)", "vs Real Madrid (friendly)"], time: "15:30", venue: "Emirates Stadium", href: "/matches" },
      { id: "gfc-n3", dayLabel: "Tue", dateLabel: "15 Jul", type: "Training", title: ["Finishing & bola mati", "Finishing & set pieces"], time: "16:00", venue: "Sobha Realty Training Centre", href: "/calendar" },
    ],
    results: [
      { id: "gfc-r5", date: "5 Jul", opponent: "Manchester United", short: "MUN", venue: "H", scoreFor: 2, scoreAgainst: 1, result: "W", competition: "Premier League" },
      { id: "gfc-r4", date: "28 Jun", opponent: "Newcastle United", short: "NEW", venue: "A", scoreFor: 1, scoreAgainst: 2, result: "L", competition: "Premier League" },
      { id: "gfc-r3", date: "21 Jun", opponent: "Tottenham Hotspur", short: "TOT", venue: "H", scoreFor: 3, scoreAgainst: 0, result: "W", competition: "Premier League" },
      { id: "gfc-r2", date: "14 Jun", opponent: "Chelsea", short: "CHE", venue: "A", scoreFor: 2, scoreAgainst: 2, result: "D", competition: "Premier League" },
      { id: "gfc-r1", date: "7 Jun", opponent: "Aston Villa", short: "AVL", venue: "H", scoreFor: 3, scoreAgainst: 0, result: "W", competition: "Premier League" },
    ],
    keyPlayers: [
      { id: "gfc-k1", name: "V. Gyökeres", role: ["Top skor", "Top scorer"], stat: ["4 gol", "4 goals"], shade: "#111111", playerId: "mp-17" },
      { id: "gfc-k2", name: "D. Rice", role: ["Assist terbanyak", "Most assists"], stat: ["3 assist", "3 assists"], shade: "#2B2B2B", playerId: "mp-12" },
      { id: "gfc-k3", name: "W. Saliba", role: ["Main di semua laga", "Played every game"], stat: ["5 laga", "5 games"], shade: "#404040", playerId: "mp-3" },
      { id: "gfc-k4", name: "D. Raya", role: ["Clean sheet", "Clean sheets"], stat: ["2 laga", "2 games"], shade: "#171717", playerId: "mp-1" },
    ],
    form: [
      { month: "Feb", form: 42 },
      { month: "Mar", form: 54 },
      { month: "Apr", form: 48 },
      { month: "May", form: 65 },
      { month: "Jun", form: 58 },
      { month: "Jul", form: 78 },
    ],
    leagues: {
      "Premier League": [
        { pos: 1, team: "Liverpool", short: "LIV", played: 5, won: 4, drawn: 1, lost: 0, gf: 13, ga: 4, pts: 13 },
        { pos: 2, team: "Manchester City", short: "MCI", played: 5, won: 3, drawn: 2, lost: 0, gf: 10, ga: 5, pts: 11 },
        { pos: 3, team: "Arsenal", short: "ARS", played: 5, won: 3, drawn: 1, lost: 1, gf: 11, ga: 5, pts: 10, isCurrentClub: true },
        { pos: 4, team: "Chelsea", short: "CHE", played: 5, won: 1, drawn: 3, lost: 1, gf: 7, ga: 7, pts: 6 },
        { pos: 5, team: "Newcastle United", short: "NEW", played: 5, won: 2, drawn: 0, lost: 3, gf: 7, ga: 8, pts: 6 },
        { pos: 6, team: "Aston Villa", short: "AVL", played: 5, won: 1, drawn: 1, lost: 3, gf: 5, ga: 9, pts: 4 },
        { pos: 7, team: "Tottenham Hotspur", short: "TOT", played: 5, won: 1, drawn: 0, lost: 4, gf: 4, ga: 12, pts: 3 },
        { pos: 8, team: "Manchester United", short: "MUN", played: 5, won: 0, drawn: 2, lost: 3, gf: 5, ga: 12, pts: 2 },
      ],
      // League phase starts in September, so nothing has been played yet.
      "Champions League": [
        { pos: 1, team: "Arsenal", short: "ARS", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, pts: 0, isCurrentClub: true },
        { pos: 2, team: "Real Madrid", short: "RMA", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, pts: 0 },
        { pos: 3, team: "Bayern München", short: "BAY", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, pts: 0 },
        { pos: 4, team: "Liverpool", short: "LIV", played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, pts: 0 },
      ],
    },
    news: [
      {
        id: "gfc-nw1",
        title: ["Arsenal naik ke posisi 3 usai menang 2-1 atas Manchester United", "Arsenal climb to 3rd after a 2-1 home win over Manchester United"],
        summary: ["Gol V. Gyökeres (34') dan D. Rice (67') membawa Arsenal ke 10 poin dari lima laga.", "Goals from V. Gyökeres (34') and D. Rice (67') take Arsenal to 10 points from five games."],
        date: "5 Jul 2025",
        source: ["Buletin Premier League", "Premier League Bulletin"],
      },
      {
        id: "gfc-nw2",
        title: ["Laga persahabatan lawan Real Madrid dikonfirmasi", "Real Madrid friendly confirmed"],
        summary: ["Kick-off pukul 15:30 di Emirates Stadium, laga pramusim terakhir sebelum Champions League.", "Kick-off at 15:30 at Emirates Stadium, the last warm-up before the Champions League."],
        date: "4 Jul 2025",
        source: ["Pengumuman klub", "Club notice"],
      },
      {
        id: "gfc-nw3",
        title: ["Klinik pelatih: transisi saat pressing tinggi", "Coaching clinic: high-press transitions"],
        summary: ["Asisten pelatih Bimo memimpin sesi 30 menit tentang pemicu pressing pada latihan Kamis.", "Assistant coach Bimo runs a 30-minute block on pressing triggers during Thursday training."],
        date: "2 Jul 2025",
        source: ["Memo staf", "Staff memo"],
      },
    ],
  },

  // Garuda Futsal: 6 games, 4W 1D 1L, 22 scored, 11 conceded. The 6th game (4-1 win, 1 Jun) sits outside the last five.
  "garuda-futsal": {
    nextMatch: {
      opponent: "Rimba FC",
      short: "RMB",
      date: "Fri, 11 Jul 2025",
      time: "20:00",
      venue: "GOR Kertajaya",
      type: ["Liga Futsal Kota", "City Futsal League"],
    },
    next7: [
      { id: "gft-n1", dayLabel: "Tue", dateLabel: "8 Jul", type: "Training", title: ["Rotasi diamond 1-2-1", "1-2-1 diamond rotation"], time: "19:30", venue: "GOR Kertajaya", href: "/calendar" },
      { id: "gft-n2", dayLabel: "Fri", dateLabel: "11 Jul", type: "Match", title: ["vs Rimba FC (liga)", "vs Rimba FC (league)"], time: "20:00", venue: "GOR Kertajaya", href: "/matches" },
      { id: "gft-n3", dayLabel: "Mon", dateLabel: "14 Jul", type: "Training", title: ["Kick-in & power play", "Kick-ins & power play"], time: "19:30", venue: "GOR Kertajaya", href: "/calendar" },
    ],
    results: [
      { id: "gft-r5", date: "6 Jul", opponent: "Kertajaya FC", short: "KJY", venue: "H", scoreFor: 5, scoreAgainst: 2, result: "W", competition: "City Futsal League" },
      { id: "gft-r4", date: "29 Jun", opponent: "Sakura Futsal", short: "SKR", venue: "A", scoreFor: 3, scoreAgainst: 3, result: "D", competition: "City Futsal League" },
      { id: "gft-r3", date: "22 Jun", opponent: "Bahari Futsal", short: "BHR", venue: "H", scoreFor: 4, scoreAgainst: 1, result: "W", competition: "City Futsal League" },
      { id: "gft-r2", date: "15 Jun", opponent: "Rimba FC", short: "RMB", venue: "A", scoreFor: 2, scoreAgainst: 4, result: "L", competition: "City Futsal League" },
      { id: "gft-r1", date: "8 Jun", opponent: "Kencana Futsal", short: "KNC", venue: "H", scoreFor: 4, scoreAgainst: 0, result: "W", competition: "City Futsal League" },
    ],
    keyPlayers: [
      { id: "gft-k1", name: "B. Setiadi", role: ["Top skor", "Top scorer"], stat: ["7 gol", "7 goals"], shade: "#111111", playerId: "pf-5" },
      { id: "gft-k2", name: "I. Permana", role: ["Assist terbanyak", "Most assists"], stat: ["5 assist", "5 assists"], shade: "#2B2B2B", playerId: "pf-3" },
      { id: "gft-k3", name: "F. Hakim", role: ["Main di semua laga", "Played every game"], stat: ["6 laga", "6 games"], shade: "#404040", playerId: "pf-2" },
      { id: "gft-k4", name: "W. Gunawan", role: ["Clean sheet", "Clean sheets"], stat: ["1 laga", "1 game"], shade: "#171717", playerId: "pf-1" },
    ],
    form: [
      { month: "Feb", form: 50 },
      { month: "Mar", form: 47 },
      { month: "Apr", form: 61 },
      { month: "May", form: 58 },
      { month: "Jun", form: 70 },
      { month: "Jul", form: 82 },
    ],
    leagues: {
      "City Futsal League": [
        { pos: 1, team: "Rimba FC", short: "RMB", played: 6, won: 5, drawn: 0, lost: 1, gf: 24, ga: 10, pts: 15 },
        { pos: 2, team: "Garuda Futsal", short: "GFT", played: 6, won: 4, drawn: 1, lost: 1, gf: 22, ga: 11, pts: 13, isCurrentClub: true },
        { pos: 3, team: "Sakura Futsal", short: "SKR", played: 6, won: 3, drawn: 2, lost: 1, gf: 18, ga: 14, pts: 11 },
        { pos: 4, team: "Kertajaya FC", short: "KJY", played: 6, won: 2, drawn: 1, lost: 3, gf: 15, ga: 19, pts: 7 },
        { pos: 5, team: "Bahari Futsal", short: "BHR", played: 6, won: 1, drawn: 1, lost: 4, gf: 12, ga: 20, pts: 4 },
        { pos: 6, team: "Kencana Futsal", short: "KNC", played: 6, won: 0, drawn: 1, lost: 5, gf: 8, ga: 25, pts: 1 },
      ],
    },
    news: [
      {
        id: "gft-nw1",
        title: ["Garuda Futsal menang 5-2, jarak dengan Rimba FC tinggal dua poin", "Garuda Futsal win 5-2 and close to two points behind Rimba FC"],
        summary: ["Duel puncak lawan Rimba FC jatuh pada Jumat malam di GOR Kertajaya.", "The top-of-the-table game against Rimba FC is on Friday night at GOR Kertajaya."],
        date: "6 Jul 2025",
        source: ["Buletin liga futsal", "Futsal league bulletin"],
      },
      {
        id: "gft-nw2",
        title: ["Latihan kick-in ditambah jelang laga Rimba FC", "Extra kick-in work before Rimba FC"],
        summary: ["Rimba FC mencetak empat gol dari bola mati di pertemuan pertama.", "Rimba FC scored four set-piece goals in the first meeting."],
        date: "3 Jul 2025",
        source: ["Memo staf", "Staff memo"],
      },
    ],
  },

  // Garuda Mini 7: 4 games, 3W 0D 1L, 14 scored, 6 conceded.
  "garuda-mini-7": {
    nextMatch: {
      opponent: "Cemara 7",
      short: "CMR",
      date: "Sun, 13 Jul 2025",
      time: "08:00",
      venue: "Lap. Senayan B",
      type: ["Liga Mini Soccer", "Mini Soccer League"],
    },
    next7: [
      { id: "gm7-n1", dayLabel: "Wed", dateLabel: "9 Jul", type: "Training", title: ["Transisi & finishing", "Transitions & finishing"], time: "20:00", venue: "Lap. Senayan B", href: "/calendar" },
      { id: "gm7-n2", dayLabel: "Sun", dateLabel: "13 Jul", type: "Match", title: ["vs Cemara 7 (liga)", "vs Cemara 7 (league)"], time: "08:00", venue: "Lap. Senayan B", href: "/matches" },
    ],
    results: [
      { id: "gm7-r4", date: "5 Jul", opponent: "Senopati 7", short: "SNP", venue: "A", scoreFor: 4, scoreAgainst: 2, result: "W", competition: "Mini Soccer League" },
      { id: "gm7-r3", date: "28 Jun", opponent: "Cemara 7", short: "CMR", venue: "H", scoreFor: 2, scoreAgainst: 3, result: "L", competition: "Mini Soccer League" },
      { id: "gm7-r2", date: "21 Jun", opponent: "Rajabasa 7", short: "RJB", venue: "H", scoreFor: 5, scoreAgainst: 1, result: "W", competition: "Mini Soccer League" },
      { id: "gm7-r1", date: "14 Jun", opponent: "Kenanga 7", short: "KNG", venue: "A", scoreFor: 3, scoreAgainst: 0, result: "W", competition: "Mini Soccer League" },
    ],
    keyPlayers: [
      { id: "gm7-k1", name: "B. Kusuma", role: ["Top skor", "Top scorer"], stat: ["6 gol", "6 goals"], shade: "#111111", playerId: "su-7" },
      { id: "gm7-k2", name: "N. Hidayat", role: ["Assist terbanyak", "Most assists"], stat: ["4 assist", "4 assists"], shade: "#2B2B2B", playerId: "su-4" },
      { id: "gm7-k3", name: "G. Santoso", role: ["Main di semua laga", "Played every game"], stat: ["4 laga", "4 games"], shade: "#404040", playerId: "su-2" },
      { id: "gm7-k4", name: "A. Kurniawan", role: ["Clean sheet", "Clean sheets"], stat: ["1 laga", "1 game"], shade: "#171717", playerId: "su-1" },
    ],
    form: [
      { month: "Mar", form: 40 },
      { month: "Apr", form: 52 },
      { month: "May", form: 49 },
      { month: "Jun", form: 66 },
      { month: "Jul", form: 75 },
    ],
    leagues: {
      "Mini Soccer League": [
        { pos: 1, team: "Cemara 7", short: "CMR", played: 4, won: 4, drawn: 0, lost: 0, gf: 13, ga: 4, pts: 12 },
        { pos: 2, team: "Garuda Mini 7", short: "GM7", played: 4, won: 3, drawn: 0, lost: 1, gf: 14, ga: 6, pts: 9, isCurrentClub: true },
        { pos: 3, team: "Senopati 7", short: "SNP", played: 4, won: 2, drawn: 0, lost: 2, gf: 9, ga: 9, pts: 6 },
        { pos: 4, team: "Kenanga 7", short: "KNG", played: 4, won: 1, drawn: 0, lost: 3, gf: 5, ga: 10, pts: 3 },
        { pos: 5, team: "Rajabasa 7", short: "RJB", played: 4, won: 0, drawn: 0, lost: 4, gf: 4, ga: 16, pts: 0 },
      ],
    },
    news: [
      {
        id: "gm7-nw1",
        title: ["Menang 4-2 di kandang Senopati 7", "4-2 away win at Senopati 7"],
        summary: ["B. Kusuma mencetak dua gol dan kini mengoleksi enam gol musim ini.", "B. Kusuma scored twice and now has six goals this season."],
        date: "5 Jul 2025",
        source: ["Buletin liga mini soccer", "Mini soccer league bulletin"],
      },
    ],
  },

  // Golden State Warriors: 10 games, 8W 2L, 742 points for, 688 against. Standings use FIBA points: 2 per win, 1 per loss.
  "garuda-hoops": {
    nextMatch: {
      opponent: "Los Angeles Lakers",
      short: "LAL",
      date: "Sat, 12 Jul 2025",
      time: "19:00",
      venue: "Chase Center",
      type: ["NBA Wilayah Barat", "NBA Western Conference"],
    },
    next7: [
      { id: "ghp-n1", dayLabel: "Thu", dateLabel: "10 Jul", type: "Training", title: ["Spacing 5-out & pick-and-roll", "5-out spacing & pick-and-roll"], time: "18:30", venue: "Chase Center", href: "/calendar" },
      { id: "ghp-n2", dayLabel: "Sat", dateLabel: "12 Jul", type: "Match", title: ["vs Los Angeles Lakers (liga)", "vs Los Angeles Lakers (league)"], time: "19:00", venue: "Chase Center", href: "/matches" },
      { id: "ghp-n3", dayLabel: "Tue", dateLabel: "15 Jul", type: "Training", title: ["Zona 2-3 & rebound defensif", "2-3 zone & defensive rebounding"], time: "18:30", venue: "Chase Center", href: "/calendar" },
    ],
    results: [
      { id: "ghp-r5", date: "5 Jul", opponent: "Denver Nuggets", short: "DEN", venue: "H", scoreFor: 81, scoreAgainst: 74, result: "W", competition: "NBA Western Conference" },
      { id: "ghp-r4", date: "28 Jun", opponent: "Los Angeles Lakers", short: "LAL", venue: "A", scoreFor: 69, scoreAgainst: 72, result: "L", competition: "NBA Western Conference" },
      { id: "ghp-r3", date: "21 Jun", opponent: "Houston Rockets", short: "HOU", venue: "H", scoreFor: 78, scoreAgainst: 65, result: "W", competition: "NBA Western Conference" },
      { id: "ghp-r2", date: "14 Jun", opponent: "LA Clippers", short: "LAC", venue: "A", scoreFor: 74, scoreAgainst: 70, result: "W", competition: "NBA Western Conference" },
      { id: "ghp-r1", date: "7 Jun", opponent: "Phoenix Suns", short: "PHX", venue: "H", scoreFor: 85, scoreAgainst: 71, result: "W", competition: "NBA Western Conference" },
    ],
    keyPlayers: [
      { id: "ghp-k1", name: "S. Curry", role: ["Poin per laga", "Points per game"], stat: ["16,2", "16.2"], shade: "#111111", playerId: "gsw-30" },
      { id: "ghp-k2", name: "D. Green", role: ["Assist per laga", "Assists per game"], stat: ["6,8", "6.8"], shade: "#2B2B2B", playerId: "gsw-23" },
      { id: "ghp-k3", name: "T. Jackson-Davis", role: ["Rebound per laga", "Rebounds per game"], stat: ["9,1", "9.1"], shade: "#404040", playerId: "gsw-32" },
      { id: "ghp-k4", name: "B. Podziemski", role: ["Akurasi tripoin", "3-pt accuracy"], stat: ["41%", "41%"], shade: "#171717", playerId: "gsw-2" },
    ],
    form: [
      { month: "Feb", form: 55 },
      { month: "Mar", form: 62 },
      { month: "Apr", form: 70 },
      { month: "May", form: 68 },
      { month: "Jun", form: 80 },
      { month: "Jul", form: 84 },
    ],
    leagues: {
      "NBA Western Conference": [
        { pos: 1, team: "Los Angeles Lakers", short: "LAL", played: 10, won: 9, drawn: 0, lost: 1, gf: 781, ga: 702, pts: 19 },
        { pos: 2, team: "Golden State Warriors", short: "GSW", played: 10, won: 8, drawn: 0, lost: 2, gf: 742, ga: 688, pts: 18, isCurrentClub: true },
        { pos: 3, team: "Denver Nuggets", short: "DEN", played: 10, won: 6, drawn: 0, lost: 4, gf: 735, ga: 710, pts: 16 },
        { pos: 4, team: "Houston Rockets", short: "HOU", played: 10, won: 4, drawn: 0, lost: 6, gf: 700, ga: 715, pts: 14 },
        { pos: 5, team: "LA Clippers", short: "LAC", played: 10, won: 2, drawn: 0, lost: 8, gf: 690, ga: 745, pts: 12 },
        { pos: 6, team: "Phoenix Suns", short: "PHX", played: 10, won: 1, drawn: 0, lost: 9, gf: 672, ga: 760, pts: 11 },
      ],
    },
    news: [
      {
        id: "ghp-nw1",
        title: ["Golden State Warriors menang 81-74 atas Denver Nuggets", "Golden State Warriors beat Denver Nuggets 81-74"],
        summary: ["S. Curry mencetak 22 poin. Golden State Warriors tertinggal satu kemenangan dari Los Angeles Lakers.", "S. Curry scored 22. Golden State Warriors sit one win behind Los Angeles Lakers."],
        date: "5 Jul 2025",
        source: ["Buletin liga basket", "Basketball league bulletin"],
      },
      {
        id: "ghp-nw2",
        title: ["Laga ulang lawan Los Angeles Lakers di Chase Center", "Los Angeles Lakers rematch at Chase Center"],
        summary: ["Pertemuan pertama berakhir 69-72. Menang Sabtu ini, Golden State Warriors menyamai rekor 9-2 Lakers.", "The first meeting ended 69-72. A Saturday win would draw Golden State Warriors level with Lakers at 9-2."],
        date: "4 Jul 2025",
        source: ["Pengumuman klub", "Club notice"],
      },
    ],
  },
};

export const FORMAT_TO_CLUB: Record<string, string> = {
  "football-11": "garuda-fc",
  "futsal-5": "garuda-futsal",
  "mini-7": "garuda-mini-7",
  "basketball-5": "garuda-hoops",
};

export function clubIdForFormat(format: string): string {
  return FORMAT_TO_CLUB[format] ?? "garuda-fc";
}
