"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Ticket,
  CalendarCheck,
  BarChart3,
  Settings,
  Bell,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";

import OverviewSection from "@/components/dashboard/OverviewSection";
import QueueSection from "@/components/dashboard/QueueSection";
import TokensSection from "@/components/dashboard/TokensSection";
import AppointmentsSection from "@/components/dashboard/AppointmentsSection";
import CustomersSection from "@/components/dashboard/CustomersSection";
import AnalyticsSection from "@/components/dashboard/AnalyticsSection";
import SettingsSection from "@/components/dashboard/SettingsSection";

type TabId = "overview" | "queue" | "tokens" | "appointments" | "customers" | "analytics" | "settings";

const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: "queue", label: "Queue", icon: <Ticket className="w-5 h-5" /> },
  { id: "tokens", label: "Tokens", icon: <Ticket className="w-5 h-5" /> },
  { id: "appointments", label: "Appointments", icon: <CalendarCheck className="w-5 h-5" /> },
  { id: "customers", label: "Customers", icon: <Users className="w-5 h-5" /> },
  { id: "analytics", label: "Analytics", icon: <BarChart3 className="w-5 h-5" /> },
  { id: "settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
];

function DashboardInner() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<TabId>("overview");
  const { isDark, toggle } = useTheme();
  const { queue } = useDashboard();

  const activeQueueCount = queue.filter(q => q.status === "waiting" || q.status === "serving").length;

  const renderSection = () => {
    switch (activeNav) {
      case "overview": return <OverviewSection />;
      case "queue": return <QueueSection />;
      case "tokens": return <TokensSection />;
      case "appointments": return <AppointmentsSection />;
      case "customers": return <CustomersSection />;
      case "analytics": return <AnalyticsSection />;
      case "settings": return <SettingsSection />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg-secondary)" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{ background: "var(--bg-card)", borderColor: "var(--border-color)" }}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b px-6" style={{ borderColor: "var(--border-color)" }}>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: "var(--color-primary)" }}>
              <Ticket className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>QueueLess</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-1.5 lg:hidden" style={{ color: "var(--text-muted)" }}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveNav(item.id); setSidebarOpen(false); }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive ? "shadow-sm" : "hover:bg-[var(--bg-secondary)]"
                )}
                style={{
                  background: isActive ? "var(--color-primary)" : undefined,
                  color: isActive ? "#ffffff" : "var(--text-secondary)",
                }}
              >
                {item.icon}
                {item.label}
                {item.id === "queue" && activeQueueCount > 0 && (
                  <span
                    className={cn("ml-auto text-xs font-bold px-2 py-0.5 rounded-full", isActive ? "bg-white/20 text-white" : "bg-[var(--color-primary)]/10 text-[var(--color-primary)]")}
                  >
                    {activeQueueCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="border-t p-4" style={{ borderColor: "var(--border-color)" }}>
          <div className="flex items-center gap-3 rounded-xl p-2" style={{ background: "var(--bg-secondary)" }}>
            <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white shrink-0" style={{ background: "var(--gradient-primary)" }}>
              AK
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Admin User</p>
              <p className="truncate text-xs" style={{ color: "var(--text-muted)" }}>admin@queueless.com</p>
            </div>
            <button className="rounded-lg p-1.5 transition-colors hover:bg-[var(--border-color)]" style={{ color: "var(--text-muted)" }}>
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header
          className="sticky top-0 z-30 flex h-16 items-center justify-between border-b px-4 sm:px-6 backdrop-blur-md"
          style={{ background: "var(--bg-nav)", borderColor: "var(--border-color)" }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2 lg:hidden transition-colors"
              style={{ color: "var(--text-secondary)", background: "var(--bg-secondary)" }}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold capitalize" style={{ color: "var(--text-primary)" }}>
                {activeNav}
              </h1>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="rounded-xl p-2.5 transition-colors"
              style={{ color: "var(--text-secondary)", background: "var(--bg-secondary)" }}
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <button
              className="relative rounded-xl p-2.5 transition-colors"
              style={{ color: "var(--text-secondary)", background: "var(--bg-secondary)" }}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: "var(--color-danger)" }} />
                <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "var(--color-danger)" }} />
              </span>
            </button>
          </div>
        </header>

        {/* Section content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return <DashboardInner />;
}
