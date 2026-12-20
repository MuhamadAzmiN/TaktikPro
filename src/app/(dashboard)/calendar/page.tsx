import type { Metadata } from "next";
import { CalendarView } from "@/components/calendar/calendar-view";

export const metadata: Metadata = {
  title: "Calendar",
  description: "Monthly, weekly, and agenda view for team training and matches.",
};

export default function CalendarPage() {
  return <CalendarView />;
}
