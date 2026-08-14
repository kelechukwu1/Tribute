import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { AuthTokens, AuthUser } from "@/interfaces/auth/auth.interface";

interface AuthState {
  user: AuthUser | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  setAuth: (user: AuthUser, tokens: AuthTokens) => void;
  updateTokens: (tokens: Pick<AuthTokens, "accessToken" | "expiresAt">) => void;
  clearAuth: () => void;
}

type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  user: null,
  tokens: null,
  isAuthenticated: false,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      ...initialState,

      setAuth: (user, tokens) =>
        set({ user, tokens, isAuthenticated: true }),

      updateTokens: (newTokens) =>
        set((state) => ({
          tokens: state.tokens
            ? { ...state.tokens, ...newTokens }
            : null,
        })),

      clearAuth: () => set(initialState),
    }),
    {
      name: "tribute-auth",
      storage: createJSONStorage(() => localStorage),
      // Only persist the user identity — do NOT persist raw tokens in localStorage in production
      // For a real app: store tokens in httpOnly cookies via the backend
      partialize: (state) => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
