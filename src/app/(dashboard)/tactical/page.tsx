import type { Metadata } from "next";
import { TacticsWorkspace } from "@/components/tactical/tactics-workspace";

export const metadata: Metadata = {
  title: "Tactics Board",
  description:
    "Interactive React Konva tactical workspace for Football 11v11, Mini Soccer 7v7/8v8, and Futsal 5v5.",
};

export default function TacticalPage() {
  return <TacticsWorkspace />;
}
