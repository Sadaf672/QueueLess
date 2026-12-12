"use client";

import { useState } from "react";
import { useDashboard } from "@/context/DashboardContext";
import { cn, generateTokenNumber, formatTime } from "@/lib/utils";
import { Users, Plus, Clock, Ticket, X, User } from "lucide-react";

const statusStyles: Record<string, string> = {
  waiting: "bg-amber-500/15 text-amber-600",
  serving: "bg-blue-500/15 text-blue-600",
  completed: "bg-emerald-500/15 text-emerald-600",
};

const statusLabels: Record<string, string> = {
  waiting: "Waiting",
  serving: "Serving",
  completed: "Completed",
};

export default function FamilyQueue() {
  const { familyTokens, addFamilyToken, removeFamilyToken } = useDashboard();
  const [showForm, setShowForm] = useState(false);

  const [formLabel, setFormLabel] = useState("");
  const [formToken, setFormToken] = useState(generateTokenNumber());
  const [formBusiness, setFormBusiness] = useState("");
  const [formService, setFormService] = useState("");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!formLabel.trim() || !formToken.trim() || !formBusiness.trim() || !formService.trim()) return;

    addFamilyToken({
      label: formLabel.trim(),
      token: formToken.trim(),
      businessName: formBusiness.trim(),
      service: formService.trim(),
      status: "waiting",
      peopleAhead: Math.floor(Math.random() * 10),
      estimatedWait: Math.floor(Math.random() * 60) + 10,
    });

    setFormLabel("");
    setFormToken(generateTokenNumber());
    setFormBusiness("");
    setFormService("");
    setShowForm(false);
  }

  function handleCancel() {
    setFormLabel("");
    setFormToken(generateTokenNumber());
    setFormBusiness("");
    setFormService("");
    setShowForm(false);
  }

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-[var(--color-primary)]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">Family Queue</h2>
            <p className="text-xs text-[var(--text-muted)]">Track family members&apos; queues together</p>
          </div>
        </div>
        <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-2.5 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-bold">
          {familyTokens.length}
        </span>
      </div>

      {/* Add Member Button */}
      <button
        onClick={() => setShowForm((v) => !v)}
        className={cn(
          "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
          showForm
            ? "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]"
            : "bg-[var(--color-primary)] text-white shadow-md shadow-[var(--color-primary)]/25 hover:shadow-lg hover:shadow-[var(--color-primary)]/30"
        )}
      >
        {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        {showForm ? "Cancel" : "Add Member"}
      </button>

      {/* Inline Add Member Form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-sm animate-slide-up"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center">
              <Plus className="w-4 h-4 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Add Family Member</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                Label / Name
              </label>
              <input
                type="text"
                required
                value={formLabel}
                onChange={(e) => setFormLabel(e.target.value)}
                placeholder="e.g. Brother, Father, Sadaf"
                className={cn(
                  "w-full px-3 py-2.5 rounded-xl border text-sm",
                  "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]",
                  "placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
                )}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                Token Number
              </label>
              <input
                type="text"
                required
                value={formToken}
                onChange={(e) => setFormToken(e.target.value)}
                placeholder="QL-XXX"
                className={cn(
                  "w-full px-3 py-2.5 rounded-xl border text-sm font-mono",
                  "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]",
                  "placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
                )}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                Business Name
              </label>
              <input
                type="text"
                required
                value={formBusiness}
                onChange={(e) => setFormBusiness(e.target.value)}
                placeholder="e.g. Shifa International Hospital"
                className={cn(
                  "w-full px-3 py-2.5 rounded-xl border text-sm",
                  "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]",
                  "placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
                )}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                Service Name
              </label>
              <input
                type="text"
                required
                value={formService}
                onChange={(e) => setFormService(e.target.value)}
                placeholder="e.g. Consultation, Lab Tests"
                className={cn(
                  "w-full px-3 py-2.5 rounded-xl border text-sm",
                  "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]",
                  "placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
                )}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-[var(--bg-secondary)] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-medium shadow-md shadow-[var(--color-primary)]/25 hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Add Member
            </button>
          </div>
        </form>
      )}

      {/* Family Members List */}
      <div className="space-y-3">
        {familyTokens.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-12 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/10 flex items-center justify-center">
                <Users className="w-7 h-7 text-[var(--color-primary)] opacity-50" />
              </div>
              <p className="text-sm text-[var(--text-muted)] max-w-xs">
                No family members added yet. Add family members to track their queues together.
              </p>
            </div>
          </div>
        ) : (
          familyTokens.map((ft) => (
            <div
              key={ft.id}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-sm hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {ft.label}
                      </h4>
                      <span
                        className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                          statusStyles[ft.status]
                        )}
                      >
                        {statusLabels[ft.status]}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Ticket className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                      <span className="text-sm font-mono font-semibold text-[var(--color-primary)]">
                        {ft.token}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-1.5 truncate">
                      {ft.businessName} &middot; {ft.service}
                    </p>
                    <div className="flex items-center gap-4 mt-2.5">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        <span className="text-xs text-[var(--text-secondary)]">
                          {ft.peopleAhead} ahead
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        <span className="text-xs text-[var(--text-secondary)]">
                          ~{formatTime(ft.estimatedWait)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeFamilyToken(ft.id)}
                  className="p-2 rounded-xl text-[var(--text-muted)] opacity-0 group-hover:opacity-100 hover:text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10 transition-all duration-200 shrink-0"
                  title="Remove member"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
