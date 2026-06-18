"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { SuperAdminUser } from "@/lib/types";

interface AuthContextValue {
  user: SuperAdminUser | null;
  token: string | null;
  hotelId: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginAction: (token: string, user: SuperAdminUser) => void;
  logoutAction: () => void;
  setHotelId: (id: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SuperAdminUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [hotelId, setHotelIdState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("sa_token");
    const storedUser = localStorage.getItem("sa_user");
    const storedHotelId = localStorage.getItem("sa_hotelId");
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("sa_token");
        localStorage.removeItem("sa_user");
      }
    }
    if (storedHotelId) {
      setHotelIdState(storedHotelId);
    }
    setIsLoading(false);
  }, []);

  const loginAction = useCallback((newToken: string, newUser: SuperAdminUser) => {
    localStorage.setItem("sa_token", newToken);
    localStorage.setItem("sa_user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  }, []);

  const logoutAction = useCallback(() => {
    localStorage.removeItem("sa_token");
    localStorage.removeItem("sa_user");
    localStorage.removeItem("sa_hotelId");
    setToken(null);
    setUser(null);
    setHotelIdState(null);
  }, []);

  const setHotelId = useCallback((id: string) => {
    localStorage.setItem("sa_hotelId", id);
    setHotelIdState(id);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        hotelId,
        isAuthenticated: !!token && !!user,
        isLoading,
        loginAction,
        logoutAction,
        setHotelId,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
