"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Ticket,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Hash,
  CalendarDays,
  Share2,
  User,
  Phone,
  FileText,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";
import { businesses, myTokens, type Token, type Business } from "@/lib/mockData";
import Footer from "@/components/Footer";
import { GridPattern, AbstractShape } from "@/components/illustrations/DecorativeElements";
import SmartWaitCard from "@/components/smart/SmartWaitCard";
import NearbyComparison from "@/components/smart/NearbyComparison";
import QueueAlerts from "@/components/smart/QueueAlerts";
import { useDashboard } from "@/context/DashboardContext";

type Priority = "normal" | "high" | "urgent";

const priorityConfig: Record<Priority, { label: string; color: string; bg: string; icon: string }> = {
  normal: { label: "Normal", color: "#10b981", bg: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400", icon: "○" },
  high: { label: "High", color: "#f59e0b", bg: "bg-amber-500/20 text-amber-600 dark:text-amber-400", icon: "●" },
  urgent: { label: "Urgent", color: "#ef4444", bg: "bg-red-500/20 text-red-600 dark:text-red-400", icon: "◉" },
};

const categoryIcon: Record<string, string> = {
  Hospital: "🏥",
  Clinic: "🩺",
  Pharmacy: "💊",
  Restaurant: "🍽️",
  Bank: "🏦",
  Salon: "💇",
  Office: "🏢",
};

const QUEUE_STATE_KEY = "ql_queue_state";

function QueuePageContent() {
  const { isDark } = useTheme();
  const searchParams = useSearchParams();
  const { addSuccessMessage } = useDashboard();

  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(() => {
    try {
      const saved = localStorage.getItem(QUEUE_STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.token && parsed.token.status !== "completed") {
          const biz = businesses.find((b) => b.id === parsed.token.businessId);
          if (biz) return biz;
        }
      }
    } catch {}
    const bizId = searchParams.get("business");
    if (bizId) {
      const biz = businesses.find((b) => b.id === bizId);
      if (biz) return biz;
    }
    return null;
  });
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(() => {
    const svcId = searchParams.get("service");
    return svcId || null;
  });
  const [currentToken, setCurrentToken] = useState<Token | null>(() => {
    try {
      const saved = localStorage.getItem(QUEUE_STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.token && parsed.token.status !== "completed") {
          const biz = businesses.find((b) => b.id === parsed.token.businessId);
          if (biz) return parsed.token;
        }
      }
    } catch {}
    return null;
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [peopleAhead, setPeopleAhead] = useState(() => {
    try {
      const saved = localStorage.getItem(QUEUE_STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.token && parsed.token.status !== "completed") {
          return parsed.peopleAhead ?? 3;
        }
      }
    } catch {}
    return 0;
  });
  const [servingNumber, setServingNumber] = useState(() => {
    try {
      const saved = localStorage.getItem(QUEUE_STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.token && parsed.token.status !== "completed") {
          return parsed.servingNumber ?? 10;
        }
      }
    } catch {}
    return 0;
  });
  const [estimatedWait, setEstimatedWait] = useState(() => {
    try {
      const saved = localStorage.getItem(QUEUE_STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.token && parsed.token.status !== "completed") {
          return parsed.estimatedWait ?? 15;
        }
      }
    } catch {}
    return 0;
  });
  const [showBusinessDropdown, setShowBusinessDropdown] = useState(false);
  const [priority, setPriority] = useState<Priority>("normal");
  const [copied, setCopied] = useState(false);

  // Customer info form
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerNotes, setCustomerNotes] = useState("");

  // Save active token to localStorage
  useEffect(() => {
    if (currentToken) {
      localStorage.setItem(
        QUEUE_STATE_KEY,
        JSON.stringify({ token: currentToken, peopleAhead, servingNumber, estimatedWait })
      );
    }
  }, [currentToken, peopleAhead, servingNumber, estimatedWait]);

  const generateToken = useCallback(() => {
    if (!selectedBusiness) return;
    setIsGenerating(true);

    const svc = selectedBusiness.services.find((s) => s.id === selectedServiceId) || selectedBusiness.services[0];

    setTimeout(() => {
      const tokenNum = Math.floor(Math.random() * 50) + 1;
      const ahead = priority === "urgent" ? Math.floor(Math.random() * 3) + 1 : priority === "high" ? Math.floor(Math.random() * 5) + 2 : Math.floor(Math.random() * 8) + 2;
      const serving = tokenNum - ahead;

      const newToken: Token = {
        id: `tok_${Date.now()}`,
        number: `QL-${String(tokenNum).padStart(3, "0")}`,
        businessId: selectedBusiness.id,
        businessName: selectedBusiness.name,
        serviceName: svc?.name || "General",
        status: "waiting",
        position: ahead,
        estimatedWait: ahead * 5,
        createdAt: new Date().toISOString(),
      };

      setCurrentToken(newToken);
      setPeopleAhead(ahead);
      setServingNumber(serving);
      setEstimatedWait(ahead * 5);
      setIsGenerating(false);
    }, 2000);
  }, [selectedBusiness, selectedServiceId, priority]);

  // Live queue simulation - 8 second interval
  useEffect(() => {
    if (!currentToken || currentToken.status !== "waiting") return;

    const interval = setInterval(() => {
      setPeopleAhead((prev: number) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        const next = prev - 1;
        setEstimatedWait(next * 5);
        setServingNumber((s: number) => s + 1);
        if (next === 0 && currentToken) {
          setCurrentToken({ ...currentToken, status: "serving" });
        }
        return next;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, [currentToken]);

  const pastTokens = myTokens.filter((t) => t.status === "completed");

  const handleCopyToken = () => {
    if (currentToken) {
      navigator.clipboard.writeText(currentToken.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const progressPercent = currentToken
    ? peopleAhead === 0
      ? 100
      : Math.max(10, 100 - (peopleAhead / (peopleAhead + 1)) * 100)
    : 0;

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
            <span>Queue Management</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight"
          >
            Skip the Line
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/70 max-w-xl mx-auto"
          >
            Get your token, track your position in real-time, and arrive just in time.
          </motion.p>
        </div>
      </motion.section>

      {currentToken && currentToken.status !== "completed" && (
        <QueueAlerts
          peopleAhead={peopleAhead}
          estimatedWait={estimatedWait}
          status={currentToken.status as "waiting" | "serving" | "completed"}
          tokenNumber={currentToken.number}
        />
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-10 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Panel - Service Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Business Selector */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl border p-6 backdrop-blur-xl"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
            >
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Hash className="w-5 h-5 text-[var(--color-primary)]" />
                Select Business
              </h2>

              <div className="relative">
                <button
                  onClick={() => setShowBusinessDropdown(!showBusinessDropdown)}
                  className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all duration-200"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: selectedBusiness ? "var(--color-primary)" : "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                >
                  {selectedBusiness ? (
                    <span className="flex items-center gap-3">
                      <span className="text-2xl">{categoryIcon[selectedBusiness.category]}</span>
                      <div className="text-left">
                        <div className="font-medium">{selectedBusiness.name}</div>
                        <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                          {selectedBusiness.category} · {selectedBusiness.services.length} services
                        </div>
                      </div>
                    </span>
                  ) : (
                    <span style={{ color: "var(--text-muted)" }}>Choose a business...</span>
                  )}
                  <ChevronDown
                    className={cn("w-5 h-5 transition-transform", showBusinessDropdown && "rotate-180")}
                    style={{ color: "var(--text-muted)" }}
                  />
                </button>

                <AnimatePresence>
                  {showBusinessDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute z-30 w-full mt-2 rounded-xl border overflow-hidden backdrop-blur-xl shadow-2xl max-h-64 overflow-y-auto"
                      style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                    >
                      {businesses.filter((b) => b.isOpen).map((biz) => (
                        <button
                          key={biz.id}
                          onClick={() => {
                            setSelectedBusiness(biz);
                            setSelectedServiceId(null);
                            setShowBusinessDropdown(false);
                            setCurrentToken(null);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 transition-colors text-left hover:bg-[var(--bg-secondary)]"
                          style={{ color: "var(--text-primary)" }}
                        >
                          <span className="text-xl">{categoryIcon[biz.category]}</span>
                          <div>
                            <div className="font-medium text-sm">{biz.name}</div>
                            <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                              {biz.category} · {biz.queueLength} in queue
                            </div>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Service Cards */}
            <AnimatePresence>
              {selectedBusiness && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-2xl border p-6 backdrop-blur-xl"
                  style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
                    Available Services
                  </h3>
                  <div className="space-y-2">
                    {selectedBusiness.services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={cn(
                          "w-full text-left p-3 rounded-xl border transition-all duration-200",
                          selectedServiceId === service.id
                            ? "border-[var(--color-primary)] shadow-md"
                            : "hover:shadow-sm"
                        )}
                        style={{
                          borderColor: selectedServiceId === service.id ? "var(--color-primary)" : "var(--border-color)",
                          backgroundColor: selectedServiceId === service.id ? "var(--bg-secondary)" : "transparent",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                              {service.name}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs font-semibold" style={{ color: "var(--color-primary)" }}>
                                {service.price}
                              </span>
                              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                                · {service.duration}
                              </span>
                            </div>
                          </div>
                          {selectedServiceId === service.id && (
                            <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)]" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Customer Info Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl border p-6 backdrop-blur-xl"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
            >
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <User className="w-5 h-5 text-[var(--color-primary)]" />
                Your Information
              </h2>
              <div className="space-y-3">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:border-[var(--color-primary)]"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:border-[var(--color-primary)]"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                  <textarea
                    placeholder="Notes (optional)"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    rows={2}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:border-[var(--color-primary)] resize-none"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Priority Selector */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 }}
              className="rounded-2xl border p-6 backdrop-blur-xl"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
            >
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <AlertTriangle className="w-5 h-5 text-[var(--color-accent)]" />
                Priority
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {(["normal", "high", "urgent"] as Priority[]).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200",
                      priority === p ? "shadow-md" : "hover:bg-[var(--bg-secondary)]"
                    )}
                    style={{
                      borderColor: priority === p ? priorityConfig[p].color : "var(--border-color)",
                      backgroundColor: priority === p ? `${priorityConfig[p].color}15` : "transparent",
                    }}
                  >
                    <span className="text-lg" style={{ color: priorityConfig[p].color }}>
                      {priorityConfig[p].icon}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: priority === p ? priorityConfig[p].color : "var(--text-secondary)" }}>
                      {priorityConfig[p].label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Generate Token Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <button
                onClick={generateToken}
                disabled={!selectedBusiness || !selectedServiceId || !customerName.trim() || isGenerating}
                className={cn(
                  "w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-semibold text-lg transition-all duration-300",
                  !selectedBusiness || !selectedServiceId || !customerName.trim() || isGenerating
                    ? "cursor-not-allowed opacity-50"
                    : "bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                )}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Token...
                  </>
                ) : (
                  <>
                    <Ticket className="w-5 h-5" />
                    Get Token
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </motion.div>

            {/* Mini Token Preview */}
            <AnimatePresence>
              {currentToken && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="rounded-2xl border p-6 backdrop-blur-xl relative overflow-hidden"
                  style={{
                    background: isDark
                      ? "linear-gradient(135deg, rgba(108,60,225,0.2), rgba(139,92,246,0.2))"
                      : "linear-gradient(135deg, #f5f3ff, #ede9fe)",
                    borderColor: isDark ? "rgba(139,92,246,0.3)" : "#ddd6fe",
                  }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium" style={{ color: "var(--color-primary)" }}>Your Token</span>
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold", priorityConfig[priority].bg)}>
                        {currentToken.status === "waiting" ? "In Queue" : currentToken.status === "serving" ? "Now Serving" : "Completed"}
                      </span>
                    </div>
                    <div className="text-5xl font-black tracking-tighter mb-2" style={{ color: "var(--text-primary)" }}>
                      {currentToken.number}
                    </div>
                    <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {currentToken.businessName} · {currentToken.serviceName}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Panel - Active Token Display */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {currentToken ? (
                <motion.div
                  key="active-token"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Comprehensive Token Card */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-3xl border p-8 backdrop-blur-xl relative overflow-hidden"
                    style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                  >
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--color-primary)]/20 rounded-full blur-3xl" />
                      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[var(--color-primary-light)]/20 rounded-full blur-3xl" />
                    </div>
                    <div className="relative">
                      {/* Live Status */}
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                        </span>
                        <span className="text-sm font-medium" style={{ color: "var(--color-success)" }}>Live Status</span>
                      </div>

                      {/* Token Number */}
                      <motion.div
                        key={currentToken.number}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="text-center mb-4"
                      >
                        <div
                          className="text-8xl md:text-9xl font-black tracking-tighter mb-2 bg-clip-text text-transparent"
                          style={{ backgroundImage: "var(--gradient-primary)" }}
                        >
                          {currentToken.number}
                        </div>
                      </motion.div>

                      {/* Customer & Business Info */}
                      <div className="text-center mb-6 space-y-1">
                        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                          {customerName || "Customer"}
                        </p>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                          {currentToken.businessName} · {currentToken.serviceName}
                        </p>
                        <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold", priorityConfig[priority].bg)}>
                          {priorityConfig[priority].icon} {priorityConfig[priority].label} Priority
                        </span>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="rounded-xl p-4" style={{ backgroundColor: "var(--bg-secondary)" }}>
                          <Users className="w-5 h-5 mx-auto mb-2" style={{ color: "var(--color-primary)" }} />
                          <div className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>{peopleAhead}</div>
                          <div className="text-xs" style={{ color: "var(--text-muted)" }}>Ahead of You</div>
                        </div>
                        <div className="rounded-xl p-4" style={{ backgroundColor: "var(--bg-secondary)" }}>
                          <Clock className="w-5 h-5 mx-auto mb-2" style={{ color: "var(--color-accent)" }} />
                          <div className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>{estimatedWait}m</div>
                          <div className="text-xs" style={{ color: "var(--text-muted)" }}>Est. Wait</div>
                        </div>
                        <div className="rounded-xl p-4" style={{ backgroundColor: "var(--bg-secondary)" }}>
                          <Ticket className="w-5 h-5 mx-auto mb-2" style={{ color: "var(--color-primary-light)" }} />
                          <div className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>{servingNumber}</div>
                          <div className="text-xs" style={{ color: "var(--text-muted)" }}>Now Serving</div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <SmartWaitCard
                          peopleAhead={peopleAhead}
                          currentQueueSize={selectedBusiness?.queueLength || 8}
                          priority="normal"
                        />
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Queue Progress</span>
                          <span className="text-sm font-semibold" style={{ color: "var(--color-primary)" }}>
                            {peopleAhead === 0 ? "Your turn!" : `${peopleAhead} remaining`}
                          </span>
                        </div>
                        <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: "var(--bg-secondary)" }}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ backgroundImage: "var(--gradient-primary)" }}
                          />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={handleCopyToken}
                          className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                          style={{
                            backgroundColor: "var(--bg-secondary)",
                            color: "var(--text-primary)",
                            border: "1px solid var(--border-color)",
                          }}
                        >
                          <Share2 className="w-4 h-4" />
                          {copied ? "Copied!" : "Share Token"}
                        </button>
                        <button
                          className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                          style={{ backgroundImage: "var(--gradient-primary)" }}
                        >
                          <CalendarDays className="w-4 h-4" />
                          Add to Calendar
                        </button>
                      </div>
                    </div>
                  </motion.div>

                  {/* Queue Position Timeline */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border p-6 backdrop-blur-xl"
                    style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                  >
                    <h3 className="text-sm font-semibold mb-5 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                      Queue Timeline
                    </h3>
                    <div className="space-y-0">
                      {[
                        { label: "Completed", count: servingNumber - 1 },
                        { label: "Serving", count: 1 },
                        { label: "You", count: 1 },
                        { label: "Remaining", count: Math.max(0, peopleAhead - 1) },
                      ].map((step, idx) => {
                        const isLast = idx === 3;
                        const isYou = step.label === "You";
                        const isCurrentServing = step.label === "Serving";

                        return (
                          <div key={step.label} className="flex items-start gap-4">
                            <div className="flex flex-col items-center">
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                                className={cn(
                                  "w-10 h-10 rounded-full flex items-center justify-center z-10",
                                  isYou
                                    ? "bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-lg shadow-[var(--color-primary)]/30"
                                    : isCurrentServing
                                    ? "bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30"
                                    : idx === 0
                                    ? "bg-gradient-to-br from-emerald-500 to-green-400"
                                    : ""
                                )}
                                style={
                                  !isYou && !isCurrentServing && idx !== 0
                                    ? { backgroundColor: "var(--bg-secondary)" }
                                    : {}
                                }
                              >
                                {idx === 0 ? (
                                  <CheckCircle2 className="w-5 h-5 text-white" />
                                ) : isYou ? (
                                  <Ticket className="w-5 h-5 text-white" />
                                ) : isCurrentServing ? (
                                  <Users className="w-5 h-5 text-white" />
                                ) : (
                                  <AlertCircle className="w-5 h-5" style={{ color: "var(--text-muted)" }} />
                                )}
                              </motion.div>
                              {!isLast && (
                                <div
                                  className="w-0.5 h-12"
                                  style={{
                                    background:
                                      idx === 0
                                        ? "linear-gradient(to bottom, #34d399, #3b82f6)"
                                        : isCurrentServing
                                        ? "linear-gradient(to bottom, #3b82f6, var(--color-primary))"
                                        : "var(--border-color)",
                                  }}
                                />
                              )}
                            </div>

                            <div className="pt-2 pb-6 flex-1">
                              <div className="flex items-center justify-between">
                                <span
                                  className="font-semibold text-sm"
                                  style={{
                                    color: isYou
                                      ? "var(--color-primary)"
                                      : isCurrentServing
                                      ? "#3b82f6"
                                      : idx === 0
                                      ? "#10b981"
                                      : "var(--text-secondary)",
                                  }}
                                >
                                  {step.label}
                                  {isYou && currentToken && (
                                    <span className="ml-2 text-xs" style={{ color: "var(--text-muted)" }}>
                                      ({currentToken.number})
                                    </span>
                                  )}
                                </span>
                                <span className="text-sm font-mono" style={{ color: "var(--text-muted)" }}>
                                  {step.label === "Completed"
                                    ? `${step.count} done`
                                    : step.label === "Serving"
                                    ? `#${servingNumber}`
                                    : step.label === "You"
                                    ? `#${servingNumber + 1}`
                                    : `${step.count} waiting`}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>

                  {currentToken && currentToken.status !== "completed" && (
                    <div className="mt-6">
                      <NearbyComparison
                        currentWait={estimatedWait}
                        currentBusinessId={selectedBusiness?.id || ""}
                        onSelectBusiness={(bizId, bizName, service) => {
                          const biz = businesses.find(b => b.id === bizId);
                          if (biz) {
                            setSelectedBusiness(biz);
                            setCurrentToken({ ...currentToken, businessId: bizId, businessName: bizName, serviceName: service });
                            setPeopleAhead(biz.queueLength);
                            setEstimatedWait(biz.estimatedWait);
                            addSuccessMessage(`Switched to ${bizName}`);
                          }
                        }}
                      />
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-3xl border p-12 backdrop-blur-xl text-center"
                  style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    style={{ backgroundColor: "var(--bg-secondary)" }}
                  >
                    <Ticket className="w-12 h-12" style={{ color: "var(--color-primary)" }} />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                    No Active Token
                  </h3>
                  <p className="max-w-sm mx-auto mb-6" style={{ color: "var(--text-secondary)" }}>
                    Select a business and service from the left panel, fill in your details, and tap &quot;Get Token&quot; to join the queue.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style={{ backgroundColor: "var(--bg-secondary)", color: "var(--text-secondary)" }}>
                      <User className="w-3.5 h-3.5" /> Enter your name
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style={{ backgroundColor: "var(--bg-secondary)", color: "var(--text-secondary)" }}>
                      <Hash className="w-3.5 h-3.5" /> Pick a business
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style={{ backgroundColor: "var(--bg-secondary)", color: "var(--text-secondary)" }}>
                      <Ticket className="w-3.5 h-3.5" /> Get your token
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* My Tokens Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
            <Ticket className="w-6 h-6" style={{ color: "var(--color-primary)" }} />
            My Tokens
          </h2>

          {pastTokens.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 rounded-2xl border"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
            >
              <CheckCircle2 className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--text-muted)" }} />
              <p style={{ color: "var(--text-secondary)" }} className="text-sm">
                No past tokens yet. Your completed queue visits will appear here.
              </p>
            </motion.div>
          ) : (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-muted)" }}>
                Past Tokens
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pastTokens.map((token, idx) => (
                  <motion.div
                    key={token.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + idx * 0.05 }}
                    className="rounded-xl border p-5 backdrop-blur-xl transition-all duration-200 opacity-75 hover:opacity-100"
                    style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 bg-emerald-500/20 text-emerald-500">
                        <CheckCircle2 className="w-3 h-3" />
                        Completed
                      </span>
                    </div>
                    <div className="text-2xl font-black tracking-tighter mb-1" style={{ color: "var(--text-primary)" }}>
                      {token.number}
                    </div>
                    <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {token.businessName}
                    </div>
                    <div className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
                      {token.serviceName}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.section>
      </div>

      <Footer />
    </div>
  );
}

export default function QueuePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-primary)" }}>
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--color-primary)" }} />
        </div>
      }
    >
      <QueuePageContent />
    </Suspense>
  );
}
