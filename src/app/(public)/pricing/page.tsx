import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PricingPreview } from "@/components/marketing/pricing-preview";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { LANDING_FAQS } from "@/data/mock";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent plans for amateur teams, competitive clubs, and academies.",
};

const COMPARISON_ROWS = [
  { feature: "Teams per workspace", free: "1", pro: "Up to 4", academy: "Unlimited" },
  { feature: "All sport formats (11v11, 7v7, 8v8, Futsal)", free: true, pro: true, academy: true },
  { feature: "Squad table & player profiles", free: "Up to 25", pro: "Unlimited", academy: "Unlimited" },
  { feature: "Match schedule & lineups", free: true, pro: true, academy: true },
  { feature: "Saved tactical boards", free: "3", pro: "Unlimited", academy: "Unlimited" },
  { feature: "Training programs & session planner", free: false, pro: true, academy: true },
  { feature: "Player evaluation & reports", free: false, pro: true, academy: true },
  { feature: "Role-based staff permissions", free: false, pro: true, academy: true },
  { feature: "Custom sport formats", free: false, pro: false, academy: true },
];

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm font-medium text-ink">{value}</span>;
  }
  return value ? (
    <Check className="mx-auto h-4 w-4 text-brand" />
  ) : (
    <Minus className="mx-auto h-4 w-4 text-ink-muted" />
  );
}

export default function PricingPage() {
  return (
    <div className="bg-canvas">
      <section className="border-b border-line bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge variant="brand">Pricing</Badge>
          <h1 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Plans built to grow with your club.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-ink-secondary">
            Start free for your primary squad. No credit card required during the
            Phase 1 demonstration preview.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <PricingPreview />

        {/* Comparison Table */}
        <div className="mt-16 overflow-hidden rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-6 py-4">
            <h2 className="font-display text-lg font-bold text-ink">
              Feature comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-surface-subtle text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                <tr>
                  <th className="px-6 py-3">Capability</th>
                  <th className="px-4 py-3 text-center">Grassroots Free</th>
                  <th className="px-4 py-3 text-center text-brand">Club Pro</th>
                  <th className="px-4 py-3 text-center">Academy &amp; SSB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-surface-subtle/60">
                    <td className="px-6 py-3 font-medium text-ink">{row.feature}</td>
                    <td className="px-4 py-3 text-center">
                      <CellValue value={row.free} />
                    </td>
                    <td className="px-4 py-3 text-center bg-brand-soft/30">
                      <CellValue value={row.pro} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <CellValue value={row.academy} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="mb-6 text-center font-display text-2xl font-bold text-ink">
            Billing &amp; platform FAQ
          </h2>
          <FaqAccordion items={LANDING_FAQS} />
        </div>
      </section>
    </div>
  );
}
