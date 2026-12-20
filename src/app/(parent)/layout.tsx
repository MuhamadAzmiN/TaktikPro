import { ParentLayout } from "@/components/parent/parent-layout";

export default function ParentRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ParentLayout>{children}</ParentLayout>;
}
