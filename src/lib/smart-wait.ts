import type { Priority } from "@/context/DashboardContext";

export interface WaitEstimate {
  estimatedMinutes: number;
  confidence: "high" | "medium" | "low";
  breakdown: {
    baseWait: number;
    priorityAdjustment: number;
    congestionFactor: number;
  };
  message: string;
}

export function calculateEstimatedWait(
  peopleAhead: number,
  avgServiceTime: number = 25,
  currentQueueSize: number = 8,
  priority: Priority = "normal",
  maxQueueSize: number = 50
): WaitEstimate {
  const baseWait = peopleAhead * avgServiceTime;

  let priorityAdjustment = 0;
  if (priority === "urgent") priorityAdjustment = -Math.min(baseWait * 0.4, 20);
  else if (priority === "high") priorityAdjustment = -Math.min(baseWait * 0.2, 10);

  const congestionRatio = currentQueueSize / maxQueueSize;
  const congestionFactor = congestionRatio > 0.7 ? 1.2 : congestionRatio > 0.4 ? 1.1 : 1.0;

  const estimatedMinutes = Math.max(1, Math.round((baseWait + priorityAdjustment) * congestionFactor));

  let confidence: "high" | "medium" | "low" = "high";
  if (peopleAhead > 10 || congestionRatio > 0.6) confidence = "medium";
  if (peopleAhead > 20 || congestionRatio > 0.8) confidence = "low";

  let message = "";
  if (peopleAhead === 0) message = "You're next in line!";
  else if (peopleAhead <= 2) message = "Your turn is almost here.";
  else if (estimatedMinutes <= 15) message = "Quick wait — you'll be served soon.";
  else if (estimatedMinutes <= 30) message = "Moderate wait. Grab a coffee nearby.";
  else message = "Longer wait detected. Consider a faster option.";

  return { estimatedMinutes, confidence, breakdown: { baseWait, priorityAdjustment, congestionFactor }, message };
}

export function formatWaitTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function getWaitColor(minutes: number): string {
  if (minutes <= 10) return "#10b981";
  if (minutes <= 25) return "#f59e0b";
  return "#ef4444";
}

export function getConfidenceLabel(c: "high" | "medium" | "low"): string {
  if (c === "high") return "High confidence";
  if (c === "medium") return "Moderate confidence";
  return "Approximate";
}
