import type { Transaction } from "../../../types/transaction";

import { useCategoriesStore } from "../../../stores/categoriesStore";

import { formatCurrency } from "../../../utils/formatCurrency";

interface TransactionsTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

function TransactionsTable({
  transactions,
  onEdit,
  onDelete,
}: TransactionsTableProps) {
  const categories = useCategoriesStore(
    (state) => state.categories,
  );

  function formatDate(date: string): string {
    return new Intl.DateTimeFormat("uk-UA", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(date));
  }

  function getCategoryName(categoryId: string): string {
    const category = categories.find(
      (item) => item.id === categoryId,
    );

    return category?.name ?? "Unknown category";
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <tr>
              <th className="px-6 py-4 font-medium">
                Transaction
              </th>

              <th className="px-6 py-4 font-medium">
                Category
              </th>

              <th className="px-6 py-4 font-medium">
                Type
              </th>

              <th className="px-6 py-4 font-medium">
                Date
              </th>

              <th className="px-6 py-4 text-right font-medium">
                Amount
              </th>

              <th className="px-6 py-4 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
              >
                <td className="px-6 py-4">
                  <p className="font-medium text-slate-800 dark:text-white">
                    {transaction.title}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {getCategoryName(transaction.categoryId)}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      transaction.type === "income"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                        : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                    }`}
                  >
                    {transaction.type === "income"
                      ? "Income"
                      : "Expense"}
                  </span>
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                  {formatDate(transaction.date)}
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <span
                    className={`font-semibold ${
                      transaction.type === "income"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </span>
                </td>

                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(transaction)}
                      className="rounded-lg px-3 py-2 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-blue-400 dark:hover:bg-blue-950"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(transaction.id)}
                      className="rounded-lg px-3 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 dark:text-red-400 dark:hover:bg-red-950"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {transactions.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-sm text-slate-400"
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="divide-y divide-slate-100 md:hidden dark:divide-slate-800">
        {transactions.map((transaction) => (
          <article
            key={transaction.id}
            className="space-y-4 p-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            {/* Title and amount */}
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="break-words font-semibold text-slate-800 dark:text-white">
                  {transaction.title}
                </h3>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {formatDate(transaction.date)}
                </p>
              </div>

              <span
                className={`shrink-0 text-right text-sm font-bold ${
                  transaction.type === "income"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </span>
            </div>

            {/* Category and type */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {getCategoryName(transaction.categoryId)}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  transaction.type === "income"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                }`}
              >
                {transaction.type === "income"
                  ? "Income"
                  : "Expense"}
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onEdit(transaction)}
                className="min-h-10 flex-1 rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-blue-950 dark:text-blue-400 dark:hover:bg-blue-900"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => onDelete(transaction.id)}
                className="min-h-10 flex-1 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900"
              >
                Delete
              </button>
            </div>
          </article>
        ))}

        {transactions.length === 0 && (
          <div className="px-4 py-10 text-center text-sm text-slate-400">
            No transactions found.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-slate-200 px-4 py-4 sm:px-6 dark:border-slate-700">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Total transactions: {transactions.length}
        </p>
      </div>
    </div>
  );
}

export default TransactionsTable;