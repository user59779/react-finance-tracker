import type { Transaction } from "../../../types/transaction";

export interface BudgetProgress {
  spent: number;
  remaining: number;
  percentage: number;
  isExceeded: boolean;
  isNearLimit: boolean;
}

export function getCurrentMonth(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
}

export function getBudgetProgress(
  categoryId: string,
  month: string,
  limit: number,
  transactions: Transaction[],
): BudgetProgress {
  const spent = transactions
    .filter(
      (transaction) =>
        transaction.type === "expense" &&
        transaction.categoryId === categoryId &&
        transaction.date.startsWith(month),
    )
    .reduce((total, transaction) => total + transaction.amount, 0);

  const remaining = limit - spent;

  const percentage = limit > 0 ? (spent / limit) * 100 : 0;

  return {
    spent,
    remaining,
    percentage,
    isExceeded: spent > limit,
    isNearLimit: percentage >= 80 && percentage <= 100,
  };
}
