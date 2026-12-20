import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const HIGHLIGHTS = [
  "Football 11v11, Mini Soccer 7v7 & 8v8, and Futsal 5v5",
  "Squad availability, attendance, and evaluation tracking",
  "Dedicated tactical board workspace with formation presets",
  "Built for head coaches, assistants, captains, and managers",
];

export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-12">
      {/* Left dark navy editorial panel */}
      <aside className="pitch-grid-dark relative hidden flex-col justify-between border-r border-sidebar-border p-10 text-white lg:col-span-5 lg:flex xl:p-12">
        <div className="flex items-center justify-between">
          <Link href="/">
            <BrandLogo variant="light" />
          </Link>
          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
            Coach Workspace
          </span>
        </div>

        <div className="my-auto py-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/90">
            Multi-Sport Management
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white">
            Structured like a dugout. Built like modern software.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Bring squad lists, match preparation, training plans, and tactical
            shapes into one disciplined workspace.
          </p>

          <ul className="mt-8 space-y-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/90" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Compact squad readiness snapshot */}
          <div className="mt-10 rounded-lg border border-sidebar-border bg-navy/70 p-4">
            <div className="flex items-center justify-between border-b border-sidebar-border pb-2.5">
              <span className="text-xs font-semibold text-white">
                Arsenal · Matchday Prep
              </span>
              <span className="rounded bg-brand/20 px-1.5 py-0.5 text-[11px] font-medium text-slate-100">
                11v11 · 4-3-3
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-left">
              <div>
                <p className="text-[11px] text-slate-400">Fit Squad</p>
                <p className="mt-0.5 font-display text-lg font-bold text-white tabular-nums">
                  21 / 24
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Attendance</p>
                <p className="mt-0.5 font-display text-lg font-bold text-white/90 tabular-nums">
                  88%
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Avg Rating</p>
                <p className="mt-0.5 font-display text-lg font-bold text-white tabular-nums">
                  7.4
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Demo environment: no live Supabase backend connected in Phase 1.
        </p>
      </aside>

      {/* Right light form area */}
      <main className="flex flex-col bg-canvas px-4 py-8 sm:px-8 lg:col-span-7 lg:px-14">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
          <div className="lg:hidden">
            <BrandLogo variant="dark" size="sm" />
          </div>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:p-8">
            <div className="mb-6">
              <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-ink-secondary">{description}</p>
            </div>

            {children}
          </div>

          {footer && <div className="mt-5 text-center text-sm text-ink-secondary">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
