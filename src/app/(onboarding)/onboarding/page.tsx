import type { Metadata } from "next";
import { OnboardingWizard } from "@/features/onboarding/onboarding-wizard";

export const metadata: Metadata = {
  title: "Team Onboarding",
  description:
    "Set up your Football 11v11, Mini Soccer 7v7/8v8, or Futsal 5v5 team on TaktikPro.",
};

export default function OnboardingPage() {
  return <OnboardingWizard />;
}
