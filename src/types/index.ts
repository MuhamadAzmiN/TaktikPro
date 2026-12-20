export type SportFormatId =
  | "football-11"
  | "mini-7"
  | "mini-8"
  | "futsal-5"
  | "basketball-5"
  | "custom";

export type UserRole =
  | "head_coach"
  | "assistant_coach"
  | "team_manager"
  | "captain"
  | "administrator"
  | "parent";

export type PlayerStatus = "Fit" | "Doubtful" | "Injured" | "Suspended" | "Rest";

export type PreferredFoot = "Right" | "Left" | "Both";

export interface PositionSlot {
  code: string;
  label: string;
  x: number; // percentage 0-100 across pitch width
  y: number; // percentage 0-100 from top (opponent goal) to bottom (own goal)
}

export interface FormationPreset {
  id: string;
  name: string;
  slots: PositionSlot[];
}

export interface SportFormatConfig {
  id: SportFormatId;
  name: string;
  shortName: string;
  playersOnField: number;
  maxSubstitutes: number;
  surface: "grass" | "turf" | "court";
  pitchLabel: string;
  dimensionsLabel: string;
  defaultFormation: string;
  positions: string[];
  formations: FormationPreset[];
  description: string;
}

export interface PlayerSummary {
  id: string;
  name: string;
  number: number;
  position: string;
  age: number;
  foot: PreferredFoot;
  attendance: number;
  status: PlayerStatus;
  rating: number;
  appearances: number;
  goals: number;
  assists: number;
  avatarBg: string;
}

export interface MatchSummary {
  id: string;
  date: string;
  time: string;
  opponent: string;
  opponentShort: string;
  competition: string;
  venue: string;
  isHome: boolean;
  status: "Scheduled" | "Live" | "Finished";
  score?: { for: number; against: number };
}

export interface TeamPreview {
  id: string;
  name: string;
  shortName: string;
  formatId: SportFormatId;
  category: string;
  season: string;
  location: string;
  record: { w: number; d: number; l: number };
  goalsFor: number;
  goalsAgainst: number;
  cleanSheets: number;
  attendanceRate: number;
  avgRating: number;
  squadCount: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  clubName?: string;
}

export type OnboardingMode = "create" | "join";

export interface TeamConfig {
  id: string;
  name: string;
  shortName: string;
  logoDataUrl?: string;
  formatId: SportFormatId;
  category: string;
  location: string;
  primaryColor: string;
  secondaryColor: string;
  defaultFormation: string;
  season: string;
  customPlayersOnField?: number;
  customPositions?: string[];
  inviteCode?: string;
}

export interface SquadPlayer {
  id: string;
  name: string;
  number: number;
  position: string;
  age: number;
  foot: PreferredFoot;
  status: PlayerStatus;
  attendance: number;
  rating: number;
  photoDataUrl?: string;
  avatarBg: string;
  appearances: number;
  goals: number;
  assists: number;
  notes?: string;
}

export interface UserRoleOption {
  id: UserRole;
  title: string;
  description: string;
  permissions: string[];
}
