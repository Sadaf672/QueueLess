"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { X, Bell, Check, Trash2, Ticket, Calendar, Settings, Clock } from "lucide-react";
import { useNotifications, type Notification } from "@/context/NotificationContext";
import { cn } from "@/lib/utils";

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const typeConfig: Record<
  Notification["type"],
  { icon: typeof Bell; color: string; bg: string }
> = {
  queue: { icon: Ticket, color: "text-[var(--color-primary)]", bg: "bg-[var(--color-primary)]/10" },
  token: { icon: Ticket, color: "text-[var(--color-accent)]", bg: "bg-[var(--color-accent)]/10" },
  appointment: { icon: Calendar, color: "text-[var(--color-success)]", bg: "bg-[var(--color-success)]/10" },
  system: { icon: Settings, color: "text-[var(--text-muted)]", bg: "bg-[var(--bg-secondary)]" },
};

function timeAgo(dateStr: string): string {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function NotificationPanel({ isOpen, onClose }: NotificationPanelProps) {
  const { notifications, markAsRead, markAllAsRead, removeNotification } = useNotifications();
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const handleNotificationClick = (n: Notification) => {
    markAsRead(n.id);
    if (n.actionUrl) {
      router.push(n.actionUrl);
      onClose();
    }
  };

  return (
    <div
      ref={panelRef}
      className={cn(
        "absolute right-0 top-full mt-2 w-[380px] max-h-[480px] rounded-2xl overflow-hidden transition-all duration-300 z-50",
        "glass border border-[var(--border-color)]",
        "bg-[var(--bg-card)]/80 backdrop-blur-xl",
        isOpen
          ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
          : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
      )}
      style={{ boxShadow: "var(--shadow-xl)" }}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">Notifications</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={markAllAsRead}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 rounded-lg transition-colors"
          >
            <Check className="w-3.5 h-3.5" />
            Mark all read
          </button>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-y-auto max-h-[400px] custom-scrollbar">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="w-14 h-14 rounded-2xl bg-[var(--bg-secondary)] flex items-center justify-center mb-3">
              <Bell className="w-7 h-7 text-[var(--text-muted)]" />
            </div>
            <p className="text-sm font-medium text-[var(--text-secondary)]">No notifications yet</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              When you get notifications, they&apos;ll show up here.
            </p>
          </div>
        ) : (
          notifications.map((n, i) => {
            const config = typeConfig[n.type];
            const Icon = config.icon;
            return (
              <div
                key={n.id}
                className={cn(
                  "group flex items-start gap-3 px-5 py-3.5 border-b border-[var(--border-color)] cursor-pointer transition-all duration-200",
                  "hover:bg-[var(--bg-secondary)]/60",
                  !n.read && "bg-[var(--color-primary)]/[0.04]"
                )}
                style={{ animationDelay: `${i * 40}ms` }}
                onClick={() => handleNotificationClick(n)}
              >
                <div className={cn("flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center", config.bg)}>
                  <Icon className={cn("w-5 h-5", config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={cn("text-sm font-medium truncate", !n.read ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]")}>
                      {n.title}
                    </p>
                    {!n.read && (
                      <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-2">{n.message}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Clock className="w-3 h-3 text-[var(--text-muted)]" />
                    <span className="text-[11px] text-[var(--text-muted)]">{timeAgo(n.createdAt)}</span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeNotification(n.id);
                  }}
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] opacity-0 group-hover:opacity-100 hover:text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10 transition-all"
                  aria-label="Dismiss notification"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
