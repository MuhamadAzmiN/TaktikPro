"use client";

import { useState } from "react";
import { MONO_CLUBS } from "@/data/mock/monochrome-dashboard";
import { useTaktikStore } from "@/lib/store";
import type { SportFormatId } from "@/types";
import { AppSidebar } from "@/components/dashboard-mono/app-sidebar";
import { TopNavigation } from "@/components/dashboard-mono/top-navigation";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

const CLUB_TO_FORMAT: Record<string, SportFormatId> = {
  "garuda-fc": "football-11",
  "garuda-futsal": "futsal-5",
  "garuda-mini-7": "mini-7",
  "garuda-hoops": "basketball-5",
};

const FORMAT_TO_CLUB: Partial<Record<SportFormatId, string>> = {
  "football-11": "garuda-fc",
  "futsal-5": "garuda-futsal",
  "mini-7": "garuda-mini-7",
  "basketball-5": "garuda-hoops",
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeFormat = useTaktikStore((s) => s.activeFormat);
  const setActiveFormat = useTaktikStore((s) => s.setActiveFormat);

  const activeClubId = FORMAT_TO_CLUB[activeFormat] ?? MONO_CLUBS[0].id;
  const activeClub =
    MONO_CLUBS.find((c) => c.id === activeClubId) ?? MONO_CLUBS[0];

  const handleSelectClub = (clubId: string) => {
    const nextFormat = CLUB_TO_FORMAT[clubId];
    if (nextFormat) setActiveFormat(nextFormat);
  };

  return (
    <div className="flex min-h-screen w-full bg-canvas text-ink">
      {/* Desktop persistent monochrome black sidebar */}
      <aside className="sticky top-0 hidden h-screen shrink-0 border-r border-transparent dark:border-[#1F1F1F] lg:block">
        <AppSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          activeClub={activeClub}
          onSelectClub={handleSelectClub}
        />
      </aside>

      {/* Mobile drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="max-w-[240px] border-[#262626] bg-[#050505] p-0"
        >
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <AppSidebar
            collapsed={false}
            onToggleCollapse={() => {}}
            activeClub={activeClub}
            onSelectClub={handleSelectClub}
            onNavigate={() => setMobileOpen(false)}
            hideCollapseButton
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavigation onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-5 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
