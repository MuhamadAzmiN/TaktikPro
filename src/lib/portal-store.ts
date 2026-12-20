import { useMemo } from "react";
import { create } from "zustand";
import { clubIdForFormat } from "@/data/mock/club-season";
import { useTaktikStore } from "@/lib/store";
import {
  PORTAL_INITIAL_TASKS,
  PORTAL_MESSAGES,
  type PortalMessage,
  type PortalTask,
} from "@/data/mock/portal";

export type PortalTab = "overview" | "inbox" | "news" | "tasks";

interface PortalState {
  activeTab: PortalTab;
  messages: PortalMessage[];
  tasks: PortalTask[];
  setActiveTab: (tab: PortalTab) => void;
  markMessageRead: (id: string) => void;
  markAllMessagesRead: (clubId?: string) => void;
  toggleTask: (id: string) => void;
  addTask: (title: string, area: string, due: string) => void;
}

export const usePortalStore = create<PortalState>((set) => ({
  activeTab: "overview",
  messages: PORTAL_MESSAGES,
  tasks: PORTAL_INITIAL_TASKS,
  setActiveTab: (activeTab) => set({ activeTab }),
  markMessageRead: (id) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, unread: false } : m
      ),
    })),
  markAllMessagesRead: (clubId) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        !clubId || m.clubId === clubId ? { ...m, unread: false } : m
      ),
    })),
  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    })),
  addTask: (title, area, due) =>
    set((state) => ({
      tasks: [
        {
          id: `tk-${Date.now()}`,
          title,
          area,
          due,
          done: false,
        },
        ...state.tasks,
      ],
    })),
}));

/** The club the dashboard is showing, derived from the active sport format. */
export function useActiveClubId(): string {
  const activeFormat = useTaktikStore((s) => s.activeFormat);
  return clubIdForFormat(activeFormat);
}

/** Inbox messages for the active club only. */
export function useClubMessages(): PortalMessage[] {
  const clubId = useActiveClubId();
  const messages = usePortalStore((s) => s.messages);
  return useMemo(() => messages.filter((m) => m.clubId === clubId), [messages, clubId]);
}
