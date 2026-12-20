import type { Metadata } from "next";
import { StaffView } from "@/components/staff/staff-view";

export const metadata: Metadata = {
  title: "Coaches & Staff",
  description: "Manage coaching staff, licenses, medical support, and managers.",
};

export default function StaffPage() {
  return <StaffView />;
}
