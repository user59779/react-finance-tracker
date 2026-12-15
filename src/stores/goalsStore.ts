import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { Goal } from "../types/goal";

interface GoalsState {
  goals: Goal[];

  addGoal: (goal: Omit<Goal, "id" | "createdAt">) => void;

  updateGoal: (id: string, updatedGoal: Omit<Goal, "id" | "createdAt">) => void;

  deleteGoal: (id: string) => void;

  addContribution: (id: string, amount: number) => void;
}

export const useGoalsStore = create<GoalsState>()(
  persist(
    (set) => ({
      goals: [],

      addGoal: (goal) => {
        set((state) => ({
          goals: [
            ...state.goals,
            {
              ...goal,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
          ],
        }));
      },

      updateGoal: (id, updatedGoal) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id
              ? {
                  ...goal,
                  ...updatedGoal,
                }
              : goal,
          ),
        }));
      },

      deleteGoal: (id) => {
        set((state) => ({
          goals: state.goals.filter((goal) => goal.id !== id),
        }));
      },

      addContribution: (id, amount) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id
              ? {
                  ...goal,
                  currentAmount: goal.currentAmount + amount,
                }
              : goal,
          ),
        }));
      },
    }),
    {
      name: "finance-tracker-goals",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
