"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

// ── Types ──────────────────────────────────────────────────────

export type TokenStatus = "waiting" | "serving" | "completed" | "skipped";
export type AppointmentStatus = "confirmed" | "pending" | "cancelled" | "completed";
export type Priority = "normal" | "high" | "urgent";

export interface FamilyToken {
  id: string;
  label: string;
  token: string;
  businessName: string;
  service: string;
  status: TokenStatus;
  peopleAhead: number;
  estimatedWait: number;
}

export interface QueueItem {
  id: string;
  token: string;
  customerName: string;
  service: string;
  status: TokenStatus;
  priority: Priority;
  position: number;
  waitTime: number;
  arrivalTime: string;
}

export interface TokenRecord {
  id: string;
  token: string;
  customerName: string;
  service: string;
  status: TokenStatus;
  priority: Priority;
  createdAt: string;
  completedAt: string | null;
  waitTime: number;
}

export interface Appointment {
  id: string;
  customerName: string;
  service: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  notes: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  tokensCount: number;
  appointmentsCount: number;
  lastVisit: string;
  joinedDate: string;
}

export interface Settings {
  businessName: string;
  businessEmail: string;
  businessPhone: string;
  businessAddress: string;
  openingTime: string;
  closingTime: string;
  avgServiceTime: number;
  maxQueueSize: number;
  autoCallNext: boolean;
  smsNotifications: boolean;
  emailNotifications: boolean;
  soundAlerts: boolean;
  darkMode: boolean;
}

export interface DashboardContextType {
  queue: QueueItem[];
  tokens: TokenRecord[];
  appointments: Appointment[];
  customers: Customer[];
  settings: Settings;
  familyTokens: FamilyToken[];

  addToken: (item: Omit<QueueItem, "id">) => void;
  callNext: () => void;
  skipToken: (id: string) => void;
  completeToken: (id: string) => void;
  removeToken: (id: string) => void;
  switchQueue: (tokenId: string, newBusinessName: string, newService: string) => void;

  addAppointment: (item: Omit<Appointment, "id">) => void;
  updateAppointment: (id: string, data: Partial<Appointment>) => void;
  cancelAppointment: (id: string) => void;
  confirmAppointment: (id: string) => void;

  addCustomer: (item: Omit<Customer, "id">) => void;
  updateCustomer: (id: string, data: Partial<Customer>) => void;
  removeCustomer: (id: string) => void;

  addFamilyToken: (item: Omit<FamilyToken, "id">) => void;
  removeFamilyToken: (id: string) => void;
  updateFamilyToken: (id: string, data: Partial<FamilyToken>) => void;

  updateSettings: (data: Partial<Settings>) => void;
  addSuccessMessage: (msg: string) => void;
}

// ── Initial Mock Data ──────────────────────────────────────────

const initialQueue: QueueItem[] = [
  { id: "q1", token: "QL-101", customerName: "Ahmed Khan", service: "General Checkup", status: "serving", priority: "normal", position: 1, waitTime: 25, arrivalTime: "09:00 AM" },
  { id: "q2", token: "QL-102", customerName: "Fatima Ali", service: "Lab Tests", status: "waiting", priority: "high", position: 2, waitTime: 30, arrivalTime: "09:05 AM" },
  { id: "q3", token: "QL-103", customerName: "Hassan Raza", service: "Consultation", status: "waiting", priority: "normal", position: 3, waitTime: 35, arrivalTime: "09:10 AM" },
  { id: "q4", token: "QL-104", customerName: "Ayesha Malik", service: "General Checkup", status: "waiting", priority: "urgent", position: 4, waitTime: 40, arrivalTime: "09:15 AM" },
  { id: "q5", token: "QL-105", customerName: "Bilal Syed", service: "Lab Tests", status: "waiting", priority: "normal", position: 5, waitTime: 45, arrivalTime: "09:20 AM" },
  { id: "q6", token: "QL-106", customerName: "Zainab Noor", service: "Consultation", status: "waiting", priority: "normal", position: 6, waitTime: 50, arrivalTime: "09:25 AM" },
  { id: "q7", token: "QL-107", customerName: "Omar Farooq", service: "General Checkup", status: "waiting", priority: "normal", position: 7, waitTime: 55, arrivalTime: "09:30 AM" },
  { id: "q8", token: "QL-108", customerName: "Sana Riaz", service: "Lab Tests", status: "waiting", priority: "high", position: 8, waitTime: 60, arrivalTime: "09:35 AM" },
];

const initialTokens: TokenRecord[] = [
  { id: "t1", token: "QL-095", customerName: "Usman Tariq", service: "General Checkup", status: "completed", priority: "normal", createdAt: "08:30 AM", completedAt: "08:55 AM", waitTime: 25 },
  { id: "t2", token: "QL-096", customerName: "Mehak Javed", service: "Consultation", status: "completed", priority: "normal", createdAt: "08:35 AM", completedAt: "08:50 AM", waitTime: 15 },
  { id: "t3", token: "QL-097", customerName: "Rizwan Ahmed", service: "Lab Tests", status: "completed", priority: "high", createdAt: "08:40 AM", completedAt: "09:05 AM", waitTime: 25 },
  { id: "t4", token: "QL-098", customerName: "Nadia Aslam", service: "General Checkup", status: "completed", priority: "normal", createdAt: "08:45 AM", completedAt: "09:10 AM", waitTime: 25 },
  { id: "t5", token: "QL-099", customerName: "Imran Shah", service: "Consultation", status: "skipped", priority: "normal", createdAt: "08:50 AM", completedAt: null, waitTime: 0 },
  { id: "t6", token: "QL-100", customerName: "Sobia Pervez", service: "Lab Tests", status: "completed", priority: "normal", createdAt: "08:55 AM", completedAt: "09:20 AM", waitTime: 25 },
];

const initialAppointments: Appointment[] = [
  { id: "a1", customerName: "Ali Hamza", service: "Consultation", date: "2026-08-25", time: "10:00 AM", status: "confirmed", notes: "Follow-up visit" },
  { id: "a2", customerName: "Maria Bibi", service: "General Checkup", date: "2026-08-25", time: "10:30 AM", status: "confirmed", notes: "" },
  { id: "a3", customerName: "Faisal Naveed", service: "Lab Tests", date: "2026-08-25", time: "11:00 AM", status: "pending", notes: "Fasting required" },
  { id: "a4", customerName: "Hira Sultan", service: "Consultation", date: "2026-08-26", time: "09:00 AM", status: "pending", notes: "" },
  { id: "a5", customerName: "Kamran Malik", service: "General Checkup", date: "2026-08-26", time: "02:00 PM", status: "cancelled", notes: "Rescheduled" },
  { id: "a6", customerName: "Amina Yasir", service: "Consultation", date: "2026-08-24", time: "11:30 AM", status: "completed", notes: "" },
];

const initialCustomers: Customer[] = [
  { id: "c1", name: "Ahmed Khan", email: "ahmed@gmail.com", phone: "+92 300 1234567", tokensCount: 5, appointmentsCount: 3, lastVisit: "2026-08-25", joinedDate: "2026-01-15" },
  { id: "c2", name: "Fatima Ali", email: "fatima@gmail.com", phone: "+92 321 2345678", tokensCount: 3, appointmentsCount: 2, lastVisit: "2026-08-25", joinedDate: "2026-03-20" },
  { id: "c3", name: "Hassan Raza", email: "hassan@gmail.com", phone: "+92 333 3456789", tokensCount: 8, appointmentsCount: 5, lastVisit: "2026-08-25", joinedDate: "2025-11-10" },
  { id: "c4", name: "Ayesha Malik", email: "ayesha@gmail.com", phone: "+92 345 4567890", tokensCount: 2, appointmentsCount: 1, lastVisit: "2026-08-25", joinedDate: "2026-06-01" },
  { id: "c5", name: "Bilal Syed", email: "bilal@gmail.com", phone: "+92 300 5678901", tokensCount: 12, appointmentsCount: 7, lastVisit: "2026-08-25", joinedDate: "2025-08-22" },
  { id: "c6", name: "Zainab Noor", email: "zainab@gmail.com", phone: "+92 321 6789012", tokensCount: 4, appointmentsCount: 3, lastVisit: "2026-08-25", joinedDate: "2026-02-14" },
  { id: "c7", name: "Omar Farooq", email: "omar@gmail.com", phone: "+92 333 7890123", tokensCount: 6, appointmentsCount: 4, lastVisit: "2026-08-25", joinedDate: "2025-12-05" },
  { id: "c8", name: "Sana Riaz", email: "sana@gmail.com", phone: "+92 345 8901234", tokensCount: 1, appointmentsCount: 1, lastVisit: "2026-08-25", joinedDate: "2026-07-30" },
];

const defaultSettings: Settings = {
  businessName: "Shifa International Hospital",
  businessEmail: "admin@shifa-hospital.pk",
  businessPhone: "+92 51 123 4567",
  businessAddress: "14 Mureedabad, Main GT Road, Islamabad",
  openingTime: "08:00",
  closingTime: "18:00",
  avgServiceTime: 25,
  maxQueueSize: 50,
  autoCallNext: true,
  smsNotifications: true,
  emailNotifications: true,
  soundAlerts: true,
  darkMode: false,
};

const initialFamilyTokens: FamilyToken[] = [
  { id: "f1", label: "Sadaf", token: "QL-102", businessName: "Shifa International Hospital", service: "Lab Tests", status: "waiting", peopleAhead: 4, estimatedWait: 20 },
  { id: "f2", label: "Mother", token: "QL-103", businessName: "Shifa International Hospital", service: "Consultation", status: "waiting", peopleAhead: 6, estimatedWait: 30 },
];

// ── Helpers ────────────────────────────────────────────────────

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}


// ── Context ────────────────────────────────────────────────────

const DashboardContext = createContext<DashboardContextType | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<QueueItem[]>(() => load("ql_queue", initialQueue));
  const [tokens, setTokens] = useState<TokenRecord[]>(() => load("ql_tokens", initialTokens));
  const [appointments, setAppointments] = useState<Appointment[]>(() => load("ql_appointments", initialAppointments));
  const [customers, setCustomers] = useState<Customer[]>(() => load("ql_customers", initialCustomers));
  const [settings, setSettings] = useState<Settings>(() => load("ql_settings", defaultSettings));
  const [familyTokens, setFamilyTokens] = useState<FamilyToken[]>(() => load("ql_family", initialFamilyTokens));
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const addSuccessMessage = useCallback((msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }, []);

  // ── Queue actions ──

  const addToken = useCallback((item: Omit<QueueItem, "id">) => {
    const newItem = { ...item, id: `q${Date.now()}` };
    setQueue(prev => [...prev, newItem]);
    setTokens(prev => [
      { id: `t${Date.now()}`, token: item.token, customerName: item.customerName, service: item.service, status: item.status, priority: item.priority, createdAt: item.arrivalTime, completedAt: null, waitTime: 0 },
      ...prev,
    ]);
    addSuccessMessage(`Token ${item.token} added to queue`);
  }, [addSuccessMessage]);

  const callNext = useCallback(() => {
    setQueue(prev => {
      const updated = prev.map(item =>
        item.status === "serving" ? { ...item, status: "completed" as const } : item
      );
      const next = updated.find(item => item.status === "waiting");
      if (next) {
        next.status = "serving";
        setTokens(prevT =>
          prevT.map(t =>
            t.token === next.token ? { ...t, status: "serving" as const } : t
          )
        );
      }
      return [...updated];
    });
  }, []);

  const skipToken = useCallback((id: string) => {
    setQueue(prev => prev.map(item =>
      item.id === id ? { ...item, status: "skipped" as const } : item
    ));
    setTokens(prev => prev.map(t =>
      t.id === id ? { ...t, status: "skipped" as const } : t
    ));
  }, []);

  const completeToken = useCallback((id: string) => {
    setQueue(prev => prev.map(item =>
      item.id === id ? { ...item, status: "completed" as const } : item
    ));
    setTokens(prev => prev.map(t =>
      t.id === id ? { ...t, status: "completed" as const, completedAt: new Date().toLocaleTimeString() } : t
    ));
  }, []);

  const removeToken = useCallback((id: string) => {
    setQueue(prev => prev.filter(item => item.id !== id));
    setTokens(prev => prev.filter(t => t.id !== id));
  }, []);

  const switchQueue = useCallback((tokenId: string, newBusinessName: string, newService: string) => {
    setQueue(prev => prev.map(item =>
      item.id === tokenId ? { ...item, service: newService, customerName: item.customerName } : item
    ));
    setTokens(prev => prev.map(t =>
      t.id === tokenId ? { ...t, service: newService } : t
    ));
    addSuccessMessage(`Switched to ${newBusinessName}`);
  }, [addSuccessMessage]);

  // ── Appointment actions ──

  const addAppointment = useCallback((item: Omit<Appointment, "id">) => {
    setAppointments(prev => [...prev, { ...item, id: `a${Date.now()}` }]);
    addSuccessMessage("Appointment created successfully");
  }, [addSuccessMessage]);

  const updateAppointment = useCallback((id: string, data: Partial<Appointment>) => {
    setAppointments(prev => prev.map(a => (a.id === id ? { ...a, ...data } : a)));
    addSuccessMessage("Appointment updated");
  }, [addSuccessMessage]);

  const cancelAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.map(a => (a.id === id ? { ...a, status: "cancelled" as const } : a)));
    addSuccessMessage("Appointment cancelled");
  }, [addSuccessMessage]);

  const confirmAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.map(a => (a.id === id ? { ...a, status: "confirmed" as const } : a)));
    addSuccessMessage("Appointment confirmed");
  }, [addSuccessMessage]);

  // ── Customer actions ──

  const addCustomer = useCallback((item: Omit<Customer, "id">) => {
    setCustomers(prev => [...prev, { ...item, id: `c${Date.now()}` }]);
    addSuccessMessage("Customer added");
  }, [addSuccessMessage]);

  const updateCustomer = useCallback((id: string, data: Partial<Customer>) => {
    setCustomers(prev => prev.map(c => (c.id === id ? { ...c, ...data } : c)));
    addSuccessMessage("Customer updated");
  }, [addSuccessMessage]);

  const removeCustomer = useCallback((id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
    addSuccessMessage("Customer removed");
  }, [addSuccessMessage]);

  // ── Family token actions ──

  const addFamilyToken = useCallback((item: Omit<FamilyToken, "id">) => {
    setFamilyTokens(prev => [...prev, { ...item, id: `f${Date.now()}` }]);
    addSuccessMessage(`${item.label}'s token added`);
  }, [addSuccessMessage]);

  const removeFamilyToken = useCallback((id: string) => {
    setFamilyTokens(prev => prev.filter(t => t.id !== id));
    addSuccessMessage("Family token removed");
  }, [addSuccessMessage]);

  const updateFamilyToken = useCallback((id: string, data: Partial<FamilyToken>) => {
    setFamilyTokens(prev => prev.map(t => (t.id === id ? { ...t, ...data } : t)));
  }, []);

  // ── Settings ──

  const updateSettings = useCallback((data: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...data }));
    addSuccessMessage("Settings saved successfully");
  }, [addSuccessMessage]);

  // ── Auto-persist ──

  const value: DashboardContextType = {
    queue, tokens, appointments, customers, settings, familyTokens,
    addToken, callNext, skipToken, completeToken, removeToken, switchQueue,
    addAppointment, updateAppointment, cancelAppointment, confirmAppointment,
    addCustomer, updateCustomer, removeCustomer,
    addFamilyToken, removeFamilyToken, updateFamilyToken,
    updateSettings, addSuccessMessage,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
      {successMsg && (
        <div className="fixed bottom-6 right-6 z-[100] animate-slide-up">
          <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-[var(--color-success)] text-white font-medium shadow-lg shadow-[var(--color-success)]/25 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            {successMsg}
          </div>
        </div>
      )}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
};
