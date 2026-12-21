import type { Metadata } from "next";
import { TacticsWorkspace } from "@/components/tactical/tactics-workspace";

export const metadata: Metadata = {
  title: "Taktik",
  description:
    "Interactive Football Tactics & Animation Learning Center untuk pelatih dan pemain usia dini (SSB).",
};

export default function TacticalPage() {
  return <TacticsWorkspace />;
}
