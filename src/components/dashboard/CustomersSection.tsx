"use client";

import { useState } from "react";
import { useDashboard, type Customer } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import {
  Users,
  Mail,
  Phone,
  Calendar,
  Edit3,
  Trash2,
  Eye,
  Plus,
  X,
  Search,
} from "lucide-react";

type FormData = Omit<Customer, "id">;

const emptyForm: FormData = {
  name: "",
  email: "",
  phone: "",
  tokensCount: 0,
  appointmentsCount: 0,
  lastVisit: new Date().toISOString().slice(0, 10),
  joinedDate: new Date().toISOString().slice(0, 10),
};

export default function CustomersSection() {
  const { customers, addCustomer, updateCustomer, removeCustomer } =
    useDashboard();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<FormData>(emptyForm);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q)
    );
  });

  const handleAdd = () => {
    if (!formData.name.trim() || !formData.email.trim()) return;
    addCustomer(formData);
    setFormData(emptyForm);
    setShowForm(false);
  };

  const startEdit = (c: Customer) => {
    setEditingId(c.id);
    setEditData({
      name: c.name,
      email: c.email,
      phone: c.phone,
      tokensCount: c.tokensCount,
      appointmentsCount: c.appointmentsCount,
      lastVisit: c.lastVisit,
      joinedDate: c.joinedDate,
    });
  };

  const saveEdit = (id: string) => {
    if (!editData.name.trim() || !editData.email.trim()) return;
    updateCustomer(id, editData);
    setEditingId(null);
  };

  const handleRemove = (id: string) => {
    if (window.confirm("Are you sure you want to remove this customer?")) {
      removeCustomer(id);
    }
  };

  const expanded = expandedId
    ? customers.find((c) => c.id === expandedId)
    : null;

  const inputCls =
    "w-full px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-[var(--color-primary)]" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[var(--color-text)]">
              Customers
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              {customers.length} total customer{customers.length !== 1 && "s"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
            />
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              showForm
                ? "bg-[var(--color-danger)] text-white hover:opacity-90"
                : "bg-[var(--color-primary)] text-white hover:opacity-90"
            )}
          >
            {showForm ? (
              <>
                <X className="w-4 h-4" /> Cancel
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Add Customer
              </>
            )}
          </button>
        </div>
      </div>

      {/* Add Customer Form */}
      {showForm && (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <h3 className="text-lg font-medium text-[var(--color-text)] mb-4">
            New Customer
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">
                Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                className={inputCls}
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">
                Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                className={inputCls}
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">
                Phone
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, phone: e.target.value }))
                }
                className={inputCls}
                placeholder="+92 300 1234567"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">
                Tokens Count
              </label>
              <input
                type="number"
                min={0}
                value={formData.tokensCount}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    tokensCount: Number(e.target.value),
                  }))
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-1">
                Appointments Count
              </label>
              <input
                type="number"
                min={0}
                value={formData.appointmentsCount}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    appointmentsCount: Number(e.target.value),
                  }))
                }
                className={inputCls}
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAdd}
              className="px-5 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Add Customer
            </button>
          </div>
        </div>
      )}

      {/* Customers Table */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                {["Name", "Email", "Phone", "Tokens", "Appts", "Last Visit", "Joined"].map(
                  (h) => (
                    <th
                      key={h}
                      className={cn(
                        "px-4 py-3 font-medium text-[var(--color-text-muted)]",
                        (h === "Tokens" || h === "Appts") && "text-center"
                      )}
                    >
                      {h}
                    </th>
                  )
                )}
                <th className="text-right px-4 py-3 font-medium text-[var(--color-text-muted)]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-12 text-[var(--color-text-muted)]"
                  >
                    No customers found.
                  </td>
                </tr>
              )}
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-[var(--color-border)] last:border-b-0 hover:bg-[var(--color-bg)]/50 transition-colors"
                >
                  {editingId === c.id ? (
                    <>
                      <td className="px-4 py-3">
                        <input
                          type="text"
                          value={editData.name}
                          onChange={(e) =>
                            setEditData((p) => ({ ...p, name: e.target.value }))
                          }
                          className="w-full px-2 py-1 rounded border border-[var(--color-primary)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="email"
                          value={editData.email}
                          onChange={(e) =>
                            setEditData((p) => ({
                              ...p,
                              email: e.target.value,
                            }))
                          }
                          className="w-full px-2 py-1 rounded border border-[var(--color-primary)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="text"
                          value={editData.phone}
                          onChange={(e) =>
                            setEditData((p) => ({
                              ...p,
                              phone: e.target.value,
                            }))
                          }
                          className="w-full px-2 py-1 rounded border border-[var(--color-primary)] bg-[var(--color-bg)] text-[var(--color-text)] text-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        {c.tokensCount}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {c.appointmentsCount}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">
                        {c.lastVisit}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">
                        {c.joinedDate}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => saveEdit(c.id)}
                            className="px-3 py-1 rounded text-xs font-medium bg-[var(--color-success)] text-white hover:opacity-90 transition-opacity"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1 rounded text-xs font-medium bg-[var(--color-muted)] text-[var(--color-text)] hover:opacity-90 transition-opacity"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 font-medium text-[var(--color-text)]">
                        {c.name}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">
                        {c.email}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">
                        {c.phone}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold">
                          {c.tokensCount}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-xs font-semibold">
                          {c.appointmentsCount}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">
                        {c.lastVisit}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">
                        {c.joinedDate}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() =>
                              setExpandedId(
                                expandedId === c.id ? null : c.id
                              )
                            }
                            title="View Details"
                            className={cn(
                              "p-1.5 rounded-lg transition-colors",
                              expandedId === c.id
                                ? "bg-[var(--color-primary)] text-white"
                                : "text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)]"
                            )}
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => startEdit(c)}
                            title="Edit"
                            className="p-1.5 rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)] transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRemove(c.id)}
                            title="Remove"
                            className="p-1.5 rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-danger)]/10 hover:text-[var(--color-danger)] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      {expanded && (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-[var(--color-text)]">
              Customer Details
            </h3>
            <button
              onClick={() => setExpandedId(null)}
              className="p-1.5 rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">Name</p>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {expanded.name}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">Email</p>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {expanded.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">Phone</p>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {expanded.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center shrink-0">
                <span className="text-[var(--color-accent)] font-bold text-sm">
                  #
                </span>
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Total Tokens
                </p>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {expanded.tokensCount}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-[var(--color-accent)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Total Appointments
                </p>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {expanded.appointmentsCount}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Last Visit
                </p>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {expanded.lastVisit}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Member Since
                </p>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {expanded.joinedDate}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
