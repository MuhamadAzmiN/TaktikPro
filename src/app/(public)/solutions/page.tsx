import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How amateur clubs, tarkam teams, SSB academies, mini soccer leagues, futsal squads, and independent coaches use TaktikPro.",
};

const SEGMENTS = [
  {
    id: "football-11",
    format: "Football 11v11",
    title: "Semi-Pro, Amateur & Tarkam Teams",
    summary:
      "Bring clear matchday squads, position depth, and fitness status to competitive local leagues and knockout tournaments.",
    benefits: [
      "Manage 20–30 player rosters with clean availability indicators",
      "Organize starting XIs, substitutes, and set-piece roles",
      "Share fixture details and venues across players quickly",
    ],
  },
  {
    id: "academies",
    format: "11v11 & 8v8",
    title: "Football Academies & SSB",
    summary:
      "Standardize player development across age groups with consistent attendance logs, technical evaluations, and structured training sessions.",
    benefits: [
      "Switch smoothly between U-12, U-15, and U-18 squads",
      "Track attendance trends and player evaluation scores per term",
      "Build reusable academy drill libraries by difficulty level",
    ],
  },
  {
    id: "mini-soccer",
    format: "Mini Soccer 7v7 & 8v8",
    title: "Community & Corporate Mini Soccer",
    summary:
      "Designed for fast-paced evening leagues where rolling substitutions, quick lineups, and reliable RSVP counts matter most.",
    benefits: [
      "Purpose-built 2-3-1, 3-2-1, and 3-3-1 formation templates",
      "Lightweight workflow that captains can run on a phone",
      "Match result archives and season goal tallies",
    ],
  },
  {
    id: "futsal-5",
    format: "Futsal 5v5",
    title: "Competitive & University Futsal Teams",
    summary:
      "Dedicated Fixo, Ala, and Pivo terminology with court proportions built specifically for 5-a-side tactics and pressing systems.",
    benefits: [
      "Diamond (1-2-1), Box (2-2), and rotation presets out of the box",
      "Fast switching between starting five and high-rotation bench units",
      "Kick-in and set-play planning on indoor court markings",
    ],
  },
  {
    id: "coaches",
    format: "Multi-Format",
    title: "Independent & Freelance Coaches",
    summary:
      "Carry your own drill library, session templates, and tactical notebook across every club, school, or clinic you coach.",
    benefits: [
      "Reusable session plans with accurate total time calculation",
      "Clean tactical boards ready for team talks and exports",
      "Consistent visual language that elevates your coaching presentation",
    ],
  },
  {
    id: "custom",
    format: "Custom Format",
    title: "School Festivals & Custom Tournaments",
    summary:
      "Need 6v6, 9v9, or modified youth rules? Define custom field player counts and position codes inside the same workspace.",
    benefits: [
      "Flexible squad size and position mapping",
      "Adaptable pitch layouts without juggling spreadsheets",
      "Ready to scale into standard 11v11 or Futsal anytime",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-canvas">
      <section className="border-b border-line bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="brand">Solutions</Badge>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Built for grassroots passion and professional discipline.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Whether you coach a Sunday tarkam squad, an indoor futsal five, or a
            multi-team youth academy, TaktikPro adapts its vocabulary and field
            geometry to match your game.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SEGMENTS.map((seg) => (
            <div
              key={seg.id}
              id={seg.id}
              className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 scroll-mt-24"
            >
              <div>
                <span className="inline-flex rounded bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">
                  {seg.format}
                </span>
                <h2 className="mt-3 font-display text-lg font-bold text-ink">
                  {seg.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {seg.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-4">
                  {seg.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-ink-secondary">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  Set up your team
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
