import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Shield, Users } from "lucide-react";
import { MONO_CLUBS } from "@/data/mock/monochrome-dashboard";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Team Profile",
  description: "Club identity, season details, and format configuration.",
};

export default function TeamProfilePage() {
  const club = MONO_CLUBS[0];
  const goalDiff = club.goalsFor - club.goalsAgainst;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <p className="text-xs font-medium text-ink-muted">Team Management</p>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
          Team Profile
        </h1>
      </div>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-6">
          <div className="flex items-center gap-4">
            <ClubCrest shortName={club.shortName} size="xl" variant="dark" />
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                {club.name}
              </h2>
              <p className="text-sm text-ink-secondary">
                {club.category} · {club.formatLabel} · Season {club.season}
              </p>
            </div>
          </div>

          <Button variant="outline" size="sm" asChild>
            <Link href="/settings">Edit team settings</Link>
          </Button>
        </div>

        <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Registered Squad
            </dt>
            <dd className="mt-1 font-display text-xl font-bold text-ink tabular-nums">
              {club.playersCount} Players
            </dd>
          </div>
          <div className="p-5">
            <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Season Record
            </dt>
            <dd className="mt-1 font-display text-xl font-bold text-ink tabular-nums">
              {club.wins}W {club.draws}D {club.losses}L ({goalDiff >= 0 ? `+${goalDiff}` : goalDiff})
            </dd>
          </div>
          <div className="p-5">
            <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Primary Ground
            </dt>
            <dd className="mt-1 font-display text-xl font-bold text-ink">
              Emirates Stadium
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
