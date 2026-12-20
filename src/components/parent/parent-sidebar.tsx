"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  CalendarCheck2,
  Check,
  ChevronDown,
  Home,
  Mail,
  Receipt,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { PARENT_CHILDREN, type ParentChild } from "@/data/mock/parent-portal";
import { useParentStore } from "@/lib/parent-store";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Avatar } from "@/components/ui/avatar";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ParentNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

function ChildSwitcher({
  activeChild,
  onSelectChild,
}: {
  activeChild: ParentChild;
  onSelectChild: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);

  const { t } = useLanguage();

  return (
    <div className="relative px-3.5 pb-4">
      <p className="mb-1.5 px-1 text-[10px] font-semibold tracking-[0.1em] text-[#A3A3A3] uppercase">
        {t("Memantau Anak", "Viewing Child")}
      </p>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Active child: ${activeChild.name}`}
        className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-[#262626] bg-[#111111] px-2.5 py-2.5 text-left transition-colors hover:bg-[#1A1A1A]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Avatar name={activeChild.name} bgColor={activeChild.shade} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold leading-tight text-white">
              {activeChild.name}
            </p>
            <p className="mt-0.5 truncate text-[11px] leading-tight text-[#A3A3A3]">
              #{activeChild.number} · {activeChild.position} · {activeChild.clubName}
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
          {PARENT_CHILDREN.map((child) => {
            const selected = child.id === activeChild.id;
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => {
                  onSelectChild(child.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                  selected
                    ? "bg-white text-[#111111]"
                    : "text-[#E5E5E5] hover:bg-[#1D1D1D] hover:text-white"
                )}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Avatar name={child.name} bgColor={child.shade} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{child.name}</p>
                    <p
                      className={cn(
                        "truncate text-[11px]",
                        selected ? "text-[#595959]" : "text-[#A3A3A3]"
                      )}
                    >
                      #{child.number} · {child.position}
                    </p>
                  </div>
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

export function ParentSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const activeChildId = useParentStore((s) => s.activeChildId);
  const setActiveChildId = useParentStore((s) => s.setActiveChildId);
  const messages = useParentStore((s) => s.messages);
  const invoices = useParentStore((s) => s.invoices);
  const { t } = useLanguage();

  const activeChild =
    PARENT_CHILDREN.find((c) => c.id === activeChildId) ?? PARENT_CHILDREN[0];
  const unreadCount = messages.filter((m) => m.unread).length;
  const unpaidCount = invoices.filter((i) => i.status === "Unpaid").length;

  const navItems: ParentNavItem[] = [
    { label: t("Ringkasan", "Overview"), href: "/parent", icon: Home },
    { label: t("Jadwal & RSVP", "Schedule & RSVP"), href: "/parent/schedule", icon: CalendarCheck2 },
    { label: t("Perkembangan", "Progress"), href: "/parent/progress", icon: TrendingUp },
    { label: t("Pertandingan", "Matches"), href: "/parent/matches", icon: Trophy },
    { label: t("Pesan", "Messages"), href: "/parent/messages", icon: Mail, badge: unreadCount },
    { label: t("Iuran & Dokumen", "Fees & Docs"), href: "/parent/billing", icon: Receipt, badge: unpaidCount },
  ];

  return (
    <div
      className="flex h-full w-[228px] flex-col bg-[#050505] text-white"
      style={{ colorScheme: "dark" }}
    >
      <div className="flex h-16 shrink-0 items-center px-4">
        <Link
          href="/parent"
          onClick={onNavigate}
          className="inline-flex items-center focus-visible:outline-none"
        >
          <BrandLogo variant="light" size="sm" />
        </Link>
      </div>

      <ChildSwitcher activeChild={activeChild} onSelectChild={setActiveChildId} />

      <nav
        className="dark-scroll flex-1 overflow-y-auto px-3 pb-4"
        aria-label="Parent portal navigation"
      >
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/parent"
                ? pathname === "/parent"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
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
                        isActive
                          ? "bg-[#111111] text-white"
                          : "bg-[#262626] text-white"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-[#222222] px-3 py-3">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex h-10 items-center gap-3 rounded-lg border border-[#262626] bg-[#111111] px-3 text-[13px] font-medium text-[#E5E5E5] transition-colors hover:bg-[#1D1D1D] hover:text-white"
        >
          <ArrowLeftRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{t("Tampilan Pelatih", "Coach View")}</span>
        </Link>
      </div>
    </div>
  );
}
