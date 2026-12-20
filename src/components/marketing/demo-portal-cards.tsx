"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { DEMO_ACCOUNTS, type DemoAccountPreset } from "@/services/auth-service";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";
import { cn } from "@/lib/utils";

export function DemoPortalCards({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const setDemoUser = useTaktikStore((s) => s.setDemoUser);
  const setActiveFormat = useTaktikStore((s) => s.setActiveFormat);
  const { t } = useLanguage();

  const metaById: Record<
    string,
    {
      crest: string;
      roleLabel: string;
      scope: string;
      ctaLabel: string;
      boardLabel?: string;
      crestVariant: "dark" | "light";
    }
  > = {
    football: {
      crest: "ARS",
      crestVariant: "dark",
      roleLabel: t("Sepak Bola 11v11", "Football 11v11"),
      scope: t("Pelatih · Arsenal · 24 pemain", "Coach · Arsenal · 24 players"),
      ctaLabel: t("Buka Demo", "Open Demo"),
      boardLabel: t("Papan 11v11", "11v11 Board"),
    },
    basketball: {
      crest: "GSW",
      crestVariant: "dark",
      roleLabel: t("Basket 5v5", "Basketball 5v5"),
      scope: t("Pelatih · Golden State Warriors · PG-C", "Coach · Golden State Warriors · PG-C"),
      ctaLabel: t("Buka Demo", "Open Demo"),
      boardLabel: t("Lapangan 5v5", "5v5 Court"),
    },
    parent: {
      crest: "HM",
      crestVariant: "light",
      roleLabel: t("Orang Tua / Wali", "Parent / Guardian"),
      scope: t("Hendra Maulana · Pantau 2 anak", "Hendra Maulana · 2 linked children"),
      ctaLabel: t("Portal Wali", "Parent View"),
    },
  };

  const launchDemo = (account: DemoAccountPreset, destination: string) => {
    setDemoUser(account.user);
    if (account.defaultFormat) {
      setActiveFormat(account.defaultFormat);
    }
    router.push(destination);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_8px_30px_-18px_rgba(0,0,0,0.22)] dark:shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-subtle px-5 py-3">
        <span className="text-xs font-semibold text-ink">
          {t("Masuk Demo Instan (1 Klik)", "Instant Demo Access (1 Click)")}
        </span>
        <span className="text-[11px] text-ink-secondary">
          {t("Sandi:", "Password:")}{" "}
          <code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
            Taktik2026!
          </code>
        </span>
      </div>

      <ul className="divide-y divide-line">
        {DEMO_ACCOUNTS.map((account) => {
          const meta = metaById[account.id] ?? metaById.football;

          return (
            <li
              key={account.id}
              className={cn(
                "flex flex-col gap-3.5 px-5 py-4 transition-colors hover:bg-surface-subtle sm:flex-row sm:items-center sm:justify-between",
                compact && "py-3.5"
              )}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <ClubCrest
                  shortName={meta.crest}
                  size="md"
                  variant={meta.crestVariant}
                  className="shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-bold leading-snug text-ink">
                    {meta.roleLabel}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-ink-secondary">
                    {meta.scope}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-ink-muted">
                    {account.email}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 pl-[52px] sm:pl-0">
                {meta.boardLabel && (
                  <button
                    type="button"
                    onClick={() => launchDemo(account, "/tactical")}
                    className="inline-flex h-9 items-center rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover"
                  >
                    {meta.boardLabel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => launchDemo(account, account.redirectTo)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-xs font-semibold text-brand-fg transition-colors hover:bg-brand-hover"
                >
                  <span>{meta.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
