"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type UserRole = "customer" | "business";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  avatar: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password?: string, role?: UserRole, phone?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const STORAGE_KEY = "ql_auth";

const mockUsers: (User & { password: string })[] = [
  {
    id: "c1",
    name: "Ahmed Khan",
    email: "ahmed@example.com",
    role: "customer",
    phone: "+92 300 1234567",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed",
    password: "password",
  },
  {
    id: "c2",
    name: "Fatima Ali",
    email: "fatima@example.com",
    role: "customer",
    phone: "+92 321 7654321",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima",
    password: "password",
  },
  {
    id: "b1",
    name: "Dr. Asad",
    email: "asad@example.com",
    role: "business",
    phone: "+92 333 9998877",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Asad",
    password: "password",
  },
];

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => ({ success: false }),
  signup: async () => ({ success: false }),
  logout: () => {},
  updateProfile: () => {},
});

function loadStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as User;
    if (parsed && parsed.id && parsed.email) return parsed;
  } catch {}
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    const user = loadStoredUser();
    return { user, isAuthenticated: !!user, isLoading: false };
  });

  const login = useCallback(async (email: string) => {
    await new Promise((r) => setTimeout(r, 600));
    const found = mockUsers.find((u) => u.email === email);
    if (!found) {
      return { success: false, error: "No account found with this email." };
    }
    const { password, ...user } = found;
    void password;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    setState({ user, isAuthenticated: true, isLoading: false });
    return { success: true };
  }, []);

  const signup = useCallback(
    async (name: string, email: string, password?: string, role: UserRole = "customer", phone: string = "") => {
      await new Promise((r) => setTimeout(r, 600));
      const exists = mockUsers.find((u) => u.email === email);
      if (exists) {
        return { success: false, error: "An account with this email already exists." };
      }
      const newUser: User = {
        id: `u${Date.now()}`,
        name,
        email,
        role,
        phone,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      };
      mockUsers.push({ ...newUser, password: password ?? "password" });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      setState({ user: newUser, isAuthenticated: true, isLoading: false });
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  const updateProfile = useCallback((data: Partial<User>) => {
    setState((prev) => {
      if (!prev.user) return prev;
      const updated = { ...prev.user, ...data };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { ...prev, user: updated };
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
