"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { BarChart3, TrendingUp, Clock, Users, Calendar } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";

type TimePeriod = "daily" | "weekly" | "monthly";

const SERVICE_COLORS: Record<string, string> = {
  "General Checkup": "var(--color-primary)",
  "Lab Tests": "var(--color-warning)",
  Consultation: "var(--color-success)",
};

const PIE_COLORS = [
  "var(--color-primary)",
  "var(--color-warning)",
  "var(--color-success)",
];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl border px-4 py-3 shadow-lg"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border-color)",
        color: "var(--text-primary)",
      }}
    >
      <p className="mb-1 text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
        {label}
      </p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold">
          <span className="inline-block mr-1.5 h-2 w-2 rounded-full" style={{ background: entry.color }} />
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
};

export default function AnalyticsSection() {
  const { tokens, queue, customers } = useDashboard();
  const [activePeriod, setActivePeriod] = useState<TimePeriod>("daily");

  const allTokens = useMemo(() => [...tokens, ...queue.map((q) => ({
    ...q,
    id: q.id,
    createdAt: q.arrivalTime,
    completedAt: q.status === "completed" ? q.arrivalTime : null,
  }))], [tokens, queue]);

  const totalCustomers = customers.length;

  const completedTokens = useMemo(
    () => allTokens.filter((t) => t.status === "completed"),
    [allTokens]
  );

  const avgWaitTime = useMemo(() => {
    if (completedTokens.length === 0) return 0;
    const total = completedTokens.reduce((sum, t) => sum + t.waitTime, 0);
    return Math.round(total / completedTokens.length);
  }, [completedTokens]);

  const peakHour = useMemo(() => {
    const hourCounts: Record<string, number> = {};
    allTokens.forEach((t) => {
      const match = t.createdAt.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (match) {
        let hour = parseInt(match[1], 10);
        const period = match[3].toUpperCase();
        if (period === "PM" && hour !== 12) hour += 12;
        if (period === "AM" && hour === 12) hour = 0;
        const label = `${hour.toString().padStart(2, "0")}:00`;
        hourCounts[label] = (hourCounts[label] || 0) + 1;
      }
    });
    const max = Object.entries(hourCounts).sort((a, b) => b[1] - a[1])[0];
    return max ? `${max[0]}` : "--";
  }, [allTokens]);

  const tokenDistributionData = useMemo(() => {
    const counts: Record<string, number> = {};
    allTokens.forEach((t) => {
      counts[t.service] = (counts[t.service] || 0) + 1;
    });
    return Object.entries(counts).map(([service, count]) => ({
      service,
      count,
      fill: SERVICE_COLORS[service] || "var(--color-primary)",
    }));
  }, [allTokens]);

  const waitTimeData = useMemo(() => {
    const sorted = [...completedTokens].sort(
      (a, b) => (a.completedAt ?? "").localeCompare(b.completedAt ?? "")
    );
    return sorted.slice(-10).map((t) => ({
      name: t.token,
      wait: t.waitTime,
    }));
  }, [completedTokens]);

  const pieData = useMemo(() => {
    const counts: Record<string, number> = {};
    allTokens.forEach((t) => {
      counts[t.service] = (counts[t.service] || 0) + 1;
    });
    return Object.entries(counts).map(([service, value]) => ({
      name: service,
      value,
    }));
  }, [allTokens]);

  const peakHoursData = useMemo(() => {
    const hourCounts: Record<string, number> = {};
    allTokens.forEach((t) => {
      const match = t.createdAt.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (match) {
        let hour = parseInt(match[1], 10);
        const period = match[3].toUpperCase();
        if (period === "PM" && hour !== 12) hour += 12;
        if (period === "AM" && hour === 12) hour = 0;
        const label = `${hour.toString().padStart(2, "0")}:00`;
        hourCounts[label] = (hourCounts[label] || 0) + 1;
      }
    });
    return Object.entries(hourCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([hour, count]) => ({ hour, count }));
  }, [allTokens]);

  const recentPerformance = useMemo(() => {
    const totalTokens = allTokens.length;
    const completedCount = completedTokens.length;
    const skippedCount = allTokens.filter((t) => t.status === "skipped").length;
    const servingCount = allTokens.filter((t) => t.status === "serving").length;
    const waitingCount = allTokens.filter((t) => t.status === "waiting").length;
    const completionRate = totalTokens > 0 ? Math.round((completedCount / totalTokens) * 100) : 0;
    return {
      totalTokens,
      completedCount,
      skippedCount,
      servingCount,
      waitingCount,
      completionRate,
    };
  }, [allTokens, completedTokens]);

  const periods: { key: TimePeriod; label: string }[] = [
    { key: "daily", label: "Daily" },
    { key: "weekly", label: "Weekly" },
    { key: "monthly", label: "Monthly" },
  ];

  return (
    <div className="space-y-6">
      {/* Time Period Tabs */}
      <div className="flex items-center gap-2">
        {periods.map((p) => (
          <button
            key={p.key}
            onClick={() => setActivePeriod(p.key)}
            className={cn(
              "rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200",
              activePeriod === p.key
                ? "shadow-sm"
                : "hover:opacity-80"
            )}
            style={{
              background:
                activePeriod === p.key ? "var(--color-primary)" : "var(--bg-secondary)",
              color: activePeriod === p.key ? "#ffffff" : "var(--text-secondary)",
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Total Customers",
            value: totalCustomers,
            icon: Users,
            color: "var(--color-primary)",
          },
          {
            title: "Completed Tokens",
            value: recentPerformance.completedCount,
            icon: BarChart3,
            color: "var(--color-success)",
          },
          {
            title: "Avg Wait Time",
            value: `${avgWaitTime} min`,
            icon: Clock,
            color: "var(--color-warning)",
          },
          {
            title: "Peak Hour",
            value: peakHour,
            icon: Calendar,
            color: "var(--color-danger)",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="group rounded-2xl border p-5 transition-all duration-300 hover:shadow-lg"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                    {card.title}
                  </p>
                  <p className="text-3xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                    {card.value}
                  </p>
                </div>
                <div
                  className="rounded-xl p-3 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: card.color, opacity: 0.1 }}
                >
                  <Icon className="h-5 w-5" style={{ color: card.color }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Token Distribution Bar Chart */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <h3 className="mb-6 text-base font-semibold" style={{ color: "var(--text-primary)" }}>
            Token Distribution
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tokenDistributionData} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis
                  dataKey="service"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--bg-secondary)", radius: 8 }} />
                <Bar dataKey="count" name="Tokens" radius={[8, 8, 0, 0]}>
                  {tokenDistributionData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Wait Time Trend Area Chart */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <h3 className="mb-6 text-base font-semibold" style={{ color: "var(--text-primary)" }}>
            Wait Time Trend
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={waitTimeData}>
                <defs>
                  <linearGradient id="waitTimeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} formatter={(value) => [`${value} min`, "Wait Time"]} />
                <Area
                  type="monotone"
                  dataKey="wait"
                  name="Wait Time"
                  stroke="var(--color-primary)"
                  strokeWidth={2.5}
                  fill="url(#waitTimeGradient)"
                  dot={{ r: 4, fill: "var(--color-primary)", strokeWidth: 2, stroke: "var(--bg-card)" }}
                  activeDot={{ r: 6, stroke: "var(--color-primary)", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pie Chart & Peak Hours */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Service Distribution Pie Chart */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <h3 className="mb-6 text-base font-semibold" style={{ color: "var(--text-primary)" }}>
            Service Distribution
          </h3>
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <div className="h-64 w-64 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-1 flex-col gap-3 pt-2">
              {pieData.map((entry, i) => (
                <div key={entry.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                    />
                    <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {entry.name}
                    </span>
                  </div>
                  <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    {entry.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Peak Hours */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <h3 className="mb-6 text-base font-semibold" style={{ color: "var(--text-primary)" }}>
            Peak Hours
          </h3>
          <div className="space-y-4">
            {peakHoursData.length === 0 && (
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                No data available
              </p>
            )}
            {peakHoursData.map((item, i) => {
              const maxCount = peakHoursData[0]?.count || 1;
              const percentage = Math.round((item.count / maxCount) * 100);
              return (
                <div key={item.hour} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                      {item.hour}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                      {item.count} tokens
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full" style={{ background: "var(--bg-secondary)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        background:
                          i === 0
                            ? "var(--color-danger)"
                            : i < 3
                              ? "var(--color-warning)"
                              : "var(--color-primary)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Performance */}
      <div
        className="rounded-2xl border p-6"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <h3 className="mb-6 text-base font-semibold" style={{ color: "var(--text-primary)" }}>
          Recent Performance
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Total Tokens", value: recentPerformance.totalTokens, color: "var(--text-primary)" },
            { label: "Completed", value: recentPerformance.completedCount, color: "var(--color-success)" },
            { label: "Serving", value: recentPerformance.servingCount, color: "var(--color-primary)" },
            { label: "Waiting", value: recentPerformance.waitingCount, color: "var(--color-warning)" },
            { label: "Skipped", value: recentPerformance.skippedCount, color: "var(--color-danger)" },
          ].map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-center rounded-xl p-4 text-center"
              style={{ background: "var(--bg-secondary)" }}
            >
              <p className="text-2xl font-bold" style={{ color: metric.color }}>
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                {metric.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3 rounded-xl p-4" style={{ background: "var(--bg-secondary)" }}>
          <TrendingUp className="h-5 w-5 shrink-0" style={{ color: "var(--color-success)" }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              Completion Rate: {recentPerformance.completionRate}%
            </p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Based on {recentPerformance.totalTokens} total tokens processed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
