import { useState, type FormEvent } from "react";

import type { Goal } from "../../../types/goal";

export interface GoalFormData {
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

interface GoalModalProps {
  goal?: Goal;
  onClose: () => void;
  onSubmit: (data: GoalFormData) => void;
}

function GoalModal({
  goal,
  onClose,
  onSubmit,
}: GoalModalProps) {
  const [title, setTitle] = useState(goal?.title ?? "");
  const [description, setDescription] = useState(
    goal?.description ?? "",
  );

  const [targetAmount, setTargetAmount] = useState(
    goal?.targetAmount.toString() ?? "",
  );

  const [currentAmount, setCurrentAmount] = useState(
    goal?.currentAmount.toString() ?? "0",
  );

  const [deadline, setDeadline] = useState(
    goal?.deadline ?? "",
  );

  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    const numericTargetAmount = Number(targetAmount);
    const numericCurrentAmount = Number(currentAmount);

    if (!trimmedTitle) {
      setError("Please enter a goal title.");
      return;
    }

    if (trimmedTitle.length > 100) {
      setError("The title cannot exceed 100 characters.");
      return;
    }

    if (
      !Number.isFinite(numericTargetAmount) ||
      numericTargetAmount <= 0
    ) {
      setError("The target amount must be greater than zero.");
      return;
    }

    if (
      !Number.isFinite(numericCurrentAmount) ||
      numericCurrentAmount < 0
    ) {
      setError("The current amount cannot be negative.");
      return;
    }

    if (numericCurrentAmount > numericTargetAmount) {
      setError(
        "The current amount cannot exceed the target amount.",
      );
      return;
    }

    if (!deadline) {
      setError("Please select a deadline.");
      return;
    }

    onSubmit({
      title: trimmedTitle,
      description: trimmedDescription,
      targetAmount: numericTargetAmount,
      currentAmount: numericCurrentAmount,
      deadline,
    });

    onClose();
  }

  const inputClassName =
    "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500";

  const labelClassName =
    "mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-3 sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="goal-modal-title"
        className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl sm:max-h-[calc(100dvh-3rem)] dark:bg-slate-900"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-6 dark:border-slate-700 dark:bg-slate-900">
          <h2
            id="goal-modal-title"
            className="text-lg font-bold text-slate-800 dark:text-white"
          >
            {goal ? "Edit financial goal" : "Add financial goal"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-4 sm:p-6">
            <div>
              <label
                htmlFor="goal-title"
                className={labelClassName}
              >
                Goal title
              </label>

              <input
                id="goal-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. New laptop"
                maxLength={100}
                required
                className={inputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="goal-description"
                className={labelClassName}
              >
                Description
              </label>

              <textarea
                id="goal-description"
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                placeholder="Describe your financial goal..."
                rows={3}
                maxLength={500}
                className={`${inputClassName} min-h-24 resize-y`}
              />
            </div>

            <div>
              <label
                htmlFor="goal-target"
                className={labelClassName}
              >
                Target amount
              </label>

              <input
                id="goal-target"
                type="number"
                value={targetAmount}
                onChange={(event) =>
                  setTargetAmount(event.target.value)
                }
                placeholder="0.00"
                min="0.01"
                step="0.01"
                required
                className={inputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="goal-current"
                className={labelClassName}
              >
                Currently saved
              </label>

              <input
                id="goal-current"
                type="number"
                value={currentAmount}
                onChange={(event) =>
                  setCurrentAmount(event.target.value)
                }
                placeholder="0.00"
                min="0"
                step="0.01"
                required
                className={inputClassName}
              />

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                How much money have you already saved?
              </p>
            </div>

            <div>
              <label
                htmlFor="goal-deadline"
                className={labelClassName}
              >
                Deadline
              </label>

              <input
                id="goal-deadline"
                type="date"
                value={deadline}
                onChange={(event) =>
                  setDeadline(event.target.value)
                }
                required
                className={inputClassName}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400"
              >
                {error}
              </div>
            )}
          </div>

          <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-200 bg-white p-4 sm:flex-row sm:justify-end sm:px-6 dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={onClose}
              className="min-h-11 rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="min-h-11 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {goal ? "Save changes" : "Add goal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GoalModal;