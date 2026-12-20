"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  MONO_MATCH_PERFORMANCE,
  MONO_TEAM_FORM,
} from "@/data/mock/monochrome-dashboard";
import { useTheme } from "@/components/ui/theme-provider";

export function MatchPerformanceChart() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const resultColors = isDark
    ? { Win: "#F5F5F5", Draw: "#737373", Loss: "#2E2E2E" }
    : { Win: "#111111", Draw: "#BDBDBD", Loss: "#E5E5E5" };

  return (
    <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-4">
      <h3 className="font-display text-[15px] font-bold text-ink">
        Match Performance
      </h3>

      <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
          Win
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#BDBDBD] dark:bg-[#737373]" aria-hidden="true" />
          Draw
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#E5E5E5] dark:bg-[#2E2E2E] border border-line-strong" aria-hidden="true" />
          Loss
        </span>
      </div>

      <div className="mt-3 h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={MONO_MATCH_PERFORMANCE}
            margin={{ top: 4, right: 2, left: 2, bottom: 0 }}
            barCategoryGap="18%"
          >
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: isDark ? "#F5F5F5" : "#111111", fontSize: 11, fontWeight: 700 }}
            />
            <Tooltip
              cursor={{ fill: isDark ? "#1A1A1A" : "#F5F5F5" }}
              contentStyle={{
                backgroundColor: isDark ? "#F5F5F5" : "#050505",
                border: "none",
                borderRadius: "8px",
                color: isDark ? "#0A0A0A" : "#FFFFFF",
                fontSize: "12px",
                padding: "6px 10px",
              }}
              formatter={(_val, _name, item) => [
                item?.payload?.result ?? "",
                item?.payload?.opponent ?? "",
              ]}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {MONO_MATCH_PERFORMANCE.map((entry) => (
                <Cell key={entry.opponent} fill={resultColors[entry.result]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-5 pt-0.5 text-center text-[10px] text-ink-muted">
        {MONO_MATCH_PERFORMANCE.map((entry) => (
          <span key={entry.opponent} className="truncate">
            {entry.opponent}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TeamFormChart({ compact = true }: { compact?: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const strokeColor = isDark ? "#F5F5F5" : "#111111";

  return (
    <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-[15px] font-bold text-ink">
          Team Form{" "}
          <span className="font-sans text-[11px] font-normal text-ink-muted">
            (Last 10 Matches)
          </span>
        </h3>
      </div>

      <div className={compact ? "mt-3 h-40 w-full" : "mt-4 h-64 w-full"}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={MONO_TEAM_FORM}
            margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
          >
            <defs>
              <linearGradient id="monoFormFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity={isDark ? 0.2 : 0.14} />
                <stop offset="100%" stopColor={strokeColor} stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke={isDark ? "#262626" : "#E5E5E5"}
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: isDark ? "#A3A3A3" : "#737373", fontSize: 11 }}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 20, 40, 60, 80, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: isDark ? "#A3A3A3" : "#737373", fontSize: 11 }}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "#F5F5F5" : "#050505",
                border: "none",
                borderRadius: "8px",
                color: isDark ? "#0A0A0A" : "#FFFFFF",
                fontSize: "12px",
                padding: "6px 10px",
              }}
              formatter={(value) => [`${value}%`, "Form"]}
            />
            <Area
              type="linear"
              dataKey="form"
              stroke={strokeColor}
              strokeWidth={1.75}
              fill="url(#monoFormFill)"
              dot={{ r: 3.5, fill: isDark ? "#121212" : "#FFFFFF", stroke: strokeColor, strokeWidth: 2 }}
              activeDot={{ r: 5, fill: strokeColor, stroke: isDark ? "#121212" : "#FFFFFF", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function WinRateDonut({ percentage }: { percentage: number }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const data = [
    { name: "Wins", value: percentage },
    { name: "Other", value: Math.max(0, 100 - percentage) },
  ];

  return (
    <div className="relative flex h-[116px] w-[116px] shrink-0 flex-col items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={38}
            outerRadius={50}
            startAngle={90}
            endAngle={-270}
            stroke="none"
            isAnimationActive={false}
          >
            <Cell fill={isDark ? "#F5F5F5" : "#111111"} />
            <Cell fill={isDark ? "#262626" : "#E5E5E5"} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-xl font-bold leading-none text-ink tabular-nums">
          {percentage}%
        </span>
      </div>
      <span className="mt-1 text-[11px] font-medium text-ink-secondary">
        Win Rate
      </span>
    </div>
  );
}
