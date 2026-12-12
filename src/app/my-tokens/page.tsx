"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Ticket,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ArrowRight,
  History,
} from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useDashboard, type TokenRecord } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import { GridPattern, AbstractShape } from "@/components/illustrations/DecorativeElements";
import Footer from "@/components/Footer";
import SmartWaitCard from "@/components/smart/SmartWaitCard";
import FamilyQueue from "@/components/smart/FamilyQueue";

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  waiting: { label: "Waiting", color: "#f59e0b", bg: "rgba(245,158,11,0.15)", icon: <Clock className="w-3.5 h-3.5" /> },
  serving: { label: "Now Serving", color: "#3b82f6", bg: "rgba(59,130,246,0.15)", icon: <Users className="w-3.5 h-3.5" /> },
  completed: { label: "Completed", color: "#10b981", bg: "rgba(16,185,129,0.15)", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  skipped: { label: "Skipped", color: "#ef4444", bg: "rgba(239,68,68,0.15)", icon: <XCircle className="w-3.5 h-3.5" /> },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.waiting;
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

function ActiveTokenCard({ token, isDark, position }: { token: TokenRecord; isDark: boolean; position: number }) {
  const [peopleAhead, setPeopleAhead] = useState(() => Math.floor(Math.random() * 6) + 1);
  const estimatedWait = useMemo(() => peopleAhead * 5, [peopleAhead]);

  useEffect(() => {
    if (token.status !== "waiting") return;
    const interval = setInterval(() => {
      setPeopleAhead((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, [token.status]);

  const progress = token.status === "serving"
    ? 100
    : token.status === "completed"
    ? 100
    : Math.max(5, 100 - (peopleAhead / (peopleAhead + 1)) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="rounded-3xl border p-8 backdrop-blur-xl relative overflow-hidden"
      style={{
        background: isDark
          ? "linear-gradient(135deg, rgba(108,60,225,0.2), rgba(139,92,246,0.15))"
          : "linear-gradient(135deg, #f5f3ff, #ede9fe)",
        borderColor: isDark ? "rgba(139,92,246,0.3)" : "#ddd6fe",
      }}
    >
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--color-primary)]/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[var(--color-primary-light)]/10 rounded-full blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm font-medium" style={{ color: "var(--color-primary)" }}>
            Active Token
          </span>
          <StatusBadge status={token.status} />
        </div>

        <div className="text-center mb-8">
          <motion.div
            key={token.token}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <div
              className="text-8xl md:text-9xl font-black tracking-tighter mb-2 bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            >
              {token.token}
            </div>
          </motion.div>
          <div className="text-lg font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
            {token.customerName}
          </div>
          <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {token.service}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="rounded-xl p-4 text-center" style={{ backgroundColor: "var(--bg-secondary)" }}>
            <Users className="w-5 h-5 mx-auto mb-2" style={{ color: "var(--color-primary)" }} />
            <div className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              {token.status === "serving" || token.status === "completed" ? 0 : peopleAhead}
            </div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>People Ahead</div>
          </div>
          <div className="rounded-xl p-4 text-center" style={{ backgroundColor: "var(--bg-secondary)" }}>
            <Clock className="w-5 h-5 mx-auto mb-2" style={{ color: "var(--color-accent)" }} />
            <div className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              {token.status === "serving" || token.status === "completed" ? "0m" : `${estimatedWait}m`}
            </div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>Est. Wait</div>
          </div>
        </div>

        <div className="mt-4">
          <SmartWaitCard
            peopleAhead={peopleAhead}
            compact={false}
          />
        </div>

        <div className="mb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
              Queue Progress
            </span>
            <span className="text-sm font-semibold" style={{ color: "var(--color-primary)" }}>
              {token.status === "serving" ? "Your turn!" : token.status === "completed" ? "Done" : `${peopleAhead} remaining`}
            </span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: "var(--bg-secondary)" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            />
          </div>
        </div>

        {token.status === "waiting" && (
          <div className="mt-6 pt-6 border-t" style={{ borderColor: "var(--border-color)" }}>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-muted)" }}>
              Queue Timeline
            </h4>
            <div className="space-y-0">
              {[
                { label: "Completed", count: Math.max(0, position - peopleAhead - 1) },
                { label: "Serving", count: 1 },
                { label: "You", count: 1 },
                { label: "Remaining", count: Math.max(0, peopleAhead - 1) },
              ].map((step, idx) => {
                const isLast = idx === 3;
                const isYou = step.label === "You";
                const isServing = step.label === "Serving";

                return (
                  <div key={step.label} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1 + idx * 0.1, type: "spring" }}
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center z-10",
                          isYou
                            ? "bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-lg shadow-[var(--color-primary)]/30"
                            : isServing
                            ? "bg-gradient-to-br from-blue-500 to-cyan-400"
                            : idx === 0
                            ? "bg-gradient-to-br from-emerald-500 to-green-400"
                            : ""
                        )}
                        style={
                          !isYou && !isServing && idx !== 0
                            ? { backgroundColor: "var(--bg-secondary)" }
                            : {}
                        }
                      >
                        {idx === 0 ? (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        ) : isYou ? (
                          <Ticket className="w-4 h-4 text-white" />
                        ) : isServing ? (
                          <Users className="w-4 h-4 text-white" />
                        ) : (
                          <AlertCircle className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
                        )}
                      </motion.div>
                      {!isLast && (
                        <div
                          className="w-0.5 h-8"
                          style={{
                            background:
                              idx === 0
                                ? "linear-gradient(to bottom, #34d399, #3b82f6)"
                                : isServing
                                ? "linear-gradient(to bottom, #3b82f6, var(--color-primary))"
                                : "var(--border-color)",
                          }}
                        />
                      )}
                    </div>
                    <div className="pt-1 pb-4 flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className="font-semibold text-xs"
                          style={{
                            color: isYou
                              ? "var(--color-primary)"
                              : isServing
                              ? "#3b82f6"
                              : idx === 0
                              ? "#10b981"
                              : "var(--text-secondary)",
                          }}
                        >
                          {step.label}
                          {isYou && (
                            <span className="ml-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
                              ({token.token})
                            </span>
                          )}
                        </span>
                        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                          {step.label === "Completed"
                            ? `${step.count} done`
                            : step.label === "Serving"
                            ? `Active`
                            : step.label === "You"
                            ? `#${position}`
                            : `${step.count} waiting`}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function TokenHistoryCard({ token, index }: { token: TokenRecord; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-xl border p-5 backdrop-blur-xl transition-all duration-200 hover:shadow-lg"
      style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <StatusBadge status={token.status} />
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          {token.createdAt}
        </span>
      </div>
      <div className="text-2xl font-black tracking-tighter mb-1" style={{ color: "var(--text-primary)" }}>
        {token.token}
      </div>
      <div className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        {token.customerName}
      </div>
      <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
        {token.service}
      </div>
      {token.completedAt && (
        <div className="text-xs mt-2 flex items-center gap-1" style={{ color: "var(--color-success)" }}>
          <CheckCircle2 className="w-3 h-3" />
          Completed at {token.completedAt}
        </div>
      )}
      {token.waitTime > 0 && (
        <div className="text-xs mt-1 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
          <Clock className="w-3 h-3" />
          Waited {token.waitTime} min
        </div>
      )}
    </motion.div>
  );
}

export default function MyTokensPage() {
  const { isDark } = useTheme();
  const { tokens } = useDashboard();

  const activeToken = tokens.find((t) => t.status === "waiting" || t.status === "serving");
  const historyTokens = tokens.filter((t) => t.status === "completed" || t.status === "skipped");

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
            <Ticket className="w-4 h-4" />
            <span>My Tokens</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight"
          >
            Your Token History
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/70 max-w-xl mx-auto"
          >
            Track your active tokens and review your past visits at a glance.
          </motion.p>
        </div>
      </motion.section>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-10 -mt-8 relative z-10 space-y-12">
        {/* Active Token */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
            </span>
            Active Token
          </h2>

          <AnimatePresence mode="wait">
            {activeToken ? (
              <ActiveTokenCard key={activeToken.id} token={activeToken} isDark={isDark} position={tokens.indexOf(activeToken) + 1} />
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl border p-12 backdrop-blur-xl text-center"
                style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: "var(--bg-secondary)" }}
                >
                  <Ticket className="w-10 h-10" style={{ color: "var(--color-primary)" }} />
                </motion.div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                  No Active Token
                </h3>
                <p className="max-w-sm mx-auto mb-6" style={{ color: "var(--text-secondary)" }}>
                  You don&apos;t have any active tokens right now. Join a queue to get started.
                </p>
                <Link
                  href="/queue"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  style={{ backgroundImage: "var(--gradient-primary)" }}
                >
                  Get a Token
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Family Queue Section */}
        <section className="mb-8">
          <FamilyQueue />
        </section>

        {/* Token History */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
            <History className="w-5 h-5" style={{ color: "var(--color-primary)" }} />
            Token History
          </h2>

          {historyTokens.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {historyTokens.map((token, idx) => (
                <TokenHistoryCard key={token.id} token={token} index={idx} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border p-10 text-center"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
            >
              <History className="w-10 h-10 mx-auto mb-4" style={{ color: "var(--text-muted)" }} />
              <p style={{ color: "var(--text-secondary)" }}>No token history yet.</p>
            </motion.div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
}
