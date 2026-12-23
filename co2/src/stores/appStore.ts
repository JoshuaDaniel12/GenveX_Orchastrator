import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CurrencyKey } from '@/types/user';

interface AppState {
  currency: CurrencyKey;
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;

  // Actions
  setCurrency: (currency: CurrencyKey) => void;
  toggleSidebar: () => void;
  setSidebarMobileOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currency: 'USD',
      sidebarCollapsed: false,
      sidebarMobileOpen: false,

      setCurrency: (currency) => set({ currency }),

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      setSidebarMobileOpen: (open) => set({ sidebarMobileOpen: open }),
    }),
    {
      name: 'app-settings',
      partialize: (state) => ({
        currency: state.currency,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);
