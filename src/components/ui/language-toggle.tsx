"use client";

import { useLanguage, type AppLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  const options: { value: AppLanguage; label: string; aria: string }[] = [
    { value: "id", label: "ID", aria: "Gunakan Bahasa Indonesia" },
    { value: "en", label: "EN", aria: "Switch to English" },
  ];

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex h-9 items-center rounded-lg border border-line bg-surface-subtle p-0.5",
        className
      )}
    >
      {options.map((opt) => {
        const active = lang === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLang(opt.value)}
            aria-pressed={active}
            aria-label={opt.aria}
            className={cn(
              "h-full rounded-md px-2 text-[11px] font-semibold tracking-wide transition-colors",
              active
                ? "bg-brand text-brand-fg"
                : "text-ink-muted hover:text-ink"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
