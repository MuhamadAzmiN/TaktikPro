import type { Metadata } from "next";
import { PortalDashboard } from "@/components/dashboard-mono/portal-dashboard";

export const metadata: Metadata = {
  title: "Portal",
  description:
    "Arsenal football portal: Inbox, Next Match, Team Form, League Table, and Team Overview.",
};

export default function DashboardPage() {
  return <PortalDashboard />;
}
