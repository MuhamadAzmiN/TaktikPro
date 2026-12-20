import type { Metadata } from "next";
import { AnalyticsView } from "@/components/analytics/analytics-view";

export const metadata: Metadata = {
  title: "Analysis",
  description:
    "Team performance, attendance trends, player development, and match analysis.",
};

export default function AnalyticsPage() {
  return <AnalyticsView />;
}
