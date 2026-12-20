"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Light mode" : "Dark mode"}
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface-subtle text-ink transition-colors hover:bg-surface-hover",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-[17px] w-[17px]" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon className="h-[17px] w-[17px]" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
}
