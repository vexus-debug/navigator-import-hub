import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  getSessionUser,
  loginUser,
  logoutUser,
  registerUser,
  type PublicUser,
} from "@/lib/publicAuth";

type Ctx = {
  user: PublicUser | null;
  login: (email: string, password: string) => Promise<PublicUser>;
  register: (input: Parameters<typeof registerUser>[0]) => Promise<PublicUser>;
  logout: () => void;
};

const PublicAuthContext = createContext<Ctx | null>(null);

export function PublicAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    setUser(getSessionUser());
    const onStorage = () => setUser(getSessionUser());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const u = loginUser(email, password);
    setUser(u);
    return u;
  }, []);

  const register = useCallback(async (input: Parameters<typeof registerUser>[0]) => {
    const u = registerUser(input);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, register, logout }), [user, login, register, logout]);
  return <PublicAuthContext.Provider value={value}>{children}</PublicAuthContext.Provider>;
}

export function usePublicAuth() {
  const ctx = useContext(PublicAuthContext);
  if (!ctx) throw new Error("usePublicAuth must be used inside PublicAuthProvider");
  return ctx;
}
