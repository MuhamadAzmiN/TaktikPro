"use client";

import { useState } from "react";
import { ParentSidebar } from "@/components/parent/parent-sidebar";
import { ParentTopbar } from "@/components/parent/parent-topbar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

export function ParentLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-canvas text-ink">
      <aside className="sticky top-0 hidden h-screen shrink-0 border-r border-transparent dark:border-[#1F1F1F] lg:block">
        <ParentSidebar />
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="max-w-[240px] border-[#262626] bg-[#050505] p-0"
        >
          <SheetTitle className="sr-only">Parent navigation menu</SheetTitle>
          <ParentSidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <ParentTopbar onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-5 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
