"use client";

import { createContext, useCallback, useEffect, useState, useRef, useContext, type ReactNode } from "react";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "queue" | "token" | "appointment" | "system";
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (data: Omit<Notification, "id" | "read" | "createdAt"> & { createdAt?: string }) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
  getUnreadCount: () => number;
}

const STORAGE_KEY = "ql_notifications";

const defaultNotifications: Notification[] = [
  {
    id: "n1",
    title: "Token Being Served",
    message: "Your token QL-421 is now being served. Please proceed to the counter.",
    type: "queue",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    actionUrl: "/queue",
  },
  {
    id: "n2",
    title: "Appointment Confirmed",
    message: "Your appointment is confirmed for tomorrow at 10:00 AM.",
    type: "appointment",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    actionUrl: "/services",
  },
  {
    id: "n3",
    title: "New Service Added",
    message: "Lab Tests are now available at City Hospital. Book your token now.",
    type: "system",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    actionUrl: "/services",
  },
  {
    id: "n4",
    title: "Queue Update",
    message: "3 people ahead of you in the queue. Estimated wait: 15 minutes.",
    type: "queue",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    actionUrl: "/queue",
  },
  {
    id: "n5",
    title: "Welcome to QueueLess!",
    message: "Thanks for joining. Start by finding a service near you.",
    type: "system",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: "n6",
    title: "Token Completed",
    message: "Token QL-108 has been completed. Thank you for using QueueLess.",
    type: "token",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
];

function loadNotifications(): Notification[] {
  if (typeof window === "undefined") return defaultNotifications;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return defaultNotifications;
}

function saveNotifications(notifications: Notification[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  } catch {}
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  addNotification: () => {},
  markAsRead: () => {},
  markAllAsRead: () => {},
  removeNotification: () => {},
  clearAll: () => {},
  getUnreadCount: () => 0,
});

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(() => loadNotifications());
  const hydratedRef = useRef(false);

  useEffect(() => {
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (hydratedRef.current) saveNotifications(notifications);
  }, [notifications]);

  const addNotification = useCallback(
    (data: Omit<Notification, "id" | "read" | "createdAt"> & { createdAt?: string }) => {
      const newNotif: Notification = {
        ...data,
        id: `n${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        read: false,
        createdAt: data.createdAt || new Date().toISOString(),
      };
      setNotifications((prev) => [newNotif, ...prev]);
    },
    []
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const getUnreadCount = useCallback(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
        clearAll,
        getUnreadCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationContext);
