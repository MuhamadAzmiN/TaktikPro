"use client";

import { useState } from "react";
import { Check, Moon, Sun, UserPlus } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { useLanguage } from "@/lib/i18n";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface MemberRow {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Invited";
}

const INITIAL_MEMBERS: MemberRow[] = [
  { id: "mb-1", name: "Andi Pratama", email: "coach@garudaputra.fc", role: "Head Coach", status: "Active" },
  { id: "mb-2", name: "Bimo Nugroho", email: "bimo@garudaputra.fc", role: "Assistant Coach", status: "Active" },
  { id: "mb-3", name: "Darmawan Putra", email: "manager@garudaputra.fc", role: "Team Manager", status: "Active" },
  { id: "mb-4", name: "Rizky Pratama", email: "rizky@garudaputra.fc", role: "Captain", status: "Active" },
];

export function SettingsView({
  defaultTab = "team",
}: {
  defaultTab?: "team" | "members" | "subscription";
}) {
  const { theme, setTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [tab, setTab] = useState<"team" | "members" | "subscription">(defaultTab);

  // Team settings state
  const [clubName, setClubName] = useState("Arsenal");
  const [category, setCategory] = useState("Amateur");
  const [season, setSeason] = useState("2025/2026");
  const [venue, setVenue] = useState("Emirates Stadium");
  const [format, setFormat] = useState("Football 11v11");
  const [savedMsg, setSavedMsg] = useState(false);

  // Members state
  const [members, setMembers] = useState<MemberRow[]>(INITIAL_MEMBERS);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Assistant Coach");

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(true);
    window.setTimeout(() => setSavedMsg(false), 2000);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setMembers((prev) => [
      ...prev,
      {
        id: `mb-${Date.now()}`,
        name: inviteEmail.split("@")[0],
        email: inviteEmail.trim(),
        role: inviteRole,
        status: "Invited",
      },
    ]);
    setInviteEmail("");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <p className="text-xs font-medium text-ink-muted">{t("Konfigurasi", "Configuration")}</p>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
          {t("Pengaturan", "Settings")}
        </h1>
        <p className="mt-0.5 text-sm text-ink-secondary">
          {t(
            "Kelola profil tim, tampilan, bahasa, peran staf, dan paket langganan.",
            "Manage team profile, appearance, language, staff roles, and subscription plan."
          )}
        </p>
      </div>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-6 border-b border-line px-5" role="tablist">
          {(
            [
              { id: "team", label: t("Pengaturan Tim", "Team Settings") },
              { id: "members", label: t("Anggota & Peran", "Members & Roles") },
              { id: "subscription", label: t("Langganan", "Subscription") },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative shrink-0 py-3.5 text-[13.5px] transition-colors",
                  active
                    ? "font-semibold text-ink"
                    : "font-medium text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-ink" />
                )}
              </button>
            );
          })}
        </div>

        {tab === "team" && (
          <form onSubmit={handleSaveTeam} className="space-y-6 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="set-name">{t("Nama klub", "Club name")}</Label>
                <Input id="set-name" value={clubName} onChange={(e) => setClubName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-format">{t("Format olahraga", "Sport format")}</Label>
                <select
                  id="set-format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink"
                >
                  <option>Football 11v11</option>
                  <option>Mini Soccer 7v7</option>
                  <option>Mini Soccer 8v8</option>
                  <option>Futsal 5v5</option>
                  <option>Basketball 5v5</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-cat">{t("Kategori", "Category")}</Label>
                <Input id="set-cat" value={category} onChange={(e) => setCategory(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-season">{t("Musim", "Season")}</Label>
                <Input id="set-season" value={season} onChange={(e) => setSeason(e.target.value)} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="set-venue">{t("Lapangan utama", "Primary ground")}</Label>
                <Input id="set-venue" value={venue} onChange={(e) => setVenue(e.target.value)} />
              </div>
            </div>

            {/* Language */}
            <div className="border-t border-line pt-5">
              <h2 className="text-sm font-semibold text-ink">{t("Bahasa", "Language")}</h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                {t("Pilih bahasa tampilan aplikasi.", "Choose display language for this browser.")}
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setLang("id")}
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors",
                    lang === "id"
                      ? "border-brand bg-brand text-brand-fg"
                      : "border-line bg-surface text-ink hover:bg-surface-hover"
                  )}
                >
                  Bahasa Indonesia
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors",
                    lang === "en"
                      ? "border-brand bg-brand text-brand-fg"
                      : "border-line bg-surface text-ink hover:bg-surface-hover"
                  )}
                >
                  English
                </button>
              </div>
            </div>

            {/* Appearance */}
            <div className="border-t border-line pt-5">
              <h2 className="text-sm font-semibold text-ink">{t("Tampilan", "Appearance")}</h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                {t("Pilih tema monokrom Terang atau Gelap untuk browser ini.", "Choose Light or Dark monochrome theme for this browser.")}
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors",
                    theme === "light"
                      ? "border-brand bg-brand text-brand-fg"
                      : "border-line bg-surface-subtle text-ink"
                  )}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  Light Mode
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors",
                    theme === "dark"
                      ? "border-brand bg-brand text-brand-fg"
                      : "border-line bg-surface-subtle text-ink"
                  )}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  Dark Mode
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-line pt-5">
              {savedMsg && <span className="text-xs font-medium text-ink">Changes saved (demo)</span>}
              <Button type="submit" variant="primary" size="sm">
                Save settings
              </Button>
            </div>
          </form>
        )}

        {tab === "members" && (
          <div className="space-y-5 p-6">
            <form onSubmit={handleInvite} className="flex flex-col gap-2 sm:flex-row">
              <Input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="staff@yourclub.com"
                className="flex-1"
              />
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="h-10 rounded-md border border-line bg-surface px-3 text-sm text-ink"
              >
                <option>Assistant Coach</option>
                <option>Team Manager</option>
                <option>Captain</option>
                <option>Administrator</option>
              </select>
              <Button type="submit" variant="primary" size="sm" className="h-10">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Invite
              </Button>
            </form>

            <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
              {members.map((m) => (
                <li key={m.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Avatar name={m.name} bgColor="#262626" size="sm" className="grayscale" />
                    <div>
                      <p className="font-semibold text-ink">{m.name}</p>
                      <p className="text-xs text-ink-muted">{m.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-ink-secondary">{m.role}</span>
                    <Badge variant={m.status === "Active" ? "brand" : "neutral"}>
                      {m.status}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "subscription" && (
          <div className="p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface-subtle p-5">
              <div>
                <Badge variant="brand">Demo Workspace</Badge>
                <h2 className="mt-2 font-display text-lg font-bold text-ink">
                  Club Pro Plan ($15 / month billed yearly)
                </h2>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  Up to 4 teams, unlimited players, full Tactics Board, and Analytics.
                  No real billing is active in this frontend release.
                </p>
              </div>
              <Button variant="outline" size="sm">
                Manage billing
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { name: "Grassroots Free", price: "$0", features: ["1 team", "25 players", "3 tactical boards"] },
                { name: "Club Pro", price: "$15", current: true, features: ["4 teams", "Unlimited players", "Full Analytics & PNG export"] },
                { name: "Academy & SSB", price: "$39", features: ["Unlimited squads", "Staff roles", "Custom sport formats"] },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={cn(
                    "rounded-xl border p-5",
                    plan.current ? "border-ink bg-surface" : "border-line bg-surface-subtle/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-bold text-ink">{plan.name}</p>
                    {plan.current && <Badge variant="brand">Current</Badge>}
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-ink tabular-nums">
                    {plan.price}
                    <span className="text-xs font-normal text-ink-muted"> / mo</span>
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-ink-secondary">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
