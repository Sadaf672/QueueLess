"use client";

import { useState, useCallback } from "react";
import {
  Building2,
  Clock,
  Bell,
  Save,
  Mail,
  Phone,
  MapPin,
  Settings2,
} from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

type Tab = "profile" | "queue" | "notifications";

const tabs: { id: Tab; label: string; icon: typeof Building2 }[] = [
  { id: "profile", label: "Profile", icon: Building2 },
  { id: "queue", label: "Queue", icon: Clock },
  { id: "notifications", label: "Notifications", icon: Bell },
];

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
        checked
          ? "bg-[var(--color-primary)]"
          : "bg-[var(--text-muted)]/30"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ease-in-out",
          checked ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  icon,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  icon?: React.ReactNode;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-[var(--text-secondary)]">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/50 focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 transition-colors",
            icon && "pl-10"
          )}
        />
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  suffix?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-[var(--text-secondary)]">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 transition-colors"
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[var(--text-muted)]">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function SaveButton({
  onClick,
  label = "Save Changes",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[var(--color-primary)]/90 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 transition-colors"
    >
      <Save className="w-4 h-4" />
      {label}
    </button>
  );
}

function ProfileTab({
  settings,
  updateSettings,
}: {
  settings: { businessName: string; businessEmail: string; businessPhone: string; businessAddress: string };
  updateSettings: (data: Record<string, string>) => void;
}) {
  const [form, setForm] = useState(settings);

  const handleChange = useCallback(
    (key: string) => (value: string) => setForm((prev) => ({ ...prev, [key]: value })),
    []
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Business Profile</h3>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Manage your business information and contact details.
        </p>
      </div>

      <div className="space-y-4">
        <TextField
          label="Business Name"
          value={form.businessName}
          onChange={handleChange("businessName")}
          icon={<Building2 className="w-4 h-4" />}
          placeholder="Enter business name"
        />
        <TextField
          label="Business Email"
          value={form.businessEmail}
          onChange={handleChange("businessEmail")}
          type="email"
          icon={<Mail className="w-4 h-4" />}
          placeholder="Enter business email"
        />
        <TextField
          label="Business Phone"
          value={form.businessPhone}
          onChange={handleChange("businessPhone")}
          type="tel"
          icon={<Phone className="w-4 h-4" />}
          placeholder="Enter business phone"
        />
        <TextField
          label="Business Address"
          value={form.businessAddress}
          onChange={handleChange("businessAddress")}
          icon={<MapPin className="w-4 h-4" />}
          placeholder="Enter business address"
        />
      </div>

      <SaveButton onClick={() => updateSettings(form)} />
    </div>
  );
}

function QueueTab({
  settings,
  updateSettings,
}: {
  settings: {
    openingTime: string;
    closingTime: string;
    avgServiceTime: number;
    maxQueueSize: number;
    autoCallNext: boolean;
  };
  updateSettings: (data: Record<string, unknown>) => void;
}) {
  const [form, setForm] = useState(settings);

  const handleString = useCallback(
    (key: string) => (value: string) => setForm((prev) => ({ ...prev, [key]: value })),
    []
  );

  const handleNumber = useCallback(
    (key: string) => (value: number) => setForm((prev) => ({ ...prev, [key]: value })),
    []
  );

  const handleBool = useCallback(
    (key: string) => (value: boolean) => setForm((prev) => ({ ...prev, [key]: value })),
    []
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Queue Settings</h3>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Configure how your queue operates and serves customers.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Opening Time"
            value={form.openingTime}
            onChange={handleString("openingTime")}
            type="time"
            icon={<Clock className="w-4 h-4" />}
          />
          <TextField
            label="Closing Time"
            value={form.closingTime}
            onChange={handleString("closingTime")}
            type="time"
            icon={<Clock className="w-4 h-4" />}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            label="Average Service Time"
            value={form.avgServiceTime}
            onChange={handleNumber("avgServiceTime")}
            min={5}
            max={120}
            suffix="min"
          />
          <NumberField
            label="Max Queue Size"
            value={form.maxQueueSize}
            onChange={handleNumber("maxQueueSize")}
            min={1}
            max={500}
          />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">Auto Call Next</p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Automatically call the next customer when current is done
            </p>
          </div>
          <Toggle
            checked={form.autoCallNext}
            onChange={handleBool("autoCallNext")}
          />
        </div>
      </div>

      <SaveButton onClick={() => updateSettings(form)} />
    </div>
  );
}

function NotificationsTab({
  settings,
  updateSettings,
  isDark,
  toggleTheme,
}: {
  settings: {
    smsNotifications: boolean;
    emailNotifications: boolean;
    soundAlerts: boolean;
    darkMode: boolean;
  };
  updateSettings: (data: Record<string, unknown>) => void;
  isDark: boolean;
  toggleTheme: () => void;
}) {
  const [form, setForm] = useState(settings);

  const handleBool = useCallback(
    (key: string, isThemeToggle?: boolean) =>
      (value: boolean) => {
        if (isThemeToggle) {
          toggleTheme();
        }
        setForm((prev) => ({ ...prev, [key]: value }));
      },
    [toggleTheme]
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Notifications</h3>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Control how you receive alerts and updates.
        </p>
      </div>

      <div className="space-y-3">
        {[
          {
            key: "smsNotifications",
            title: "SMS Notifications",
            desc: "Receive text messages for queue updates and appointments",
          },
          {
            key: "emailNotifications",
            title: "Email Notifications",
            desc: "Get email alerts for important queue activities",
          },
          {
            key: "soundAlerts",
            title: "Sound Alerts",
            desc: "Play sounds when customers are called or served",
          },
          {
            key: "darkMode",
            title: "Dark Mode",
            desc: "Switch between light and dark interface themes",
            isTheme: true,
          },
        ].map((item) => {
          const checked = item.key === "darkMode" ? isDark : form[item.key as keyof typeof form] as boolean;
          return (
            <div
              key={item.key}
              className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4"
            >
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{item.title}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{item.desc}</p>
              </div>
              <Toggle
                checked={checked}
                onChange={handleBool(item.key, item.isTheme)}
              />
            </div>
          );
        })}
      </div>

      <SaveButton onClick={() => updateSettings(form)} />
    </div>
  );
}

export default function SettingsSection() {
  const { settings, updateSettings } = useDashboard();
  const { isDark, toggle: toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center">
          <Settings2 className="w-5 h-5 text-[var(--color-primary)]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Settings</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Configure your dashboard preferences
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-sm)] overflow-hidden">
        <div className="border-b border-[var(--border-color)]">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3.5 text-sm font-medium transition-colors border-b-2 -mb-px",
                  activeTab === tab.id
                    ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:border-[var(--border-color)]"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === "profile" && (
            <ProfileTab
              settings={{
                businessName: settings.businessName,
                businessEmail: settings.businessEmail,
                businessPhone: settings.businessPhone,
                businessAddress: settings.businessAddress,
              }}
              updateSettings={updateSettings}
            />
          )}
          {activeTab === "queue" && (
            <QueueTab
              settings={{
                openingTime: settings.openingTime,
                closingTime: settings.closingTime,
                avgServiceTime: settings.avgServiceTime,
                maxQueueSize: settings.maxQueueSize,
                autoCallNext: settings.autoCallNext,
              }}
              updateSettings={updateSettings}
            />
          )}
          {activeTab === "notifications" && (
            <NotificationsTab
              settings={{
                smsNotifications: settings.smsNotifications,
                emailNotifications: settings.emailNotifications,
                soundAlerts: settings.soundAlerts,
                darkMode: settings.darkMode,
              }}
              updateSettings={updateSettings}
              isDark={isDark}
              toggleTheme={toggleTheme}
            />
          )}
        </div>
      </div>
    </div>
  );
}
