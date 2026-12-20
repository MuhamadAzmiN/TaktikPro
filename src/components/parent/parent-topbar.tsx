"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
} from "lucide-react";
import { DEMO_PARENT } from "@/data/mock/parent-portal";
import { useParentStore } from "@/lib/parent-store";
import { useTaktikStore } from "@/lib/store";
import { Avatar } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const PAGE_TITLES: Record<string, string> = {
  "/parent": "Parent Portal",
  "/parent/schedule": "Schedule & RSVP",
  "/parent/progress": "Child Progress",
  "/parent/matches": "Matches & Call-ups",
  "/parent/messages": "Messages",
  "/parent/billing": "Fees & Documents",
};

export function ParentTopbar({
  onOpenMobileMenu,
}: {
  onOpenMobileMenu: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const clearSession = useTaktikStore((s) => s.clearSession);

  const messages = useParentStore((s) => s.messages);
  const markAllMessagesRead = useParentStore((s) => s.markAllMessagesRead);

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { t } = useLanguage();

  const unreadCount = messages.filter((m) => m.unread).length;
  const pageTitleMap: Record<string, string> = {
    "/parent": t("Portal Orang Tua", "Parent Portal"),
    "/parent/schedule": t("Jadwal & RSVP", "Schedule & RSVP"),
    "/parent/progress": t("Perkembangan Anak", "Child Progress"),
    "/parent/matches": t("Pertandingan & Pemanggilan", "Matches & Call-ups"),
    "/parent/messages": t("Pesan", "Messages"),
    "/parent/billing": t("Iuran & Dokumen", "Fees & Documents"),
  };
  const pageTitle = pageTitleMap[pathname] ?? PAGE_TITLES[pathname] ?? t("Portal Orang Tua", "Parent Portal");

  const handleSignOut = () => {
    clearSession();
    setProfileOpen(false);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink lg:hidden"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>

        <span className="truncate font-display text-[17px] font-bold tracking-tight text-ink">
          {pageTitle}
        </span>

        <span className="hidden rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary sm:inline-flex">
          {t("Tampilan Wali", "Guardian View")}
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        <LanguageToggle />
        <ThemeToggle />

        <div className="relative">
          <button
            type="button"
            aria-label={`Notifications (${unreadCount} unread)`}
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-hover"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-ink" />
            )}
          </button>

          {notifOpen && (
            <div className="tp-popover-in origin-top-right absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-line bg-surface shadow-lg z-40">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="text-xs font-semibold text-ink">
                  Updates ({unreadCount} unread)
                </p>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllMessagesRead}
                    className="text-xs font-medium text-ink hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-line">
                {messages.slice(0, 3).map((m) => (
                  <Link
                    key={m.id}
                    href="/parent/messages"
                    onClick={() => setNotifOpen(false)}
                    className={cn(
                      "block px-4 py-3 text-left text-xs transition-colors hover:bg-surface-hover",
                      m.unread ? "bg-surface-subtle" : "bg-surface"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-ink">{m.subject}</p>
                      <span className="shrink-0 text-[11px] text-ink-muted">
                        {m.time}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-ink-secondary">
                      {m.body}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Account menu"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-surface-hover"
          >
            <Avatar name={DEMO_PARENT.name} bgColor="#262626" size="sm" />
            <span className="hidden text-[13px] font-medium text-ink sm:inline">
              {DEMO_PARENT.name}
            </span>
            <ChevronDown
              className="hidden h-3.5 w-3.5 text-ink-muted sm:block"
              aria-hidden="true"
            />
          </button>

          {profileOpen && (
            <div className="tp-popover-in origin-top-right absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-lg z-40">
              <div className="mb-1 border-b border-line px-3 py-2">
                <p className="text-xs font-semibold text-ink">{DEMO_PARENT.name}</p>
                <p className="truncate text-[11px] text-ink-muted">
                  {DEMO_PARENT.relation}
                </p>
              </div>
              <Link
                href="/dashboard"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-ink-secondary hover:bg-surface-hover hover:text-ink"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Pindah ke Tampilan Pelatih", "Switch to Coach View")}
              </Link>
              <Link
                href="/"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-ink-secondary hover:bg-surface-hover hover:text-ink"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Website publik", "Public website")}
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-1 flex w-full items-center gap-2 rounded-lg border-t border-line px-3 py-2 pt-2.5 text-xs font-medium text-ink hover:bg-surface-hover"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Keluar", "Sign out")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
