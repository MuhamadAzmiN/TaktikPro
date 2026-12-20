"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, Plus, Search, Shield } from "lucide-react";
import {
  INITIAL_MATCHES,
  type MatchCompetitionType,
  type MatchRecord,
} from "@/data/mock/matches";
import { MONO_PLAYERS } from "@/data/mock/monochrome-dashboard";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";
import { useLanguage } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "taktikpro-matches-v1";

export function MatchesView({
  defaultTab = "all",
}: {
  defaultTab?: "all" | "fixtures" | "results";
}) {
  const { t } = useLanguage();
  const [matches, setMatches] = useState<MatchRecord[]>(INITIAL_MATCHES);
  const [tab, setTab] = useState<"all" | "fixtures" | "results">(defaultTab);
  const [query, setQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);

  // Create form
  const [opponent, setOpponent] = useState("");
  const [date, setDate] = useState("2025-08-02");
  const [time, setTime] = useState("15:30");
  const [venue, setVenue] = useState("Emirates Stadium");
  const [isHome, setIsHome] = useState(true);
  const [competition, setCompetition] = useState<MatchCompetitionType>("Friendly");
  const [formation, setFormation] = useState("4-3-3");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MatchRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setMatches(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = (next: MatchRecord[]) => {
    setMatches(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const filtered = matches.filter((m) => {
    if (tab === "fixtures" && m.status !== "Scheduled") return false;
    if (tab === "results" && m.status !== "Completed") return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      m.opponent.toLowerCase().includes(q) ||
      m.competition.toLowerCase().includes(q) ||
      m.venue.toLowerCase().includes(q)
    );
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opponent.trim() || !date || !venue.trim()) {
      setError("Please fill opponent name, date, and venue.");
      return;
    }
    const short = opponent
      .trim()
      .split(/\s+/)
      .slice(0, 3)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 3);
    const created: MatchRecord = {
      id: `m-${Date.now()}`,
      date,
      dateLabel: date,
      time,
      opponent: opponent.trim(),
      opponentShort: short || "OPP",
      venue: venue.trim(),
      isHome,
      competition,
      status: "Scheduled",
      formation,
      lineup: MONO_PLAYERS.slice(0, 11).map((p) => p.shortName),
      substitutes: MONO_PLAYERS.slice(11, 16).map((p) => p.shortName),
      timeline: [],
      notes: notes.trim() || "Match preparation pending.",
    };
    persist([created, ...matches]);
    setOpponent("");
    setNotes("");
    setError(null);
    setCreateOpen(false);
  };

  const scheduledCount = matches.filter((m) => m.status === "Scheduled").length;
  const completedCount = matches.filter((m) => m.status === "Completed").length;
  const winsCount = matches.filter(
    (m) => m.status === "Completed" && m.score && m.score.for > m.score.against
  ).length;

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Pusat Pertandingan", "Match Center")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {t("Pertandingan", "Matches")}
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {t(
              "Kelola jadwal, hasil laga, susunan starter, dan catatan persiapan pertandingan.",
              "Manage fixtures, results, starting lineups, and matchday preparation notes."
            )}
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="self-start sm:self-auto"
          onClick={() => setCreateOpen(true)}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("Jadwalkan laga", "Schedule match")}
        </Button>
      </div>

      {/* Unified Summary Strip */}
      <section className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-xl border border-line bg-surface">
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Mendatang", "Upcoming")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {scheduledCount}
          </p>
        </div>
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Selesai", "Completed")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {completedCount}
          </p>
        </div>
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Menang", "Wins")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {winsCount}
          </p>
        </div>
      </section>

      {/* Main List Panel */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-col gap-3 border-b border-line px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1 rounded-lg border border-line bg-surface-subtle p-0.5">
            {(
              [
                { id: "all", label: "All Matches" },
                { id: "fixtures", label: "Fixtures" },
                { id: "results", label: "Results" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  tab === t.id
                    ? "bg-brand text-brand-fg"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-60">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search matches"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search opponent or venue..."
              className="h-9 w-full rounded-lg border border-line bg-surface-subtle pl-8 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none"
            />
          </div>
        </div>

        <ul className="divide-y divide-line">
          {filtered.length === 0 ? (
            <li className="px-5 py-10 text-center text-sm text-ink-secondary">
              No matches found.
            </li>
          ) : (
            filtered.map((match) => (
              <li key={match.id}>
                <Link
                  href={`/matches/${match.id}`}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-surface-hover sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ClubCrest
                      shortName={match.opponentShort}
                      size="md"
                      variant="light"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display text-sm font-bold text-ink">
                          Arsenal vs {match.opponent}
                        </p>
                        <Badge variant="neutral">{match.competition}</Badge>
                        <Badge variant={match.status === "Completed" ? "brand" : "neutral"}>
                          {match.isHome ? "Home" : "Away"}
                        </Badge>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-xs text-ink-secondary">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {match.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {match.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {match.venue}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Shield className="h-3 w-3" aria-hidden="true" />
                          {match.formation}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {match.status === "Completed" && match.score ? (
                      <span className="rounded-lg bg-brand px-3 py-1 font-display text-sm font-bold text-brand-fg tabular-nums">
                        {match.score.for} - {match.score.against}
                      </span>
                    ) : (
                      <span className="rounded-lg border border-line bg-surface-subtle px-3 py-1 text-xs font-semibold text-ink">
                        Prepare
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            ))
          )}
        </ul>
      </section>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule a match</DialogTitle>
            <DialogDescription>
              Create a new fixture for Arsenal. Lineups and notes can be edited on
              the match detail page.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="m-opp">Opponent name</Label>
              <Input
                id="m-opp"
                value={opponent}
                onChange={(e) => setOpponent(e.target.value)}
                placeholder="e.g. Nusantara FC"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="m-date">Date</Label>
                <Input id="m-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="m-time">Kickoff</Label>
                <Input id="m-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="m-venue">Venue</Label>
                <Input id="m-venue" value={venue} onChange={(e) => setVenue(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="m-comp">Competition</Label>
                <select
                  id="m-comp"
                  value={competition}
                  onChange={(e) => setCompetition(e.target.value as MatchCompetitionType)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="Friendly">Friendly</option>
                  <option value="Premier League">Premier League</option>
                  <option value="Champions League">Champions League</option>
                  <option value="Tournament">Tournament</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="m-form">Formation</Label>
                <select
                  id="m-form"
                  value={formation}
                  onChange={(e) => setFormation(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="4-3-3">4-3-3</option>
                  <option value="4-2-3-1">4-2-3-1</option>
                  <option value="4-4-2">4-4-2</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="m-ha">Side</Label>
                <select
                  id="m-ha"
                  value={isHome ? "home" : "away"}
                  onChange={(e) => setIsHome(e.target.value === "home")}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="home">Home</option>
                  <option value="away">Away</option>
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="m-notes">Preparation notes</Label>
              <textarea
                id="m-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Key opponent threats, kit color, or tactical focus"
                className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
            </div>
            {error && <p className="text-xs font-medium text-red-700">{error}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save match
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
