"use client";

import { useMemo } from "react";
import {
  Ticket,
  Clock,
  Users,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import RushPrediction from "@/components/smart/RushPrediction";

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  completed: { label: "Completed", bg: "bg-[var(--color-success)]/10", text: "text-[var(--color-success)]" },
  serving: { label: "Serving", bg: "bg-[var(--color-primary)]/10", text: "text-[var(--color-primary)]" },
  waiting: { label: "Waiting", bg: "bg-[var(--color-warning)]/10", text: "text-[var(--color-warning)]" },
  skipped: { label: "Skipped", bg: "bg-[var(--color-danger)]/10", text: "text-[var(--color-danger)]" },
};

export default function OverviewSection() {
  const { tokens, queue } = useDashboard();

  const stats = useMemo(() => {
    const totalToday = tokens.length;
    const waiting = tokens.filter(
      (t) => t.status === "waiting" || t.status === "serving"
    ).length;
    const completed = tokens.filter((t) => t.status === "completed").length;
    const completedTokens = tokens.filter((t) => t.status === "completed");
    const avgWait =
      completedTokens.length > 0
        ? Math.round(
            completedTokens.reduce((sum, t) => sum + t.waitTime, 0) /
              completedTokens.length
          )
        : 0;

    return { totalToday, waiting, completed, avgWait };
  }, [tokens]);

  const recentActivity = useMemo(
    () => [...tokens].slice(0, 8),
    [tokens]
  );

  const servingToken = useMemo(
    () => queue.find((item) => item.status === "serving") ?? null,
    [queue]
  );

  const statCards = [
    {
      icon: Ticket,
      label: "Total Tokens Today",
      value: stats.totalToday,
      change: "+12%",
      up: true,
      color: "text-[var(--color-primary)]",
      bg: "bg-[var(--color-primary)]/10",
    },
    {
      icon: Users,
      label: "Waiting",
      value: stats.waiting,
      change: "-3%",
      up: false,
      color: "text-[var(--color-warning)]",
      bg: "bg-[var(--color-warning)]/10",
    },
    {
      icon: CheckCircle2,
      label: "Completed",
      value: stats.completed,
      change: "+8%",
      up: true,
      color: "text-[var(--color-success)]",
      bg: "bg-[var(--color-success)]/10",
    },
    {
      icon: Clock,
      label: "Avg Wait Time",
      value: `${stats.avgWait}m`,
      change: "-5%",
      up: false,
      color: "text-[var(--color-danger)]",
      bg: "bg-[var(--color-danger)]/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow duration-200"
          >
            <div className="flex items-start justify-between">
              <div
                className={cn(
                  "w-11 h-11 rounded-xl flex items-center justify-center",
                  card.bg
                )}
              >
                <card.icon className={cn("w-5 h-5", card.color)} />
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                  card.up
                    ? "text-[var(--color-success)] bg-[var(--color-success)]/10"
                    : "text-[var(--color-danger)] bg-[var(--color-danger)]/10"
                )}
              >
                <TrendingUp
                  className={cn(
                    "w-3 h-3",
                    !card.up && "rotate-180"
                  )}
                />
                {card.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-[var(--text-primary)]">
                {card.value}
              </p>
              <p className="text-sm text-[var(--text-muted)] mt-0.5">
                {card.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <RushPrediction />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Queue Activity */}
        <div className="lg:col-span-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-sm)]">
          <div className="px-6 py-4 border-b border-[var(--border-color)]">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Recent Queue Activity
            </h3>
          </div>
          <div className="divide-y divide-[var(--border-color)]">
            {recentActivity.length === 0 ? (
              <div className="px-6 py-10 text-center text-[var(--text-muted)] text-sm">
                No queue activity yet.
              </div>
            ) : (
              recentActivity.map((item) => {
                const badge = statusConfig[item.status] ?? statusConfig.waiting;
                return (
                  <div
                    key={item.id}
                    className="px-6 py-3 flex items-center gap-4 hover:bg-[var(--bg-secondary)]/50 transition-colors"
                  >
                    <span className="text-sm font-mono font-semibold text-[var(--color-primary)] w-20 shrink-0">
                      {item.token}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {item.customerName}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] truncate">
                        {item.service}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0",
                        badge.bg,
                        badge.text
                      )}
                    >
                      {badge.label}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] shrink-0 tabular-nums">
                      {item.createdAt}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Live Queue */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-sm)]">
          <div className="px-6 py-4 border-b border-[var(--border-color)] flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-success)]" />
            </span>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Live Queue
            </h3>
          </div>
          <div className="p-6">
            {servingToken ? (
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/25">
                  <span className="text-2xl font-bold text-white">
                    {servingToken.token.split("-")[1]}
                  </span>
                </div>
                <div>
                  <p className="text-lg font-semibold text-[var(--text-primary)]">
                    {servingToken.customerName}
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    {servingToken.service}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-medium">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Now Serving
                </div>
                <div className="pt-2 border-t border-[var(--border-color)]">
                  <div className="flex justify-between text-xs text-[var(--text-muted)]">
                    <span>Wait Time</span>
                    <span className="font-medium text-[var(--text-secondary)]">
                      {servingToken.waitTime} min
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1">
                    <span>Position</span>
                    <span className="font-medium text-[var(--text-secondary)]">
                      #{servingToken.position}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--bg-secondary)] flex items-center justify-center mb-4">
                  <Ticket className="w-7 h-7 text-[var(--text-muted)]" />
                </div>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  No one being served
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  Call next token to start
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
