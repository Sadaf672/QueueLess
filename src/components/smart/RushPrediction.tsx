"use client";

import { rushPredictions, getCurrentRushLevel } from "@/lib/nearby-data";
import { cn } from "@/lib/utils";
import { TrendingUp, Clock, AlertTriangle, CheckCircle, BarChart3 } from "lucide-react";

const levelColor = (level: "low" | "medium" | "high") => {
  if (level === "low") return { bar: "bg-emerald-500", badge: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400", text: "text-emerald-400" };
  if (level === "medium") return { bar: "bg-amber-500", badge: "bg-amber-500/15 border-amber-500/30 text-amber-400", text: "text-amber-400" };
  return { bar: "bg-red-500", badge: "bg-red-500/15 border-red-500/30 text-red-400", text: "text-red-400" };
};

const levelIcon = (level: "low" | "medium" | "high") => {
  if (level === "low") return <CheckCircle className="h-3.5 w-3.5" />;
  if (level === "medium") return <Clock className="h-3.5 w-3.5" />;
  return <AlertTriangle className="h-3.5 w-3.5" />;
};

export default function RushPrediction() {
  const { level, message, peakHours } = getCurrentRushLevel();
  const colors = levelColor(level);
  const maxTokens = Math.max(...rushPredictions.map((r) => r.tokens));

  const now = new Date();
  const currentHour = now.getHours();
  const isCurrentHour = (hourStr: string) => {
    const h = parseInt(hourStr);
    return currentHour >= h && currentHour < h + 1;
  };

  const avgTokens = Math.round(rushPredictions.reduce((sum, r) => sum + r.tokens, 0) / rushPredictions.length);
  const peakEntry = rushPredictions.reduce((max, r) => (r.tokens > max.tokens ? r : max), rushPredictions[0]);
  const quietEntry = rushPredictions.reduce((min, r) => (r.tokens < min.tokens ? r : min), rushPredictions[0]);

  return (
    <div
      className="w-full rounded-2xl border p-5 backdrop-blur-md"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border-color)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 border border-violet-500/30">
          <TrendingUp className="h-4 w-4 text-violet-400" />
        </div>
        <h2 className="text-lg font-semibold tracking-tight" style={{ color: "var(--text-primary)" }}>
          Expected Rush
        </h2>
      </div>

      {/* Current Status Card */}
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border px-4 py-3.5 mb-5",
          colors.badge
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              {levelIcon(level)}
              <span className="text-sm font-semibold capitalize">{level} Rush</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {message}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 text-xs" style={{ color: "var(--text-muted)" }}>
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Live</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2.5">
          <Clock className="h-3.5 w-3.5" style={{ color: "var(--text-muted)" }} />
          <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
            Peak hours: <span className={colors.text}>{peakHours}</span>
          </span>
        </div>
      </div>

      {/* Hourly Rush Chart */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
          <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Hourly Breakdown
          </span>
        </div>
        <div className="flex items-end gap-1.5 h-32">
          {rushPredictions.map((entry) => {
            const heightPct = (entry.tokens / maxTokens) * 100;
            const current = isCurrentHour(entry.hour);
            const color = levelColor(entry.level);
            return (
              <div key={entry.hour} className="flex flex-col items-center flex-1 min-w-0 gap-1.5">
                <div
                  className={cn(
                    "w-full rounded-t-md transition-all duration-300",
                    color.bar,
                    current && "ring-2 ring-white/40 ring-offset-1 ring-offset-transparent"
                  )}
                  style={{
                    height: `${heightPct}%`,
                    opacity: current ? 1 : 0.7,
                  }}
                />
                <span
                  className={cn(
                    "text-[9px] font-medium leading-none whitespace-nowrap",
                    current ? "font-bold" : "opacity-60"
                  )}
                  style={{ color: current ? "var(--text-primary)" : "var(--text-muted)" }}
                >
                  {entry.hour.replace(" ", "\n")}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div
          className="rounded-xl border p-3 text-center"
          style={{ background: "var(--bg-secondary)", borderColor: "var(--border-color)" }}
        >
          <p className="text-[10px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
            Avg / Hour
          </p>
          <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
            {avgTokens}
          </p>
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>tokens</p>
        </div>
        <div
          className="rounded-xl border p-3 text-center"
          style={{ background: "var(--bg-secondary)", borderColor: "var(--border-color)" }}
        >
          <p className="text-[10px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
            Peak Hour
          </p>
          <p className="text-lg font-bold text-red-400">
            {peakEntry.hour}
          </p>
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{peakEntry.tokens} tokens</p>
        </div>
        <div
          className="rounded-xl border p-3 text-center"
          style={{ background: "var(--bg-secondary)", borderColor: "var(--border-color)" }}
        >
          <p className="text-[10px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
            Quietest
          </p>
          <p className="text-lg font-bold text-emerald-400">
            {quietEntry.hour}
          </p>
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{quietEntry.tokens} tokens</p>
        </div>
      </div>
    </div>
  );
}
