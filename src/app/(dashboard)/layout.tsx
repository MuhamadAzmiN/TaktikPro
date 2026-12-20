import { DashboardLayout } from "@/components/dashboard-mono/dashboard-layout";

export default function AppDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
