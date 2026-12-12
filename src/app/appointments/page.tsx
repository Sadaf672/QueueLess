"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarCheck,
  Clock,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus,
  X,
  Building2,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useDashboard, type Appointment, type AppointmentStatus } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import { GridPattern, AbstractShape } from "@/components/illustrations/DecorativeElements";
import Footer from "@/components/Footer";

const statusConfig: Record<AppointmentStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  confirmed: { label: "Confirmed", color: "#10b981", bg: "rgba(16,185,129,0.15)", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  pending: { label: "Pending", color: "#f59e0b", bg: "rgba(245,158,11,0.15)", icon: <Clock className="w-3.5 h-3.5" /> },
  completed: { label: "Completed", color: "#3b82f6", bg: "rgba(59,130,246,0.15)", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  cancelled: { label: "Cancelled", color: "#ef4444", bg: "rgba(239,68,68,0.15)", icon: <XCircle className="w-3.5 h-3.5" /> },
};

function StatusBadge({ status }: { status: AppointmentStatus }) {
  const cfg = statusConfig[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

function AppointmentCard({ appointment, index }: { appointment: Appointment; index: number }) {
  const isPast = appointment.status === "completed" || appointment.status === "cancelled";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "rounded-xl border p-5 backdrop-blur-xl transition-all duration-200 hover:shadow-lg",
        isPast && "opacity-75"
      )}
      style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
    >
      <div className="flex items-center justify-between mb-4">
        <StatusBadge status={appointment.status} />
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          {appointment.date}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: "var(--bg-secondary)" }}
          >
            <CalendarCheck className="w-5 h-5" style={{ color: "var(--color-primary)" }} />
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
              {appointment.service}
            </div>
            <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {appointment.customerName}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs" style={{ color: "var(--text-muted)" }}>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {appointment.time}
          </span>
          <span className="flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5" />
            Shifa Hospital
          </span>
        </div>

        {appointment.notes && (
          <div
            className="text-xs px-3 py-2 rounded-lg"
            style={{ backgroundColor: "var(--bg-secondary)", color: "var(--text-secondary)" }}
          >
            {appointment.notes}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function BookAppointmentModal({ onClose, onBook }: { onClose: () => void; onBook: (data: { service: string; date: string; time: string; notes: string }) => void }) {
  const [service, setService] = useState("General Checkup");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00 AM");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;
    onBook({ service, date, time, notes });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="w-full max-w-md rounded-2xl border p-6 backdrop-blur-xl"
        style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
            Book Appointment
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--bg-secondary)]"
            style={{ color: "var(--text-muted)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
              Service
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm transition-colors"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              <option>General Checkup</option>
              <option>Consultation</option>
              <option>Lab Tests</option>
              <option>Follow-up Visit</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl border text-sm transition-colors"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
              Time
            </label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm transition-colors"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              <option>09:00 AM</option>
              <option>09:30 AM</option>
              <option>10:00 AM</option>
              <option>10:30 AM</option>
              <option>11:00 AM</option>
              <option>11:30 AM</option>
              <option>02:00 PM</option>
              <option>02:30 PM</option>
              <option>03:00 PM</option>
              <option>03:30 PM</option>
              <option>04:00 PM</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border text-sm transition-colors resize-none"
              placeholder="Any special requirements..."
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            Book Appointment
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function AppointmentsPage() {
  const { isDark } = useTheme();
  const { appointments, addAppointment } = useDashboard();
  const [showModal, setShowModal] = useState(false);

  const upcomingAppointments = appointments.filter(
    (a) => a.status === "confirmed" || a.status === "pending"
  );
  const pastAppointments = appointments.filter(
    (a) => a.status === "completed" || a.status === "cancelled"
  );

  const handleBook = (data: { service: string; date: string; time: string; notes: string }) => {
    addAppointment({
      customerName: "You",
      service: data.service,
      date: data.date,
      time: data.time,
      status: "pending",
      notes: data.notes,
    });
  };

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ background: "var(--bg-primary)" }}>
      {/* Hero Header */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden py-16 px-4"
        style={{
          background: isDark
            ? "linear-gradient(135deg, var(--bg-card) 0%, #1a1040 50%, #0d1a2d 100%)"
            : "linear-gradient(135deg, #6C3CE1 0%, #8B5CF6 50%, #a78bfa 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <GridPattern className="text-white" />
          <div className="absolute top-10 left-[10%] w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-[15%] w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />
        </div>
        <AbstractShape className="absolute top-0 right-0 w-60 h-60 text-white opacity-10" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm mb-6"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Appointments</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight"
          >
            Your Appointments
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/70 max-w-xl mx-auto"
          >
            Schedule visits, track upcoming appointments, and review your history.
          </motion.p>
        </div>
      </motion.section>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-10 -mt-8 relative z-10 space-y-12">
        {/* Upcoming */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
              <Calendar className="w-5 h-5" style={{ color: "var(--color-primary)" }} />
              Upcoming Appointments
            </h2>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            >
              <Plus className="w-4 h-4" />
              Book Appointment
            </button>
          </div>

          {upcomingAppointments.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {upcomingAppointments.map((appt, idx) => (
                <AppointmentCard key={appt.id} appointment={appt} index={idx} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border p-10 text-center"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: "var(--bg-secondary)" }}
              >
                <CalendarCheck className="w-10 h-10" style={{ color: "var(--color-primary)" }} />
              </motion.div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                No Upcoming Appointments
              </h3>
              <p className="max-w-sm mx-auto mb-6" style={{ color: "var(--text-secondary)" }}>
                Book an appointment to skip the queue and get served on time.
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundImage: "var(--gradient-primary)" }}
              >
                <Plus className="w-4 h-4" />
                Book Your First Appointment
              </button>
            </motion.div>
          )}
        </section>

        {/* Past */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
            <History className="w-5 h-5" style={{ color: "var(--text-muted)" }} />
            Past Appointments
          </h2>

          {pastAppointments.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pastAppointments.map((appt, idx) => (
                <AppointmentCard key={appt.id} appointment={appt} index={idx} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border p-10 text-center"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
            >
              <AlertCircle className="w-10 h-10 mx-auto mb-4" style={{ color: "var(--text-muted)" }} />
              <p style={{ color: "var(--text-secondary)" }}>No past appointments yet.</p>
            </motion.div>
          )}
        </section>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <BookAppointmentModal
            onClose={() => setShowModal(false)}
            onBook={handleBook}
          />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

function History(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}
