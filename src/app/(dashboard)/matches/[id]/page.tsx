import type { Metadata } from "next";
import { MatchDetailView } from "@/components/matches/match-detail-view";

export const metadata: Metadata = {
  title: "Match Detail",
  description: "Starting lineup, match timeline, score, and preparation notes.",
};

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <MatchDetailView matchId={id} />;
}
