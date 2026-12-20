import type { Metadata } from "next";
import { PlayerProfileView } from "@/components/squad/player-profile-view";

export const metadata: Metadata = {
  title: "Player Profile",
  description: "Attributes, attendance history, evaluation scores, and coach notes.",
};

export default async function PlayerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PlayerProfileView playerId={id} />;
}
