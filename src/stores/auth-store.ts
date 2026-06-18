"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/lib/types";

type AuthState = {
  token: string | null;
  user: User | null;
  pendingEmail: string;
  hydrated: boolean;
  setSession: (token: string, user: User) => void;
  setPendingEmail: (email: string) => void;
  setHydrated: (value: boolean) => void;
  updateUser: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(persist(
  (set) => ({
    token: null, user: null, pendingEmail: "", hydrated: false,
    setSession: (token, user) => set({ token, user }),
    setPendingEmail: (pendingEmail) => set({ pendingEmail }),
    setHydrated: (hydrated) => set({ hydrated }),
    updateUser: (user) => set({ user }),
    logout: () => set({ token: null, user: null }),
  }),
  {
    name: "smartbiz-session",
    partialize: ({ token, user, pendingEmail }) => ({ token, user, pendingEmail }),
    onRehydrateStorage: () => (state) => state?.setHydrated(true),
  },
));
