import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AuthUser,
  OnboardingMode,
  SportFormatId,
  SquadPlayer,
  TeamConfig,
  UserRole,
} from "@/types";
import { SPORT_FORMATS } from "@/lib/sport-formats";
import { SEEDED_SQUADS, SEEDED_TEAMS } from "@/data/mock/dashboard";
import {
  SEEDED_ATTENDANCE_SESSIONS,
  SEEDED_CALENDAR_EVENTS,
  SEEDED_STAFF,
  type AttendanceMark,
  type AttendanceSession,
  type CalendarEvent,
  type StaffMember,
} from "@/data/mock/team-management";

export interface CoachNote {
  id: string;
  author: string;
  date: string;
  text: string;
}

interface OnboardingDraft {
  step: number;
  mode: OnboardingMode;
  inviteCode: string;
  formatId: SportFormatId;
  teamName: string;
  logoDataUrl?: string;
  category: string;
  location: string;
  primaryColor: string;
  secondaryColor: string;
  defaultFormation: string;
  season: string;
  customPlayersOnField: number;
  role: UserRole;
  players: SquadPlayer[];
  completed: boolean;
}

interface TaktikState {
  activeFormat: SportFormatId;
  globalSearch: string;
  demoUser: AuthUser | null;
  teams: TeamConfig[];
  activeTeamId: string | null;
  squadByTeam: Record<string, SquadPlayer[]>;
  staff: StaffMember[];
  calendarEvents: CalendarEvent[];
  attendanceSessions: AttendanceSession[];
  playerNotes: Record<string, CoachNote[]>;
  onboarding: OnboardingDraft;

  setActiveFormat: (format: SportFormatId) => void;
  setGlobalSearch: (query: string) => void;
  setActiveTeam: (teamId: string) => void;
  setDemoUser: (user: AuthUser | null) => void;
  clearSession: () => void;

  // Squad CRUD
  addSquadPlayer: (teamId: string, player: SquadPlayer) => void;
  updateSquadPlayer: (teamId: string, playerId: string, patch: Partial<SquadPlayer>) => void;
  removeSquadPlayer: (teamId: string, playerId: string) => void;
  addPlayerNote: (playerId: string, note: CoachNote) => void;

  // Staff CRUD
  addStaffMember: (member: StaffMember) => void;
  updateStaffMember: (id: string, patch: Partial<StaffMember>) => void;
  removeStaffMember: (id: string) => void;

  // Calendar CRUD
  addCalendarEvent: (event: CalendarEvent) => void;
  removeCalendarEvent: (id: string) => void;

  // Attendance CRUD
  addAttendanceSession: (session: AttendanceSession) => void;
  setAttendanceMark: (sessionId: string, playerId: string, mark: AttendanceMark) => void;
  markAllPresent: (sessionId: string, playerIds: string[]) => void;

  // Onboarding
  updateOnboarding: (patch: Partial<OnboardingDraft>) => void;
  setOnboardingStep: (step: number) => void;
  addOnboardingPlayer: (player: SquadPlayer) => void;
  updateOnboardingPlayer: (id: string, patch: Partial<SquadPlayer>) => void;
  removeOnboardingPlayer: (id: string) => void;
  completeOnboarding: () => TeamConfig;
  resetOnboarding: () => void;
}

const DEFAULT_DRAFT: OnboardingDraft = {
  step: 0,
  mode: "create",
  inviteCode: "",
  formatId: "football-11",
  teamName: "",
  logoDataUrl: undefined,
  category: "Senior Amateur League",
  location: "",
  primaryColor: "#287B4D",
  secondaryColor: "#050706",
  defaultFormation: SPORT_FORMATS["football-11"].defaultFormation,
  season: "2026/27",
  customPlayersOnField: 6,
  role: "head_coach",
  players: [],
  completed: false,
};

const SEEDED_PLAYER_NOTES: Record<string, CoachNote[]> = {
  "mp-17": [
    {
      id: "nt-1",
      author: "Andi Pratama",
      date: "5 Jul 2025",
      text: "Clinical movement inside the box against Manchester United. Keep targeting early near-post crosses.",
    },
  ],
  "mp-12": [
    {
      id: "nt-2",
      author: "Bimo Nugroho",
      date: "4 Jul 2025",
      text: "Controlled tempo well between the lines. Encouraged to shoot earlier from edge of the box.",
    },
  ],
  "mp-19": [
    {
      id: "nt-3",
      author: "Andi Pratama",
      date: "3 Jul 2025",
      text: "Good timing on underlapping runs with B. White. Keep isolating the full-back one-on-one.",
    },
  ],
};

function makeShortName(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "TP";
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export const useTaktikStore = create<TaktikState>()(
  persist(
    (set, get) => ({
      activeFormat: "football-11",
      globalSearch: "",
      demoUser: {
        id: "demo-coach-1",
        name: "Coach Andi",
        email: "coach@garudaputra.fc",
        role: "head_coach",
        clubName: "Arsenal",
      },
      teams: SEEDED_TEAMS,
      activeTeamId: SEEDED_TEAMS[0].id,
      squadByTeam: SEEDED_SQUADS,
      staff: SEEDED_STAFF,
      calendarEvents: SEEDED_CALENDAR_EVENTS,
      attendanceSessions: SEEDED_ATTENDANCE_SESSIONS,
      playerNotes: SEEDED_PLAYER_NOTES,
      onboarding: DEFAULT_DRAFT,

      setActiveFormat: (activeFormat) =>
        set((state) => {
          // Keep squad, staff and calendar on the team that plays this format.
          const team = state.teams.find((t) => t.formatId === activeFormat);
          return team ? { activeFormat, activeTeamId: team.id } : { activeFormat };
        }),
      setGlobalSearch: (globalSearch) => set({ globalSearch }),
      setActiveTeam: (teamId) => {
        const team = get().teams.find((t) => t.id === teamId);
        if (team) {
          set({ activeTeamId: team.id, activeFormat: team.formatId });
        }
      },
      setDemoUser: (demoUser) =>
        set((state) => ({
          demoUser,
          onboarding:
            demoUser?.clubName && !state.onboarding.teamName
              ? { ...state.onboarding, teamName: demoUser.clubName }
              : state.onboarding,
        })),
      clearSession: () => set({ demoUser: null }),

      addSquadPlayer: (teamId, player) =>
        set((state) => ({
          squadByTeam: {
            ...state.squadByTeam,
            [teamId]: [...(state.squadByTeam[teamId] ?? []), player],
          },
        })),
      updateSquadPlayer: (teamId, playerId, patch) =>
        set((state) => ({
          squadByTeam: {
            ...state.squadByTeam,
            [teamId]: (state.squadByTeam[teamId] ?? []).map((p) =>
              p.id === playerId ? { ...p, ...patch } : p
            ),
          },
        })),
      removeSquadPlayer: (teamId, playerId) =>
        set((state) => ({
          squadByTeam: {
            ...state.squadByTeam,
            [teamId]: (state.squadByTeam[teamId] ?? []).filter(
              (p) => p.id !== playerId
            ),
          },
        })),
      addPlayerNote: (playerId, note) =>
        set((state) => ({
          playerNotes: {
            ...state.playerNotes,
            [playerId]: [note, ...(state.playerNotes[playerId] ?? [])],
          },
        })),

      addStaffMember: (member) =>
        set((state) => ({ staff: [member, ...state.staff] })),
      updateStaffMember: (id, patch) =>
        set((state) => ({
          staff: state.staff.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        })),
      removeStaffMember: (id) =>
        set((state) => ({ staff: state.staff.filter((m) => m.id !== id) })),

      addCalendarEvent: (event) =>
        set((state) => ({
          calendarEvents: [...state.calendarEvents, event].sort((a, b) =>
            `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
          ),
        })),
      removeCalendarEvent: (id) =>
        set((state) => ({
          calendarEvents: state.calendarEvents.filter((e) => e.id !== id),
        })),

      addAttendanceSession: (session) =>
        set((state) => ({
          attendanceSessions: [session, ...state.attendanceSessions],
        })),
      setAttendanceMark: (sessionId, playerId, mark) =>
        set((state) => ({
          attendanceSessions: state.attendanceSessions.map((s) =>
            s.id === sessionId
              ? { ...s, marks: { ...s.marks, [playerId]: mark } }
              : s
          ),
        })),
      markAllPresent: (sessionId, playerIds) =>
        set((state) => ({
          attendanceSessions: state.attendanceSessions.map((s) => {
            if (s.id !== sessionId) return s;
            const nextMarks: Record<string, AttendanceMark> = { ...s.marks };
            for (const id of playerIds) nextMarks[id] = "Present";
            return { ...s, marks: nextMarks };
          }),
        })),

      updateOnboarding: (patch) =>
        set((state) => {
          const next = { ...state.onboarding, ...patch };
          if (patch.formatId && patch.formatId !== state.onboarding.formatId) {
            next.defaultFormation = SPORT_FORMATS[patch.formatId].defaultFormation;
          }
          return { onboarding: next };
        }),
      setOnboardingStep: (step) =>
        set((state) => ({
          onboarding: {
            ...state.onboarding,
            step: Math.max(0, Math.min(5, step)),
          },
        })),
      addOnboardingPlayer: (player) =>
        set((state) => ({
          onboarding: {
            ...state.onboarding,
            players: [...state.onboarding.players, player],
          },
        })),
      updateOnboardingPlayer: (id, patch) =>
        set((state) => ({
          onboarding: {
            ...state.onboarding,
            players: state.onboarding.players.map((p) =>
              p.id === id ? { ...p, ...patch } : p
            ),
          },
        })),
      removeOnboardingPlayer: (id) =>
        set((state) => ({
          onboarding: {
            ...state.onboarding,
            players: state.onboarding.players.filter((p) => p.id !== id),
          },
        })),

      completeOnboarding: () => {
        const draft = get().onboarding;
        const resolvedName =
          draft.mode === "join"
            ? draft.teamName.trim() || "Garuda Putra FC"
            : draft.teamName.trim() || "My Football Club";
        const newTeam: TeamConfig = {
          id:
            draft.mode === "join"
              ? `joined-${Date.now()}`
              : `team-${Date.now()}`,
          name: resolvedName,
          shortName: makeShortName(resolvedName),
          logoDataUrl: draft.logoDataUrl,
          formatId: draft.formatId,
          category: draft.category || "Senior Amateur League",
          location: draft.location || "Bandung, ID",
          primaryColor: draft.primaryColor,
          secondaryColor: draft.secondaryColor,
          defaultFormation: draft.defaultFormation,
          season: draft.season || "2026/27",
          customPlayersOnField:
            draft.formatId === "custom" ? draft.customPlayersOnField : undefined,
          inviteCode:
            draft.mode === "join" ? draft.inviteCode.toUpperCase() : undefined,
        };

        set((state) => ({
          teams: [newTeam, ...state.teams],
          activeTeamId: newTeam.id,
          activeFormat: newTeam.formatId,
          squadByTeam: {
            ...state.squadByTeam,
            [newTeam.id]: draft.players,
          },
          demoUser: state.demoUser
            ? { ...state.demoUser, role: draft.role, clubName: newTeam.name }
            : {
                id: "demo-coach-1",
                name: "Coach Andi",
                email: "coach@garudaputra.fc",
                role: draft.role,
                clubName: newTeam.name,
              },
          onboarding: { ...draft, completed: true, step: 5 },
        }));

        return newTeam;
      },

      resetOnboarding: () => set({ onboarding: DEFAULT_DRAFT }),
    }),
    {
      name: "taktikpro-state-v6",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        activeFormat: state.activeFormat,
        demoUser: state.demoUser,
        teams: state.teams,
        activeTeamId: state.activeTeamId,
        squadByTeam: state.squadByTeam,
        staff: state.staff,
        calendarEvents: state.calendarEvents,
        attendanceSessions: state.attendanceSessions,
        playerNotes: state.playerNotes,
        onboarding: state.onboarding,
      }),
    }
  )
);
