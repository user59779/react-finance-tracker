import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { Budget } from "../types/budget";

interface BudgetsState {
  budgets: Budget[];

  addBudget: (budget: Omit<Budget, "id">) => void;

  updateBudget: (id: string, updatedBudget: Omit<Budget, "id">) => void;

  deleteBudget: (id: string) => void;
}

export const useBudgetsStore = create<BudgetsState>()(
  persist(
    (set) => ({
      budgets: [],

      addBudget: (budget) => {
        set((state) => ({
          budgets: [
            ...state.budgets,
            {
              ...budget,
              id: crypto.randomUUID(),
            },
          ],
        }));
      },

      updateBudget: (id, updatedBudget) => {
        set((state) => ({
          budgets: state.budgets.map((budget) =>
            budget.id === id
              ? {
                  ...updatedBudget,
                  id,
                }
              : budget,
          ),
        }));
      },

      deleteBudget: (id) => {
        set((state) => ({
          budgets: state.budgets.filter((budget) => budget.id !== id),
        }));
      },
    }),
    {
      name: "finance-tracker-budgets",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
