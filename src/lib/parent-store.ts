"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  INITIAL_PARENT_HEALTH_REPORTS,
  INITIAL_PARENT_INVOICES,
  INITIAL_PARENT_MESSAGES,
  PARENT_CHILDREN,
  type ParentHealthReport,
  type ParentInvoice,
  type ParentMessage,
  type RsvpStatus,
} from "@/data/mock/parent-portal";

export interface RsvpRecord {
  status: RsvpStatus;
  reason?: string;
  updatedAt: string;
}

interface ParentStoreState {
  activeChildId: string;
  rsvps: Record<string, RsvpRecord>;
  healthReports: ParentHealthReport[];
  messages: ParentMessage[];
  invoices: ParentInvoice[];
  setActiveChildId: (childId: string) => void;
  setRsvp: (childId: string, eventId: string, status: RsvpStatus, reason?: string) => void;
  addHealthReport: (input: {
    childId: string;
    severity: "Info" | "Mild" | "Attention";
    condition: string;
    notes: string;
  }) => void;
  sendMessage: (subject: string, body: string) => void;
  markAllMessagesRead: () => void;
  markMessageRead: (id: string) => void;
  submitPayment: (invoiceId: string, method: string, ref: string) => void;
}

const INITIAL_RSVPS: Record<string, RsvpRecord> = {
  "mp-16:pe-1": { status: "going", updatedAt: "09 Jul 2025" },
  "mp-16:pe-2": { status: "pending", updatedAt: "" },
  "mp-16:pe-3": { status: "going", updatedAt: "09 Jul 2025" },
  "mp-2:pe-1": { status: "going", updatedAt: "09 Jul 2025" },
  "mp-2:pe-2": { status: "pending", updatedAt: "" },
};

function todayLabel(): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

export const useParentStore = create<ParentStoreState>()(
  persist(
    (set) => ({
      activeChildId: PARENT_CHILDREN[0].id,
      rsvps: INITIAL_RSVPS,
      healthReports: INITIAL_PARENT_HEALTH_REPORTS,
      messages: INITIAL_PARENT_MESSAGES,
      invoices: INITIAL_PARENT_INVOICES,
      setActiveChildId: (activeChildId) => set({ activeChildId }),
      setRsvp: (childId, eventId, status, reason) =>
        set((state) => ({
          rsvps: {
            ...state.rsvps,
            [`${childId}:${eventId}`]: {
              status,
              reason: reason?.trim() || undefined,
              updatedAt: todayLabel(),
            },
          },
        })),
      addHealthReport: ({ childId, severity, condition, notes }) =>
        set((state) => ({
          healthReports: [
            {
              id: `hr-${crypto.randomUUID().slice(0, 8)}`,
              childId,
              date: todayLabel(),
              severity,
              condition: condition.trim(),
              notes: notes.trim(),
              acknowledgedBy: null,
            },
            ...state.healthReports,
          ],
        })),
      sendMessage: (subject, body) =>
        set((state) => ({
          messages: [
            {
              id: `pm-${crypto.randomUUID().slice(0, 8)}`,
              sender: "Hendra Maulana",
              senderRole: "Parent / Guardian",
              fromParent: true,
              subject: subject.trim() || "Message to coach",
              body: body.trim(),
              time: "Just now",
              type: "Direct",
              unread: false,
            },
            ...state.messages,
          ],
        })),
      markAllMessagesRead: () =>
        set((state) => ({
          messages: state.messages.map((m) => ({ ...m, unread: false })),
        })),
      markMessageRead: (id) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, unread: false } : m
          ),
        })),
      submitPayment: (invoiceId, method, ref) =>
        set((state) => ({
          invoices: state.invoices.map((inv) =>
            inv.id === invoiceId
              ? {
                  ...inv,
                  status: "Pending Verification",
                  paymentMethod: method,
                  paymentRef: ref.trim() || `TRF-${Date.now().toString().slice(-6)}`,
                  paidAt: todayLabel(),
                }
              : inv
          ),
        })),
    }),
    {
      name: "taktikpro-parent-v1",
    }
  )
);
