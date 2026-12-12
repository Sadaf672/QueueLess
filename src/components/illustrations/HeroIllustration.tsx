"use client";

import { useState, useEffect } from "react";

interface QueueState {
  token: string;
  businessName: string;
  serviceName: string;
  peopleAhead: number;
  estimatedWait: number;
  status: "waiting" | "serving" | "completed";
  progress: number;
}

const defaultState: QueueState = {
  token: "QL-421",
  businessName: "Shifa International Hospital",
  serviceName: "General Checkup",
  peopleAhead: 5,
  estimatedWait: 25,
  status: "waiting",
  progress: 60,
};

function getInitialQueue(): QueueState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem("ql_queue_state");
    if (raw) return JSON.parse(raw) as QueueState;
  } catch {}
  return defaultState;
}

export default function HeroIllustration() {
  const [queue, setQueue] = useState<QueueState>(getInitialQueue);

  useEffect(() => {
    const interval = setInterval(() => {
      try {
        const raw = localStorage.getItem("ql_queue_state");
        if (raw) setQueue(JSON.parse(raw) as QueueState);
      } catch {}
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const statusLabel =
    queue.status === "serving"
      ? "Your Turn!"
      : queue.peopleAhead <= 2
        ? "Serving Soon"
        : "Waiting";
  const statusColor =
    queue.status === "serving"
      ? "#10b981"
      : queue.peopleAhead <= 2
        ? "#f59e0b"
        : "#6366f1";

  return (
    <div className="relative w-full max-w-lg mx-auto" style={{ filter: "drop-shadow(0 25px 50px rgba(0,0,0,0.4))" }}>
      {/* Phone frame */}
      <div className="relative mx-auto" style={{ maxWidth: 320 }}>
        {/* Outer bezel glow */}
        <div className="absolute -inset-3 rounded-[52px] opacity-40 blur-xl" style={{ background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #06b6d4 100%)" }} />

        {/* Phone body */}
        <div className="relative rounded-[44px] p-[3px]" style={{ background: "linear-gradient(160deg, rgba(167,139,250,0.6) 0%, rgba(99,102,241,0.3) 50%, rgba(6,182,212,0.2) 100%)" }}>
          <div className="rounded-[42px] overflow-hidden" style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)", minHeight: 580 }}>
            {/* Status bar */}
            <div className="flex items-center justify-between px-7 pt-5 pb-2">
              <span className="text-[11px] font-semibold text-white/80">9:41</span>
              <div className="flex items-center gap-1.5">
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><rect x="0" y="3" width="3" height="7" rx="0.8" fill="#10b981" /><rect x="4" y="2" width="3" height="8" rx="0.8" fill="#10b981" /><rect x="8" y="0" width="3" height="10" rx="0.8" fill="#10b981" /><rect x="12" y="0" width="2" height="10" rx="0.8" fill="#10b981" fillOpacity="0.3" /></svg>
                <svg width="20" height="10" viewBox="0 0 20 10" fill="none"><rect x="0" y="0.5" width="17" height="9" rx="2" stroke="white" strokeOpacity="0.4" strokeWidth="1" /><rect x="1.5" y="2" width="13" height="6" rx="1" fill="#10b981" /><rect x="18" y="3" width="2" height="4" rx="0.5" fill="white" fillOpacity="0.4" /></svg>
              </div>
            </div>

            {/* App header */}
            <div className="px-7 pt-1 pb-3">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a3 3 0 0 1 0-6V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M13 5v2" /><path d="M13 17v2" /><path d="M13 11v2" /></svg>
                </div>
                <span className="text-sm font-bold text-white tracking-tight">QueueLess</span>
              </div>
              <p className="text-[10px] text-white/40">Smart Queue Management</p>
            </div>

            {/* Token card */}
            <div className="mx-5 rounded-2xl p-5 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)" }}>
              {/* Glow inside card */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/10 blur-xl" />
              <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/5 blur-lg" />

              <div className="relative">
                <p className="text-[10px] font-semibold text-white/70 tracking-widest mb-1">YOUR TOKEN</p>
                <p className="text-[40px] font-black text-white leading-none tracking-tight mb-2" style={{ letterSpacing: "-1.5px" }}>{queue.token}</p>
                <p className="text-[11px] text-white/60 mb-3">{queue.businessName}</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: `${statusColor}22` }}>
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: statusColor }} />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: statusColor }} />
                    </span>
                    <span className="text-[10px] font-semibold" style={{ color: statusColor }}>{statusLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 mx-5 mt-4">
              <div className="rounded-xl p-3.5" style={{ background: "rgba(255,255,255,0.06)" }}>
                <p className="text-[9px] text-white/40 font-medium tracking-wider mb-1">AHEAD</p>
                <p className="text-[26px] font-extrabold text-white leading-none">{queue.peopleAhead}</p>
                <p className="text-[10px] text-white/40 mt-1">people</p>
              </div>
              <div className="rounded-xl p-3.5" style={{ background: "rgba(255,255,255,0.06)" }}>
                <p className="text-[9px] text-white/40 font-medium tracking-wider mb-1">WAIT TIME</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-[26px] font-extrabold text-white leading-none">{queue.estimatedWait}</p>
                  <p className="text-[11px] text-white/50 font-medium">min</p>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mx-5 mt-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] text-white/40">Queue Progress</p>
                <p className="text-[10px] text-white/50 font-medium">{queue.progress}%</p>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${queue.progress}%`,
                    background: "linear-gradient(90deg, #8b5cf6 0%, #06b6d4 100%)",
                  }}
                />
              </div>
            </div>

            {/* Timeline */}
            <div className="mx-5 mt-6 mb-4">
              <div className="flex items-center justify-between relative">
                {/* Connecting line */}
                <div className="absolute top-[10px] left-[10px] right-[10px] h-[2px] rounded-full" style={{ background: "rgba(255,255,255,0.08)" }} />
                <div
                  className="absolute top-[10px] left-[10px] h-[2px] rounded-full transition-all duration-1000"
                  style={{
                    width: queue.status === "serving" ? "100%" : queue.progress > 50 ? "50%" : "25%",
                    background: "linear-gradient(90deg, #10b981, #8b5cf6)",
                  }}
                />

                {[
                  { label: "Booked", color: "#10b981" },
                  { label: "Serving", color: "#3b82f6" },
                  { label: "You", color: statusColor },
                  { label: "Done", color: "rgba(255,255,255,0.2)" },
                ].map((step, i) => (
                  <div key={step.label} className="relative z-10 flex flex-col items-center">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{
                        background: step.color,
                        boxShadow: step.label === "You" ? `0 0 12px ${step.color}60` : "none",
                      }}
                    >
                      {i < 2 && (
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                      {step.label === "You" && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span className="text-[8px] mt-1.5 font-medium" style={{ color: step.label === "You" ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)" }}>{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom nav */}
            <div className="flex items-center justify-around py-4 mt-2 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {["Home", "Queue", "Tokens", "Profile"].map((tab, i) => (
                <div key={tab} className="flex flex-col items-center gap-1">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: i === 0 ? "rgba(139,92,246,0.3)" : "transparent" }}
                  >
                    {i === 0 && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={i === 0 ? "#8b5cf6" : "rgba(255,255,255,0.3)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      </svg>
                    )}
                    {i === 1 && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 9a3 3 0 0 1 0 6v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a3 3 0 0 1 0-6V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                      </svg>
                    )}
                    {i === 2 && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 7h.01" />
                      </svg>
                    )}
                    {i === 3 && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </div>
                  <span className="text-[8px]" style={{ color: i === 0 ? "#8b5cf6" : "rgba(255,255,255,0.25)" }}>{tab}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating glass cards */}
      <FloatingCard
        className="absolute -top-8 -left-16 lg:-left-24"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
        title="Live Status"
        desc="Real-time queue updates"
        delay={0}
        color="#10b981"
      />
      <FloatingCard
        className="absolute -bottom-4 -left-12 lg:-left-20"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>}
        title="Smart Alerts"
        desc="We notify you when it's your turn"
        delay={2}
        color="#f59e0b"
      />
      <FloatingCard
        className="absolute top-1/3 -right-16 lg:-right-24"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>}
        title="Track Easily"
        desc="See your place in the queue"
        delay={4}
        color="#6366f1"
      />
      <FloatingCard
        className="absolute -bottom-12 -right-10 lg:-right-16"
        icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" /></svg>}
        title="Save Time"
        desc="Spend time on what matters"
        delay={6}
        color="#06b6d4"
      />
    </div>
  );
}

function FloatingCard({
  className,
  icon,
  title,
  desc,
  delay,
  color,
}: {
  className: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
  color: string;
}) {
  return (
    <div
      className={`w-40 rounded-2xl p-3.5 z-20 ${className}`}
      style={{
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: `0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 20px ${color}15`,
        animation: `floatCard 6s ease-in-out ${delay}s infinite`,
      }}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: `${color}20` }}
        >
          {icon}
        </div>
        <p className="text-[11px] font-bold text-white leading-tight">{title}</p>
      </div>
      <p className="text-[10px] text-white/50 leading-snug">{desc}</p>
    </div>
  );
}
