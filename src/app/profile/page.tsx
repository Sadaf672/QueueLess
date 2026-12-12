"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User as UserIcon,
  Mail,
  Phone,
  Lock,
  LogOut,
  Moon,
  Sun,
  Bell,
  MessageSquare,
  BellRing,
  Save,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { GridPattern, AbstractShape } from "@/components/illustrations/DecorativeElements";
import Footer from "@/components/Footer";

function Toggle({
  checked,
  onChange,
  label,
  description,
  icon,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: "var(--bg-secondary)" }}
        >
          {icon}
        </div>
        <div>
          <div className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>
            {label}
          </div>
          <div className="text-xs" style={{ color: "var(--text-muted)" }}>
            {description}
          </div>
        </div>
      </div>
      <button
        onClick={onChange}
        className={cn(
          "relative w-12 h-7 rounded-full transition-colors duration-200",
          checked ? "bg-[var(--color-primary)]" : "bg-[var(--border-color)]"
        )}
      >
        <motion.div
          animate={{ x: checked ? 20 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm"
        />
      </button>
    </div>
  );
}

export default function ProfilePage() {
  const { isDark, toggle: toggleTheme } = useTheme();
  const { user, logout, updateProfile } = useAuth() as { user: { name: string; email: string; phone: string; role: string } | null; logout: () => void; updateProfile: (data: { name?: string; email?: string; phone?: string }) => void };

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");

  const [smsNotifications, setSmsNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [saved, setSaved] = useState(false);

  const handleSaveProfile = () => {
    updateProfile({ name, email, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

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
            <UserIcon className="w-4 h-4" />
            <span>Profile & Settings</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight"
          >
            Your Profile
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/70 max-w-xl mx-auto"
          >
            Manage your account, preferences, and notification settings.
          </motion.p>
        </div>
      </motion.section>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-10 -mt-8 relative z-10 space-y-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border p-6 backdrop-blur-xl"
          style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
        >
          <div className="flex items-center gap-5 mb-6">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shrink-0 shadow-lg"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            >
              {initials}
            </div>
            <div>
              <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                {user?.name || "Guest"}
              </h2>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {user?.email || "Not logged in"}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                Member since {user?.role === "customer" ? "2026" : "2025"}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Full Name
              </label>
              <div className="relative">
                <UserIcon
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <button
              onClick={handleSaveProfile}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200",
                saved
                  ? "bg-[var(--color-success)] text-white"
                  : "text-white hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
              )}
              style={!saved ? { backgroundImage: "var(--gradient-primary)" } : {}}
            >
              {saved ? (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Saved!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border p-6 backdrop-blur-xl"
          style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
        >
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
            <Bell className="w-5 h-5" style={{ color: "var(--color-primary)" }} />
            Preferences
          </h3>

          <div className="divide-y" style={{ borderColor: "var(--border-color)" }}>
            <Toggle
              checked={isDark}
              onChange={toggleTheme}
              label="Dark Mode"
              description="Switch between light and dark themes"
              icon={isDark ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-[var(--color-primary)]" />}
            />
            <Toggle
              checked={smsNotifications}
              onChange={() => setSmsNotifications(!smsNotifications)}
              label="SMS Notifications"
              description="Receive token updates via SMS"
              icon={<MessageSquare className="w-5 h-5" style={{ color: "var(--color-primary)" }} />}
            />
            <Toggle
              checked={emailNotifications}
              onChange={() => setEmailNotifications(!emailNotifications)}
              label="Email Notifications"
              description="Get appointment reminders in your inbox"
              icon={<Mail className="w-5 h-5" style={{ color: "var(--color-primary)" }} />}
            />
            <Toggle
              checked={pushNotifications}
              onChange={() => setPushNotifications(!pushNotifications)}
              label="Push Notifications"
              description="Real-time alerts on your device"
              icon={<BellRing className="w-5 h-5" style={{ color: "var(--color-primary)" }} />}
            />
          </div>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl border p-6 backdrop-blur-xl"
          style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
        >
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
            <Shield className="w-5 h-5" style={{ color: "var(--color-primary)" }} />
            Security
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Current Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                New Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Confirm New Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <button
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm border transition-all duration-200 hover:bg-[var(--bg-secondary)]"
              style={{
                borderColor: "var(--color-primary)",
                color: "var(--color-primary)",
              }}
            >
              <Lock className="w-4 h-4" />
              Update Password
            </button>
          </div>
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link
            href="/"
            onClick={() => logout()}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 hover:bg-red-500/10 hover:border-red-500/50"
            style={{
              borderColor: "var(--border-color)",
              color: "var(--color-danger)",
            }}
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </Link>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
