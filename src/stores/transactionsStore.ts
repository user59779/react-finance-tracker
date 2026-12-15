import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { Transaction } from "../types/transaction";

import { mockTransactions } from "../features/transactions/data/mockTransactions";
import { mockCategories } from "../features/categories/data/mockCategories";

interface TransactionsState {
  transactions: Transaction[];

  addTransaction: (transaction: Omit<Transaction, "id">) => void;

  updateTransaction: (
    id: string,
    updatedTransaction: Omit<Transaction, "id">,
  ) => void;

  deleteTransaction: (id: string) => void;
}

interface OldTransaction {
  id: string;
  title: string;
  category?: string;
  categoryId?: string;
  type: "income" | "expense";
  amount: number;
  date: string;
}

interface OldTransactionsState {
  transactions: OldTransaction[];
}

function migrateTransactions(persistedState: unknown): TransactionsState {
  const oldState = persistedState as OldTransactionsState;

  const transactions = oldState.transactions.map((transaction) => {
    if (transaction.categoryId) {
      return {
        id: transaction.id,
        title: transaction.title,
        categoryId: transaction.categoryId,
        type: transaction.type,
        amount: transaction.amount,
        date: transaction.date,
      };
    }

    const category = mockCategories.find(
      (item) =>
        item.name === transaction.category && item.type === transaction.type,
    );

    return {
      id: transaction.id,
      title: transaction.title,
      categoryId:
        category?.id ??
        (transaction.type === "income"
          ? "category-other-income"
          : "category-other-expense"),
      type: transaction.type,
      amount: transaction.amount,
      date: transaction.date,
    };
  });

  return {
    transactions,
    addTransaction: () => {},
    updateTransaction: () => {},
    deleteTransaction: () => {},
  };
}

export const useTransactionsStore = create<TransactionsState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,

      addTransaction: (newTransaction) =>
        set((state) => ({
          transactions: [
            {
              id: crypto.randomUUID(),
              ...newTransaction,
            },
            ...state.transactions,
          ],
        })),

      updateTransaction: (id, updatedTransaction) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.id === id
              ? {
                  ...transaction,
                  ...updatedTransaction,
                }
              : transaction,
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter(
            (transaction) => transaction.id !== id,
          ),
        })),
    }),
    {
      name: "finance-tracker-storage",
      storage: createJSONStorage(() => localStorage),
      version: 1,

      migrate: (persistedState) => {
        const migrated = migrateTransactions(persistedState);

        return {
          transactions: migrated.transactions,
        };
      },
    },
  ),
);
