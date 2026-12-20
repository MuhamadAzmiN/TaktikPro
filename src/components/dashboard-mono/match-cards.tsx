import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import type { MonoMatch } from "@/data/mock/monochrome-dashboard";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";

export function MatchCard({ match }: { match: MonoMatch }) {
  const isCompleted = match.status === "Completed";

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-[15px] font-bold text-[#111111]">
            {isCompleted ? "Last Match" : "Next Match"}
          </h3>
          <span className="rounded-full border border-[#E5E5E5] bg-[#F8F8F8] px-2.5 py-0.5 text-[11px] font-medium text-[#595959]">
            {isCompleted ? "Completed" : match.type}
          </span>
        </div>

        {/* Crests + VS */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex flex-1 flex-col items-center text-center">
            <ClubCrest shortName={match.homeShort} size="lg" variant="light" />
            <p className="mt-1.5 text-[12px] font-semibold text-[#111111] truncate max-w-[100px]">
              {match.homeTeam}
            </p>
          </div>

          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
            VS
          </span>

          <div className="flex flex-1 flex-col items-center text-center">
            <ClubCrest shortName={match.awayShort} size="lg" variant="light" />
            <p className="mt-1.5 text-[12px] font-semibold text-[#111111] truncate max-w-[100px]">
              {match.awayTeam}
            </p>
          </div>
        </div>

        {/* Score for completed match */}
        {isCompleted && match.score && (
          <p className="mt-2.5 text-center font-display text-[26px] font-bold tracking-tight text-[#111111] tabular-nums">
            {match.score.home} - {match.score.away}
          </p>
        )}
      </div>

      {/* Footer metadata */}
      <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#E5E5E5] pt-3">
        <div className="space-y-1 text-[12px] text-[#595959]">
          <p className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
            <span>{match.date}</span>
          </p>
          {isCompleted && match.scorers ? (
            match.scorers.map((s) => (
              <p key={`${s.name}-${s.minute}`} className="flex items-center gap-1.5 text-[#111111]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#111111]" aria-hidden="true" />
                <span>{s.name}</span>
                <span className="text-[#737373] tabular-nums">({s.minute})</span>
              </p>
            ))
          ) : (
            <>
              <p className="flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
                <span>{match.time}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
                <span>{match.venue}</span>
              </p>
            </>
          )}
        </div>

        {!isCompleted && (
          <Link
            href="/matches"
            aria-label="Open match details"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F8F8F8] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
