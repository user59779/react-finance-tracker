import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { Category } from "../types/category";

import { mockCategories } from "../features/categories/data/mockCategories";

interface CategoriesState {
  categories: Category[];

  addCategory: (category: Omit<Category, "id">) => void;

  updateCategory: (id: string, updatedCategory: Omit<Category, "id">) => void;

  deleteCategory: (id: string) => void;
}

export const useCategoriesStore = create<CategoriesState>()(
  persist(
    (set) => ({
      categories: mockCategories,

      addCategory: (newCategory) =>
        set((state) => ({
          categories: [
            {
              id: crypto.randomUUID(),
              ...newCategory,
            },
            ...state.categories,
          ],
        })),

      updateCategory: (id, updatedCategory) =>
        set((state) => ({
          categories: state.categories.map((category) =>
            category.id === id
              ? {
                  ...category,
                  ...updatedCategory,
                }
              : category,
          ),
        })),

      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((category) => category.id !== id),
        })),
    }),
    {
      name: "finance-tracker-categories",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
