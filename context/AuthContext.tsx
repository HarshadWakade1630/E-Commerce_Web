"use client";

import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data, isPending } = useQuery<User | null>({
    queryKey: ["current-user"],
    queryFn: async () => {
      try {
        const res = await api.get("/auth/me");
        return res.data ?? null;
      } catch {
        return null;
      }
    },
    retry: false,
    staleTime: 0,
  });

  return (
    <AuthContext.Provider
      value={{
        user: data ?? null,
        loading: isPending,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}