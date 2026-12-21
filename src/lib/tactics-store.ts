import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { SavedCustomTactic } from "@/components/tactical/types";
import { TACTICS_TEMPLATES } from "@/data/mock/tactics-templates";

interface TacticsLibraryState {
  customTactics: SavedCustomTactic[];
  bookmarkedTemplateIds: string[];

  saveCustomTactic: (tactic: SavedCustomTactic) => void;
  deleteCustomTactic: (id: string) => void;
  duplicateCustomTactic: (id: string) => SavedCustomTactic | null;
  toggleBookmarkTemplate: (templateId: string) => void;
  isBookmarked: (templateId: string) => boolean;
}

const buildSeedCustomTactic = (): SavedCustomTactic => {
  const base = TACTICS_TEMPLATES[0];
  return {
    id: "custom-seed-1",
    status: "saved",
    sourceTemplateId: base.id,
    updatedAt: new Date("2026-12-20T09:00:00Z").toISOString(),
    settings: {
      name: "Latihan Build Up U-12 (Pagi)",
      category: "menyerang",
      formation: "4-3-3",
      difficulty: "Pemula",
      description: "Variasi build up dari kiper ke sisi kanan untuk latihan kelompok U-12.",
      trainingGoal: "Melatih keberanian bek tengah membuka ruang dan komunikasi gelandang bertahan.",
      playerInstruction: "Lihat sekeliling sebelum menerima bola dan selalu beri dua pilihan umpan!",
      recommendedAge: "U-10 s.d. U-12",
    },
    players: base.players.map((p) => ({ ...p })),
    frames: base.steps.map((step, i) => ({
      id: `seed-f-${i}`,
      title: step.title,
      instruction: step.kidInstruction,
      coachTip: step.coachTip,
      durationMs: step.durationMs,
      activePlayerIds: [...step.activePlayerIds],
      playerPositions: Object.fromEntries(
        Object.entries(step.playerPositions).map(([k, v]) => [k, { ...v }])
      ),
      ball: { ...step.ballEnd },
      arrows: step.arrows.map((a) => ({ ...a, from: { ...a.from }, to: { ...a.to } })),
      zones: (step.zones ?? []).map((z) => ({ ...z })),
      defenseLines: (step.defenseLines ?? []).map((dl) => ({
        ...dl,
        points: [{ ...dl.points[0] }, { ...dl.points[1] }],
      })),
      notes: (step.notes ?? []).map((n) => ({ ...n })),
    })),
  };
};

export const useTacticsLibraryStore = create<TacticsLibraryState>()(
  persist(
    (set, get) => ({
      customTactics: [buildSeedCustomTactic()],
      bookmarkedTemplateIds: ["build-up-dari-belakang", "high-press"],

      saveCustomTactic: (tactic) =>
        set((state) => {
          const exists = state.customTactics.some((t) => t.id === tactic.id);
          const stamped: SavedCustomTactic = {
            ...tactic,
            updatedAt: new Date().toISOString(),
          };
          return {
            customTactics: exists
              ? state.customTactics.map((t) => (t.id === tactic.id ? stamped : t))
              : [stamped, ...state.customTactics],
          };
        }),

      deleteCustomTactic: (id) =>
        set((state) => ({
          customTactics: state.customTactics.filter((t) => t.id !== id),
        })),

      duplicateCustomTactic: (id) => {
        const orig = get().customTactics.find((t) => t.id === id);
        if (!orig) return null;
        const copy: SavedCustomTactic = {
          ...orig,
          id: `custom-${Date.now()}`,
          status: "draft",
          updatedAt: new Date().toISOString(),
          settings: {
            ...orig.settings,
            name: `${orig.settings.name} (Salinan)`,
          },
          players: orig.players.map((p) => ({ ...p })),
          frames: orig.frames.map((f) => ({
            ...f,
            id: `f-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            playerPositions: Object.fromEntries(
              Object.entries(f.playerPositions).map(([k, v]) => [k, { ...v }])
            ),
            ball: { ...f.ball },
            arrows: f.arrows.map((a) => ({ ...a, from: { ...a.from }, to: { ...a.to } })),
            zones: f.zones.map((z) => ({ ...z })),
            defenseLines: f.defenseLines.map((dl) => ({
              ...dl,
              points: [{ ...dl.points[0] }, { ...dl.points[1] }],
            })),
            notes: f.notes.map((n) => ({ ...n })),
          })),
        };
        set((state) => ({ customTactics: [copy, ...state.customTactics] }));
        return copy;
      },

      toggleBookmarkTemplate: (templateId) =>
        set((state) => {
          const exists = state.bookmarkedTemplateIds.includes(templateId);
          return {
            bookmarkedTemplateIds: exists
              ? state.bookmarkedTemplateIds.filter((id) => id !== templateId)
              : [templateId, ...state.bookmarkedTemplateIds],
          };
        }),

      isBookmarked: (templateId) => get().bookmarkedTemplateIds.includes(templateId),
    }),
    {
      name: "taktikpro-learning-center-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        customTactics: state.customTactics,
        bookmarkedTemplateIds: state.bookmarkedTemplateIds,
      }),
    }
  )
);
