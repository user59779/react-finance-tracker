import type { Transaction } from "../../../types/transaction";

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    title: "Monthly salary",
    categoryId: "category-salary",
    type: "income",
    amount: 25000,
    date: "2026-12-14",
  },
  {
    id: "2",
    title: "Groceries",
    categoryId: "category-food",
    type: "expense",
    amount: 1200,
    date: "2026-12-13",
  },
  {
    id: "3",
    title: "Electricity bill",
    categoryId: "category-utilities",
    type: "expense",
    amount: 850,
    date: "2026-12-12",
  },
  {
    id: "4",
    title: "Freelance project",
    categoryId: "category-freelance",
    type: "income",
    amount: 5000,
    date: "2026-12-11",
  },
  {
    id: "5",
    title: "Transport",
    categoryId: "category-transport",
    type: "expense",
    amount: 500,
    date: "2026-12-10",
  },
  {
    id: "6",
    title: "Restaurant",
    categoryId: "category-food",
    type: "expense",
    amount: 750,
    date: "2026-12-09",
  },
];
