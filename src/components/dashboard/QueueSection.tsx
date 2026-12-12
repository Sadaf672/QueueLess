"use client";

import { useState, useMemo } from "react";
import { useDashboard, type TokenStatus, type Priority } from "@/context/DashboardContext";
import { cn, formatTime, generateTokenNumber } from "@/lib/utils";
import {
  Search,
  Plus,
  Play,
  CheckCircle2,
  SkipForward,
  Users,
  Clock,
  Loader2,
  ChevronDown,
  X,
  Ticket,
} from "lucide-react";

// ── Constants ─────────────────────────────────────────────────

const STATUS_TABS: { label: string; value: TokenStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Waiting", value: "waiting" },
  { label: "Serving", value: "serving" },
  { label: "Completed", value: "completed" },
  { label: "Skipped", value: "skipped" },
];

const SERVICES = ["General Checkup", "Lab Tests", "Consultation"] as const;
const PRIORITIES: { label: string; value: Priority }[] = [
  { label: "Normal", value: "normal" },
  { label: "High", value: "high" },
  { label: "Urgent", value: "urgent" },
];

// ── Badge Helpers ─────────────────────────────────────────────

function PriorityBadge({ priority }: { priority: Priority }) {
  const styles: Record<Priority, string> = {
    normal: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
    high: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
    urgent: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  };
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize", styles[priority])}>
      {priority}
    </span>
  );
}

function StatusBadge({ status }: { status: TokenStatus }) {
  const styles: Record<TokenStatus, string> = {
    waiting: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
    serving: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
    completed: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
    skipped: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  };
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize", styles[status])}>
      {status}
    </span>
  );
}

// ── Add Token Form ────────────────────────────────────────────

interface AddTokenFormProps {
  onAdd: (data: {
    token: string;
    customerName: string;
    service: string;
    status: TokenStatus;
    priority: Priority;
    position: number;
    waitTime: number;
    arrivalTime: string;
  }) => void;
  onCancel: () => void;
}

function AddTokenForm({ onAdd, onCancel }: AddTokenFormProps) {
  const { queue } = useDashboard();
  const [customerName, setCustomerName] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [priority, setPriority] = useState<Priority>("normal");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;

    const now = new Date();
    const arrivalTime = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    onAdd({
      token: generateTokenNumber(),
      customerName: customerName.trim(),
      service,
      status: "waiting",
      priority,
      position: queue.length + 1,
      waitTime: 0,
      arrivalTime,
    });

    setCustomerName("");
    setService(SERVICES[0]);
    setPriority("normal");
    onCancel();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border p-5 space-y-4"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border-color)",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
          Add New Token
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className="p-1 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
          style={{ color: "var(--text-muted)" }}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
            Customer Name
          </label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter name"
            required
            className="w-full px-3 py-2 rounded-lg border text-sm outline-none transition-colors focus:ring-2 focus:ring-[var(--color-primary)]/30"
            style={{
              background: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
            Service
          </label>
          <div className="relative">
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full appearance-none px-3 py-2 pr-8 rounded-lg border text-sm outline-none transition-colors focus:ring-2 focus:ring-[var(--color-primary)]/30"
              style={{
                background: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "var(--text-muted)" }} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
            Priority
          </label>
          <div className="relative">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full appearance-none px-3 py-2 pr-8 rounded-lg border text-sm outline-none transition-colors focus:ring-2 focus:ring-[var(--color-primary)]/30"
              style={{
                background: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              {PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "var(--text-muted)" }} />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: "var(--color-primary)" }}
        >
          <Ticket className="w-4 h-4" />
          Generate &amp; Add Token
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
          style={{ color: "var(--text-secondary)" }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

// ── Main Component ────────────────────────────────────────────

export default function QueueSection() {
  const { queue, callNext, skipToken, completeToken, addToken } = useDashboard();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TokenStatus | "all">("all");
  const [showAddForm, setShowAddForm] = useState(false);

  // ── Derived data ──

  const filteredQueue = useMemo(() => {
    let items = queue;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.customerName.toLowerCase().includes(q) ||
          item.token.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "all") {
      items = items.filter((item) => item.status === statusFilter);
    }

    return items;
  }, [queue, searchQuery, statusFilter]);

  const totalCount = queue.length;
  const servingCount = queue.filter((item) => item.status === "serving").length;
  const waitingCount = queue.filter((item) => item.status === "waiting").length;

  const handleAddToken = (data: Parameters<typeof addToken>[0]) => {
    addToken(data);
  };

  // ── Render ──

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Queue Management
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Manage tokens, track wait times, and serve customers.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--color-primary)" }}
          >
            <Plus className="w-4 h-4" />
            Add Token
          </button>
          <button
            onClick={callNext}
            disabled={waitingCount === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "var(--color-success)" }}
          >
            <Play className="w-4 h-4" />
            Call Next
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total in Queue", value: totalCount, icon: Users, color: "var(--color-primary)" },
          { label: "Now Serving", value: servingCount, icon: Loader2, color: "var(--color-success)" },
          { label: "Waiting", value: waitingCount, icon: Clock, color: "var(--color-warning)" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 p-4 rounded-xl border"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div
              className="flex items-center justify-center w-11 h-11 rounded-xl"
              style={{ background: `${stat.color}15` }}
            >
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <div>
              <p className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                {stat.value}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Token Form */}
      {showAddForm && (
        <AddTokenForm
          onAdd={handleAddToken}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: "var(--text-muted)" }}
          />
          <input
            type="text"
            placeholder="Search by name or token..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:ring-2 focus:ring-[var(--color-primary)]/30"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={cn(
                "px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                statusFilter === tab.value
                  ? "text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
              style={{
                background: statusFilter === tab.value ? "var(--color-primary)" : "transparent",
                color: statusFilter === tab.value ? "white" : "var(--text-secondary)",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Queue Table */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                {["#", "Token", "Customer", "Service", "Priority", "Status", "Wait", "Actions"].map(
                  (header) => (
                    <th
                      key={header}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {header}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {filteredQueue.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Users className="w-8 h-8" style={{ color: "var(--text-muted)" }} />
                      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                        {searchQuery || statusFilter !== "all"
                          ? "No tokens match your filters."
                          : "No tokens in the queue."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredQueue.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    style={{
                      borderBottom:
                        idx < filteredQueue.length - 1 ? "1px solid var(--border-color)" : "none",
                    }}
                  >
                    <td className="px-4 py-3 font-medium" style={{ color: "var(--text-muted)" }}>
                      {item.position}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold" style={{ color: "var(--color-primary)" }}>
                      {item.token}
                    </td>
                    <td className="px-4 py-3 font-medium" style={{ color: "var(--text-primary)" }}>
                      {item.customerName}
                    </td>
                    <td className="px-4 py-3" style={{ color: "var(--text-secondary)" }}>
                      {item.service}
                    </td>
                    <td className="px-4 py-3">
                      <PriorityBadge priority={item.priority} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3" style={{ color: "var(--text-secondary)" }}>
                      {formatTime(item.waitTime)}
                    </td>
                    <td className="px-4 py-3">
                      {(item.status === "waiting" || item.status === "serving") && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => completeToken(item.id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-green-700 bg-green-100 hover:bg-green-200 dark:bg-green-900/40 dark:text-green-400 dark:hover:bg-green-900/60 transition-colors"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Complete
                          </button>
                          <button
                            onClick={() => skipToken(item.id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-yellow-700 bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-400 dark:hover:bg-yellow-900/60 transition-colors"
                          >
                            <SkipForward className="w-3.5 h-3.5" />
                            Skip
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Queue Position Note */}
      {waitingCount > 0 && (
        <p
          className="text-xs text-center"
          style={{ color: "var(--text-muted)" }}
        >
          {waitingCount} token{waitingCount !== 1 ? "s" : ""} waiting in queue &middot; Serving 1 at a time
        </p>
      )}
    </div>
  );
}
