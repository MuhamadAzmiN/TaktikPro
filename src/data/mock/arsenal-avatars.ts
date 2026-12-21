import type { TacticPlayer } from "@/components/tactical/types";

export interface ArsenalAvatarInfo {
  fullName: string;
  shortName: string;
  number: number;
  photoUrl: string;
  position: string;
}

/** Real Wikimedia Commons portraits mapped to TaktikPro home player IDs. */
export const ARSENAL_AVATARS_BY_ID: Record<string, ArsenalAvatarInfo> = {
  // Template 7v7+1 IDs
  h1: {
    fullName: "David Raya",
    shortName: "Raya",
    number: 22,
    photoUrl: "/images/players/david-raya.jpg",
    position: "GK",
  },
  h2: {
    fullName: "Jurriën Timber",
    shortName: "Timber",
    number: 12,
    photoUrl: "/images/players/jurrien-timber.jpg",
    position: "RB",
  },
  h3: {
    fullName: "Myles Lewis-Skelly",
    shortName: "Lewis-Skelly",
    number: 49,
    photoUrl: "/images/players/myles-lewis-skelly.jpg",
    position: "LB",
  },
  h4: {
    fullName: "William Saliba",
    shortName: "Saliba",
    number: 2,
    photoUrl: "/images/players/william-saliba.jpg",
    position: "CB",
  },
  h5: {
    fullName: "Gabriel Magalhães",
    shortName: "Gabriel",
    number: 6,
    photoUrl: "/images/players/gabriel-magalhaes.jpg",
    position: "CB",
  },
  h6: {
    fullName: "Declan Rice",
    shortName: "Rice",
    number: 41,
    photoUrl: "/images/players/declan-rice.jpg",
    position: "DM",
  },
  h7: {
    fullName: "Bukayo Saka",
    shortName: "Saka",
    number: 7,
    photoUrl: "/images/players/bukayo-saka.jpg",
    position: "RW",
  },
  h8: {
    fullName: "Martin Ødegaard",
    shortName: "Ødegaard",
    number: 8,
    photoUrl: "/images/players/martin-odegaard.jpg",
    position: "CM",
  },
  h9: {
    fullName: "Viktor Gyökeres",
    shortName: "Gyökeres",
    number: 14,
    photoUrl: "/images/players/viktor-gyokeres.jpg",
    position: "ST",
  },
  h10: {
    fullName: "Kai Havertz",
    shortName: "Havertz",
    number: 29,
    photoUrl: "/images/players/kai-havertz.jpg",
    position: "AM",
  },
  h11: {
    fullName: "Gabriel Martinelli",
    shortName: "Martinelli",
    number: 11,
    photoUrl: "/images/players/gabriel-martinelli.jpg",
    position: "LW",
  },

  // Custom editor formation preset IDs (with dash)
  "h-1": {
    fullName: "David Raya",
    shortName: "Raya",
    number: 22,
    photoUrl: "/images/players/david-raya.jpg",
    position: "GK",
  },
  "h-2": {
    fullName: "Jurriën Timber",
    shortName: "Timber",
    number: 12,
    photoUrl: "/images/players/jurrien-timber.jpg",
    position: "RB",
  },
  "h-3": {
    fullName: "Myles Lewis-Skelly",
    shortName: "Lewis-Skelly",
    number: 49,
    photoUrl: "/images/players/myles-lewis-skelly.jpg",
    position: "LB",
  },
  "h-4": {
    fullName: "William Saliba",
    shortName: "Saliba",
    number: 2,
    photoUrl: "/images/players/william-saliba.jpg",
    position: "CB",
  },
  "h-5": {
    fullName: "Gabriel Magalhães",
    shortName: "Gabriel",
    number: 6,
    photoUrl: "/images/players/gabriel-magalhaes.jpg",
    position: "CB",
  },
  "h-6": {
    fullName: "Martín Zubimendi",
    shortName: "Zubimendi",
    number: 36,
    photoUrl: "/images/players/martin-zubimendi.jpg",
    position: "DM",
  },
  "h-7": {
    fullName: "Bukayo Saka",
    shortName: "Saka",
    number: 7,
    photoUrl: "/images/players/bukayo-saka.jpg",
    position: "RW",
  },
  "h-8": {
    fullName: "Declan Rice",
    shortName: "Rice",
    number: 41,
    photoUrl: "/images/players/declan-rice.jpg",
    position: "CM",
  },
  "h-9": {
    fullName: "Viktor Gyökeres",
    shortName: "Gyökeres",
    number: 14,
    photoUrl: "/images/players/viktor-gyokeres.jpg",
    position: "ST",
  },
  "h-10": {
    fullName: "Martin Ødegaard",
    shortName: "Ødegaard",
    number: 8,
    photoUrl: "/images/players/martin-odegaard.jpg",
    position: "CM",
  },
  "h-11": {
    fullName: "Gabriel Martinelli",
    shortName: "Martinelli",
    number: 11,
    photoUrl: "/images/players/gabriel-martinelli.jpg",
    position: "LW",
  },
};

export const ARSENAL_FALLBACK_BY_POS: Record<string, ArsenalAvatarInfo> = {
  GK: ARSENAL_AVATARS_BY_ID.h1,
  CB: ARSENAL_AVATARS_BY_ID.h4,
  RB: ARSENAL_AVATARS_BY_ID.h2,
  LB: ARSENAL_AVATARS_BY_ID.h3,
  DF: ARSENAL_AVATARS_BY_ID.h5,
  DM: {
    fullName: "Martín Zubimendi",
    shortName: "Zubimendi",
    number: 36,
    photoUrl: "/images/players/martin-zubimendi.jpg",
    position: "DM",
  },
  CM: ARSENAL_AVATARS_BY_ID.h6,
  AM: ARSENAL_AVATARS_BY_ID.h8,
  RM: ARSENAL_AVATARS_BY_ID.h7,
  LM: ARSENAL_AVATARS_BY_ID.h11,
  RW: ARSENAL_AVATARS_BY_ID.h7,
  LW: ARSENAL_AVATARS_BY_ID.h11,
  ST: ARSENAL_AVATARS_BY_ID.h9,
  FW: ARSENAL_AVATARS_BY_ID.h10,
};

export const ARSENAL_ROSTER_LIST: ArsenalAvatarInfo[] = [
  ARSENAL_AVATARS_BY_ID.h1,
  ARSENAL_AVATARS_BY_ID.h4,
  ARSENAL_AVATARS_BY_ID.h5,
  ARSENAL_AVATARS_BY_ID.h2,
  {
    fullName: "Ben White",
    shortName: "White",
    number: 4,
    photoUrl: "/images/players/ben-white.jpg",
    position: "RB",
  },
  ARSENAL_AVATARS_BY_ID.h3,
  {
    fullName: "Martín Zubimendi",
    shortName: "Zubimendi",
    number: 36,
    photoUrl: "/images/players/martin-zubimendi.jpg",
    position: "DM",
  },
  ARSENAL_AVATARS_BY_ID.h6,
  ARSENAL_AVATARS_BY_ID.h8,
  ARSENAL_AVATARS_BY_ID.h10,
  ARSENAL_AVATARS_BY_ID.h7,
  ARSENAL_AVATARS_BY_ID.h11,
  ARSENAL_AVATARS_BY_ID.h9,
];

/** Resolves the Arsenal portrait & display metadata for a home team token. */
export function resolveArsenalAvatar(player: TacticPlayer): ArsenalAvatarInfo | null {
  if (player.team !== "home") return null;
  if (player.photoUrl) {
    return {
      fullName: player.fullName ?? player.label ?? player.position,
      shortName: player.label ?? player.position,
      number: player.number,
      photoUrl: player.photoUrl,
      position: player.position,
    };
  }
  return (
    ARSENAL_AVATARS_BY_ID[player.id] ??
    ARSENAL_FALLBACK_BY_POS[player.position] ??
    null
  );
}

/**
 * Replaces generic SSB jersey numbers in instruction copy (e.g. "Nomor 7", "Nomor 4 dan 5")
 * with real Arsenal player names & numbers when Foto Arsenal mode is active.
 */
export function formatInstructionForMode(
  text: string,
  players: TacticPlayer[],
  photoMode: boolean
): string {
  if (!photoMode || !text) return text;

  const byGenericNum = new Map<number, ArsenalAvatarInfo>();
  for (const p of players) {
    if (p.team !== "home") continue;
    const avatar = resolveArsenalAvatar(p);
    if (avatar) {
      byGenericNum.set(p.number, avatar);
    }
  }

  const labelFor = (numStr: string): string => {
    const info = byGenericNum.get(Number(numStr));
    return info ? `${info.shortName} (#${info.number})` : `Nomor ${numStr}`;
  };

  // Match patterns like "Nomor 4 dan 5", "Nomor 7 dan 11", "Nomor 9, 10, dan 11"
  let result = text.replace(
    /\bNomor\s+(\d{1,2})\s+dan\s+(\d{1,2})\b/gi,
    (_, n1: string, n2: string) => `${labelFor(n1)} dan ${labelFor(n2)}`
  );

  // Match remaining single "Nomor X" references
  result = result.replace(/\bNomor\s+(\d{1,2})\b/gi, (_, n: string) => labelFor(n));

  return result;
}

/** Displays an honest formation + player count label for templates (e.g. "8v8 · Skema 4-3-3"). */
export function formatTacticFormationLabel(
  formation: string,
  players: TacticPlayer[]
): string {
  const homeCount = players.filter((p) => p.team === "home").length;
  if (homeCount > 0 && homeCount < 11) {
    return `${homeCount} pemain · Skema ${formation}`;
  }
  return formation;
}
