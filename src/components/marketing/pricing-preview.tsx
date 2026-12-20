"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Grassroots Free",
    description: "For amateur and community teams getting organized.",
    monthly: 0,
    annual: 0,
    badge: null,
    cta: "Start Free",
    href: "/register",
    features: [
      "1 team (11v11, 7v7, 8v8, or Futsal 5v5)",
      "Up to 25 registered players",
      "Match schedule & starting lineup builder",
      "Basic attendance log",
      "3 saved tactical boards",
    ],
  },
  {
    name: "Club Pro",
    description: "For serious coaches, competitive clubs, and futsal teams.",
    monthly: 19,
    annual: 15,
    badge: null,
    cta: "Get Started",
    href: "/register?plan=pro",
    features: [
      "Up to 4 teams across any sport format",
      "Unlimited players & staff accounts",
      "Full player evaluations & match history",
      "Training program, drill library & session planner",
      "Unlimited tactical boards + PNG export",
    ],
  },
  {
    name: "Academy & SSB",
    description: "For multi-age academies and semi-pro club operations.",
    monthly: 49,
    annual: 39,
    badge: null,
    cta: "Register Academy",
    href: "/register?plan=academy",
    features: [
      "Unlimited squads & age-group pathways",
      "Role-based access (Head, Assistant, Manager, Captain)",
      "Development reports & attendance analytics",
      "Custom sport formats & club templates",
      "Priority onboarding support",
    ],
  },
];

export function PricingPreview() {
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      <div className="mb-8 flex items-center justify-center gap-3">
        <span
          className={cn(
            "text-sm font-medium",
            !annual ? "text-ink" : "text-ink-secondary"
          )}
        >
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Toggle annual billing"
          onClick={() => setAnnual((prev) => !prev)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer",
            annual ? "bg-brand" : "bg-slate-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform",
              annual ? "translate-x-5.5" : "translate-x-1"
            )}
          />
        </button>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-medium",
            annual ? "text-ink" : "text-ink-secondary"
          )}
        >
          Annual
          <Badge variant="brand" className="text-[10px]">
            Save 20%
          </Badge>
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          const featured = plan.name === "Club Pro";
          return (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col justify-between rounded-xl border bg-surface p-6",
                featured
                  ? "border-brand ring-1 ring-brand/20"
                  : "border-line"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {plan.name}
                  </h3>
                  {plan.badge && <Badge variant="brand">{plan.badge}</Badge>}
                </div>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  {plan.description}
                </p>

                <div className="mt-5 flex items-baseline gap-1 border-y border-line py-4">
                  <span className="font-display text-3xl font-bold tracking-tight text-ink tabular-nums">
                    ${price}
                  </span>
                  <span className="text-sm text-ink-secondary">
                    / month{price > 0 && annual ? ", billed yearly" : ""}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Button
                  variant={featured ? "primary" : "outline"}
                  className="w-full"
                  asChild
                >
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
