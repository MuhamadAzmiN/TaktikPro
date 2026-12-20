import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function ModulePlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const label = slug
    .map((part) => part.replace(/-/g, " "))
    .map((part) => part.replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(" / ");

  const phaseLabel =
    slug[0] === "tactical" || slug[0] === "analytics" || slug[0] === "ai-coach"
      ? "Phase 5"
      : "Phase 4";

  return (
    <div className="mx-auto max-w-2xl py-12">
      <div className="rounded-xl border border-line bg-surface p-8 text-center">
        <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
          <Construction className="h-5 w-5" />
        </div>
        <div className="mt-4">
          <Badge variant="neutral">{phaseLabel} Module</Badge>
        </div>
        <h1 className="mt-3 font-display text-2xl font-bold text-ink">{label}</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
          This workspace route is wired into the TaktikPro navigation shell and
          scheduled for implementation in {phaseLabel}. Your seeded squad and team
          switcher are live on the Dashboard right now.
        </p>
        <div className="mt-6">
          <Button variant="primary" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
