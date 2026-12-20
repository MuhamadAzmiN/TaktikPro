"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  MONO_CLUBS,
  MONO_LAST_MATCH,
  MONO_NEXT_MATCH,
  MONO_PLAYERS,
} from "@/data/mock/monochrome-dashboard";
import { TeamHeader } from "@/components/dashboard-mono/team-header";
import { SquadPanel } from "@/components/dashboard-mono/squad-panel";
import { MatchCard } from "@/components/dashboard-mono/match-cards";
import {
  MatchPerformanceChart,
  TeamFormChart,
} from "@/components/dashboard-mono/charts";
import {
  NextTrainingPanel,
  TeamStatisticsPanel,
} from "@/components/dashboard-mono/right-panels";
import {
  RecentActivity,
  UpcomingSchedule,
} from "@/components/dashboard-mono/bottom-panels";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type CenterTab = "overview" | "form" | "development";

const CENTER_TABS: { id: CenterTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "form", label: "Team Form" },
  { id: "development", label: "Player Development" },
];

export function MainDashboard() {
  const [activeClubId, setActiveClubId] = useState(MONO_CLUBS[0].id);
  const [activeTab, setActiveTab] = useState<CenterTab>("overview");

  const activeClub =
    MONO_CLUBS.find((c) => c.id === activeClubId) ?? MONO_CLUBS[0];

  const topDevelopments = [...MONO_PLAYERS]
    .sort((a, b) => b.trend - a.trend)
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-[1440px]">
      <TeamHeader activeClub={activeClub} onSelectClub={setActiveClubId} />

      {/* Main 3-zone grid matching the attached reference proportions */}
      <div className="grid gap-4 xl:grid-cols-12">
        {/* LEFT COLUMN: Full-height Squad Panel */}
        <div className="xl:col-span-3">
          <SquadPanel totalCount={activeClub.playersCount} />
        </div>

        {/* CENTER + RIGHT AREA */}
        <div className="flex flex-col gap-4 xl:col-span-9">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* CENTER PANEL: Tabs + Match Cards + Charts */}
            <div className="flex flex-col gap-4 rounded-xl border border-[#E5E5E5] bg-white p-4 lg:col-span-8">
              {/* Tabs */}
              <div
                className="flex flex-wrap items-center gap-6 border-b border-[#E5E5E5]"
                role="tablist"
                aria-label="Team overview tabs"
              >
                {CENTER_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "relative pb-2.5 text-[14px] transition-colors",
                        active
                          ? "font-semibold text-[#111111]"
                          : "font-medium text-[#737373] hover:text-[#111111]"
                      )}
                    >
                      {tab.label}
                      {active && (
                        <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#111111]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {activeTab === "overview" && (
                <>
                  <div className="grid gap-4 md:grid-cols-2">
                    <MatchCard match={MONO_NEXT_MATCH} />
                    <MatchCard match={MONO_LAST_MATCH} />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <MatchPerformanceChart />
                    <TeamFormChart />
                  </div>
                </>
              )}

              {activeTab === "form" && (
                <div className="space-y-4">
                  <TeamFormChart compact={false} />
                  <MatchPerformanceChart />
                </div>
              )}

              {activeTab === "development" && (
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-[15px] font-bold text-[#111111]">
                      Recent Rating Progression
                    </h3>
                    <Link
                      href="/squad"
                      className="text-xs font-medium text-[#111111] hover:underline"
                    >
                      Open full squad
                    </Link>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-[#E5E5E5] bg-[#F8F8F8] text-[11px] font-medium text-[#595959]">
                        <tr>
                          <th className="px-3 py-2.5">Player</th>
                          <th className="px-2 py-2.5">Pos</th>
                          <th className="px-2 py-2.5 text-center">Attendance</th>
                          <th className="px-2 py-2.5 text-center">G / A</th>
                          <th className="px-2 py-2.5 text-right">Rating</th>
                          <th className="px-3 py-2.5 text-right">Trend</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E5E5]">
                        {topDevelopments.map((p) => (
                          <tr key={p.id} className="hover:bg-[#F8F8F8]">
                            <td className="px-3 py-2.5">
                              <div className="flex items-center gap-2.5">
                                <Avatar
                                  name={p.name}
                                  bgColor={p.shade}
                                  size="sm"
                                  className="grayscale"
                                />
                                <div>
                                  <p className="font-semibold text-[#111111]">
                                    {p.name}
                                  </p>
                                  <p className="text-[11px] text-[#737373]">
                                    #{p.number} · Age {p.age}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-2 py-2.5 font-medium text-[#595959]">
                              {p.position}
                            </td>
                            <td className="px-2 py-2.5 text-center text-[#111111] tabular-nums">
                              {p.attendance}%
                            </td>
                            <td className="px-2 py-2.5 text-center text-[#595959] tabular-nums">
                              {p.goals} / {p.assists}
                            </td>
                            <td className="px-2 py-2.5 text-right font-semibold text-[#111111] tabular-nums">
                              {p.rating.toFixed(1)}
                            </td>
                            <td className="px-3 py-2.5 text-right tabular-nums">
                              <span className="inline-flex items-center gap-0.5 rounded-full border border-[#E5E5E5] bg-[#F8F8F8] px-2 py-0.5 text-[11px] font-semibold text-[#111111]">
                                {p.trend >= 0 ? (
                                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                ) : (
                                  <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
                                )}
                                {p.trend >= 0 ? `+${p.trend.toFixed(1)}` : p.trend.toFixed(1)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Next Training + Team Statistics */}
            <div className="flex flex-col gap-4 lg:col-span-4">
              <NextTrainingPanel club={activeClub} />
              <TeamStatisticsPanel club={activeClub} />
            </div>
          </div>

          {/* BOTTOM SECTION: Upcoming Schedule + Recent Activity */}
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <UpcomingSchedule />
            </div>
            <div className="lg:col-span-5">
              <RecentActivity />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
