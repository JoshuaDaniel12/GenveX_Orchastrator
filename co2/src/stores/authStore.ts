import { create } from 'zustand';
import { User } from 'firebase/auth';
import { UserProfile, UserRole } from '@/types/user';
import { signIn, signUp, signOut, resetPassword, onAuthChange, getUserProfile } from '@/lib/firebase/auth';
import { isFirebaseConfigured } from '@/lib/firebase/config';

const firebaseSetupError =
  'Firebase is not configured. Add valid NEXT_PUBLIC_FIREBASE_* values to .env.local and restart the dev server.';

interface AuthState {
  firebaseUser: User | null;
  profile: UserProfile | null;
  role: UserRole | null;
  companyId: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;

  // Actions
  initialize: () => () => void;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  firebaseUser: null,
  profile: null,
  role: null,
  companyId: null,
  isLoading: false,
  isInitialized: false,
  error: null,

  initialize: () => {
    if (!isFirebaseConfigured()) {
      set({ isInitialized: true, isLoading: false, error: firebaseSetupError });
      return () => {};
    }

    try {
      const unsubscribe = onAuthChange(async (user) => {
        if (user) {
          try {
            const profile = await getUserProfile(user.uid);
            set({
              firebaseUser: user,
              profile,
              role: profile?.role ?? null,
              companyId: profile?.companyId ?? null,
              isInitialized: true,
              isLoading: false,
            });
          } catch {
            set({
              firebaseUser: user,
              profile: null,
              role: null,
              companyId: null,
              isInitialized: true,
              isLoading: false,
            });
          }
        } else {
          set({
            firebaseUser: null,
            profile: null,
            role: null,
            companyId: null,
            isInitialized: true,
            isLoading: false,
          });
        }
      });

      return unsubscribe;
    } catch {
      set({ isInitialized: true, isLoading: false, error: firebaseSetupError });
      return () => {};
    }
  },

  login: async (email, password, rememberMe = true) => {
    if (!isFirebaseConfigured()) {
      set({ error: firebaseSetupError, isLoading: false });
      throw new Error(firebaseSetupError);
    }
    set({ isLoading: true, error: null });
    try {
      await signIn(email, password, rememberMe);
      // Auth state change listener will update the store
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Authentication failed';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  signup: async (email, password, displayName) => {
    if (!isFirebaseConfigured()) {
      set({ error: firebaseSetupError, isLoading: false });
      throw new Error(firebaseSetupError);
    }
    set({ isLoading: true, error: null });
    try {
      await signUp(email, password, displayName);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Sign up failed';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });
    try {
      await signOut();
      set({
        firebaseUser: null,
        profile: null,
        role: null,
        companyId: null,
        isLoading: false,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Logout failed';
      set({ isLoading: false, error: message });
    }
  },

  sendPasswordReset: async (email) => {
    if (!isFirebaseConfigured()) {
      set({ error: firebaseSetupError, isLoading: false });
      throw new Error(firebaseSetupError);
    }
    set({ isLoading: true, error: null });
    try {
      await resetPassword(email);
      set({ isLoading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Password reset failed';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  clearError: () => set({ error: null }),
}));
