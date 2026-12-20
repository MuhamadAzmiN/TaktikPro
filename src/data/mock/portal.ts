import { CLUB_SEASONS } from "@/data/mock/club-season";

export type InboxCategory = "Match" | "Training" | "Medical" | "Club";

export interface PortalMessage {
  id: string;
  clubId: string;
  title: string;
  preview: string;
  body: string;
  sender: string;
  category: InboxCategory;
  time: string;
  unread: boolean;
}

export interface LeagueRow {
  pos: number;
  team: string;
  short: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  pts: number;
  isCurrentClub?: boolean;
}

export interface PortalScheduleItem {
  id: string;
  dayLabel: string;
  dateLabel: string;
  type: "Training" | "Match";
  title: string;
  time: string;
  venue: string;
  href: string;
}

export interface PortalResult {
  id: string;
  date: string;
  opponent: string;
  short: string;
  venue: "H" | "A";
  scoreFor: number;
  scoreAgainst: number;
  result: "W" | "D" | "L";
  competition: string;
}

export interface PortalTask {
  id: string;
  title: string;
  due: string;
  area: string;
  done: boolean;
}

export interface PortalNewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
}

export const PORTAL_MESSAGES: PortalMessage[] = [
  {
    id: "msg-1",
    clubId: "garuda-fc",
    title: "Next Match: Arsenal vs Real Madrid",
    preview: "Match preview, opponent report, and team news.",
    body: "Kickoff is confirmed for Saturday, 12 July 2025 at 15:30 at Emirates Stadium. Real Madrid played a 4-2-3-1 in their last outing with aggressive pressing on throw-ins. Home black-and-white kit is assigned.",
    sender: "Assistant Coach Bimo",
    category: "Match",
    time: "09:24",
    unread: true,
  },
  {
    id: "msg-2",
    clubId: "garuda-fc",
    title: "Training Plan: Tactical & Build Up",
    preview: "Session schedule for this week has been updated.",
    body: "Thursday session (16:00 - 18:00 at Sobha Realty Training Centre) has been updated to include two 15-minute build-up blocks against a high front three, followed by 10 minutes of attacking corners.",
    sender: "Coaching Staff",
    category: "Training",
    time: "08:47",
    unread: true,
  },
  {
    id: "msg-3",
    clubId: "garuda-fc",
    title: "Matchday Squad Confirmed",
    preview: "All 24 players available for selection vs Real Madrid.",
    body: "The full squad is available for Saturday. V. Gyökeres and D. Rice completed every session this week. Final 18 to be confirmed after Friday training.",
    sender: "Team Manager",
    category: "Club",
    time: "08:12",
    unread: true,
  },
  {
    id: "msg-4",
    clubId: "garuda-fc",
    title: "Premier League Registration Confirmed",
    preview: "All 24 player cards approved for 2025/2026.",
    body: "The league committee approved the full 24-player squad submission for Arsenal. Digital match sheets open 48 hours before each fixture.",
    sender: "League Admin",
    category: "Club",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "msg-ft-1",
    clubId: "garuda-futsal",
    title: "Next Match: Garuda Futsal vs Rimba FC",
    preview: "Friday 20:00 at GOR Kertajaya. Rimba press high from kick-in.",
    body: "League fixture on Friday, 11 July 2025 at 20:00, GOR Kertajaya. Rimba FC use a 3-1 with an aggressive press on our kick-ins. Plan the 1-2-1 diamond exit and keep the fly-goalkeeper set for the last five minutes if we trail.",
    sender: "Assistant Coach Yudha",
    category: "Match",
    time: "10:05",
    unread: true,
  },
  {
    id: "msg-ft-2",
    clubId: "garuda-futsal",
    title: "Court Booking Moved to 19:30",
    preview: "Tuesday session at GOR Kertajaya starts 30 minutes later.",
    body: "The venue moved our Tuesday slot to 19:30 - 21:00. Session focus stays on 1-2-1 diamond rotation. Please arrive 15 minutes early for warm-up outside the court.",
    sender: "Coaching Staff",
    category: "Training",
    time: "08:30",
    unread: true,
  },
  {
    id: "msg-ft-3",
    clubId: "garuda-futsal",
    title: "Accumulated Fouls Report",
    preview: "B. Setiadi is one yellow card away from a suspension.",
    body: "Bayu Setiadi (#9) has two yellow cards this season. A third card against Rimba FC means he misses the next league game. Consider resting him in the final minutes if the result is settled.",
    sender: "League Admin",
    category: "Club",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "msg-m7-1",
    clubId: "garuda-mini-7",
    title: "Next Match: Garuda Mini 7 vs Cemara 7",
    preview: "Sunday 08:00 at Lap. Senayan B. Arrive by 07:15.",
    body: "League fixture on Sunday, 13 July 2025 at 08:00, Lapangan Senayan B. Cemara 7 like to play long to their striker, so keep the back three compact. Kit: black home shirts.",
    sender: "Assistant Coach Dimas",
    category: "Match",
    time: "09:40",
    unread: true,
  },
  {
    id: "msg-m7-2",
    clubId: "garuda-mini-7",
    title: "G. Santoso Rolled Ankle",
    preview: "Light training only this week, decision on Saturday.",
    body: "Galih Santoso turned his ankle in Wednesday's finishing drill. No swelling after ice treatment. Light running only until Saturday, then a fitness test before the Cemara 7 game.",
    sender: "Medical Team",
    category: "Medical",
    time: "07:55",
    unread: true,
  },
  {
    id: "msg-m7-3",
    clubId: "garuda-mini-7",
    title: "Match Fee Reminder",
    preview: "Field and referee fee for Sunday is due Friday.",
    body: "The Mini Soccer League collects the field and referee share before kickoff. Please settle the team portion by Friday so the match sheet can be released.",
    sender: "Team Manager",
    category: "Club",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "msg-hp-1",
    clubId: "garuda-hoops",
    title: "Next Game: Golden State Warriors vs Los Angeles Lakers",
    preview: "Saturday 19:00 at Chase Center. Top-of-table game.",
    body: "League game on Saturday, 12 July 2025 at 19:00, Chase Center. Lakers run a lot of high pick-and-roll with their point guard. Plan to switch 1-5 screens and keep A. Wijaya near the rim for defensive rebounds.",
    sender: "Assistant Coach Rendra",
    category: "Match",
    time: "11:12",
    unread: true,
  },
  {
    id: "msg-hp-2",
    clubId: "garuda-hoops",
    title: "Shooting Session Added",
    preview: "Extra 3-pt session Wednesday 06:00 for guards.",
    body: "Optional early session on Wednesday from 06:00 - 07:30 for guards and wings. Focus on catch-and-shoot from the corners off 5-out spacing.",
    sender: "Coaching Staff",
    category: "Training",
    time: "08:20",
    unread: true,
  },
  {
    id: "msg-hp-3",
    clubId: "garuda-hoops",
    title: "Referee Assignment Confirmed",
    preview: "Three-person crew confirmed for Saturday.",
    body: "The NBA Western Conference confirmed a three-person officiating crew and a stat table for Saturday. Scoresheet roster must be submitted 60 minutes before tip-off.",
    sender: "League Admin",
    category: "Club",
    time: "Yesterday",
    unread: false,
  },
];

export const PORTAL_RECENT_RESULTS: PortalResult[] = CLUB_SEASONS["garuda-fc"].results;

export const PORTAL_INITIAL_TASKS: PortalTask[] = [
  { id: "tk-1", title: "Confirm starting XI vs Real Madrid", due: "Fri, 11 Jul", area: "Matches", done: false },
  { id: "tk-2", title: "Review set-piece marking with W. Saliba", due: "Thu, 10 Jul", area: "Training", done: false },
  { id: "tk-3", title: "Share travel plan for Emirates Stadium", due: "Completed", area: "Club", done: true },
  { id: "tk-4", title: "Submit squad sheet for Premier League MD6", due: "Sat, 12 Jul", area: "Club", done: false },
];
