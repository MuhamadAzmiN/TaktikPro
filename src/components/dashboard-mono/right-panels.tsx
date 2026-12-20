import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin, Shield, Target, TrendingUp } from "lucide-react";
import type { MonoClub } from "@/data/mock/monochrome-dashboard";
import { WinRateDonut } from "@/components/dashboard-mono/charts";

export function NextTrainingPanel({ club }: { club: MonoClub }) {
  return (
    <section className="rounded-xl border border-[#E5E5E5] bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-[15px] font-bold text-[#111111]">
          Next Training
        </h2>
        <span className="rounded-full border border-[#E5E5E5] bg-[#F8F8F8] px-2.5 py-0.5 text-[11px] font-medium text-[#595959]">
          {club.nextTraining.category}
        </span>
      </div>

      <h3 className="mt-3 font-display text-[15px] font-semibold text-[#111111]">
        {club.nextTraining.title}
      </h3>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div className="space-y-1.5 text-[12px] text-[#595959]">
          <p className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
            <span>{club.nextTraining.date}</span>
          </p>
          <p className="flex items-center gap-2 tabular-nums">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
            <span>{club.nextTraining.timeRange}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
            <span>{club.nextTraining.location}</span>
          </p>
        </div>

        <Link
          href="/training"
          aria-label="Open training session planner"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F8F8F8] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function TeamStatisticsPanel({ club }: { club: MonoClub }) {
  const goalDiff = club.goalsFor - club.goalsAgainst;
  const winRate =
    club.id === "garuda-fc"
      ? 67
      : club.matchesCount
      ? Math.round((club.wins / club.matchesCount) * 100)
      : 0;

  return (
    <section className="flex-1 rounded-xl border border-[#E5E5E5] bg-white p-4">
      <h2 className="font-display text-[15px] font-bold text-[#111111]">
        Team Statistics{" "}
        <span className="font-sans text-[11px] font-normal text-[#737373]">
          (Season)
        </span>
      </h2>

      {/* 4-column summary */}
      <div className="mt-4 grid grid-cols-4 gap-2 border-b border-[#E5E5E5] pb-4 text-center tabular-nums">
        <div>
          <p className="font-display text-xl font-bold text-[#111111]">
            {club.matchesCount}
          </p>
          <p className="text-[11px] text-[#737373]">Matches</p>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-[#111111]">
            {club.wins}
          </p>
          <p className="text-[11px] text-[#737373]">Wins</p>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-[#111111]">
            {club.draws}
          </p>
          <p className="text-[11px] text-[#737373]">Draw</p>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-[#111111]">
            {club.losses}
          </p>
          <p className="text-[11px] text-[#737373]">Loss</p>
        </div>
      </div>

      {/* Donut + Goals breakdown */}
      <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:items-center">
        <WinRateDonut percentage={winRate} />

        <div className="w-full flex-1 space-y-2.5 text-[12px]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[#595959]">
              <Target className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
              Goals For
            </span>
            <span className="font-semibold text-[#111111] tabular-nums">
              {club.goalsFor}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[#E5E5E5] pt-2.5">
            <span className="inline-flex items-center gap-1.5 text-[#595959]">
              <Shield className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
              Goals Against
            </span>
            <span className="font-semibold text-[#111111] tabular-nums">
              {club.goalsAgainst}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[#E5E5E5] pt-2.5">
            <span className="inline-flex items-center gap-1.5 text-[#595959]">
              <TrendingUp className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
              Goal Difference
            </span>
            <span className="font-semibold text-[#111111] tabular-nums">
              {goalDiff >= 0 ? `+${goalDiff}` : goalDiff}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
