export interface StaffMember {
  id: string;
  teamId: string;
  name: string;
  role: string;
  department: "Coaching" | "Medical & Fitness" | "Management";
  license: string;
  email: string;
  phone: string;
  joinedSeason: string;
  status: "Active" | "On Leave";
  avatarBg: string;
  responsibilities: string;
}

export type CalendarEventType = "Training" | "Match" | "Meeting" | "Recovery";

export interface CalendarEvent {
  id: string;
  teamId: string;
  title: string;
  type: CalendarEventType;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  durationMin: number;
  venue: string;
  coach: string;
  notes?: string;
}

export type AttendanceMark = "Present" | "Late" | "Excused" | "Absent";

export interface AttendanceSession {
  id: string;
  teamId: string;
  title: string;
  type: "Training" | "Match";
  date: string; // YYYY-MM-DD
  time: string;
  venue: string;
  marks: Record<string, AttendanceMark>;
}

export const SEEDED_STAFF: StaffMember[] = [
  {
    id: "st-1",
    teamId: "team-garuda-fc",
    name: "Andi Pratama",
    role: "Head Coach",
    department: "Coaching",
    license: "AFC B License",
    email: "coach@garudaputra.fc",
    phone: "+62 812 3450 9101",
    joinedSeason: "2024/25",
    status: "Active",
    avatarBg: "#287B4D",
    responsibilities: "Matchday tactics, starting XI selection, weekly training cycle, and player evaluations.",
  },
  {
    id: "st-2",
    teamId: "team-garuda-fc",
    name: "Bimo Nugroho",
    role: "Assistant Coach",
    department: "Coaching",
    license: "AFC C License",
    email: "bimo@garudaputra.fc",
    phone: "+62 813 2210 4482",
    joinedSeason: "2024/25",
    status: "Active",
    avatarBg: "#1D5F8A",
    responsibilities: "Small-sided games, pressing triggers, opposition notes, and session setup.",
  },
  {
    id: "st-3",
    teamId: "team-garuda-fc",
    name: "Hadi Kusuma",
    role: "Goalkeeper Coach",
    department: "Coaching",
    license: "AFC GK Level 1",
    email: "hadi@garudaputra.fc",
    phone: "+62 811 7788 2201",
    joinedSeason: "2025/26",
    status: "Active",
    avatarBg: "#111827",
    responsibilities: "Shot-stopping drills, distribution under pressure, and set-piece organization.",
  },
  {
    id: "st-4",
    teamId: "team-garuda-fc",
    name: "Rama Saputra",
    role: "Fitness & Conditioning",
    department: "Medical & Fitness",
    license: "CSCS / PSSI Physical",
    email: "rama@garudaputra.fc",
    phone: "+62 857 1234 9002",
    joinedSeason: "2025/26",
    status: "Active",
    avatarBg: "#0F766E",
    responsibilities: "Warm-up activation, sprint load management, and return-to-play conditioning.",
  },
  {
    id: "st-5",
    teamId: "team-garuda-fc",
    name: "Dr. Nadia Putri",
    role: "Team Physiotherapist",
    department: "Medical & Fitness",
    license: "Sports Physio Cert",
    email: "nadia@garudaputra.fc",
    phone: "+62 812 9087 6611",
    joinedSeason: "2025/26",
    status: "Active",
    avatarBg: "#334155",
    responsibilities: "Injury assessment, recovery protocols, and fitness clearance before matchday.",
  },
  {
    id: "st-6",
    teamId: "team-garuda-fc",
    name: "Darmawan Putra",
    role: "Team Manager",
    department: "Management",
    license: "Club Admin Cert",
    email: "manager@garudaputra.fc",
    phone: "+62 818 5522 3309",
    joinedSeason: "2023/24",
    status: "Active",
    avatarBg: "#7F1D1D",
    responsibilities: "League registration, fixture logistics, kit inventory, and venue booking.",
  },
  {
    id: "st-7",
    teamId: "team-senayan-7",
    name: "Andi Pratama",
    role: "Head Coach",
    department: "Coaching",
    license: "AFC B License",
    email: "coach@senayan7.fc",
    phone: "+62 812 3450 9101",
    joinedSeason: "2025",
    status: "Active",
    avatarBg: "#1D4ED8",
    responsibilities: "7v7 shape, rolling substitution rotation, and league match preparation.",
  },
  {
    id: "st-8",
    teamId: "team-pelita-futsal",
    name: "Riko Mahendra",
    role: "Futsal Head Coach",
    department: "Coaching",
    license: "AFC Futsal Level 1",
    email: "riko@pelitafutsal.id",
    phone: "+62 813 7781 0293",
    joinedSeason: "2025",
    status: "Active",
    avatarBg: "#111827",
    responsibilities: "Diamond 1-2-1 rotations, kick-in routines, and high-press defense.",
  },
];

export const SEEDED_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "ev-1",
    teamId: "team-garuda-fc",
    title: "Tactical Prep: High Press 4-3-3",
    type: "Training",
    date: "2026-12-21",
    time: "16:00",
    durationMin: 90,
    venue: "Sobha Realty Training Centre",
    coach: "Andi Pratama",
    notes: "Focus on triggering the press when opponent plays wide to full-back.",
  },
  {
    id: "ev-2",
    teamId: "team-garuda-fc",
    title: "Video Review vs Manchester United",
    type: "Meeting",
    date: "2026-12-22",
    time: "19:30",
    durationMin: 45,
    venue: "Club Meeting Room",
    coach: "Bimo Nugroho",
    notes: "Break down second-half transition goals and rest defense spacing.",
  },
  {
    id: "ev-3",
    teamId: "team-garuda-fc",
    title: "Finishing & Wide Crosses",
    type: "Training",
    date: "2026-12-23",
    time: "16:00",
    durationMin: 75,
    venue: "Lap. Sabuga Turf",
    coach: "Bimo Nugroho",
    notes: "Group strikers with wingers; goalkeepers run reaction block separately.",
  },
  {
    id: "ev-4",
    teamId: "team-garuda-fc",
    title: "Matchday -1 Set Pieces & Activation",
    type: "Training",
    date: "2026-12-25",
    time: "15:30",
    durationMin: 60,
    venue: "Sobha Realty Training Centre",
    coach: "Andi Pratama",
    notes: "Confirm starting XI, corner marking assignments, and short sprints.",
  },
  {
    id: "ev-5",
    teamId: "team-garuda-fc",
    title: "vs Newcastle United (League)",
    type: "Match",
    date: "2026-12-26",
    time: "15:30",
    durationMin: 120,
    venue: "Sobha Realty Training Centre",
    coach: "Andi Pratama",
    notes: "Arrive 60 minutes prior to kickoff. Home green kit.",
  },
  {
    id: "ev-6",
    teamId: "team-garuda-fc",
    title: "Active Recovery & Mobility",
    type: "Recovery",
    date: "2026-12-27",
    time: "08:00",
    durationMin: 45,
    venue: "Sobha Realty Training Centre",
    coach: "Dr. Nadia Putri",
    notes: "Light jogging, stretching, and injury check-ins for starters.",
  },
  {
    id: "ev-7",
    teamId: "team-garuda-fc",
    title: "vs Manchester United (Won 3 - 1)",
    type: "Match",
    date: "2026-12-19",
    time: "15:30",
    durationMin: 120,
    venue: "Old Trafford",
    coach: "Andi Pratama",
    notes: "Goals from V. Gyökeres (2) and D. Rice.",
  },
  {
    id: "ev-8",
    teamId: "team-garuda-fc",
    title: "Possession & Rondo Session",
    type: "Training",
    date: "2026-12-17",
    time: "16:00",
    durationMin: 80,
    venue: "Sobha Realty Training Centre",
    coach: "Andi Pratama",
  },
  {
    id: "ev-9",
    teamId: "team-garuda-fc",
    title: "vs Pasundan City (Won 2 - 0)",
    type: "Match",
    date: "2026-12-12",
    time: "16:00",
    durationMin: 120,
    venue: "Sobha Realty Training Centre",
    coach: "Andi Pratama",
  },
  {
    id: "ev-10",
    teamId: "team-garuda-fc",
    title: "Defensive Line & Compactness",
    type: "Training",
    date: "2026-12-14",
    time: "16:00",
    durationMin: 90,
    venue: "Lap. Sabuga Turf",
    coach: "Bimo Nugroho",
  },
  {
    id: "ev-11",
    teamId: "team-senayan-7",
    title: "vs SCBD Athletic (7v7 League)",
    type: "Match",
    date: "2026-12-22",
    time: "20:00",
    durationMin: 60,
    venue: "Pancoran Field B",
    coach: "Andi Pratama",
  },
  {
    id: "ev-12",
    teamId: "team-pelita-futsal",
    title: "vs Tunjungan Five (Futsal)",
    type: "Match",
    date: "2026-12-23",
    time: "19:30",
    durationMin: 60,
    venue: "GOR Kertajaya",
    coach: "Riko Mahendra",
  },
];

export const SEEDED_ATTENDANCE_SESSIONS: AttendanceSession[] = [
  {
    id: "att-1",
    teamId: "team-garuda-fc",
    title: "Friday Tactical Prep",
    type: "Training",
    date: "2026-12-18",
    time: "16:00",
    venue: "Sobha Realty Training Centre",
    marks: {
      "mp-1": "Present",
      "mp-2": "Present",
      "mp-3": "Present",
      "mp-4": "Present",
      "mp-5": "Present",
      "mp-6": "Present",
      "mp-7": "Late",
      "mp-8": "Present",
      "mp-9": "Present",
      "mp-10": "Absent",
      "mp-11": "Present",
      "mp-12": "Present",
      "mp-13": "Excused",
      "mp-14": "Present",
    },
  },
  {
    id: "att-2",
    teamId: "team-garuda-fc",
    title: "vs Manchester United (Away)",
    type: "Match",
    date: "2026-12-19",
    time: "15:30",
    venue: "Old Trafford",
    marks: {
      "mp-1": "Present",
      "mp-2": "Present",
      "mp-3": "Present",
      "mp-4": "Present",
      "mp-5": "Present",
      "mp-6": "Present",
      "mp-7": "Present",
      "mp-8": "Present",
      "mp-9": "Present",
      "mp-10": "Absent",
      "mp-11": "Present",
      "mp-12": "Present",
      "mp-13": "Present",
      "mp-14": "Present",
    },
  },
  {
    id: "att-3",
    teamId: "team-garuda-fc",
    title: "Possession & Rondo Session",
    type: "Training",
    date: "2026-12-16",
    time: "16:00",
    venue: "Lap. Sabuga Turf",
    marks: {
      "mp-1": "Present",
      "mp-2": "Present",
      "mp-3": "Late",
      "mp-4": "Present",
      "mp-5": "Excused",
      "mp-6": "Present",
      "mp-7": "Absent",
      "mp-8": "Present",
      "mp-9": "Present",
      "mp-10": "Absent",
      "mp-11": "Present",
      "mp-12": "Late",
      "mp-13": "Present",
      "mp-14": "Present",
    },
  },
  {
    id: "att-4",
    teamId: "team-garuda-fc",
    title: "Defensive Compactness",
    type: "Training",
    date: "2026-12-14",
    time: "16:00",
    venue: "Sobha Realty Training Centre",
    marks: {
      "mp-1": "Present",
      "mp-2": "Late",
      "mp-3": "Present",
      "mp-4": "Present",
      "mp-5": "Present",
      "mp-6": "Present",
      "mp-7": "Present",
      "mp-8": "Present",
      "mp-9": "Excused",
      "mp-10": "Present",
      "mp-11": "Present",
      "mp-12": "Present",
      "mp-13": "Present",
      "mp-14": "Present",
    },
  },
  {
    id: "att-5",
    teamId: "team-senayan-7",
    title: "Evening 7v7 Scrimmage",
    type: "Training",
    date: "2026-12-17",
    time: "20:00",
    venue: "Pancoran Field B",
    marks: {
      "su-1": "Present",
      "su-2": "Present",
      "su-3": "Present",
      "su-4": "Present",
      "su-5": "Late",
      "su-6": "Present",
      "su-7": "Excused",
    },
  },
  {
    id: "att-6",
    teamId: "team-pelita-futsal",
    title: "Futsal Rotation Drills",
    type: "Training",
    date: "2026-12-18",
    time: "19:30",
    venue: "GOR Kertajaya",
    marks: {
      "pf-1": "Present",
      "pf-2": "Present",
      "pf-3": "Present",
      "pf-4": "Late",
      "pf-5": "Present",
      "pf-6": "Present",
    },
  },
];

export interface PlayerAttributes {
  technical: { label: string; value: number }[];
  tactical: { label: string; value: number }[];
  physical: { label: string; value: number }[];
  mental: { label: string; value: number }[];
}

/** Deterministic Football Manager-style attributes seeded from player id and rating. */
export function buildPlayerAttributes(
  seed: string,
  rating: number,
  position: string
): PlayerAttributes {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  const base = Math.round(rating * 1.85);
  const bump = (offset: number, bonus = 0) => {
    const variance = ((hash + offset * 37) % 5) - 2;
    return Math.max(7, Math.min(19, base + variance + bonus));
  };
  const isGK = position === "GK";
  const isFWD = ["ST", "FW", "PIVO", "LW", "RW"].includes(position);
  const isDEF = ["CB", "LB", "RB", "DF", "LD", "RD", "FIXO"].includes(position);

  return {
    technical: [
      { label: isGK ? "Reflexes" : "First Touch", value: bump(1, isFWD ? 1 : 0) },
      { label: isGK ? "Handling" : "Passing", value: bump(2, isDEF ? 0 : 1) },
      { label: isGK ? "Distribution" : "Dribbling", value: bump(3, isFWD ? 2 : 0) },
      { label: isGK ? "Aerial Reach" : "Finishing", value: bump(4, isFWD ? 2 : isDEF ? -2 : 0) },
      { label: "Tackling", value: bump(5, isDEF ? 2 : isFWD ? -2 : 0) },
    ],
    tactical: [
      { label: "Positioning", value: bump(6, isDEF || isGK ? 1 : 0) },
      { label: "Decision Making", value: bump(7) },
      { label: "Off the Ball", value: bump(8, isFWD ? 1 : 0) },
      { label: "Pressing", value: bump(9) },
    ],
    physical: [
      { label: "Pace", value: bump(10, isFWD ? 1 : 0) },
      { label: "Stamina", value: bump(11, 1) },
      { label: "Strength", value: bump(12, isDEF ? 1 : 0) },
      { label: "Agility", value: bump(13) },
    ],
    mental: [
      { label: "Work Rate", value: bump(14, 1) },
      { label: "Composure", value: bump(15) },
      { label: "Teamwork", value: bump(16, 1) },
      { label: "Concentration", value: bump(17) },
    ],
  };
}

export function buildEvaluationHistory(seed: string, currentRating: number) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 17 + seed.charCodeAt(i)) % 100;
  }
  const labels = ["M9", "M10", "M11", "M12", "M13", "M14"];
  return labels.map((label, idx) => {
    if (idx === labels.length - 1) return { match: label, rating: currentRating };
    const delta = (((hash + idx * 13) % 7) - 3) * 0.15;
    const val = Number(Math.max(6.0, Math.min(9.2, currentRating + delta)).toFixed(1));
    return { match: label, rating: val };
  });
}
