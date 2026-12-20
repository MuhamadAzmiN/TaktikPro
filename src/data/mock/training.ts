export type DrillCategory = "Tactical" | "Technical" | "Physical" | "Goalkeeper";
export type DrillDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface TrainingProgram {
  id: string;
  title: string;
  category: DrillCategory;
  weeks: number;
  sessionsPerWeek: number;
  objective: string;
  level: string;
}

export interface DrillItem {
  id: string;
  title: string;
  category: DrillCategory;
  difficulty: DrillDifficulty;
  durationMin: number;
  minPlayers: number;
  maxPlayers: number;
  description: string;
  favorite?: boolean;
}

export const INITIAL_PROGRAMS: TrainingProgram[] = [
  {
    id: "prog-1",
    title: "4-3-3 High-Press Identity",
    category: "Tactical",
    weeks: 6,
    sessionsPerWeek: 3,
    objective: "Coordinated front-three pressing triggers, midfield compactness, and immediate counter-press.",
    level: "Senior / Amateur",
  },
  {
    id: "prog-2",
    title: "First Touch & Progressive Passing",
    category: "Technical",
    weeks: 4,
    sessionsPerWeek: 2,
    objective: "Improve receiving on the half-turn, breaking first line of pressure, and tempo control.",
    level: "All levels",
  },
  {
    id: "prog-3",
    title: "Match-Fit Conditioning Block",
    category: "Physical",
    weeks: 4,
    sessionsPerWeek: 2,
    objective: "Build repeated sprint ability and 90-minute recovery capacity without excessive overload.",
    level: "Intermediate",
  },
  {
    id: "prog-4",
    title: "Modern Sweeper-Keeper Unit",
    category: "Goalkeeper",
    weeks: 5,
    sessionsPerWeek: 2,
    objective: "Footwork under press, clipped distribution to full-backs, and close-range reaction saves.",
    level: "Intermediate",
  },
];

export const INITIAL_DRILLS: DrillItem[] = [
  {
    id: "dr-1",
    title: "Directional 6v2 Rondo",
    category: "Technical",
    difficulty: "Beginner",
    durationMin: 15,
    minPlayers: 8,
    maxPlayers: 12,
    description: "Two defenders press inside a 10x10m square. Bonus point for splitting defenders with a ground pass.",
    favorite: true,
  },
  {
    id: "dr-2",
    title: "Half-Pitch 8v8 Pressing Trap",
    category: "Tactical",
    difficulty: "Advanced",
    durationMin: 25,
    minPlayers: 14,
    maxPlayers: 20,
    description: "Out-of-possession team triggers press when ball enters wide corridor. 6 seconds to win possession.",
    favorite: true,
  },
  {
    id: "dr-3",
    title: "Cut-Back Finishing Wave",
    category: "Technical",
    difficulty: "Intermediate",
    durationMin: 20,
    minPlayers: 10,
    maxPlayers: 16,
    description: "Winger overlaps and delivers low cut-back for arriving striker and late midfield runner.",
  },
  {
    id: "dr-4",
    title: "Repeated Sprint Shuttle (30m)",
    category: "Physical",
    difficulty: "Intermediate",
    durationMin: 15,
    minPlayers: 6,
    maxPlayers: 24,
    description: "3 sets of 6 maximal 30-meter shuttles with 1:3 work-to-rest ratio.",
  },
  {
    id: "dr-5",
    title: "GK Angle Closure & Recovery",
    category: "Goalkeeper",
    difficulty: "Intermediate",
    durationMin: 20,
    minPlayers: 3,
    maxPlayers: 6,
    description: "Rapid set-position adjustment followed by low deflection save and quick bounce pass out.",
  },
  {
    id: "dr-6",
    title: "Conditioned 9v9 Transition Game",
    category: "Tactical",
    difficulty: "Advanced",
    durationMin: 30,
    minPlayers: 16,
    maxPlayers: 20,
    description: "Goals scored within 8 seconds of turnover count double to reinforce fast attacking transitions.",
  },
];
