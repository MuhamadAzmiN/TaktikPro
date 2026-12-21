export type TacticCategory = "menyerang" | "bertahan" | "transisi" | "bola-mati";
export type TacticDifficulty = "Pemula" | "Menengah" | "Mahir";
export type TacticActionType =
  | "passing"
  | "dribbling"
  | "movement"
  | "shooting"
  | "positioning"
  | "pressing"
  | "defending";

export type TacticArrowKind = "pass" | "run" | "dribble" | "shoot";
export type EditorTool =
  | "select"
  | "pass"
  | "run"
  | "dribble"
  | "zone"
  | "defenseLine"
  | "note";

export type PitchTheme = "grass" | "slate";
export type PlayerDisplayMode = "marker" | "photo" | "learning";
export type PlaybackMode = "auto" | "step" | "loop";
export type PlaybackSpeed = 0.5 | 1 | 1.5;

export interface TacticPlayer {
  id: string;
  team: "home" | "away";
  number: number;
  position: string;
  label?: string;
  fullName?: string;
  photoUrl?: string;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface TacticArrow {
  id: string;
  kind: TacticArrowKind;
  from: Point2D;
  to: Point2D;
  label?: string;
}

export interface TacticZone {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: "blue" | "red" | "amber" | "white";
  label?: string;
}

export interface TacticDefenseLine {
  id: string;
  points: [Point2D, Point2D];
  team: "home" | "away";
  label?: string;
}

export interface TacticNoteMarker {
  id: string;
  x: number;
  y: number;
  text: string;
}

export interface TacticStep {
  id: string;
  title: string;
  explanation: string;
  kidInstruction: string;
  coachTip: string;
  actionType: TacticActionType;
  activePlayerIds: string[];
  playerPositions: Record<string, Point2D>;
  ballStart: Point2D;
  ballEnd: Point2D;
  ballOwnerStartId?: string;
  ballOwnerEndId?: string;
  ballAction: "pass" | "dribble" | "shoot" | "hold";
  arrows: TacticArrow[];
  zones?: TacticZone[];
  defenseLines?: TacticDefenseLine[];
  notes?: TacticNoteMarker[];
  durationMs: number;
}

export interface TacticTemplate {
  id: string;
  slug: string;
  name: string;
  category: TacticCategory;
  difficulty: TacticDifficulty;
  formation: string;
  durationMinutes: number;
  recommendedAge: string;
  shortDescription: string;
  objective: string;
  involvedPositions: string[];
  commonMistakes: string[];
  coachTips: string[];
  players: TacticPlayer[];
  steps: TacticStep[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CustomTacticSettings {
  name: string;
  category: TacticCategory;
  formation: string;
  difficulty: TacticDifficulty;
  description: string;
  trainingGoal: string;
  playerInstruction: string;
  recommendedAge: string;
}

export interface CustomTacticFrame {
  id: string;
  title: string;
  instruction: string;
  coachTip: string;
  durationMs: number;
  activePlayerIds: string[];
  playerPositions: Record<string, Point2D>;
  ball: Point2D;
  arrows: TacticArrow[];
  zones: TacticZone[];
  defenseLines: TacticDefenseLine[];
  notes: TacticNoteMarker[];
}

export interface SavedCustomTactic {
  id: string;
  status: "draft" | "saved";
  settings: CustomTacticSettings;
  players: TacticPlayer[];
  frames: CustomTacticFrame[];
  updatedAt: string;
  sourceTemplateId?: string;
}

export const PITCH_W = 1000;
export const PITCH_H = 620;
export const PITCH_PAD = 34;

export const CATEGORY_META: Record<
  TacticCategory,
  { id: TacticCategory; label: string; shortLabel: string; description: string }
> = {
  menyerang: {
    id: "menyerang",
    label: "Menyerang",
    shortLabel: "Menyerang",
    description: "Cara membangun serangan, membuka ruang, dan menciptakan peluang gol.",
  },
  bertahan: {
    id: "bertahan",
    label: "Bertahan",
    shortLabel: "Bertahan",
    description: "Struktur rapat, pressing, dan menjaga area berbahaya dari serangan lawan.",
  },
  transisi: {
    id: "transisi",
    label: "Transisi",
    shortLabel: "Transisi",
    description: "Reaksi cepat saat baru merebut bola atau baru kehilangan bola.",
  },
  "bola-mati": {
    id: "bola-mati",
    label: "Bola Mati",
    shortLabel: "Bola Mati",
    description: "Skema terencana dari tendangan sudut, tendangan bebas, penalti, dan lemparan ke dalam.",
  },
};

export const DIFFICULTY_OPTIONS: TacticDifficulty[] = ["Pemula", "Menengah", "Mahir"];

export const FORMATION_PRESETS: Record<
  string,
  {
    label: string;
    players: { id: string; team: "home" | "away"; number: number; position: string; x: number; y: number }[];
  }
> = {
  "4-3-3": {
    label: "4-3-3 (11v11)",
    players: [
      { id: "h-1", team: "home", number: 1, position: "GK", x: 80, y: 310 },
      { id: "h-2", team: "home", number: 2, position: "RB", x: 230, y: 500 },
      { id: "h-4", team: "home", number: 4, position: "CB", x: 195, y: 380 },
      { id: "h-5", team: "home", number: 5, position: "CB", x: 195, y: 240 },
      { id: "h-3", team: "home", number: 3, position: "LB", x: 230, y: 120 },
      { id: "h-6", team: "home", number: 6, position: "DM", x: 340, y: 310 },
      { id: "h-8", team: "home", number: 8, position: "CM", x: 435, y: 205 },
      { id: "h-10", team: "home", number: 10, position: "CM", x: 435, y: 415 },
      { id: "h-11", team: "home", number: 11, position: "LW", x: 615, y: 125 },
      { id: "h-7", team: "home", number: 7, position: "RW", x: 615, y: 495 },
      { id: "h-9", team: "home", number: 9, position: "ST", x: 675, y: 310 },
      { id: "a-1", team: "away", number: 1, position: "GK", x: 920, y: 310 },
      { id: "a-2", team: "away", number: 2, position: "RB", x: 780, y: 125 },
      { id: "a-4", team: "away", number: 4, position: "CB", x: 815, y: 250 },
      { id: "a-5", team: "away", number: 5, position: "CB", x: 815, y: 370 },
      { id: "a-3", team: "away", number: 3, position: "LB", x: 780, y: 495 },
      { id: "a-6", team: "away", number: 6, position: "CM", x: 660, y: 240 },
      { id: "a-8", team: "away", number: 8, position: "CM", x: 660, y: 380 },
      { id: "a-9", team: "away", number: 9, position: "ST", x: 515, y: 310 },
    ],
  },
  "4-4-2": {
    label: "4-4-2 (11v11)",
    players: [
      { id: "h-1", team: "home", number: 1, position: "GK", x: 80, y: 310 },
      { id: "h-2", team: "home", number: 2, position: "RB", x: 225, y: 495 },
      { id: "h-4", team: "home", number: 4, position: "CB", x: 195, y: 375 },
      { id: "h-5", team: "home", number: 5, position: "CB", x: 195, y: 245 },
      { id: "h-3", team: "home", number: 3, position: "LB", x: 225, y: 125 },
      { id: "h-7", team: "home", number: 7, position: "RM", x: 425, y: 495 },
      { id: "h-6", team: "home", number: 6, position: "CM", x: 400, y: 370 },
      { id: "h-8", team: "home", number: 8, position: "CM", x: 400, y: 250 },
      { id: "h-11", team: "home", number: 11, position: "LM", x: 425, y: 125 },
      { id: "h-9", team: "home", number: 9, position: "ST", x: 635, y: 245 },
      { id: "h-10", team: "home", number: 10, position: "ST", x: 635, y: 375 },
      { id: "a-1", team: "away", number: 1, position: "GK", x: 920, y: 310 },
      { id: "a-4", team: "away", number: 4, position: "CB", x: 805, y: 250 },
      { id: "a-5", team: "away", number: 5, position: "CB", x: 805, y: 370 },
      { id: "a-6", team: "away", number: 6, position: "CM", x: 660, y: 240 },
      { id: "a-8", team: "away", number: 8, position: "CM", x: 660, y: 380 },
      { id: "a-9", team: "away", number: 9, position: "ST", x: 525, y: 310 },
    ],
  },
  "4-2-3-1": {
    label: "4-2-3-1 (11v11)",
    players: [
      { id: "h-1", team: "home", number: 1, position: "GK", x: 80, y: 310 },
      { id: "h-2", team: "home", number: 2, position: "RB", x: 225, y: 500 },
      { id: "h-4", team: "home", number: 4, position: "CB", x: 195, y: 380 },
      { id: "h-5", team: "home", number: 5, position: "CB", x: 195, y: 240 },
      { id: "h-3", team: "home", number: 3, position: "LB", x: 225, y: 120 },
      { id: "h-6", team: "home", number: 6, position: "DM", x: 350, y: 250 },
      { id: "h-8", team: "home", number: 8, position: "DM", x: 350, y: 370 },
      { id: "h-11", team: "home", number: 11, position: "LW", x: 540, y: 130 },
      { id: "h-10", team: "home", number: 10, position: "AM", x: 515, y: 310 },
      { id: "h-7", team: "home", number: 7, position: "RW", x: 540, y: 490 },
      { id: "h-9", team: "home", number: 9, position: "ST", x: 685, y: 310 },
      { id: "a-1", team: "away", number: 1, position: "GK", x: 920, y: 310 },
      { id: "a-4", team: "away", number: 4, position: "CB", x: 810, y: 250 },
      { id: "a-5", team: "away", number: 5, position: "CB", x: 810, y: 370 },
      { id: "a-6", team: "away", number: 6, position: "DM", x: 650, y: 240 },
      { id: "a-8", team: "away", number: 8, position: "DM", x: 650, y: 380 },
    ],
  },
  "2-3-1": {
    label: "2-3-1 (7v7 SSB)",
    players: [
      { id: "h-1", team: "home", number: 1, position: "GK", x: 90, y: 310 },
      { id: "h-4", team: "home", number: 4, position: "CB", x: 255, y: 215 },
      { id: "h-5", team: "home", number: 5, position: "CB", x: 255, y: 405 },
      { id: "h-6", team: "home", number: 6, position: "CM", x: 430, y: 310 },
      { id: "h-11", team: "home", number: 11, position: "LW", x: 480, y: 135 },
      { id: "h-7", team: "home", number: 7, position: "RW", x: 480, y: 485 },
      { id: "h-9", team: "home", number: 9, position: "ST", x: 670, y: 310 },
      { id: "a-1", team: "away", number: 1, position: "GK", x: 910, y: 310 },
      { id: "a-4", team: "away", number: 4, position: "CB", x: 745, y: 220 },
      { id: "a-5", team: "away", number: 5, position: "CB", x: 745, y: 400 },
      { id: "a-6", team: "away", number: 6, position: "CM", x: 585, y: 310 },
      { id: "a-9", team: "away", number: 9, position: "ST", x: 430, y: 240 },
    ],
  },
  "1-2-1": {
    label: "1-2-1 (5v5 Futsal/SSB)",
    players: [
      { id: "h-1", team: "home", number: 1, position: "GK", x: 100, y: 310 },
      { id: "h-4", team: "home", number: 4, position: "DF", x: 270, y: 310 },
      { id: "h-11", team: "home", number: 11, position: "LW", x: 455, y: 165 },
      { id: "h-7", team: "home", number: 7, position: "RW", x: 455, y: 455 },
      { id: "h-9", team: "home", number: 9, position: "ST", x: 650, y: 310 },
      { id: "a-1", team: "away", number: 1, position: "GK", x: 900, y: 310 },
      { id: "a-4", team: "away", number: 4, position: "DF", x: 725, y: 310 },
      { id: "a-8", team: "away", number: 8, position: "CM", x: 550, y: 245 },
      { id: "a-9", team: "away", number: 9, position: "ST", x: 450, y: 375 },
    ],
  },
};

export function clampToPitch(pt: Point2D, margin = 20): Point2D {
  return {
    x: Math.max(PITCH_PAD + margin, Math.min(PITCH_W - PITCH_PAD - margin, pt.x)),
    y: Math.max(PITCH_PAD + margin, Math.min(PITCH_H - PITCH_PAD - margin, pt.y)),
  };
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Converts a TacticTemplate into a SavedCustomTactic draft for editing. */
export function templateToCustomDraft(template: TacticTemplate): SavedCustomTactic {
  return {
    id: `custom-${Date.now()}`,
    status: "draft",
    sourceTemplateId: template.id,
    updatedAt: new Date().toISOString(),
    settings: {
      name: `${template.name} (Salinan)`,
      category: template.category,
      formation: template.formation,
      difficulty: template.difficulty,
      description: template.shortDescription,
      trainingGoal: template.objective,
      playerInstruction: template.steps[0]?.kidInstruction ?? "",
      recommendedAge: template.recommendedAge,
    },
    players: template.players.map((p) => ({ ...p })),
    frames: template.steps.map((step) => ({
      id: `frame-${step.id}-${Math.random().toString(36).slice(2, 6)}`,
      title: step.title,
      instruction: step.kidInstruction,
      coachTip: step.coachTip,
      durationMs: step.durationMs,
      activePlayerIds: [...step.activePlayerIds],
      playerPositions: Object.fromEntries(
        Object.entries(step.playerPositions).map(([k, v]) => [k, { ...v }])
      ),
      ball: { ...step.ballEnd },
      arrows: step.arrows.map((a) => ({
        ...a,
        from: { ...a.from },
        to: { ...a.to },
      })),
      zones: (step.zones ?? []).map((z) => ({ ...z })),
      defenseLines: (step.defenseLines ?? []).map((dl) => ({
        ...dl,
        points: [{ ...dl.points[0] }, { ...dl.points[1] }],
      })),
      notes: (step.notes ?? []).map((n) => ({ ...n })),
    })),
  };
}

/** Converts a SavedCustomTactic into a TacticTemplate so the same interactive viewer/presenter plays it. */
export function customTacticToTemplate(custom: SavedCustomTactic): TacticTemplate {
  return {
    id: custom.id,
    slug: custom.id,
    name: custom.settings.name.trim() || "Taktik Tanpa Nama",
    category: custom.settings.category,
    difficulty: custom.settings.difficulty,
    formation: custom.settings.formation,
    durationMinutes: Math.max(5, Math.round(custom.frames.length * 2.5)),
    recommendedAge: custom.settings.recommendedAge || "U-10 s.d. U-15",
    shortDescription:
      custom.settings.description.trim() || "Taktik kustom yang dibuat oleh pelatih.",
    objective:
      custom.settings.trainingGoal.trim() ||
      custom.settings.description.trim() ||
      "Menerapkan pergerakan tim sesuai skema latihan pelatih.",
    involvedPositions: Array.from(
      new Set(
        custom.players
          .filter((p) => p.team === "home")
          .map((p) => p.position)
      )
    ),
    commonMistakes: [
      "Pemain bergerak terlalu cepat sebelum bola dilepas oleh pengumpan.",
      "Jarak antarpemain terlalu berdekatan sehingga ruang mudah ditutup lawan.",
    ],
    coachTips: [
      custom.settings.playerInstruction.trim() ||
        "Jalankan animasi perlahan di Mode Belajar lalu minta pemain mengulang gerakan di lapangan.",
      "Berikan pujian saat pemain aktif melihat sekeliling sebelum menerima bola.",
    ],
    players: custom.players,
    steps: custom.frames.map((frame, index) => {
      const prevFrame = index > 0 ? custom.frames[index - 1] : frame;
      return {
        id: frame.id,
        title: frame.title || `Langkah ${index + 1}`,
        explanation:
          frame.instruction ||
          "Posisikan pemain sesuai arahan dan lakukan perpindahan tepat waktu.",
        kidInstruction:
          frame.instruction ||
          `Ikuti posisi yang ditandai untuk langkah ${index + 1}!`,
        coachTip:
          frame.coachTip ||
          "Fokuskan perhatian pada timing lari dan kualitas umpan antarpemain.",
        actionType:
          frame.arrows[0]?.kind === "pass"
            ? "passing"
            : frame.arrows[0]?.kind === "dribble"
              ? "dribbling"
              : frame.arrows[0]?.kind === "shoot"
                ? "shooting"
                : "movement",
        activePlayerIds: frame.activePlayerIds,
        playerPositions: frame.playerPositions,
        ballStart: prevFrame.ball,
        ballEnd: frame.ball,
        ballAction:
          frame.arrows[0]?.kind === "pass"
            ? "pass"
            : frame.arrows[0]?.kind === "dribble"
              ? "dribble"
              : frame.arrows[0]?.kind === "shoot"
                ? "shoot"
                : "hold",
        arrows: frame.arrows,
        zones: frame.zones,
        defenseLines: frame.defenseLines,
        notes: frame.notes,
        durationMs: frame.durationMs || 2800,
      };
    }),
  };
}

