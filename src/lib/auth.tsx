"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authApi, setObjectsToken } from "./api";

type Session = { token: string; email: string } | null;

const AuthCtx = createContext<{
  session: Session;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
}>({
  session: null,
  login: async () => {},
  register: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session>(null);

  useEffect(() => {
    const raw = localStorage.getItem("session");
    if (raw) {
      const s = JSON.parse(raw) as Session;
      setSession(s);
      setObjectsToken(s?.token ?? null);
    }
  }, []);

  async function login(email: string, password: string): Promise<void> {
    const r = await authApi.post("/api/login", { email, password });
    const token = r.data.access_token as string;

    const me = await authApi.get("/api/me", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const s = { token, email: me.data.email } as Session;
    setSession(s);
    localStorage.setItem("session", JSON.stringify(s));
    setObjectsToken(token);
  }

  async function register(email: string, password: string): Promise<void> {
    await authApi.post("/api/register", { email, password });
  }

  function logout(): void {
    setSession(null);
    localStorage.removeItem("session");
    setObjectsToken(null);
  };

  const value = useMemo(
    () => ({ session, login, register, logout }),
    [session]
  );
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  return useContext(AuthCtx);
}
