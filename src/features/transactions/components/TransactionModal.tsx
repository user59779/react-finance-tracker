import { useState, type FormEvent } from "react";

import { useCategoriesStore } from "../../../stores/categoriesStore";

import type {
  Transaction,
  TransactionType,
} from "../../../types/transaction";

interface TransactionModalProps {
  onClose: () => void;
  onSubmit: (data: Omit<Transaction, "id">) => void;
  initialTransaction?: Transaction;
}

function getTodayDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function TransactionModal({
  onClose,
  onSubmit,
  initialTransaction,
}: TransactionModalProps) {
  const categories = useCategoriesStore(
    (state) => state.categories,
  );

  const [title, setTitle] = useState(
    initialTransaction?.title ?? "",
  );

  const [amount, setAmount] = useState(
    initialTransaction?.amount.toString() ?? "",
  );

  const [type, setType] = useState<TransactionType>(
    initialTransaction?.type ?? "expense",
  );

  const [categoryId, setCategoryId] = useState(
    initialTransaction?.categoryId ?? "",
  );

  const [date, setDate] = useState(
    initialTransaction?.date ?? getTodayDate(),
  );

  const [error, setError] = useState("");

  const filteredCategories = categories.filter(
    (category) => category.type === type,
  );

  function handleTypeChange(newType: TransactionType) {
    setType(newType);

    const firstCategory = categories.find(
      (category) => category.type === newType,
    );

    setCategoryId(firstCategory?.id ?? "");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (!trimmedTitle) {
      setError("Please enter a transaction title.");
      return;
    }

    if (trimmedTitle.length > 100) {
      setError("The title cannot exceed 100 characters.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter an amount greater than zero.");
      return;
    }

    if (!categoryId) {
      setError("Please select a category.");
      return;
    }

    if (!date) {
      setError("Please select a date.");
      return;
    }

    onSubmit({
      title: trimmedTitle,
      amount: numericAmount,
      type,
      categoryId,
      date,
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
        aria-labelledby="transaction-modal-title"
        className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl sm:max-h-[calc(100dvh-3rem)] dark:bg-slate-900"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-6 dark:border-slate-700 dark:bg-slate-900">
          <h2
            id="transaction-modal-title"
            className="text-lg font-bold text-slate-800 dark:text-white"
          >
            {initialTransaction
              ? "Edit transaction"
              : "Add transaction"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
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

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-4 sm:p-6">
            {/* Title */}
            <div>
              <label
                htmlFor="transaction-title"
                className={labelClassName}
              >
                Transaction title
              </label>

              <input
                id="transaction-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Grocery shopping"
                maxLength={100}
                required
                className={inputClassName}
              />
            </div>

            {/* Amount */}
            <div>
              <label
                htmlFor="transaction-amount"
                className={labelClassName}
              >
                Amount
              </label>

              <input
                id="transaction-amount"
                type="number"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="0.00"
                min="0.01"
                step="0.01"
                required
                className={inputClassName}
              />
            </div>

            {/* Type */}
            <fieldset>
              <legend className={labelClassName}>
                Transaction type
              </legend>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleTypeChange("expense")}
                  aria-pressed={type === "expense"}
                  className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    type === "expense"
                      ? "border-red-500 bg-red-50 text-red-700 dark:border-red-500 dark:bg-red-950 dark:text-red-400"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  Expense
                </button>

                <button
                  type="button"
                  onClick={() => handleTypeChange("income")}
                  aria-pressed={type === "income"}
                  className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    type === "income"
                      ? "border-green-500 bg-green-50 text-green-700 dark:border-green-500 dark:bg-green-950 dark:text-green-400"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  Income
                </button>
              </div>
            </fieldset>

            {/* Category */}
            <div>
              <label
                htmlFor="transaction-category"
                className={labelClassName}
              >
                Category
              </label>

              <select
                id="transaction-category"
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
                required
                disabled={filteredCategories.length === 0}
                className={inputClassName}
              >
                <option value="" disabled>
                  Select category
                </option>

                {filteredCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              {filteredCategories.length === 0 && (
                <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">
                  No categories available for this transaction type.
                  Please create a category first.
                </p>
              )}
            </div>

            {/* Date */}
            <div>
              <label
                htmlFor="transaction-date"
                className={labelClassName}
              >
                Date
              </label>

              <input
                id="transaction-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
                className={inputClassName}
              />
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400"
              >
                {error}
              </div>
            )}
          </div>

          {/* Footer */}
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
              disabled={filteredCategories.length === 0}
              className="min-h-11 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {initialTransaction
                ? "Save changes"
                : "Add transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionModal;