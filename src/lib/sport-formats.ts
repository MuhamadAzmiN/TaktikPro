import type { SportFormatConfig, SportFormatId } from "@/types";

export const SPORT_FORMATS: Record<SportFormatId, SportFormatConfig> = {
  "football-11": {
    id: "football-11",
    name: "Football 11v11",
    shortName: "11v11",
    playersOnField: 11,
    maxSubstitutes: 9,
    surface: "grass",
    pitchLabel: "Full-size grass pitch",
    dimensionsLabel: "105 × 68 m",
    defaultFormation: "4-3-3",
    positions: ["GK", "CB", "LB", "RB", "CDM", "CM", "CAM", "LW", "RW", "ST"],
    description:
      "Complete squad depth, set-piece assignments, and matchday XI management for full-sided football.",
    formations: [
      {
        id: "4-3-3",
        name: "4-3-3 Holding",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 90 },
          { code: "LB", label: "Left Back", x: 16, y: 72 },
          { code: "CB", label: "Center Back", x: 38, y: 76 },
          { code: "CB", label: "Center Back", x: 62, y: 76 },
          { code: "RB", label: "Right Back", x: 84, y: 72 },
          { code: "CDM", label: "Defensive Mid", x: 50, y: 56 },
          { code: "CM", label: "Left Mid", x: 31, y: 44 },
          { code: "CM", label: "Right Mid", x: 69, y: 44 },
          { code: "LW", label: "Left Wing", x: 18, y: 24 },
          { code: "ST", label: "Striker", x: 50, y: 17 },
          { code: "RW", label: "Right Wing", x: 82, y: 24 },
        ],
      },
      {
        id: "4-2-3-1",
        name: "4-2-3-1",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 90 },
          { code: "LB", label: "Left Back", x: 16, y: 73 },
          { code: "CB", label: "Center Back", x: 38, y: 76 },
          { code: "CB", label: "Center Back", x: 62, y: 76 },
          { code: "RB", label: "Right Back", x: 84, y: 73 },
          { code: "CDM", label: "Left Pivot", x: 37, y: 56 },
          { code: "CDM", label: "Right Pivot", x: 63, y: 56 },
          { code: "LW", label: "Left AM", x: 20, y: 34 },
          { code: "CAM", label: "Number 10", x: 50, y: 36 },
          { code: "RW", label: "Right AM", x: 80, y: 34 },
          { code: "ST", label: "Striker", x: 50, y: 17 },
        ],
      },
    ],
  },
  "mini-7": {
    id: "mini-7",
    name: "Mini Soccer 7v7",
    shortName: "7v7",
    playersOnField: 7,
    maxSubstitutes: 7,
    surface: "turf",
    pitchLabel: "Synthetic turf field",
    dimensionsLabel: "50 × 30 m",
    defaultFormation: "2-3-1",
    positions: ["GK", "DF", "LD", "RD", "CM", "LW", "RW", "FW"],
    description:
      "Fast transitions, compact defensive shapes, and rolling substitution rotation for 7-a-side leagues.",
    formations: [
      {
        id: "2-3-1",
        name: "2-3-1 Balanced",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 89 },
          { code: "LD", label: "Left Defender", x: 32, y: 70 },
          { code: "RD", label: "Right Defender", x: 68, y: 70 },
          { code: "LW", label: "Left Wide", x: 20, y: 46 },
          { code: "CM", label: "Center Mid", x: 50, y: 49 },
          { code: "RW", label: "Right Wide", x: 80, y: 46 },
          { code: "FW", label: "Forward", x: 50, y: 20 },
        ],
      },
      {
        id: "3-2-1",
        name: "3-2-1 Solid",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 89 },
          { code: "LD", label: "Left Back", x: 24, y: 70 },
          { code: "DF", label: "Center Back", x: 50, y: 73 },
          { code: "RD", label: "Right Back", x: 76, y: 70 },
          { code: "CM", label: "Left Mid", x: 35, y: 45 },
          { code: "CM", label: "Right Mid", x: 65, y: 45 },
          { code: "FW", label: "Forward", x: 50, y: 20 },
        ],
      },
    ],
  },
  "mini-8": {
    id: "mini-8",
    name: "Mini Soccer 8v8",
    shortName: "8v8",
    playersOnField: 8,
    maxSubstitutes: 8,
    surface: "turf",
    pitchLabel: "Large mini soccer turf",
    dimensionsLabel: "60 × 40 m",
    defaultFormation: "3-3-1",
    positions: ["GK", "CB", "LB", "RB", "CM", "LM", "RM", "ST"],
    description:
      "Ideal bridge format for youth academies (SSB), corporate leagues, and community tournaments.",
    formations: [
      {
        id: "3-3-1",
        name: "3-3-1 Control",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 89 },
          { code: "LB", label: "Left Back", x: 22, y: 70 },
          { code: "CB", label: "Center Back", x: 50, y: 73 },
          { code: "RB", label: "Right Back", x: 78, y: 70 },
          { code: "LM", label: "Left Mid", x: 22, y: 46 },
          { code: "CM", label: "Center Mid", x: 50, y: 48 },
          { code: "RM", label: "Right Mid", x: 78, y: 46 },
          { code: "ST", label: "Striker", x: 50, y: 20 },
        ],
      },
    ],
  },
  "futsal-5": {
    id: "futsal-5",
    name: "Futsal 5v5",
    shortName: "Futsal 5v5",
    playersOnField: 5,
    maxSubstitutes: 9,
    surface: "court",
    pitchLabel: "Indoor futsal court",
    dimensionsLabel: "40 × 20 m",
    defaultFormation: "1-2-1",
    positions: ["GK", "FIXO", "ALA L", "ALA R", "PIVO"],
    description:
      "Dedicated Fixo, Ala, and Pivo roles with tight court geometry, pressing triggers, and set plays.",
    formations: [
      {
        id: "1-2-1",
        name: "1-2-1 Diamond",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 88 },
          { code: "FIXO", label: "Fixo", x: 50, y: 68 },
          { code: "ALA L", label: "Left Ala", x: 20, y: 46 },
          { code: "ALA R", label: "Right Ala", x: 80, y: 46 },
          { code: "PIVO", label: "Pivo", x: 50, y: 21 },
        ],
      },
      {
        id: "2-2",
        name: "2-2 Box",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 88 },
          { code: "FIXO", label: "Left Base", x: 32, y: 64 },
          { code: "FIXO", label: "Right Base", x: 68, y: 64 },
          { code: "ALA L", label: "Left Forward", x: 30, y: 28 },
          { code: "PIVO", label: "Right Forward", x: 70, y: 28 },
        ],
      },
    ],
  },
  "basketball-5": {
    id: "basketball-5",
    name: "Basketball 5v5",
    shortName: "Basket 5v5",
    playersOnField: 5,
    maxSubstitutes: 7,
    surface: "court",
    pitchLabel: "FIBA hardwood court",
    dimensionsLabel: "28 × 15 m",
    defaultFormation: "5-out",
    positions: ["PG", "SG", "SF", "PF", "C"],
    description:
      "Full-court sets, spacing diagrams, zone defenses, and rotation planning for 5-on-5 basketball teams.",
    formations: [
      {
        id: "5-out",
        name: "5-Out Motion",
        slots: [
          { code: "PG", label: "Point Guard", x: 50, y: 40 },
          { code: "SG", label: "Shooting Guard", x: 20, y: 31 },
          { code: "SF", label: "Small Forward", x: 80, y: 31 },
          { code: "PF", label: "Power Forward", x: 14, y: 14 },
          { code: "C", label: "Center", x: 86, y: 14 },
        ],
      },
      {
        id: "horns",
        name: "Horns Set",
        slots: [
          { code: "PG", label: "Point Guard", x: 50, y: 42 },
          { code: "PF", label: "Power Forward", x: 32, y: 27 },
          { code: "C", label: "Center", x: 68, y: 27 },
          { code: "SG", label: "Shooting Guard", x: 14, y: 13 },
          { code: "SF", label: "Small Forward", x: 86, y: 13 },
        ],
      },
      {
        id: "2-3-zone",
        name: "2-3 Zone Defense",
        slots: [
          { code: "PG", label: "Top Left Guard", x: 36, y: 69 },
          { code: "SG", label: "Top Right Guard", x: 64, y: 69 },
          { code: "SF", label: "Left Wing", x: 20, y: 84 },
          { code: "C", label: "Rim Protector", x: 50, y: 87 },
          { code: "PF", label: "Right Wing", x: 80, y: 84 },
        ],
      },
    ],
  },
  custom: {
    id: "custom",
    name: "Custom Format",
    shortName: "Custom",
    playersOnField: 6,
    maxSubstitutes: 6,
    surface: "turf",
    pitchLabel: "Configurable pitch",
    dimensionsLabel: "Custom size",
    defaultFormation: "2-2-1",
    positions: ["GK", "DF", "MF", "FW"],
    description:
      "Tailor player counts, position codes, and match rules for tarkam cups, 6v6, or school festivals.",
    formations: [
      {
        id: "2-2-1",
        name: "2-2-1 Flexible",
        slots: [
          { code: "GK", label: "Goalkeeper", x: 50, y: 89 },
          { code: "DF", label: "Left Def", x: 32, y: 68 },
          { code: "DF", label: "Right Def", x: 68, y: 68 },
          { code: "MF", label: "Left Mid", x: 32, y: 43 },
          { code: "MF", label: "Right Mid", x: 68, y: 43 },
          { code: "FW", label: "Forward", x: 50, y: 20 },
        ],
      },
    ],
  },
};

export const PRIMARY_SPORT_FORMATS: SportFormatConfig[] = [
  SPORT_FORMATS["football-11"],
  SPORT_FORMATS["mini-7"],
  SPORT_FORMATS["mini-8"],
  SPORT_FORMATS["futsal-5"],
  SPORT_FORMATS["basketball-5"],
];

export const ALL_SPORT_FORMATS: SportFormatConfig[] = [
  ...PRIMARY_SPORT_FORMATS,
  SPORT_FORMATS["custom"],
];
