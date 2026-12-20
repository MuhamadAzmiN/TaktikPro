import { z } from "zod";
import type { SportFormatId, UserRoleOption } from "@/types";

export const ONBOARDING_STEPS = [
  { id: 0, title: "Team", subtitle: "Create or join a team" },
  { id: 1, title: "Sport Format", subtitle: "11v11, Mini Soccer, Futsal" },
  { id: 2, title: "Configuration", subtitle: "Identity, kit & formation" },
  { id: 3, title: "Your Role", subtitle: "Staff permissions" },
  { id: 4, title: "Squad Setup", subtitle: "Add initial players" },
  { id: 5, title: "Ready", subtitle: "Review & finish" },
];

export const TEAM_CATEGORIES = [
  "Senior Amateur League",
  "Tarkam / Community Cup",
  "Football Academy / SSB",
  "University / School Team",
  "Corporate / Mini Soccer League",
  "City Futsal League",
  "Semi-Professional Club",
];

export const SEASONS = ["2026", "2026/27", "2027"];

export const JERSEY_COLOR_PRESETS = [
  { label: "Forest Green", value: "#16803C" },
  { label: "Deep Navy", value: "#111827" },
  { label: "Royal Blue", value: "#1D4ED8" },
  { label: "Crimson Red", value: "#B91C1C" },
  { label: "Amber Gold", value: "#D97706" },
  { label: "Slate White", value: "#F1F5F9" },
  { label: "Burgundy", value: "#7F1D1D" },
  { label: "Teal", value: "#0F766E" },
];

export const AVATAR_COLORS = [
  "#151D2B",
  "#16803C",
  "#1E3A5F",
  "#334155",
  "#111827",
  "#0F766E",
];

export const USER_ROLE_OPTIONS: UserRoleOption[] = [
  {
    id: "head_coach",
    title: "Head Coach",
    description: "Leads matchday tactics, lineups, training programs, and player evaluations.",
    permissions: ["Full tactical board", "Lineups & squad", "Training & notes"],
  },
  {
    id: "assistant_coach",
    title: "Assistant Coach",
    description: "Supports drill planning, attendance tracking, and player feedback sessions.",
    permissions: ["Session planner", "Attendance", "Evaluations"],
  },
  {
    id: "team_manager",
    title: "Team Manager",
    description: "Coordinates schedules, fixtures, venues, registrations, and club logistics.",
    permissions: ["Matches & calendar", "Squad roster", "Club settings"],
  },
  {
    id: "captain",
    title: "Captain",
    description: "Organizes player availability, communicates match updates, and tracks attendance.",
    permissions: ["View tactics", "Attendance RSVP", "Team schedule"],
  },
  {
    id: "administrator",
    title: "Administrator",
    description: "Oversees multiple squads, coaching staff roles, billing, and academy standards.",
    permissions: ["All squads", "Members & roles", "Reports & billing"],
  },
];

export const DEMO_INVITE_CODES: Record<
  string,
  { name: string; formatId: SportFormatId; category: string; location: string; season: string }
> = {
  GPFC26: {
    name: "Garuda Putra FC",
    formatId: "football-11",
    category: "Senior Amateur League",
    location: "Bandung, ID",
    season: "2026/27",
  },
  SU7PRO: {
    name: "Senayan United 7",
    formatId: "mini-7",
    category: "Corporate / Mini Soccer League",
    location: "Jakarta Selatan, ID",
    season: "2026",
  },
  FUTSAL5: {
    name: "Pelita Court Futsal",
    formatId: "futsal-5",
    category: "City Futsal League",
    location: "Surabaya, ID",
    season: "2026",
  },
};

export const teamConfigSchema = z.object({
  teamName: z.string().min(2, "Team name must be at least 2 characters."),
  category: z.string().min(1, "Select a team category."),
  location: z.string().min(2, "Enter your city or home venue area."),
  season: z.string().min(1, "Select a season."),
  defaultFormation: z.string().min(1, "Select a default formation."),
});

export const playerFormSchema = z.object({
  name: z.string().min(2, "Enter player full name."),
  number: z.coerce
    .number()
    .int()
    .min(1, "Min #1")
    .max(99, "Max #99"),
  position: z.string().min(1, "Select a position."),
  age: z.coerce
    .number()
    .int()
    .min(6, "Min age 6")
    .max(60, "Max age 60"),
  foot: z.enum(["Right", "Left", "Both"]),
  status: z.enum(["Fit", "Doubtful", "Injured", "Suspended", "Rest"]),
});

export type PlayerFormValues = z.infer<typeof playerFormSchema>;
