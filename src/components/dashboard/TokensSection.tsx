"use client";

import { useState, useMemo } from "react";
import { Search, Plus, Eye, EyeOff, Trash2, X, Clock, User, Filter } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import type { TokenStatus, Priority } from "@/context/DashboardContext";
import { cn, generateTokenNumber } from "@/lib/utils";

type FilterTab = "all" | "active" | "waiting" | "completed" | "skipped";

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "waiting", label: "Waiting" },
  { key: "completed", label: "Completed" },
  { key: "skipped", label: "Skipped" },
];

const statusStyles: Record<TokenStatus, string> = {
  waiting: "bg-[var(--color-warning)]/15 text-[var(--color-warning)]",
  serving: "bg-[var(--color-primary)]/15 text-[var(--color-primary)]",
  completed: "bg-[var(--color-success)]/15 text-[var(--color-success)]",
  skipped: "bg-[var(--color-danger)]/15 text-[var(--color-danger)]",
};

const statusLabels: Record<TokenStatus, string> = {
  waiting: "Waiting",
  serving: "Serving",
  completed: "Completed",
  skipped: "Skipped",
};

const priorityStyles: Record<Priority, string> = {
  normal: "bg-[var(--bg-secondary)] text-[var(--text-secondary)]",
  high: "bg-[var(--color-warning)]/15 text-[var(--color-warning)]",
  urgent: "bg-[var(--color-danger)]/15 text-[var(--color-danger)]",
};

const services = ["General Checkup", "Lab Tests", "Consultation", "Pharmacy", "Radiology"];

export default function TokensSection() {
  const { tokens, addToken, removeToken } = useDashboard();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [formName, setFormName] = useState("");
  const [formService, setFormService] = useState(services[0]);
  const [formPriority, setFormPriority] = useState<Priority>("normal");

  const filtered = useMemo(() => {
    let result = tokens;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.customerName.toLowerCase().includes(q) ||
          t.token.toLowerCase().includes(q)
      );
    }

    if (activeFilter === "active") {
      result = result.filter((t) => t.status === "waiting" || t.status === "serving");
    } else if (activeFilter !== "all") {
      result = result.filter((t) => t.status === activeFilter);
    }

    return result;
  }, [tokens, search, activeFilter]);

  const counts = useMemo(() => {
    const all = tokens.length;
    const active = tokens.filter((t) => t.status === "waiting" || t.status === "serving").length;
    const waiting = tokens.filter((t) => t.status === "waiting").length;
    const completed = tokens.filter((t) => t.status === "completed").length;
    const skipped = tokens.filter((t) => t.status === "skipped").length;
    return { all, active, waiting, completed, skipped };
  }, [tokens]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formName.trim()) return;

    const now = new Date();
    const arrivalTime = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    addToken({
      token: generateTokenNumber(),
      customerName: formName.trim(),
      service: formService,
      status: "waiting",
      priority: formPriority,
      position: 0,
      waitTime: 0,
      arrivalTime,
    });

    setFormName("");
    setFormService(services[0]);
    setFormPriority("normal");
    setShowForm(false);
  }

  return (
    <section className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {(["all", "active", "waiting", "completed", "skipped"] as const).map((key) => (
          <button
            key={key}
            onClick={() => setActiveFilter(key)}
            className={cn(
              "rounded-xl px-4 py-3 text-center transition-all duration-200 border",
              activeFilter === key
                ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 shadow-sm"
                : "border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--color-primary)]/40"
            )}
          >
            <p className="text-2xl font-bold text-[var(--text-primary)]">{counts[key]}</p>
            <p className="text-xs font-medium text-[var(--text-muted)] capitalize mt-0.5">
              {key === "all" ? "Total" : key}
            </p>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or token..."
            className={cn(
              "w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm",
              "bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-primary)]",
              "placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
            )}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
          <Filter className="w-4 h-4 text-[var(--text-muted)] mx-1 hidden sm:block" />
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200",
                activeFilter === tab.key
                  ? "bg-[var(--color-primary)] text-white shadow-sm"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Add Token */}
        <button
          onClick={() => setShowForm((v) => !v)}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shrink-0",
            showForm
              ? "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]"
              : "bg-[var(--color-primary)] text-white shadow-md shadow-[var(--color-primary)]/25 hover:shadow-lg hover:shadow-[var(--color-primary)]/30"
          )}
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cancel" : "Add Token"}
        </button>
      </div>

      {/* Inline Add Token Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-sm animate-slide-up"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center">
              <Plus className="w-4 h-4 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">New Token</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                Customer Name
              </label>
              <input
                type="text"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g. Ahmed Khan"
                className={cn(
                  "w-full px-3 py-2.5 rounded-xl border text-sm",
                  "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]",
                  "placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
                )}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                Service
              </label>
              <select
                value={formService}
                onChange={(e) => setFormService(e.target.value)}
                className={cn(
                  "w-full px-3 py-2.5 rounded-xl border text-sm",
                  "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]",
                  "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
                )}
              >
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                Priority
              </label>
              <select
                value={formPriority}
                onChange={(e) => setFormPriority(e.target.value as Priority)}
                className={cn(
                  "w-full px-3 py-2.5 rounded-xl border text-sm",
                  "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]",
                  "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
                )}
              >
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-medium shadow-md shadow-[var(--color-primary)]/25 hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Create Token
            </button>
          </div>
        </form>
      )}

      {/* Token Table */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Token
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Customer
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Service
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Priority
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Created
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Wait
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-[var(--text-muted)]">
                    <div className="flex flex-col items-center gap-2">
                      <Clock className="w-8 h-8 opacity-40" />
                      <p className="text-sm">No tokens found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((token) => (
                  <>
                    <tr
                      key={token.id}
                      className="hover:bg-[var(--bg-secondary)]/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono font-semibold text-[var(--color-primary)]">
                        {token.token}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center">
                            <User className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                          </div>
                          <span className="font-medium text-[var(--text-primary)]">
                            {token.customerName}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                        {token.service}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                            priorityStyles[token.priority]
                          )}
                        >
                          {token.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                            statusStyles[token.status]
                          )}
                        >
                          {statusLabels[token.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{token.createdAt}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                        {token.waitTime > 0 ? `${token.waitTime}m` : "-"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() =>
                              setExpandedId((prev) => (prev === token.id ? null : token.id))
                            }
                            className={cn(
                              "p-1.5 rounded-lg transition-all duration-200",
                              expandedId === token.id
                                ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                            )}
                            title="View details"
                          >
                            {expandedId === token.id ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                          {(token.status === "completed" || token.status === "skipped") && (
                            <button
                              onClick={() => removeToken(token.id)}
                              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10 transition-all duration-200"
                              title="Remove"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                    {expandedId === token.id && (
                      <tr key={`${token.id}-detail`}>
                        <td colSpan={8} className="p-0">
                          <div className="px-6 py-5 bg-[var(--bg-secondary)]/60 border-t border-[var(--border-color)] animate-slide-in">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                                Token Details
                              </h4>
                              <button
                                onClick={() => setExpandedId(null)}
                                className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-all"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Token Number</p>
                                <p className="text-sm font-mono font-semibold text-[var(--color-primary)]">
                                  {token.token}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Customer</p>
                                <p className="text-sm font-medium text-[var(--text-primary)]">
                                  {token.customerName}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Service</p>
                                <p className="text-sm text-[var(--text-secondary)]">{token.service}</p>
                              </div>
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Priority</p>
                                <span
                                  className={cn(
                                    "inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                                    priorityStyles[token.priority]
                                  )}
                                >
                                  {token.priority}
                                </span>
                              </div>
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Status</p>
                                <span
                                  className={cn(
                                    "inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                                    statusStyles[token.status]
                                  )}
                                >
                                  {statusLabels[token.status]}
                                </span>
                              </div>
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Created At</p>
                                <p className="text-sm text-[var(--text-secondary)]">
                                  {token.createdAt}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Completed At</p>
                                <p className="text-sm text-[var(--text-secondary)]">
                                  {token.completedAt ?? "-"}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Total Wait</p>
                                <p className="text-sm text-[var(--text-secondary)]">
                                  {token.waitTime > 0 ? `${token.waitTime} min` : "-"}
                                </p>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        {filtered.length > 0 && (
          <div className="px-4 py-3 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/50 flex items-center justify-between">
            <p className="text-xs text-[var(--text-muted)]">
              Showing {filtered.length} of {tokens.length} tokens
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
