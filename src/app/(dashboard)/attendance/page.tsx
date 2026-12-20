import type { Metadata } from "next";
import { AttendanceView } from "@/components/attendance/attendance-view";

export const metadata: Metadata = {
  title: "Attendance",
  description: "Track roll calls and player attendance rates for trainings and matches.",
};

export default function AttendancePage() {
  return <AttendanceView />;
}
