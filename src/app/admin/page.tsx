"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipForward,
  CheckCircle2,
  XCircle,
  Plus,
  Settings,
  BarChart3,
  Users,
  Clock,
  Trash2,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

interface QueueItem {
  id: string;
  token: string;
  patientName: string;
  service: string;
  status: "waiting" | "serving" | "completed" | "skipped";
  position: number;
  waitTime: number;
  arrivalTime: string;
}

interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration: string;
  active: boolean;
}

const initialQueue: QueueItem[] = [
  { id: "q1", token: "QL-101", patientName: "Ahmed Khan", service: "General Checkup", status: "serving", position: 1, waitTime: 25, arrivalTime: "09:00 AM" },
  { id: "q2", token: "QL-102", patientName: "Fatima Ali", service: "Lab Tests", status: "waiting", position: 2, waitTime: 30, arrivalTime: "09:05 AM" },
  { id: "q3", token: "QL-103", patientName: "Hassan Raza", service: "Consultation", status: "waiting", position: 3, waitTime: 35, arrivalTime: "09:10 AM" },
  { id: "q4", token: "QL-104", patientName: "Ayesha Malik", service: "General Checkup", status: "waiting", position: 4, waitTime: 40, arrivalTime: "09:15 AM" },
  { id: "q5", token: "QL-105", patientName: "Bilal Syed", service: "Lab Tests", status: "waiting", position: 5, waitTime: 45, arrivalTime: "09:20 AM" },
  { id: "q6", token: "QL-106", patientName: "Zainab Noor", service: "Consultation", status: "waiting", position: 6, waitTime: 50, arrivalTime: "09:25 AM" },
  { id: "q7", token: "QL-107", patientName: "Omar Farooq", service: "General Checkup", status: "waiting", position: 7, waitTime: 55, arrivalTime: "09:30 AM" },
  { id: "q8", token: "QL-108", patientName: "Sana Riaz", service: "Lab Tests", status: "waiting", position: 8, waitTime: 60, arrivalTime: "09:35 AM" },
];

const initialServices: ServiceItem[] = [
  { id: "s1", name: "General Checkup", price: "PKR 2,000", duration: "30 min", active: true },
  { id: "s2", name: "Lab Tests", price: "PKR 5,500", duration: "45 min", active: true },
  { id: "s3", name: "Consultation", price: "PKR 3,000", duration: "20 min", active: true },
];

type TabType = "queue" | "services" | "stats";

export default function AdminPage() {
  useTheme();
  const [queue, setQueue] = useState<QueueItem[]>(initialQueue);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [queueRunning, setQueueRunning] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("queue");

  const activeQueue = queue.filter((item) => item.status === "waiting" || item.status === "serving");
  const tokensServedToday = 48;
  const averageWait = 25;

  const callNext = () => {
    setQueue((prev) => {
      const updated = prev.map((item) => {
        if (item.status === "serving") return { ...item, status: "completed" as const };
        return item;
      });
      const nextWaiting = updated.find((item) => item.status === "waiting");
      if (nextWaiting) nextWaiting.status = "serving";
      return [...updated];
    });
  };

  const skipToken = (id: string) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "skipped" as const } : item))
    );
  };

  const completeToken = (id: string) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "completed" as const } : item))
    );
  };

  const toggleService = (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const removeService = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const resetQueue = () => {
    setQueue(initialQueue);
  };

  const getStatusColor = (status: QueueItem["status"]) => {
    switch (status) {
      case "serving":
        return "bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/20";
      case "waiting":
        return "bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/20";
      case "completed":
        return "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/20";
      case "skipped":
        return "bg-[var(--color-danger)]/10 text-[var(--color-danger)] border-[var(--color-danger)]/20";
      default:
        return "";
    }
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "queue", label: "Queue Management", icon: <Users className="w-4 h-4" /> },
    { id: "services", label: "Services", icon: <Settings className="w-4 h-4" /> },
    { id: "stats", label: "Statistics", icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Header */}
      <div className="bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
                Shifa International Hospital
              </h1>
              <p className="text-[var(--text-muted)] mt-1">Admin Dashboard &amp; Queue Control</p>
            </div>
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border",
                  queueRunning
                    ? "bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/20"
                    : "bg-[var(--color-danger)]/10 text-[var(--color-danger)] border-[var(--color-danger)]/20"
                )}
              >
                <div
                  className={cn(
                    "w-2 h-2 rounded-full",
                    queueRunning ? "bg-[var(--color-success)] animate-pulse" : "bg-[var(--color-danger)]"
                  )}
                />
                {queueRunning ? "Queue Running" : "Queue Paused"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Active Queue", value: activeQueue.length, icon: <Users className="w-5 h-5" />, color: "var(--color-primary)" },
            { label: "Tokens Served Today", value: tokensServedToday, icon: <CheckCircle2 className="w-5 h-5" />, color: "var(--color-success)" },
            { label: "Average Wait", value: `${averageWait} min`, icon: <Clock className="w-5 h-5" />, color: "var(--color-warning)" },
            { label: "Services Active", value: services.filter((s) => s.active).length, icon: <Settings className="w-5 h-5" />, color: "var(--color-accent, var(--color-primary))" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="bg-[var(--bg-card)] rounded-2xl p-5 border border-[var(--border-color)] hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `color-mix(in srgb, ${stat.color} 10%, transparent)`, color: stat.color }}
                >
                  {stat.icon}
                </div>
              </div>
              <div className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</div>
              <div className="text-sm text-[var(--text-muted)] mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Queue Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
          <button
            onClick={callNext}
            disabled={!queueRunning || activeQueue.filter((q) => q.status === "waiting").length === 0}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--color-success)] to-emerald-600 text-white font-semibold shadow-lg shadow-[var(--color-success)]/25 hover:shadow-xl hover:shadow-[var(--color-success)]/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            <SkipForward className="w-5 h-5" />
            Call Next Token
          </button>
          <button
            onClick={() => setQueueRunning(!queueRunning)}
            className={cn(
              "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold border transition-all duration-300",
              queueRunning
                ? "bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/20 hover:bg-[var(--color-warning)]/20"
                : "bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/20 hover:bg-[var(--color-success)]/20"
            )}
          >
            {queueRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            {queueRunning ? "Pause Queue" : "Start Queue"}
          </button>
          <button
            onClick={resetQueue}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)] font-semibold hover:bg-[var(--color-danger)]/10 hover:text-[var(--color-danger)] hover:border-[var(--color-danger)]/20 transition-all duration-300"
          >
            <RefreshCw className="w-5 h-5" />
            Reset Queue
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 p-1 bg-[var(--bg-secondary)] rounded-xl mb-6 border border-[var(--border-color)]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                activeTab === tab.id
                  ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm border border-[var(--border-color)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
              )}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Queue Management Tab */}
        <AnimatePresence mode="wait">
          {activeTab === "queue" && (
            <motion.div
              key="queue"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={stagger}
            >
              <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
                <div className="px-6 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Current Queue</h2>
                  <span className="text-sm text-[var(--text-muted)]">{activeQueue.length} in queue</span>
                </div>

                {/* Table Header */}
                <div className="hidden md:grid grid-cols-[80px_100px_1fr_1fr_100px_100px_200px] gap-4 px-6 py-3 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                  <span>Pos</span>
                  <span>Token</span>
                  <span>Patient</span>
                  <span>Service</span>
                  <span>Wait</span>
                  <span>Status</span>
                  <span className="text-right">Actions</span>
                </div>

                {/* Queue Items */}
                <div className="divide-y divide-[var(--border-color)]">
                  {queue.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -20 }}
                      className={cn(
                        "grid grid-cols-1 md:grid-cols-[80px_100px_1fr_1fr_100px_100px_200px] gap-2 md:gap-4 px-6 py-4 items-center transition-colors duration-200",
                        item.status === "completed" && "opacity-50",
                        item.status === "skipped" && "opacity-40",
                        item.status === "serving" && "bg-[var(--color-success)]/5"
                      )}
                    >
                      <span className="text-sm font-bold text-[var(--text-primary)]">
                        #{item.position}
                      </span>
                      <span className="text-sm font-mono font-semibold text-[var(--color-primary)]">
                        {item.token}
                      </span>
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {item.patientName}
                      </span>
                      <span className="text-sm text-[var(--text-secondary)]">
                        {item.service}
                      </span>
                      <span className="text-sm text-[var(--text-muted)]">
                        {item.waitTime} min
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border w-fit capitalize",
                          getStatusColor(item.status)
                        )}
                      >
                        {item.status}
                      </span>
                      <div className="flex items-center justify-start md:justify-end gap-2">
                        {(item.status === "waiting" || item.status === "serving") && (
                          <>
                            <button
                              onClick={() => completeToken(item.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-medium hover:bg-[var(--color-primary)]/20 transition-colors"
                              title="Complete"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span className="hidden lg:inline">Complete</span>
                            </button>
                            <button
                              onClick={() => skipToken(item.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--color-warning)]/10 text-[var(--color-warning)] text-xs font-medium hover:bg-[var(--color-warning)]/20 transition-colors"
                              title="Skip"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span className="hidden lg:inline">Skip</span>
                            </button>
                          </>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {queue.length === 0 && (
                  <div className="px-6 py-16 text-center">
                    <AlertTriangle className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-3" />
                    <p className="text-[var(--text-muted)]">No tokens in the queue</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Services Tab */}
          {activeTab === "services" && (
            <motion.div
              key="services"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={stagger}
            >
              <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
                <div className="px-6 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Manage Services</h2>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary)]/90 transition-colors shadow-lg shadow-[var(--color-primary)]/25">
                    <Plus className="w-4 h-4" />
                    Add Service
                  </button>
                </div>

                <div className="divide-y divide-[var(--border-color)]">
                  {services.map((service) => (
                    <motion.div
                      key={service.id}
                      layout
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
                          <Settings className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[var(--text-primary)]">{service.name}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-sm text-[var(--text-secondary)]">{service.price}</span>
                            <span className="text-[var(--text-muted)]">·</span>
                            <span className="text-sm text-[var(--text-muted)]">{service.duration}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleService(service.id)}
                          className={cn(
                            "relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200",
                            service.active
                              ? "bg-[var(--color-success)]"
                              : "bg-[var(--border-color)]"
                          )}
                        >
                          <span
                            className={cn(
                              "inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200",
                              service.active ? "translate-x-6" : "translate-x-1"
                            )}
                          />
                        </button>
                        <button
                          onClick={() => removeService(service.id)}
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--color-danger)]/10 hover:text-[var(--color-danger)] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Stats Tab */}
          {activeTab === "stats" && (
            <motion.div
              key="stats"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={stagger}
              className="space-y-6"
            >
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: "Total Tokens Today", value: "48", change: "+12%", up: true },
                  { label: "Completed", value: "36", change: "+8%", up: true },
                  { label: "Skipped", value: "3", change: "-2%", up: false },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    variants={fadeUp}
                    className="bg-[var(--bg-card)] rounded-2xl p-6 border border-[var(--border-color)]"
                  >
                    <div className="text-sm text-[var(--text-muted)] mb-2">{stat.label}</div>
                    <div className="flex items-end justify-between">
                      <div className="text-3xl font-bold text-[var(--text-primary)]">{stat.value}</div>
                      <div
                        className={cn(
                          "text-sm font-medium",
                          stat.up ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"
                        )}
                      >
                        {stat.change}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Weekly Overview Bar Chart */}
              <motion.div
                variants={fadeUp}
                className="bg-[var(--bg-card)] rounded-2xl p-6 border border-[var(--border-color)]"
              >
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-6">Weekly Token Distribution</h3>
                <div className="flex items-end justify-between gap-3 h-48">
                  {[
                    { day: "Mon", tokens: 42 },
                    { day: "Tue", tokens: 55 },
                    { day: "Wed", tokens: 38 },
                    { day: "Thu", tokens: 65 },
                    { day: "Fri", tokens: 72 },
                    { day: "Sat", tokens: 80 },
                    { day: "Sun", tokens: 30 },
                  ].map((day) => (
                    <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex flex-col items-center">
                        <span className="text-xs font-medium text-[var(--text-muted)] mb-1">{day.tokens}</span>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(day.tokens / 80) * 100}%` }}
                          transition={{ duration: 0.6, delay: 0.1 }}
                          className="w-full rounded-t-lg bg-gradient-to-t from-[var(--color-primary)] to-[var(--color-primary-light)] min-h-[4px]"
                          style={{ height: `${(day.tokens / 80) * 160}px` }}
                        />
                      </div>
                      <span className="text-xs text-[var(--text-muted)]">{day.day}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Wait Time Distribution */}
              <motion.div
                variants={fadeUp}
                className="bg-[var(--bg-card)] rounded-2xl p-6 border border-[var(--border-color)]"
              >
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-6">Wait Time Distribution</h3>
                <div className="space-y-4">
                  {[
                    { range: "0-10 min", count: 8, percent: 17 },
                    { range: "10-20 min", count: 15, percent: 31 },
                    { range: "20-30 min", count: 12, percent: 25 },
                    { range: "30-45 min", count: 9, percent: 19 },
                    { range: "45+ min", count: 4, percent: 8 },
                  ].map((bucket) => (
                    <div key={bucket.range} className="flex items-center gap-4">
                      <span className="text-sm text-[var(--text-secondary)] w-24 shrink-0">{bucket.range}</span>
                      <div className="flex-1 h-3 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${bucket.percent}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] rounded-full"
                        />
                      </div>
                      <span className="text-sm font-medium text-[var(--text-primary)] w-12 text-right">{bucket.count}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
}
