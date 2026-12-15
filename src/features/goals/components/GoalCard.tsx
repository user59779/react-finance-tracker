import type { Goal } from "../../../types/goal";

import { formatCurrency } from "../../../utils/formatCurrency";

import {
  formatGoalDeadline,
  getGoalProgress,
} from "../utils/goalUtils";

interface GoalCardProps {
  goal: Goal;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  onAddContribution: (goal: Goal) => void;
}

function GoalCard({
  goal,
  onEdit,
  onDelete,
  onAddContribution,
}: GoalCardProps) {
  const progress = getGoalProgress(goal);

  const progressColor =
    progress.status === "completed"
      ? "bg-green-500"
      : progress.status === "overdue"
        ? "bg-red-500"
        : "bg-blue-500";

  const statusStyles = {
    completed:
      "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",

    overdue:
      "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",

    inProgress:
      "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  };

  const statusLabels = {
    completed: "Completed",
    overdue: "Overdue",
    inProgress: "In Progress",
  };

  const percentage = Math.min(
    Math.max(progress.percentage, 0),
    100,
  );

  return (
    <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors sm:p-5 dark:border-slate-700 dark:bg-slate-800">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-semibold text-slate-800 dark:text-white">
            {goal.title}
          </h3>

          <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
            Deadline: {formatGoalDeadline(goal.deadline)}
          </p>
        </div>

        <span
          className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[progress.status]}`}
        >
          {statusLabels[progress.status]}
        </span>
      </div>

      {/* Description */}
      {goal.description && (
        <p className="mt-4 break-words text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {goal.description}
        </p>
      )}

      {/* Amounts */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
        <div className="min-w-0">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Saved
          </p>

          <p className="mt-1 break-words text-base font-bold text-slate-800 sm:text-lg dark:text-white">
            {formatCurrency(goal.currentAmount)}
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Target
          </p>

          <p className="mt-1 break-words text-base font-bold text-slate-800 sm:text-lg dark:text-white">
            {formatCurrency(goal.targetAmount)}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Progress
          </span>

          <span className="shrink-0 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {progress.percentage.toFixed(1)}%
          </span>
        </div>

        <div
          className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"
          role="progressbar"
          aria-label={`${goal.title} progress`}
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${progressColor}`}
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>
      </div>

      {/* Remaining */}
      <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-700/50">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {progress.status === "completed"
            ? "Goal achieved"
            : "Remaining"}
        </p>

        <p className="mt-1 break-words font-semibold text-slate-800 dark:text-white">
          {formatCurrency(progress.remaining)}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
        {progress.status !== "completed" && (
          <button
            type="button"
            onClick={() => onAddContribution(goal)}
            className="col-span-2 min-h-11 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-green-700 active:bg-green-800 sm:col-span-1"
          >
            + Add Money
          </button>
        )}

        <button
          type="button"
          onClick={() => onEdit(goal)}
          className="min-h-11 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 active:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700 dark:active:bg-slate-600"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(goal.id)}
          className="min-h-11 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 active:bg-red-100 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10 dark:active:bg-red-500/20"
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default GoalCard;