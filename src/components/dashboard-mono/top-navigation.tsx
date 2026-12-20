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
  Search,
  Settings,
} from "lucide-react";
import { useTaktikStore } from "@/lib/store";
import { usePortalStore, type PortalTab, useClubMessages, useActiveClubId } from "@/lib/portal-store";
import { Avatar } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Portal",
  "/calendar": "Calendar",
  "/squad": "Squad",
  "/staff": "Staff",
  "/attendance": "Attendance",
  "/team-profile": "Club",
  "/tactical": "Tactics",
  "/analytics": "Analysis",
  "/analytics/reports": "Reports",
  "/matches": "Matches",
  "/fixtures": "Fixtures",
  "/results": "Results",
  "/lineup": "Line-up",
  "/training": "Training",
  "/training/drills": "Drill Library",
  "/training/planner": "Session Planner",
  "/settings": "Settings",
  "/settings/members": "Members & Roles",
  "/settings/subscription": "Subscription",
  "/ai-coach": "AI Coach",
};

export function TopNavigation({
  onOpenMobileMenu,
}: {
  onOpenMobileMenu: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const globalSearch = useTaktikStore((s) => s.globalSearch);
  const setGlobalSearch = useTaktikStore((s) => s.setGlobalSearch);
  const demoUser = useTaktikStore((s) => s.demoUser);
  const clearSession = useTaktikStore((s) => s.clearSession);

  const activeTab = usePortalStore((s) => s.activeTab);
  const setActiveTab = usePortalStore((s) => s.setActiveTab);
  const messages = useClubMessages();
  const markAllMessagesRead = usePortalStore((s) => s.markAllMessagesRead);
  const activeClubIdForInbox = useActiveClubId();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { t } = useLanguage();

  const unreadCount = messages.filter((m) => m.unread).length;
  const coachName = demoUser?.name ?? "Coach Arif";
  const isPortal = pathname === "/dashboard";
  const pageTitleMap: Record<string, string> = {
    "/dashboard": t("Beranda", "Portal"),
    "/calendar": t("Kalender", "Calendar"),
    "/squad": t("Skuad", "Squad"),
    "/staff": t("Staf", "Staff"),
    "/attendance": t("Absensi", "Attendance"),
    "/team-profile": t("Klub", "Club"),
    "/tactical": t("Taktik", "Tactics"),
    "/analytics": t("Analisis", "Analysis"),
    "/analytics/reports": t("Laporan", "Reports"),
    "/matches": t("Pertandingan", "Matches"),
    "/fixtures": t("Jadwal", "Fixtures"),
    "/results": t("Hasil", "Results"),
    "/lineup": t("Susunan Pemain", "Line-up"),
    "/training": t("Latihan", "Training"),
    "/training/drills": t("Pustaka Drill", "Drill Library"),
    "/training/planner": t("Perencana Sesi", "Session Planner"),
    "/settings": t("Pengaturan", "Settings"),
    "/settings/members": t("Anggota & Peran", "Members & Roles"),
    "/settings/subscription": t("Langganan", "Subscription"),
    "/ai-coach": "AI Coach",
  };
  const pageTitle =
    pageTitleMap[pathname] ??
    PAGE_TITLES[pathname] ??
    (pathname.startsWith("/squad/") ? t("Profil Pemain", "Player Profile") : t("Beranda", "Portal"));

  const portalTabs: { id: PortalTab | "calendar"; label: string; count?: number }[] = [
    { id: "overview", label: t("Ringkasan", "Overview") },
    { id: "inbox", label: t("Kotak Masuk", "Inbox"), count: unreadCount },
    { id: "calendar", label: t("Kalender", "Calendar") },
    { id: "news", label: t("Berita", "News") },
    { id: "tasks", label: t("Tugas", "Tasks") },
  ];

  const handleSignOut = () => {
    clearSession();
    setProfileOpen(false);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-4 sm:px-6">
      <div className="flex h-full min-w-0 items-center gap-5 lg:gap-7">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink lg:hidden"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>

        <span className="shrink-0 font-display text-[17px] font-bold tracking-tight text-ink">
          {pageTitle}
        </span>

        {isPortal && (
          <nav
            className="hidden h-full items-center gap-5 md:flex"
            aria-label="Portal tabs"
          >
            {portalTabs.map((tab) => {
              const active = tab.id !== "calendar" && activeTab === tab.id;
              if (tab.id === "calendar") {
                return (
                  <Link
                    key={tab.id}
                    href="/calendar"
                    className="relative flex h-full items-center text-[13px] font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    {tab.label}
                  </Link>
                );
              }
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as PortalTab)}
                  className={cn(
                    "relative flex h-full items-center gap-1.5 text-[13px] transition-colors",
                    active
                      ? "font-semibold text-ink"
                      : "font-medium text-ink-muted hover:text-ink"
                  )}
                >
                  <span>{tab.label}</span>
                  {typeof tab.count === "number" && tab.count > 0 && (
                    <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand px-1.5 text-[10px] font-semibold text-brand-fg tabular-nums">
                      {tab.count}
                    </span>
                  )}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ink" />
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Right search + theme toggle + bell + profile */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <div className="relative hidden w-52 sm:block lg:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search players, matches, or drills"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder={t("Cari pemain, laga, drill...", "Search players, matches, drills...")}
            className="h-9 w-full rounded-lg border border-line bg-surface-subtle pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none"
          />
        </div>

        <LanguageToggle />
        <ThemeToggle />

        {/* Notifications bell */}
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
                  Inbox ({unreadCount} unread)
                </p>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => markAllMessagesRead(activeClubIdForInbox)}
                    className="text-xs font-medium text-ink hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-line">
                {messages.slice(0, 3).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setActiveTab("inbox");
                      setNotifOpen(false);
                      if (pathname !== "/dashboard") router.push("/dashboard");
                    }}
                    className={cn(
                      "block w-full px-4 py-3 text-left text-xs transition-colors hover:bg-surface-hover",
                      m.unread ? "bg-surface-subtle" : "bg-surface"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-ink">{m.title}</p>
                      <span className="shrink-0 text-[11px] text-ink-muted">
                        {m.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-ink-secondary">{m.preview}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile menu */}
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
            <Avatar name={coachName} bgColor="#262626" size="sm" />
            <span className="hidden text-[13px] font-medium text-ink sm:inline">
              {coachName}
            </span>
            <ChevronDown className="hidden h-3.5 w-3.5 text-ink-muted sm:block" aria-hidden="true" />
          </button>

          {profileOpen && (
            <div className="tp-popover-in origin-top-right absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-lg z-40">
              <div className="mb-1 border-b border-line px-3 py-2">
                <p className="text-xs font-semibold text-ink">{coachName}</p>
                <p className="truncate text-[11px] text-ink-muted">
                  {demoUser?.email ?? "coach@garudaputra.fc"}
                </p>
              </div>
              <Link
                href="/parent"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-ink-secondary hover:bg-surface-hover hover:text-ink"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Pindah ke POV Orang Tua", "Switch to Parent POV")}
              </Link>
              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-ink-secondary hover:bg-surface-hover hover:text-ink"
              >
                <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Pengaturan", "Settings")}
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
