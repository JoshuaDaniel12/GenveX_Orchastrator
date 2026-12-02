import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { IndustryKey, IndustryDefinition } from '@/types/industry';
import { getIndustryDefinition } from '@/data/industries';

interface IndustryState {
  selectedIndustry: IndustryKey | null;
  industryConfig: IndustryDefinition | null;

  // Actions
  setIndustry: (key: IndustryKey) => void;
  clearIndustry: () => void;
}

export const useIndustryStore = create<IndustryState>()(
  persist(
    (set) => ({
      selectedIndustry: null,
      industryConfig: null,

      setIndustry: (key: IndustryKey) => {
        const config = getIndustryDefinition(key);
        set({ selectedIndustry: key, industryConfig: config });
      },

      clearIndustry: () => {
        set({ selectedIndustry: null, industryConfig: null });
      },
    }),
    {
      name: 'industry-selection',
      partialize: (state) => ({ selectedIndustry: state.selectedIndustry }),
      onRehydrateStorage: () => {
        return (state) => {
          if (state?.selectedIndustry) {
            const config = getIndustryDefinition(state.selectedIndustry);
            state.industryConfig = config;
          }
        };
      },
    }
  )
);
