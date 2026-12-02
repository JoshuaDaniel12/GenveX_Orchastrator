import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CurrencyKey } from '@/types/user';

interface AppState {
  currency: CurrencyKey;
  demoMode: boolean;
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;

  // Actions
  setCurrency: (currency: CurrencyKey) => void;
  toggleDemoMode: () => void;
  setDemoMode: (enabled: boolean) => void;
  toggleSidebar: () => void;
  setSidebarMobileOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currency: 'USD',
      demoMode: false,
      sidebarCollapsed: false,
      sidebarMobileOpen: false,

      setCurrency: (currency) => set({ currency }),
      
      toggleDemoMode: () => set((state) => ({ demoMode: !state.demoMode })),
      
      setDemoMode: (enabled) => set({ demoMode: enabled }),
      
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      
      setSidebarMobileOpen: (open) => set({ sidebarMobileOpen: open }),
    }),
    {
      name: 'app-settings',
      partialize: (state) => ({
        currency: state.currency,
        demoMode: state.demoMode,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);
