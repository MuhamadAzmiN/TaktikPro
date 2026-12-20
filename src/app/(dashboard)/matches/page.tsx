import type { Metadata } from "next";
import { MatchesView } from "@/components/matches/matches-view";

export const metadata: Metadata = {
  title: "Matches",
  description: "Match schedule, fixtures, results, and lineups.",
};

export default function MatchesPage() {
  return <MatchesView defaultTab="all" />;
}
