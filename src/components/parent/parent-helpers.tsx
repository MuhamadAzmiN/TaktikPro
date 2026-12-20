"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  PARENT_CHILDREN,
  type ChildEvalPoint,
  type ParentChild,
  type RsvpStatus,
} from "@/data/mock/parent-portal";
import { useTheme } from "@/components/ui/theme-provider";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function getActiveChild(childId: string): ParentChild {
  return PARENT_CHILDREN.find((c) => c.id === childId) ?? PARENT_CHILDREN[0];
}

export function formatIdr(amount: number): string {
  return `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;
}

export function RsvpBadge({ status }: { status: RsvpStatus }) {
  const { t } = useLanguage();
  const styles: Record<RsvpStatus, string> = {
    going: "bg-brand text-brand-fg border-brand",
    excused: "bg-surface-subtle text-ink border-line-strong",
    sick: "bg-surface-subtle text-ink border-line-strong",
    pending: "bg-surface text-ink-secondary border-dashed border-line-strong",
  };
  const labels: Record<RsvpStatus, string> = {
    going: t("Hadir", "Going"),
    excused: t("Izin", "Excused"),
    sick: t("Sakit", "Sick"),
    pending: t("Perlu RSVP", "Needs RSVP"),
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        styles[status]
      )}
    >
      {labels[status]}
    </span>
  );
}

export function ParentEvalChart({
  data,
  height = 200,
}: {
  data: ChildEvalPoint[];
  height?: number;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const strokeColor = isDark ? "#F5F5F5" : "#111111";
  const gridColor = isDark ? "#262626" : "#E5E5E5";
  const tickColor = isDark ? "#A3A3A3" : "#737373";
  const tooltipBg = isDark ? "#171717" : "#FFFFFF";
  const tooltipBorder = isDark ? "#2E2E2E" : "#E5E5E5";

  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="parentEvalFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={strokeColor} stopOpacity={isDark ? 0.2 : 0.14} />
              <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: tickColor }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[5.5, 9]}
            tick={{ fontSize: 11, fill: tickColor }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: tooltipBg,
              border: `1px solid ${tooltipBorder}`,
              borderRadius: 10,
              fontSize: 12,
              color: strokeColor,
            }}
          />
          <Area
            type="monotone"
            dataKey="rating"
            name="Match Rating"
            stroke={strokeColor}
            strokeWidth={2}
            fill="url(#parentEvalFill)"
            dot={{ r: 3, fill: strokeColor, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: strokeColor }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
