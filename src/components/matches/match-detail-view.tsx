"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MapPin, Save } from "lucide-react";
import { INITIAL_MATCHES, type MatchRecord } from "@/data/mock/matches";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "taktikpro-matches-v1";

export function MatchDetailView({ matchId }: { matchId: string }) {
  const [matches, setMatches] = useState<MatchRecord[]>(INITIAL_MATCHES);
  const [loaded, setLoaded] = useState(false);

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
    setLoaded(true);
  }, []);

  const match = matches.find((m) => m.id === matchId);
  const [draftNotes, setDraftNotes] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!loaded && !match) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center text-sm text-ink-secondary">
        Loading match details...
      </div>
    );
  }

  if (!match) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center">
        <div className="rounded-xl border border-line bg-surface p-8">
          <h1 className="font-display text-xl font-bold text-ink">Match not found</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            This fixture may have been deleted from your schedule.
          </p>
          <Button variant="primary" size="sm" className="mt-4" asChild>
            <Link href="/matches">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Matches
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const notesValue = draftNotes ?? match.notes;

  const handleSaveNotes = () => {
    const nextList = matches.map((m) =>
      m.id === match.id ? { ...m, notes: notesValue } : m
    );
    setMatches(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage write errors
    }
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <Link
        href="/matches"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Matches
      </Link>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-col items-center justify-between gap-5 border-b border-line bg-[#0A0A0A] px-6 py-8 text-white sm:flex-row">
          <div className="flex flex-1 flex-col items-center text-center">
            <ClubCrest shortName="ARS" size="xl" variant="dark" />
            <p className="mt-2 font-display text-lg font-bold">Arsenal</p>
          </div>

          <div className="text-center">
            <Badge variant="dark">{match.competition}</Badge>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums">
              {match.score ? `${match.score.for} - ${match.score.against}` : "VS"}
            </p>
            <p className="mt-1 text-xs text-[#A3A3A3]">
              {match.status} · {match.formation}
            </p>
          </div>

          <div className="flex flex-1 flex-col items-center text-center">
            <ClubCrest shortName={match.opponentShort} size="xl" variant="light" />
            <p className="mt-2 font-display text-lg font-bold">{match.opponent}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 px-6 py-3 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {match.dateLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {match.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {match.venue} ({match.isHome ? "Home" : "Away"})
          </span>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="rounded-xl border border-line bg-surface p-5 lg:col-span-5">
          <div className="flex items-center justify-between pb-3">
            <h2 className="font-display text-base font-bold text-ink">
              Starting XI ({match.formation})
            </h2>
            <Link href="/tactical" className="text-xs font-medium text-ink hover:underline">
              Open Tactics
            </Link>
          </div>
          <ol className="divide-y divide-line text-sm">
            {match.lineup.map((name, idx) => (
              <li key={name} className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2.5">
                  <span className="w-5 text-xs text-ink-muted tabular-nums">
                    {idx + 1}.
                  </span>
                  <span className="font-medium text-ink">{name}</span>
                </span>
                <span className="text-xs text-ink-muted">Starter</span>
              </li>
            ))}
          </ol>

          <h3 className="mt-5 border-t border-line pt-4 text-xs font-semibold text-ink">
            Substitutes ({match.substitutes.length})
          </h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {match.substitutes.map((name) => (
              <span
                key={name}
                className="rounded-full border border-line bg-surface-subtle px-2.5 py-1 text-xs text-ink-secondary"
              >
                {name}
              </span>
            ))}
          </div>
        </section>

        <div className="space-y-5 lg:col-span-7">
          <section className="rounded-xl border border-line bg-surface p-5">
            <h2 className="font-display text-base font-bold text-ink">
              Match Timeline
            </h2>
            {match.timeline.length === 0 ? (
              <p className="mt-3 text-sm text-ink-secondary">
                No events recorded yet. Kickoff scheduled for {match.dateLabel} at{" "}
                {match.time}.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {match.timeline.map((ev) => (
                  <li key={ev.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="w-9 rounded bg-surface-subtle py-0.5 text-center text-xs font-bold text-ink tabular-nums">
                        {ev.minute}&apos;
                      </span>
                      <div>
                        <p className="font-semibold text-ink">{ev.player}</p>
                        <p className="text-xs text-ink-secondary">{ev.detail}</p>
                      </div>
                    </div>
                    <Badge variant={ev.type === "Goal" ? "navy" : "neutral"}>
                      {ev.type}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between pb-3">
              <h2 className="font-display text-base font-bold text-ink">
                Match Notes
              </h2>
              {savedNotice && (
                <span className="text-xs font-medium text-ink">Saved</span>
              )}
            </div>
            <textarea
              rows={5}
              value={notesValue}
              onChange={(e) => setDraftNotes(e.target.value)}
              className="w-full rounded-lg border border-line bg-surface-subtle px-3 py-2 text-sm text-ink focus:border-ink focus:bg-surface focus:outline-none"
            />
            <div className="mt-3 flex justify-end">
              <Button variant="primary" size="sm" onClick={handleSaveNotes}>
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                Save notes
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
