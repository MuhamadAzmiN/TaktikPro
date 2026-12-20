"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Calendar,
  Check,
  ChevronDown,
  ClipboardList,
  Compass,
  Database,
  Home,
  Inbox,
  Mail,
  Search,
  Settings,
  Shield,
  Trophy,
  Users,
} from "lucide-react";
import { MONO_CLUBS, type MonoClub } from "@/data/mock/monochrome-dashboard";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";
import { BrandLogo } from "@/components/layout/brand-logo";
import { usePortalStore, type PortalTab, useClubMessages } from "@/lib/portal-store";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
  portalTab?: PortalTab;
}

export function TeamSelector({
  activeClub,
  onSelectClub,
}: {
  activeClub: MonoClub;
  onSelectClub: (clubId: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative px-3.5 pb-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Active team: ${activeClub.name}`}
        className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-[#262626] bg-[#111111] px-2.5 py-2.5 text-left transition-colors hover:bg-[#1A1A1A]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <ClubCrest shortName={activeClub.shortName} size="md" variant="dark" />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold leading-tight text-white">
              {activeClub.name}
            </p>
            <p className="mt-0.5 truncate text-[11px] leading-tight text-[#A3A3A3]">
              {activeClub.formatLabel}
            </p>
          </div>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-[#A3A3A3] transition-transform",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="tp-popover-in origin-top absolute left-3.5 right-3.5 top-full z-40 mt-1.5 rounded-xl border border-[#262626] bg-[#111111] p-1.5 shadow-xl">
          {MONO_CLUBS.map((club) => {
            const selected = club.id === activeClub.id;
            return (
              <button
                key={club.id}
                type="button"
                onClick={() => {
                  onSelectClub(club.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                  selected
                    ? "bg-white text-[#111111] font-semibold"
                    : "text-[#E5E5E5] hover:bg-[#1E1E1E]"
                )}
              >
                <div className="min-w-0">
                  <p className="truncate">{club.name}</p>
                  <p
                    className={cn(
                      "text-[11px] font-normal",
                      selected ? "text-[#595959]" : "text-[#A3A3A3]"
                    )}
                  >
                    {club.formatLabel}
                  </p>
                </div>
                {selected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeClub: MonoClub;
  onSelectClub: (clubId: string) => void;
  onNavigate?: () => void;
  hideCollapseButton?: boolean;
}

export function AppSidebar({
  activeClub,
  onSelectClub,
  onNavigate,
}: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const messages = useClubMessages();
  const activeTab = usePortalStore((s) => s.activeTab);
  const setActiveTab = usePortalStore((s) => s.setActiveTab);
  const { t } = useLanguage();

  const unreadCount = messages.filter((m) => m.unread).length;

  const primaryItems: NavItemConfig[] = [
    { id: "portal", label: t("Beranda", "Portal"), href: "/dashboard", icon: Home, portalTab: "overview" },
    { id: "squad", label: t("Skuad", "Squad"), href: "/squad", icon: Users },
    { id: "staff", label: t("Staf", "Staff"), href: "/staff", icon: Shield },
    { id: "attendance", label: t("Absensi", "Attendance"), href: "/attendance", icon: ClipboardList },
    { id: "matches", label: t("Pertandingan", "Matches"), href: "/matches", icon: Trophy },
    { id: "calendar", label: t("Kalender", "Calendar"), href: "/calendar", icon: Calendar },
    { id: "tactics", label: t("Taktik", "Tactics"), href: "/tactical", icon: Compass },
    { id: "analysis", label: t("Analisis", "Analysis"), href: "/analytics", icon: BarChart3 },
  ];

  const secondaryItems: NavItemConfig[] = [
    {
      id: "inbox",
      label: t("Kotak Masuk", "Inbox"),
      href: "/dashboard",
      icon: Inbox,
      badge: unreadCount,
      portalTab: "inbox",
    },
    { id: "messages", label: t("Pesan", "Messages"), href: "/dashboard", icon: Mail, portalTab: "inbox" },
    { id: "shortlist", label: t("Daftar Pantau", "Shortlist"), href: "/squad", icon: Search },
    { id: "club", label: t("Profil Klub", "Club Profile"), href: "/team-profile", icon: Database },
  ];

  const renderItem = (item: NavItemConfig) => {
    const Icon = item.icon;
    const isActive = item.portalTab
      ? pathname === "/dashboard" &&
        (item.portalTab === "overview"
          ? activeTab === "overview" || activeTab === "news" || activeTab === "tasks"
          : activeTab === item.portalTab && item.id === "inbox")
      : pathname === item.href ||
        (item.href !== "/dashboard" && pathname.startsWith(item.href));

    const handleClick = (e: React.MouseEvent) => {
      if (item.portalTab) {
        e.preventDefault();
        setActiveTab(item.portalTab);
        if (pathname !== "/dashboard") router.push("/dashboard");
      }
      onNavigate?.();
    };

    return (
      <li key={item.id}>
        <Link
          href={item.href}
          onClick={handleClick}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "flex h-10 items-center justify-between gap-2 rounded-lg px-3 text-[13.5px] font-medium transition-colors",
            isActive
              ? "bg-white text-[#111111] font-semibold"
              : "text-[#E5E5E5] hover:bg-[#171717] hover:text-white"
          )}
        >
          <span className="flex min-w-0 items-center gap-3">
            <Icon
              className={cn(
                "h-[18px] w-[18px] shrink-0",
                isActive ? "text-[#111111]" : "text-[#D4D4D4]"
              )}
              strokeWidth={isActive ? 2.1 : 1.75}
              aria-hidden="true"
            />
            <span className="truncate">{item.label}</span>
          </span>
          {typeof item.badge === "number" && item.badge > 0 && (
            <span
              className={cn(
                "inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums",
                isActive ? "bg-[#111111] text-white" : "bg-[#262626] text-white"
              )}
            >
              {item.badge}
            </span>
          )}
        </Link>
      </li>
    );
  };

  return (
    <div
      className="flex h-full w-[228px] flex-col bg-[#050505] text-white"
      style={{ colorScheme: "dark" }}
    >
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center px-4">
        <Link
          href="/dashboard"
          onClick={() => {
            setActiveTab("overview");
            onNavigate?.();
          }}
          className="inline-flex items-center focus-visible:outline-none"
        >
          <BrandLogo variant="light" size="sm" />
        </Link>
      </div>

      {/* Team selector */}
      <TeamSelector activeClub={activeClub} onSelectClub={onSelectClub} />

      {/* Navigation */}
      <nav
        className="dark-scroll flex-1 overflow-y-auto px-3 pb-4"
        aria-label="Main dashboard navigation"
      >
        <ul className="space-y-1">{primaryItems.map(renderItem)}</ul>

        <div className="my-4 border-t border-[#222222]" />

        <ul className="space-y-1">{secondaryItems.map(renderItem)}</ul>
      </nav>

      {/* Bottom Settings */}
      <div className="shrink-0 border-t border-[#222222] px-3 py-3">
        <Link
          href="/settings"
          onClick={onNavigate}
          className={cn(
            "flex h-10 items-center gap-3 rounded-lg px-3 text-[13.5px] font-medium transition-colors",
            pathname.startsWith("/settings")
              ? "bg-white text-[#111111] font-semibold"
              : "text-[#E5E5E5] hover:bg-[#171717] hover:text-white"
          )}
        >
          <Settings className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>{t("Pengaturan", "Settings")}</span>
        </Link>
      </div>
    </div>
  );
}
