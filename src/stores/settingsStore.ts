import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Currency = "UAH" | "USD" | "EUR";

interface SettingsState {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  resetSettings: () => void;
}

const initialSettings = {
  currency: "UAH" as Currency,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...initialSettings,

      setCurrency: (currency) => {
        set({ currency });
      },

      resetSettings: () => {
        set(initialSettings);
      },
    }),
    {
      name: "finance-tracker-settings",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
