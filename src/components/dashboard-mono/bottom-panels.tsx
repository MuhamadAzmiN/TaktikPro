import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, Trophy, Users } from "lucide-react";
import {
  MONO_RECENT_ACTIVITY,
  MONO_UPCOMING_SCHEDULE,
} from "@/data/mock/monochrome-dashboard";
import { ClubCrest } from "@/components/dashboard-mono/club-crest";

export function UpcomingSchedule() {
  return (
    <section className="rounded-xl border border-[#E5E5E5] bg-white p-4">
      <div className="flex items-center justify-between gap-2 pb-3">
        <h2 className="font-display text-[15px] font-bold text-[#111111]">
          Upcoming Schedule
        </h2>
        <Link
          href="/fixtures"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] hover:underline"
        >
          See All
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>

      <ul className="divide-y divide-[#E5E5E5]">
        {MONO_UPCOMING_SCHEDULE.map((item) => (
          <li key={item.id}>
            <Link
              href="/matches"
              className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-[12px] transition-colors hover:bg-[#F8F8F8] px-1 rounded-lg"
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                <span className="w-[104px] shrink-0 font-medium text-[#111111]">
                  {item.date}
                </span>
                <span className="w-11 shrink-0 text-[#595959] tabular-nums">
                  {item.time}
                </span>
                <span className="flex min-w-0 items-center gap-2 font-medium text-[#111111]">
                  <ClubCrest shortName={item.short} size="sm" variant="light" />
                  <span className="truncate">{item.opponent}</span>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-[#E5E5E5] bg-[#F8F8F8] px-2.5 py-0.5 text-[11px] font-medium text-[#595959]">
                  {item.type}
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const ACTIVITY_ICON = {
  users: Users,
  calendar: Calendar,
  trophy: Trophy,
};

export function RecentActivity() {
  return (
    <section className="rounded-xl border border-[#E5E5E5] bg-white p-4">
      <div className="flex items-center justify-between gap-2 pb-3">
        <h2 className="font-display text-[15px] font-bold text-[#111111]">
          Recent Activity
        </h2>
        <Link
          href="/analytics/reports"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] hover:underline"
        >
          See All
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>

      <ul className="divide-y divide-[#E5E5E5]">
        {MONO_RECENT_ACTIVITY.map((item) => {
          const Icon = ACTIVITY_ICON[item.icon];
          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 py-2.5 text-[12px]"
            >
              <span className="flex min-w-0 items-center gap-2.5 text-[#111111]">
                <Icon
                  className="h-4 w-4 shrink-0 text-[#595959]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="truncate font-medium">{item.text}</span>
              </span>
              <span className="shrink-0 text-[11px] text-[#737373]">
                {item.time}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
