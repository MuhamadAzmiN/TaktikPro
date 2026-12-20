import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story and design philosophy behind TaktikPro: modern football and futsal management software.",
};

const PRINCIPLES = [
  {
    title: "Built around the real game",
    description:
      "Every label, table column, and pitch ratio respects football terminology, not generic HR or project-management jargon renamed with a ball icon.",
  },
  {
    title: "Density with clarity",
    description:
      "Inspired by Football Manager, coaches want to scan an entire squad quickly. We use compact tables, crisp typography, and deliberate whitespace instead of bloated card grids.",
  },
  {
    title: "One platform across formats",
    description:
      "Real coaches work across grass 11v11, synthetic 7v7/8v8, and indoor futsal 5v5. Switching formats should adapt the workspace automatically.",
  },
  {
    title: "Ready to scale from day one",
    description:
      "Simple enough for an amateur captain on matchday evening, structured cleanly for multi-squad academies and future Supabase persistence.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas">
      <section className="border-b border-line bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Badge variant="brand">About TaktikPro</Badge>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Professional coaching software shouldn&apos;t require a pro club budget.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Most football and futsal teams still bounce between chat threads,
            spreadsheets, and screenshot sketches to run training and prepare for
            matches. TaktikPro combines the structured clarity of serious football
            management tools with the usability of modern web software.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-xl font-bold text-ink">
          Our design &amp; product principles
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-line bg-surface p-6"
            >
              <h3 className="font-display text-base font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-sidebar-border bg-sidebar p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">
            Development Roadmap
          </p>
          <h3 className="mt-2 font-display text-xl font-bold">
            Phased, disciplined delivery
          </h3>
          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-5">
            {[
              { phase: "Phase 1", label: "Design system, Public site & Auth", active: true },
              { phase: "Phase 2", label: "Onboarding & Squad Setup", active: false },
              { phase: "Phase 3", label: "App Shell & Dashboard", active: false },
              { phase: "Phase 4", label: "Squad, Match & Training", active: false },
              { phase: "Phase 5", label: "Konva Board, Analytics & AI", active: false },
            ].map((step) => (
              <div
                key={step.phase}
                className={
                  step.active
                    ? "rounded-lg border border-white/40 bg-white/15 p-3"
                    : "rounded-lg border border-sidebar-border bg-white/5 p-3 text-slate-400"
                }
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white">
                  {step.phase}
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-100">
                  {step.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <Button variant="primary" asChild>
              <Link href="/register">
                Create a demo account
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
