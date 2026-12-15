import type { Transaction } from "../../../types/transaction";

import { useCategoriesStore } from "../../../stores/categoriesStore";

import { formatCurrency } from "../../../utils/formatCurrency";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  const categories = useCategoriesStore(
    (state) => state.categories,
  );

  function formatDate(date: string): string {
    const [year, month, day] = date.split("-").map(Number);

    return new Intl.DateTimeFormat("uk-UA", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(year, month - 1, day));
  }

  function getCategoryName(categoryId: string): string {
    return (
      categories.find((item) => item.id === categoryId)?.name ??
      "Unknown category"
    );
  }

  function getAmountClassName(type: Transaction["type"]): string {
    return type === "income"
      ? "text-green-600 dark:text-green-400"
      : "text-red-600 dark:text-red-400";
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
      {/* Mobile cards */}
      <div className="divide-y divide-slate-100 md:hidden dark:divide-slate-700">
        {transactions.map((transaction) => (
          <article
            key={transaction.id}
            className="space-y-3 p-4"
          >
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="break-words text-sm font-semibold text-slate-800 dark:text-white">
                  {transaction.title}
                </h3>

                <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                  {formatDate(transaction.date)}
                </p>
              </div>

              <span
                className={`shrink-0 text-right text-sm font-semibold ${getAmountClassName(transaction.type)}`}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </span>
            </div>

            <span className="inline-flex max-w-full break-words rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              {getCategoryName(transaction.categoryId)}
            </span>
          </article>
        ))}

        {transactions.length === 0 && (
          <div className="px-4 py-10 text-center">
            <p className="text-sm text-slate-400 dark:text-slate-500">
              No transactions yet.
            </p>
          </div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[600px] text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-700/50 dark:text-slate-400">
            <tr>
              <th className="px-6 py-4 font-medium">
                Transaction
              </th>

              <th className="px-6 py-4 font-medium">
                Category
              </th>

              <th className="px-6 py-4 font-medium">
                Date
              </th>

              <th className="px-6 py-4 text-right font-medium">
                Amount
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/40"
              >
                <td className="max-w-0 px-6 py-4">
                  <p className="break-words font-medium text-slate-800 dark:text-white">
                    {transaction.title}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-block max-w-48 break-words rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    {getCategoryName(transaction.categoryId)}
                  </span>
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                  {formatDate(transaction.date)}
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <span
                    className={`font-semibold ${getAmountClassName(transaction.type)}`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </span>
                </td>
              </tr>
            ))}

            {transactions.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-10 text-center text-sm text-slate-400 dark:text-slate-500"
                >
                  No transactions yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentTransactions;