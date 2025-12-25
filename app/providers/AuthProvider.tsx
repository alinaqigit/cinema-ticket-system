"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  loginAction,
  logoutAction,
  getCurrentUser,
  getAvailableUsers,
} from "../actions/auth";

type User = { email: string; role?: string };

type AuthContextValue = {
  user: User | null;
  users: Omit<User, "password">[];
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loading: boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<Omit<User, "password">[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load current user and available users on mount
    Promise.all([getCurrentUser(), getAvailableUsers()])
      .then(([currentUser, availableUsers]) => {
        setUser(currentUser);
        setUsers(availableUsers);
      })
      .catch((e) => console.error("Failed to load auth data", e))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const result = await loginAction(email, password);
    if (result.success && result.user) {
      setUser(result.user);
      return true;
    }
    return false;
  };

  const logout = async () => {
    await logoutAction();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, users, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
