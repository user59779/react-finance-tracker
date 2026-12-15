import type { Budget } from "../../../types/budget";
import type { Category } from "../../../types/category";

import { formatCurrency } from "../../../utils/formatCurrency";

interface BudgetCardProps {
  budget: Budget;
  category?: Category;
  spent: number;
  onEdit: (budget: Budget) => void;
  onDelete: (id: string) => void;
}

function BudgetCard({
  budget,
  category,
  spent,
  onEdit,
  onDelete,
}: BudgetCardProps) {
  const remaining = budget.limit - spent;

  const percentage =
    budget.limit > 0
      ? (spent / budget.limit) * 100
      : 0;

  const progressPercentage = Math.min(
    Math.max(percentage, 0),
    100,
  );

  const isExceeded = spent > budget.limit;

  const isNearLimit =
    percentage >= 80 && percentage <= 100;

  const progressColor = isExceeded
    ? "bg-red-500"
    : isNearLimit
      ? "bg-amber-500"
      : "bg-green-500";

  const statusText = isExceeded
    ? "Budget exceeded"
    : isNearLimit
      ? "Almost at limit"
      : "Within budget";

  const statusColor = isExceeded
    ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
    : isNearLimit
      ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
      : "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400";

  const monthLabel = new Date(
    `${budget.month}-01T00:00:00`,
  ).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors sm:p-5 dark:border-slate-700 dark:bg-slate-800">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-semibold text-slate-800 dark:text-white">
            {category?.name ?? "Unknown category"}
          </h3>

          <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
            {monthLabel}
          </p>
        </div>

        <span
          className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusColor}`}
        >
          {statusText}
        </span>
      </div>

      {/* Amounts */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
        <div className="min-w-0">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Spent
          </p>

          <p className="mt-1 break-words text-base font-bold text-slate-800 sm:text-lg dark:text-white">
            {formatCurrency(spent)}
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Budget limit
          </p>

          <p className="mt-1 break-words text-base font-bold text-slate-800 sm:text-lg dark:text-white">
            {formatCurrency(budget.limit)}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Budget usage
          </span>

          <span className="shrink-0 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {percentage.toFixed(1)}%
          </span>
        </div>

        <div
          className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"
          role="progressbar"
          aria-label="Budget usage"
          aria-valuenow={progressPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${progressColor}`}
            style={{
              width: `${progressPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* Remaining */}
      <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-700/50">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {remaining >= 0 ? "Remaining" : "Exceeded by"}
        </p>

        <p
          className={`mt-1 break-words font-semibold ${
            remaining < 0
              ? "text-red-600 dark:text-red-400"
              : "text-slate-800 dark:text-white"
          }`}
        >
          {formatCurrency(Math.abs(remaining))}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:justify-end">
        <button
          type="button"
          onClick={() => onEdit(budget)}
          className="min-h-11 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 active:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700 dark:active:bg-slate-600"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(budget.id)}
          className="min-h-11 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 active:bg-red-100 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10 dark:active:bg-red-500/20"
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default BudgetCard;