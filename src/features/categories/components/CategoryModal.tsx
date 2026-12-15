import { useState, type FormEvent } from "react";

import type { Category } from "../../../types/category";
import type { TransactionType } from "../../../types/transaction";

interface CategoryModalProps {
  onClose: () => void;
  onSubmit: (data: Omit<Category, "id">) => void;
  initialCategory?: Category;
}

function CategoryModal({
  onClose,
  onSubmit,
  initialCategory,
}: CategoryModalProps) {
  const [name, setName] = useState(
    initialCategory?.name ?? "",
  );

  const [type, setType] = useState<TransactionType>(
    initialCategory?.type ?? "expense",
  );

  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Please enter a category name.");
      return;
    }

    if (trimmedName.length > 50) {
      setError("The category name cannot exceed 50 characters.");
      return;
    }

    onSubmit({
      name: trimmedName,
      type,
    });

    onClose();
  }

  const inputClassName =
    "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white";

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
        aria-labelledby="category-modal-title"
        className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-xl bg-white shadow-xl sm:max-h-[calc(100dvh-3rem)] dark:bg-slate-900"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-6 dark:border-slate-700 dark:bg-slate-900">
          <h2
            id="category-modal-title"
            className="text-lg font-bold text-slate-800 dark:text-white"
          >
            {initialCategory ? "Edit category" : "Add category"}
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
                htmlFor="category-name"
                className={labelClassName}
              >
                Category name
              </label>

              <input
                id="category-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Groceries"
                maxLength={50}
                required
                autoFocus
                className={inputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="category-type"
                className={labelClassName}
              >
                Category type
              </label>

              <select
                id="category-type"
                value={type}
                onChange={(event) =>
                  setType(event.target.value as TransactionType)
                }
                className={inputClassName}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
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
              {initialCategory ? "Save changes" : "Add category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CategoryModal;