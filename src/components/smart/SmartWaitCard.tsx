"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Users,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  calculateEstimatedWait,
  formatWaitTime,
  getWaitColor,
  getConfidenceLabel,
} from "@/lib/smart-wait";

interface SmartWaitCardProps {
  peopleAhead: number;
  avgServiceTime?: number;
  currentQueueSize?: number;
  priority?: "normal" | "high" | "urgent";
  maxQueueSize?: number;
  compact?: boolean;
}

export default function SmartWaitCard({
  peopleAhead,
  avgServiceTime = 25,
  currentQueueSize = 8,
  priority = "normal",
  maxQueueSize = 50,
  compact = false,
}: SmartWaitCardProps) {
  const [expanded, setExpanded] = useState(false);

  const estimate = calculateEstimatedWait(
    peopleAhead,
    avgServiceTime,
    currentQueueSize,
    priority,
    maxQueueSize
  );

  const waitColor = getWaitColor(estimate.estimatedMinutes);
  const confidenceLabel = getConfidenceLabel(estimate.confidence);
  const queueProgress = Math.min(
    100,
    Math.round((peopleAhead / maxQueueSize) * 100)
  );

  if (compact) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-3 rounded-xl px-4 py-2.5",
          "border border-[var(--border-default)]",
          "bg-[var(--bg-card)] shadow-sm"
        )}
        style={{ borderLeftColor: waitColor, borderLeftWidth: 3 }}
      >
        <Clock className="h-4 w-4 shrink-0" style={{ color: waitColor }} />
        <span
          className="text-sm font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          Est. wait: {formatWaitTime(estimate.estimatedMinutes)}
        </span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-medium leading-none",
            estimate.confidence === "high" &&
              "bg-emerald-500/15 text-emerald-600",
            estimate.confidence === "medium" &&
              "bg-amber-500/15 text-amber-600",
            estimate.confidence === "low" && "bg-red-500/15 text-red-600"
          )}
        >
          {confidenceLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full rounded-2xl border p-5",
        "border-[var(--border-default)]",
        "bg-[var(--bg-card)] shadow-sm"
      )}
      style={{ borderLeftColor: waitColor, borderLeftWidth: 4 }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: "var(--text-secondary)" }}
          >
            Smart Wait Estimate
          </span>
          <div className="flex items-center gap-2">
            <Clock
              className="h-5 w-5 shrink-0"
              style={{ color: waitColor }}
            />
            <span
              className="text-3xl font-bold tabular-nums"
              style={{ color: "var(--text-primary)" }}
            >
              {formatWaitTime(estimate.estimatedMinutes)}
            </span>
          </div>
        </div>
        <span
          className={cn(
            "mt-1 rounded-full px-2.5 py-1 text-xs font-medium leading-none",
            estimate.confidence === "high" &&
              "bg-emerald-500/15 text-emerald-600",
            estimate.confidence === "medium" &&
              "bg-amber-500/15 text-amber-600",
            estimate.confidence === "low" && "bg-red-500/15 text-red-600"
          )}
        >
          {confidenceLabel}
        </span>
      </div>

      {/* Smart message */}
      {estimate.message && (
        <p
          className="mt-3 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          {estimate.message}
        </p>
      )}

      {/* People ahead */}
      <div
        className="mt-4 flex items-center gap-2 text-sm"
        style={{ color: "var(--text-secondary)" }}
      >
        <Users className="h-4 w-4" />
        <span>
          <span
            className="font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {peopleAhead}
          </span>{" "}
          {peopleAhead === 1 ? "person" : "people"} ahead of you
        </span>
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <div
          className="h-1.5 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: "var(--bg-muted)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: waitColor }}
            initial={{ width: 0 }}
            animate={{ width: `${queueProgress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
        <div
          className="mt-1 flex justify-between text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          <span>Front</span>
          <span>{queueProgress}% of queue</span>
          <span>Back</span>
        </div>
      </div>

      {/* Collapsible breakdown */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn(
          "mt-4 flex w-full items-center justify-between gap-2",
          "rounded-lg px-3 py-2 text-xs font-medium",
          "transition-colors hover:bg-[var(--bg-muted)]",
          expanded ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
        )}
      >
        <span className="flex items-center gap-1.5">
          <AlertTriangle className="h-3.5 w-3.5" />
          Wait breakdown
        </span>
        {expanded ? (
          <ChevronUp className="h-3.5 w-3.5" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="breakdown"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className="space-y-2 rounded-lg p-3"
              style={{ backgroundColor: "var(--bg-muted)" }}
            >
              <BreakdownRow
                label="Base wait"
                value={formatWaitTime(estimate.breakdown.baseWait)}
              />
              <BreakdownRow
                label="Priority adjustment"
                value={
                  estimate.breakdown.priorityAdjustment === 0
                    ? "None"
                    : `${formatWaitTime(Math.abs(estimate.breakdown.priorityAdjustment))} saved`
                }
                highlight={estimate.breakdown.priorityAdjustment < 0}
              />
              <BreakdownRow
                label="Congestion factor"
                value={`×${estimate.breakdown.congestionFactor.toFixed(1)}`}
                highlight={estimate.breakdown.congestionFactor > 1}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BreakdownRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span style={{ color: "var(--text-secondary)" }}>{label}</span>
      <span
        className={cn("font-medium", highlight && "text-emerald-600")}
        style={{ color: highlight ? undefined : "var(--text-primary)" }}
      >
        {value}
      </span>
    </div>
  );
}
