import type { Metadata } from "next";
import { SquadView } from "@/components/squad/squad-view";

export const metadata: Metadata = {
  title: "Squad",
  description: "Manage squad players, positions, availability, and evaluations.",
};

export default function SquadPage() {
  return <SquadView />;
}
