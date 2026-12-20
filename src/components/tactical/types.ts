import type { SportFormatId } from "@/types";
import { MONO_PLAYERS } from "@/data/mock/monochrome-dashboard";

export type TacticalTool = "select" | "pass" | "run" | "draw";
export type PitchStyle = "slate" | "grass";

export interface BoardToken {
  id: string;
  team: "home" | "away" | "ball";
  number: number;
  label: string;
  position: string;
  x: number; // 0..1000 logical width
  y: number; // 0..640 logical height
}

export interface BoardAnnotation {
  id: string;
  kind: "pass" | "run" | "draw";
  points: number[]; // flat [x1, y1, x2, y2, ...]
  color: string;
}

export interface TacticalSnapshot {
  tokens: BoardToken[];
  annotations: BoardAnnotation[];
}

export interface SavedTacticalProject {
  id: string;
  name: string;
  formatId: SportFormatId;
  formation: string;
  pitchStyle: PitchStyle;
  showAway: boolean;
  updatedAt: string;
  notes?: string;
  snapshot: TacticalSnapshot;
}

export const BOARD_W = 1000;
export const BOARD_H = 620;

export interface FormationDef {
  id: string;
  name: string;
  home: { pos: string; x: number; y: number }[];
  away: { pos: string; x: number; y: number }[];
}

export const FORMATIONS_BY_FORMAT: Record<
  Exclude<SportFormatId, "custom">,
  FormationDef[]
> = {
  "football-11": [
    {
      id: "4-3-3",
      name: "4-3-3 Holding",
      home: [
        { pos: "GK", x: 75, y: 310 },
        { pos: "LB", x: 210, y: 115 },
        { pos: "CB", x: 185, y: 245 },
        { pos: "CB", x: 185, y: 375 },
        { pos: "RB", x: 210, y: 505 },
        { pos: "DM", x: 315, y: 310 },
        { pos: "CM", x: 405, y: 195 },
        { pos: "CM", x: 405, y: 425 },
        { pos: "LW", x: 585, y: 120 },
        { pos: "ST", x: 645, y: 310 },
        { pos: "RW", x: 585, y: 500 },
      ],
      away: [
        { pos: "GK", x: 925, y: 310 },
        { pos: "RB", x: 790, y: 115 },
        { pos: "CB", x: 815, y: 245 },
        { pos: "CB", x: 815, y: 375 },
        { pos: "LB", x: 790, y: 505 },
        { pos: "CM", x: 690, y: 215 },
        { pos: "CM", x: 690, y: 405 },
        { pos: "RW", x: 550, y: 145 },
        { pos: "AM", x: 560, y: 310 },
        { pos: "LW", x: 550, y: 475 },
        { pos: "ST", x: 430, y: 310 },
      ],
    },
    {
      id: "4-2-3-1",
      name: "4-2-3-1",
      home: [
        { pos: "GK", x: 75, y: 310 },
        { pos: "LB", x: 210, y: 110 },
        { pos: "CB", x: 185, y: 245 },
        { pos: "CB", x: 185, y: 375 },
        { pos: "RB", x: 210, y: 510 },
        { pos: "DM", x: 335, y: 240 },
        { pos: "DM", x: 335, y: 380 },
        { pos: "LW", x: 515, y: 125 },
        { pos: "AM", x: 495, y: 310 },
        { pos: "RW", x: 515, y: 495 },
        { pos: "ST", x: 660, y: 310 },
      ],
      away: [
        { pos: "GK", x: 925, y: 310 },
        { pos: "RB", x: 790, y: 115 },
        { pos: "CB", x: 815, y: 245 },
        { pos: "CB", x: 815, y: 375 },
        { pos: "LB", x: 790, y: 505 },
        { pos: "DM", x: 675, y: 235 },
        { pos: "DM", x: 675, y: 385 },
        { pos: "RM", x: 575, y: 135 },
        { pos: "AM", x: 575, y: 310 },
        { pos: "LM", x: 575, y: 485 },
        { pos: "ST", x: 445, y: 310 },
      ],
    },
    {
      id: "4-4-2",
      name: "4-4-2 Flat",
      home: [
        { pos: "GK", x: 75, y: 310 },
        { pos: "LB", x: 210, y: 115 },
        { pos: "CB", x: 185, y: 245 },
        { pos: "CB", x: 185, y: 375 },
        { pos: "RB", x: 210, y: 505 },
        { pos: "LM", x: 415, y: 115 },
        { pos: "CM", x: 390, y: 245 },
        { pos: "CM", x: 390, y: 375 },
        { pos: "RM", x: 415, y: 505 },
        { pos: "ST", x: 625, y: 240 },
        { pos: "ST", x: 625, y: 380 },
      ],
      away: [
        { pos: "GK", x: 925, y: 310 },
        { pos: "RB", x: 790, y: 115 },
        { pos: "CB", x: 815, y: 245 },
        { pos: "CB", x: 815, y: 375 },
        { pos: "LB", x: 790, y: 505 },
        { pos: "RM", x: 590, y: 115 },
        { pos: "CM", x: 615, y: 245 },
        { pos: "CM", x: 615, y: 375 },
        { pos: "LM", x: 590, y: 505 },
        { pos: "ST", x: 440, y: 245 },
        { pos: "ST", x: 440, y: 375 },
      ],
    },
  ],
  "mini-7": [
    {
      id: "2-3-1",
      name: "2-3-1 Balanced",
      home: [
        { pos: "GK", x: 85, y: 310 },
        { pos: "LD", x: 255, y: 210 },
        { pos: "RD", x: 255, y: 410 },
        { pos: "LW", x: 445, y: 130 },
        { pos: "CM", x: 415, y: 310 },
        { pos: "RW", x: 445, y: 490 },
        { pos: "FW", x: 645, y: 310 },
      ],
      away: [
        { pos: "GK", x: 915, y: 310 },
        { pos: "RD", x: 745, y: 210 },
        { pos: "LD", x: 745, y: 410 },
        { pos: "RW", x: 575, y: 130 },
        { pos: "CM", x: 600, y: 310 },
        { pos: "LW", x: 575, y: 490 },
        { pos: "FW", x: 410, y: 310 },
      ],
    },
    {
      id: "3-2-1",
      name: "3-2-1 Compact",
      home: [
        { pos: "GK", x: 85, y: 310 },
        { pos: "LD", x: 250, y: 150 },
        { pos: "CB", x: 225, y: 310 },
        { pos: "RD", x: 250, y: 470 },
        { pos: "CM", x: 455, y: 225 },
        { pos: "CM", x: 455, y: 395 },
        { pos: "FW", x: 655, y: 310 },
      ],
      away: [
        { pos: "GK", x: 915, y: 310 },
        { pos: "RD", x: 750, y: 150 },
        { pos: "CB", x: 775, y: 310 },
        { pos: "LD", x: 750, y: 470 },
        { pos: "CM", x: 575, y: 225 },
        { pos: "CM", x: 575, y: 395 },
        { pos: "FW", x: 400, y: 310 },
      ],
    },
  ],
  "mini-8": [
    {
      id: "3-3-1",
      name: "3-3-1 Control",
      home: [
        { pos: "GK", x: 85, y: 310 },
        { pos: "LB", x: 245, y: 140 },
        { pos: "CB", x: 220, y: 310 },
        { pos: "RB", x: 245, y: 480 },
        { pos: "LM", x: 445, y: 140 },
        { pos: "CM", x: 425, y: 310 },
        { pos: "RM", x: 445, y: 480 },
        { pos: "ST", x: 650, y: 310 },
      ],
      away: [
        { pos: "GK", x: 915, y: 310 },
        { pos: "RB", x: 755, y: 140 },
        { pos: "CB", x: 780, y: 310 },
        { pos: "LB", x: 755, y: 480 },
        { pos: "RM", x: 575, y: 140 },
        { pos: "CM", x: 595, y: 310 },
        { pos: "LM", x: 575, y: 480 },
        { pos: "ST", x: 395, y: 310 },
      ],
    },
  ],
  "futsal-5": [
    {
      id: "1-2-1",
      name: "1-2-1 Diamond",
      home: [
        { pos: "GK", x: 95, y: 310 },
        { pos: "FIXO", x: 260, y: 310 },
        { pos: "ALA L", x: 440, y: 145 },
        { pos: "ALA R", x: 440, y: 475 },
        { pos: "PIVO", x: 645, y: 310 },
      ],
      away: [
        { pos: "GK", x: 905, y: 310 },
        { pos: "FIXO", x: 740, y: 310 },
        { pos: "ALA R", x: 585, y: 145 },
        { pos: "ALA L", x: 585, y: 475 },
        { pos: "PIVO", x: 395, y: 310 },
      ],
    },
    {
      id: "2-2",
      name: "2-2 Box",
      home: [
        { pos: "GK", x: 95, y: 310 },
        { pos: "FIXO", x: 280, y: 215 },
        { pos: "FIXO", x: 280, y: 405 },
        { pos: "ALA", x: 560, y: 205 },
        { pos: "PIVO", x: 560, y: 415 },
      ],
      away: [
        { pos: "GK", x: 905, y: 310 },
        { pos: "FIXO", x: 720, y: 215 },
        { pos: "FIXO", x: 720, y: 405 },
        { pos: "ALA", x: 460, y: 205 },
        { pos: "PIVO", x: 460, y: 415 },
      ],
    },
  ],
  "basketball-5": [
    {
      id: "5-out",
      name: "5-Out Motion",
      home: [
        { pos: "PG", x: 560, y: 310 },
        { pos: "SG", x: 675, y: 120 },
        { pos: "SF", x: 675, y: 500 },
        { pos: "PF", x: 875, y: 86 },
        { pos: "C", x: 875, y: 534 },
      ],
      away: [
        { pos: "PG", x: 635, y: 310 },
        { pos: "SG", x: 735, y: 165 },
        { pos: "SF", x: 735, y: 455 },
        { pos: "PF", x: 860, y: 215 },
        { pos: "C", x: 860, y: 405 },
      ],
    },
    {
      id: "horns",
      name: "Horns Set",
      home: [
        { pos: "PG", x: 555, y: 310 },
        { pos: "PF", x: 745, y: 215 },
        { pos: "C", x: 745, y: 405 },
        { pos: "SG", x: 880, y: 92 },
        { pos: "SF", x: 880, y: 528 },
      ],
      away: [
        { pos: "PG", x: 645, y: 310 },
        { pos: "PF", x: 790, y: 225 },
        { pos: "C", x: 790, y: 395 },
        { pos: "SG", x: 875, y: 155 },
        { pos: "SF", x: 875, y: 465 },
      ],
    },
    {
      id: "2-3-zone",
      name: "2-3 Zone Defense",
      home: [
        { pos: "PG", x: 300, y: 230 },
        { pos: "SG", x: 300, y: 390 },
        { pos: "SF", x: 165, y: 130 },
        { pos: "C", x: 120, y: 310 },
        { pos: "PF", x: 165, y: 490 },
      ],
      away: [
        { pos: "PG", x: 435, y: 310 },
        { pos: "SG", x: 325, y: 125 },
        { pos: "SF", x: 325, y: 495 },
        { pos: "PF", x: 145, y: 85 },
        { pos: "C", x: 205, y: 310 },
      ],
    },
  ],
};

const BASKETBALL_ROSTER_PRESET = [
  { number: 30, label: "S. Curry" },
  { number: 2, label: "B. Podziemski" },
  { number: 10, label: "J. Butler" },
  { number: 23, label: "D. Green" },
  { number: 32, label: "T. Jackson-Davis" },
];

/** Preferred squad positions for each formation slot, best fit first. */
const SLOT_FIT: Record<string, string[]> = {
  GK: ["GK"],
  CB: ["CB"],
  LB: ["LB", "RB", "CB"],
  RB: ["RB", "LB", "CB"],
  LD: ["LB", "CB"],
  RD: ["RB", "CB"],
  FIXO: ["CB", "DM"],
  DM: ["DM", "CM"],
  CM: ["CM", "DM", "AM"],
  AM: ["AM", "CM"],
  LM: ["LW", "AM", "CM"],
  RM: ["RW", "AM", "CM"],
  ALA: ["LW", "RW", "AM"],
  "ALA L": ["LW", "AM"],
  "ALA R": ["RW", "AM"],
  LW: ["LW", "RW", "FW"],
  RW: ["RW", "LW", "FW"],
  ST: ["ST", "FW"],
  FW: ["FW", "ST"],
  PIVO: ["ST", "FW"],
};

/**
 * Picks a squad player for every slot by position, so a keeper never lands at
 * full-back. Fills best fits first across all slots, then any outfield player.
 */
function assignPlayersToSlots(slots: string[]): (MonoPlayerRef | undefined)[] {
  const used = new Set<string>();
  const result: (MonoPlayerRef | undefined)[] = slots.map(() => undefined);
  const maxRank = Math.max(...slots.map((s) => SLOT_FIT[s]?.length ?? 0));
  for (let rank = 0; rank < maxRank; rank++) {
    slots.forEach((slot, i) => {
      if (result[i]) return;
      const want = SLOT_FIT[slot]?.[rank];
      if (!want) return;
      const p = MONO_PLAYERS.find((pl) => pl.position === want && !used.has(pl.id));
      if (p) {
        used.add(p.id);
        result[i] = p;
      }
    });
  }
  slots.forEach((slot, i) => {
    if (result[i]) return;
    const p = MONO_PLAYERS.find(
      (pl) => !used.has(pl.id) && (slot === "GK") === (pl.position === "GK")
    );
    if (p) {
      used.add(p.id);
      result[i] = p;
    }
  });
  return result;
}

type MonoPlayerRef = (typeof MONO_PLAYERS)[number];

export function buildTokensForFormation(
  formatId: Exclude<SportFormatId, "custom">,
  formationId: string
): BoardToken[] {
  const list = FORMATIONS_BY_FORMAT[formatId];
  const def = list.find((f) => f.id === formationId) ?? list[0];
  const isBasketball = formatId === "basketball-5";

  const assigned = isBasketball ? [] : assignPlayersToSlots(def.home.map((s) => s.pos));
  const homeTokens: BoardToken[] = def.home.map((slot, idx) => {
    if (isBasketball) {
      const bp = BASKETBALL_ROSTER_PRESET[idx];
      return {
        id: `h-${idx}`,
        team: "home",
        number: bp?.number ?? idx + 1,
        label: bp?.label ?? `Player ${idx + 1}`,
        position: slot.pos,
        x: slot.x,
        y: slot.y,
      };
    }
    const p = assigned[idx];
    return {
      id: `h-${idx}`,
      team: "home",
      number: p?.number ?? idx + 1,
      label: p?.shortName ?? `Player ${idx + 1}`,
      position: slot.pos,
      x: slot.x,
      y: slot.y,
    };
  });

  const awayTokens: BoardToken[] = def.away.map((slot, idx) => ({
    id: `a-${idx}`,
    team: "away",
    number: idx + 1,
    label: `Opp ${idx + 1}`,
    position: slot.pos,
    x: slot.x,
    y: slot.y,
  }));

  const ball: BoardToken = {
    id: "ball",
    team: "ball",
    number: 0,
    label: "Ball",
    position: "BALL",
    x: 500,
    y: 310,
  };

  return [...homeTokens, ...awayTokens, ball];
}

export const INITIAL_SAVED_PROJECTS: SavedTacticalProject[] = [
  {
    id: "tp-1",
    name: "4-3-3 Press Trap vs Real Madrid",
    formatId: "football-11",
    formation: "4-3-3",
    pitchStyle: "slate",
    showAway: true,
    updatedAt: "Today, 09:40",
    notes: "Trigger press on pass to opposing left-back; DM covers central seam.",
    snapshot: {
      tokens: buildTokensForFormation("football-11", "4-3-3"),
      annotations: [
        { id: "an-1", kind: "pass", points: [315, 310, 405, 195], color: "#FFFFFF" },
        { id: "an-2", kind: "run", points: [585, 120, 725, 175], color: "#E5E5E5" },
      ],
    },
  },
  {
    id: "tp-2",
    name: "Futsal 1-2-1 Kick-In Screen",
    formatId: "futsal-5",
    formation: "1-2-1",
    pitchStyle: "slate",
    showAway: true,
    updatedAt: "Yesterday",
    notes: "Quick diagonal pass to Pivo after Ala clears the strong-side lane.",
    snapshot: {
      tokens: buildTokensForFormation("futsal-5", "1-2-1"),
      annotations: [
        { id: "an-3", kind: "pass", points: [260, 310, 440, 145], color: "#FFFFFF" },
        { id: "an-4", kind: "pass", points: [440, 145, 645, 310], color: "#FFFFFF" },
      ],
    },
  },
  {
    id: "tp-3",
    name: "5-Out High Ball Screen",
    formatId: "basketball-5",
    formation: "5-out",
    pitchStyle: "slate",
    showAway: true,
    updatedAt: "2 days ago",
    notes: "PG attacks right elbow off screen; corners hold spacing for kick-out 3.",
    snapshot: {
      tokens: buildTokensForFormation("basketball-5", "5-out"),
      annotations: [
        { id: "an-5", kind: "pass", points: [560, 310, 675, 120], color: "#FFFFFF" },
        { id: "an-6", kind: "run", points: [560, 310, 790, 270], color: "#D4D4D4" },
      ],
    },
  },
];
