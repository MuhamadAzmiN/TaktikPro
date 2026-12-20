import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardList,
  Compass,
  MessageSquare,
  Trophy,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TacticalShowcase } from "@/components/marketing/tactical-showcase";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore TaktikPro modules: Squad Management, Match Center, Training Center, Tactical Board, Analytics, and AI Coach.",
};

const FEATURE_MODULES = [
  {
    id: "squad",
    icon: Users,
    eyebrow: "Squad Management",
    title: "Football Manager-inspired squad clarity",
    description:
      "Replace scattered spreadsheets with a compact, sortable player table covering jersey numbers, positions, age, preferred foot, attendance, status, and coach evaluation scores.",
    bullets: [
      "Search, filter by position, and sort columns instantaneously",
      "Multi-sport position codes including GK, CB, CDM, CAM, FIXO, ALA, PIVO",
      "Dedicated player profiles with attributes, attendance history, and coach notes",
      "Add and edit players with validated forms",
    ],
  },
  {
    id: "matches",
    icon: Trophy,
    eyebrow: "Match Center",
    title: "Structured fixtures, lineups, and results",
    description:
      "Track every upcoming match and historical result with venue details, home/away tags, starting XI or starting five selections, substitute benches, and matchday notes.",
    bullets: [
      "Opponent records, kickoff times, and venue tracking",
      "Format-aware starting lineups (11v11, 7v7, 8v8, Futsal 5v5)",
      "Match detail timeline for goals, cards, and key events",
      "Post-match review notes linked directly to squad attendance",
    ],
  },
  {
    id: "training",
    icon: ClipboardList,
    eyebrow: "Training Center",
    title: "Calendar, drill library, and session planner",
    description:
      "Build disciplined weekly training cycles tailored to technical, tactical, physical, or goalkeeper objectives with automatic duration calculations.",
    bullets: [
      "Monthly, weekly, and daily calendar views for trainings and matches",
      "Searchable drill library filtered by category, difficulty, and player count",
      "Reorderable session planner with total duration tally",
      "Favorite drills and reusable custom exercises",
    ],
  },
  {
    id: "analytics",
    icon: BarChart3,
    eyebrow: "Performance & Analytics",
    title: "Evidence-led coaching decisions",
    description:
      "Understand attendance consistency, player evaluation trends, match outcomes, and training frequency using clean, purposeful data visualizations.",
    bullets: [
      "Attendance trends by week and individual player",
      "Evaluation score snapshots across physical, technical, and tactical traits",
      "Win / Draw / Loss progression and clean-sheet tracking",
      "Printable summary reports for club meetings",
    ],
  },
  {
    id: "ai-coach",
    icon: MessageSquare,
    eyebrow: "AI Coach (API-ready)",
    title: "Practical prompts for busy coaching staffs",
    description:
      "Structured interfaces for training session drafts, drill suggestions, and tactical matchups. Current demo outputs are clearly marked while the service layer prepares for live AI integration.",
    bullets: [
      "Training Planner prompt workflow",
      "Drill Recommendation explorer",
      "Tactical Assistant matchup cards",
      "Transparently labeled demonstration data",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="bg-canvas">
      <section className="border-b border-line bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="brand">Platform Overview</Badge>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Every workflow a modern football or futsal staff needs.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            TaktikPro brings squad management, match preparation, training design,
            and tactical planning into one coherent system built around real pitch
            formats.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="primary" asChild>
              <Link href="/register">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/solutions">Explore by team type</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {FEATURE_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                id={mod.id}
                className="grid gap-6 rounded-xl border border-line bg-surface p-6 lg:grid-cols-12 lg:p-8 scroll-mt-24"
              >
                <div className="lg:col-span-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand">
                    {mod.eyebrow}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-ink sm:text-2xl">
                    {mod.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {mod.description}
                  </p>
                </div>
                <div className="flex items-center lg:col-span-7">
                  <ul className="grid w-full gap-3 sm:grid-cols-2">
                    {mod.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 rounded-lg border border-line bg-surface-subtle p-3.5 text-sm text-ink"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tactical board showcase anchor */}
        <div id="tactical" className="mt-14 scroll-mt-24">
          <div className="mb-6 flex items-center gap-2.5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-navy text-white">
              <Compass className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Interactive Tactical Center Preview
              </h2>
              <p className="text-sm text-ink-secondary">
                Switch between 11v11, Mini Soccer 7v7/8v8, and Futsal 5v5 below.
              </p>
            </div>
          </div>
          <TacticalShowcase />
        </div>
      </section>
    </div>
  );
}
