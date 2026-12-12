"use client";

import { useState, useMemo } from "react";
import {
  Calendar,
  Clock,
  Plus,
  Edit3,
  Trash2,
  Check,
  X,
  Search,
} from "lucide-react";
import { useDashboard, type Appointment, type AppointmentStatus } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";

// ── Constants ────────────────────────────────────────────────

const SERVICES = ["General Checkup", "Lab Tests", "Consultation"] as const;

const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM",
];

const STATUS_TABS = ["All", "Confirmed", "Pending", "Cancelled", "Completed"] as const;

const STATUS_BADGE_STYLES: Record<AppointmentStatus, string> = {
  confirmed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  completed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
};

interface FormData {
  customerName: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

const EMPTY_FORM: FormData = {
  customerName: "",
  service: SERVICES[0],
  date: "",
  time: TIME_SLOTS[0],
  notes: "",
};

// ── Component ────────────────────────────────────────────────

export default function AppointmentsSection() {
  const {
    appointments,
    addAppointment,
    updateAppointment,
    cancelAppointment,
    confirmAppointment,
  } = useDashboard();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [dateFilter, setDateFilter] = useState<string>("All");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<{ date: string; time: string; notes: string }>({
    date: "",
    time: "",
    notes: "",
  });

  // ── Date helpers ─────────────────────────────────────────

  const dateHelpers = useMemo(() => {
    const now = new Date();
    const today = now.toISOString().slice(0, 10);
    const tomorrow = new Date(now.getTime() + 86400000).toISOString().slice(0, 10);
    const weekEnd = new Date(now);
    weekEnd.setDate(weekEnd.getDate() + (7 - weekEnd.getDay()));
    const weekEndStr = weekEnd.toISOString().slice(0, 10);
    return { today, tomorrow, weekEndStr };
  }, []);

  const { today, tomorrow, weekEndStr } = dateHelpers;

  // ── Filtering ────────────────────────────────────────────

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      if (search && !a.customerName.toLowerCase().includes(search.toLowerCase())) return false;

      if (statusFilter !== "All" && a.status !== statusFilter.toLowerCase()) return false;

      if (dateFilter === "Today" && a.date !== today) return false;
      if (dateFilter === "Tomorrow" && a.date !== tomorrow) return false;
      if (dateFilter === "This Week" && (a.date < today || a.date > weekEndStr)) return false;

      return true;
    });
  }, [appointments, search, statusFilter, dateFilter, today, tomorrow, weekEndStr]);

  // ── Summary stats ────────────────────────────────────────

  const stats = useMemo(() => ({
    total: appointments.length,
    confirmed: appointments.filter((a) => a.status === "confirmed").length,
    pending: appointments.filter((a) => a.status === "pending").length,
    cancelled: appointments.filter((a) => a.status === "cancelled").length,
  }), [appointments]);

  // ── Form handlers ────────────────────────────────────────

  function resetForm() {
    setFormData(EMPTY_FORM);
    setShowForm(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.customerName.trim() || !formData.date) return;
    addAppointment({
      customerName: formData.customerName.trim(),
      service: formData.service,
      date: formData.date,
      time: formData.time,
      status: "pending",
      notes: formData.notes.trim(),
    });
    resetForm();
  }

  function startEditing(a: Appointment) {
    setEditingId(a.id);
    setEditData({ date: a.date, time: a.time, notes: a.notes });
  }

  function saveEdit(id: string) {
    updateAppointment(id, editData);
    setEditingId(null);
  }

  function cancelEdit() {
    setEditingId(null);
  }

  // ── Render ───────────────────────────────────────────────

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {([
          { label: "Total", value: stats.total, color: "var(--color-primary)" },
          { label: "Confirmed", value: stats.confirmed, color: "var(--color-success)" },
          { label: "Pending", value: stats.pending, color: "var(--color-warning)" },
          { label: "Cancelled", value: stats.cancelled, color: "var(--color-danger)" },
        ] as const).map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border p-4 transition-all duration-200 hover:shadow-md"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <p className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
              {s.label}
            </p>
            <p className="mt-1 text-2xl font-bold" style={{ color: s.color }}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Controls Bar */}
      <div
        className="rounded-2xl border p-4"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="flex flex-col gap-4">
          {/* Top row: Search + Add button */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                style={{ color: "var(--text-muted)" }}
              />
              <input
                type="text"
                placeholder="Search by customer name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:ring-2"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className={cn(
                "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md",
                showForm && "ring-2 ring-[var(--color-primary)]/30"
              )}
              style={{
                background: "var(--color-primary)",
                color: "#ffffff",
              }}
            >
              <Plus className="h-4 w-4" />
              Add Appointment
            </button>
          </div>

          {/* Status tabs */}
          <div className="flex flex-wrap gap-2">
            {STATUS_TABS.map((tab) => {
              const isActive = statusFilter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={cn(
                    "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200",
                    isActive
                      ? "shadow-sm"
                      : "hover:opacity-80"
                  )}
                  style={{
                    background: isActive ? "var(--color-primary)" : "var(--bg-secondary)",
                    color: isActive ? "#ffffff" : "var(--text-secondary)",
                    border: isActive ? "none" : "1px solid var(--border-color)",
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Date filter */}
          <div className="flex items-center gap-3">
            <Calendar className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium outline-none transition-colors focus:ring-2"
              style={{
                background: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <option value="All">All Dates</option>
              <option value="Today">Today</option>
              <option value="Tomorrow">Tomorrow</option>
              <option value="This Week">This Week</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inline Add Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border p-5 space-y-4 animate-scale-in"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            New Appointment
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                Customer Name
              </label>
              <input
                type="text"
                required
                value={formData.customerName}
                onChange={(e) => setFormData((p) => ({ ...p, customerName: e.target.value }))}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
                placeholder="Enter customer name"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                Service
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData((p) => ({ ...p, service: e.target.value }))}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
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
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData((p) => ({ ...p, date: e.target.value }))}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                Time
              </label>
              <select
                value={formData.time}
                onChange={(e) => setFormData((p) => ({ ...p, time: e.target.value }))}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              >
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
              rows={2}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2 resize-none"
              style={{
                background: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
              placeholder="Optional notes..."
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
              style={{ background: "var(--color-success)", color: "#ffffff" }}
            >
              <Check className="h-4 w-4" />
              Create
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all duration-200"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
                background: "var(--bg-secondary)",
              }}
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Appointments Table */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border-color)" }}>
                {["Customer", "Service", "Date", "Time", "Status", "Actions"].map((head) => (
                  <th
                    key={head}
                    className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    No appointments found.
                  </td>
                </tr>
              ) : (
                filtered.map((a) => {
                  const isEditing = editingId === a.id;
                  return (
                    <tr
                      key={a.id}
                      className={cn(
                        "border-b transition-colors last:border-0",
                        isEditing ? "bg-[var(--bg-secondary)]" : "hover:bg-[var(--bg-secondary)]"
                      )}
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      {/* Customer */}
                      <td className="px-5 py-4">
                        <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                          {a.customerName}
                        </span>
                      </td>

                      {/* Service */}
                      <td className="px-5 py-4">
                        <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                          {a.service}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4">
                        {isEditing ? (
                          <input
                            type="date"
                            value={editData.date}
                            onChange={(e) => setEditData((p) => ({ ...p, date: e.target.value }))}
                            className="rounded-lg border px-2 py-1 text-xs outline-none focus:ring-2"
                            style={{
                              background: "var(--bg-primary)",
                              borderColor: "var(--border-color)",
                              color: "var(--text-primary)",
                            }}
                          />
                        ) : (
                          <span className="flex items-center gap-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                            <Calendar className="h-3.5 w-3.5" style={{ color: "var(--text-muted)" }} />
                            {a.date}
                          </span>
                        )}
                      </td>

                      {/* Time */}
                      <td className="px-5 py-4">
                        {isEditing ? (
                          <select
                            value={editData.time}
                            onChange={(e) => setEditData((p) => ({ ...p, time: e.target.value }))}
                            className="rounded-lg border px-2 py-1 text-xs outline-none focus:ring-2"
                            style={{
                              background: "var(--bg-primary)",
                              borderColor: "var(--border-color)",
                              color: "var(--text-primary)",
                            }}
                          >
                            {TIME_SLOTS.map((t) => (
                              <option key={t} value={t}>{t}</option>
                            ))}
                          </select>
                        ) : (
                          <span className="flex items-center gap-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                            <Clock className="h-3.5 w-3.5" style={{ color: "var(--text-muted)" }} />
                            {a.time}
                          </span>
                        )}
                      </td>

                      {/* Status Badge */}
                      <td className="px-5 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
                            STATUS_BADGE_STYLES[a.status]
                          )}
                        >
                          {a.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => saveEdit(a.id)}
                              className="rounded-lg p-1.5 transition-colors"
                              style={{ background: "var(--color-success)", color: "#ffffff" }}
                              title="Save"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="rounded-lg p-1.5 transition-colors"
                              style={{ background: "var(--color-danger)", color: "#ffffff" }}
                              title="Cancel"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                            <textarea
                              value={editData.notes}
                              onChange={(e) => setEditData((p) => ({ ...p, notes: e.target.value }))}
                              rows={1}
                              className="ml-2 flex-1 rounded-lg border px-2 py-1 text-xs outline-none focus:ring-2 resize-none min-w-[120px]"
                              style={{
                                background: "var(--bg-primary)",
                                borderColor: "var(--border-color)",
                                color: "var(--text-primary)",
                              }}
                              placeholder="Notes..."
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            {a.status === "pending" && (
                              <button
                                onClick={() => confirmAppointment(a.id)}
                                className="rounded-lg p-1.5 transition-colors hover:opacity-80"
                                style={{ background: "var(--color-success)", color: "#ffffff" }}
                                title="Confirm"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                            )}
                            {(a.status === "pending" || a.status === "confirmed") && (
                              <button
                                onClick={() => cancelAppointment(a.id)}
                                className="rounded-lg p-1.5 transition-colors hover:opacity-80"
                                style={{ background: "var(--color-danger)", color: "#ffffff" }}
                                title="Cancel"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => startEditing(a)}
                              className="rounded-lg p-1.5 transition-colors hover:opacity-80"
                              style={{ background: "var(--color-primary)", color: "#ffffff" }}
                              title="Edit"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
