import { useState } from "react";

import BudgetCard from "../features/budgets/components/BudgetCard";
import BudgetModal from "../features/budgets/components/BudgetModal";

import ConfirmDialog from "../components/ui/ConfirmDialog";

import { useBudgetsStore } from "../stores/budgetsStore";
import { useCategoriesStore } from "../stores/categoriesStore";
import { useTransactionsStore } from "../stores/transactionsStore";
import { useNotificationsStore } from "../stores/notificationsStore";

import type { Budget } from "../types/budget";

import {
  getBudgetProgress,
  getCurrentMonth,
} from "../features/budgets/utils/budgetUtils";

import { formatCurrency } from "../utils/formatCurrency";

function BudgetsPage() {
  const budgets = useBudgetsStore(
    (state) => state.budgets,
  );

  const addBudget = useBudgetsStore(
    (state) => state.addBudget,
  );

  const updateBudget = useBudgetsStore(
    (state) => state.updateBudget,
  );

  const deleteBudget = useBudgetsStore(
    (state) => state.deleteBudget,
  );

  const categories = useCategoriesStore(
    (state) => state.categories,
  );

  const transactions = useTransactionsStore(
    (state) => state.transactions,
  );

  const addToast = useNotificationsStore(
    (state) => state.addToast,
  );

  const [selectedMonth, setSelectedMonth] = useState(
    getCurrentMonth,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingBudget, setEditingBudget] =
    useState<Budget | undefined>(undefined);

  const [deletingBudget, setDeletingBudget] =
    useState<Budget | null>(null);

  const [error, setError] = useState("");

  // Only expense categories can have budgets
  const expenseCategories = categories.filter(
    (category) => category.type === "expense",
  );

  // Show budgets for the selected month
  const monthBudgets = budgets.filter(
    (budget) => budget.month === selectedMonth,
  );

  // Calculate total budget limit
  const totalBudget = monthBudgets.reduce(
    (total, budget) => total + budget.limit,
    0,
  );

  // Calculate total spending
  const totalSpent = monthBudgets.reduce(
    (total, budget) => {
      const progress = getBudgetProgress(
        budget.categoryId,
        budget.month,
        budget.limit,
        transactions,
      );

      return total + progress.spent;
    },
    0,
  );

  const totalRemaining = totalBudget - totalSpent;

  // Open create modal
  function handleCreateBudget() {
    setEditingBudget(undefined);
    setError("");
    setIsModalOpen(true);
  }

  // Open edit modal
  function handleEditBudget(budget: Budget) {
    setEditingBudget(budget);
    setError("");
    setIsModalOpen(true);
  }

  // Close modal
  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingBudget(undefined);
    setError("");
  }

  // Create or update budget
  function handleSubmitBudget(
    data: Omit<Budget, "id">,
  ) {
    const existingBudget = budgets.find(
      (budget) =>
        budget.categoryId === data.categoryId &&
        budget.month === data.month &&
        budget.id !== editingBudget?.id,
    );

    if (existingBudget) {
      const message =
        "A budget for this category and month already exists.";

      setError(message);
      addToast("error", message);

      return;
    }

    if (editingBudget) {
      updateBudget(editingBudget.id, data);

      addToast(
        "success",
        "Budget updated successfully.",
      );
    } else {
      addBudget(data);

      addToast(
        "success",
        "Budget created successfully.",
      );
    }

    handleCloseModal();
  }

  // Ask for deletion confirmation
  function handleDeleteBudget(budgetId: string) {
    const budget = budgets.find(
      (item) => item.id === budgetId,
    );

    if (!budget) {
      return;
    }

    setDeletingBudget(budget);
  }

  // Confirm budget deletion
  function confirmDeleteBudget() {
    if (!deletingBudget) {
      return;
    }

    deleteBudget(deletingBudget.id);

    addToast(
      "success",
      "Budget deleted successfully.",
    );

    setDeletingBudget(null);
  }

  // Cancel budget deletion
  function cancelDeleteBudget() {
    setDeletingBudget(null);
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Budgets
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Manage your monthly spending limits by category.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateBudget}
          disabled={expenseCategories.length === 0}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          + Create Budget
        </button>
      </div>

      {/* Month filter */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <label
          htmlFor="budgets-month"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Select Month
        </label>

        <input
          id="budgets-month"
          type="month"
          value={selectedMonth}
          onChange={(event) =>
            setSelectedMonth(event.target.value)
          }
          className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-blue-900"
        />
      </section>

      {/* Summary */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {/* Total budget */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total Budget
          </p>

          <p className="mt-3 text-2xl font-bold text-slate-800 dark:text-slate-100">
            {formatCurrency(totalBudget)}
          </p>
        </div>

        {/* Total spent */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total Spent
          </p>

          <p className="mt-3 text-2xl font-bold text-red-600 dark:text-red-400">
            {formatCurrency(totalSpent)}
          </p>
        </div>

        {/* Remaining */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Remaining
          </p>

          <p
            className={`mt-3 text-2xl font-bold ${
              totalRemaining < 0
                ? "text-red-600 dark:text-red-400"
                : "text-green-600 dark:text-green-400"
            }`}
          >
            {formatCurrency(totalRemaining)}
          </p>
        </div>
      </section>

      {/* Budget list */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
            Category Budgets
          </h2>

          <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
            Your spending limits for the selected month.
          </p>
        </div>

        {monthBudgets.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {monthBudgets.map((budget) => {
              const category = categories.find(
                (item) => item.id === budget.categoryId,
              );

              const progress = getBudgetProgress(
                budget.categoryId,
                budget.month,
                budget.limit,
                transactions,
              );

              return (
                <BudgetCard
                  key={budget.id}
                  budget={budget}
                  category={category}
                  spent={progress.spent}
                  onEdit={handleEditBudget}
                  onDelete={handleDeleteBudget}
                />
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-64 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800">
            <div className="px-4 py-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl dark:bg-blue-950">
                📊
              </div>

              <p className="font-semibold text-slate-700 dark:text-slate-200">
                No budgets for this month
              </p>

              <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
                Create your first budget to start tracking expenses.
              </p>

              {expenseCategories.length > 0 && (
                <button
                  type="button"
                  onClick={handleCreateBudget}
                  className="mt-4 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Create Budget
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* No expense categories */}
      {expenseCategories.length === 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
          <p className="font-semibold">
            No expense categories available.
          </p>

          <p className="mt-1">
            You need at least one expense category before creating a budget.
            Create one on the Categories page.
          </p>
        </div>
      )}

      {/* Validation error */}
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
          <p>{error}</p>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
            className="shrink-0 text-lg leading-none"
          >
            ×
          </button>
        </div>
      )}

      {/* Budget modal */}
      {isModalOpen && (
        <BudgetModal
          key={editingBudget?.id ?? "new-budget"}
          categories={expenseCategories}
          budget={editingBudget}
          onClose={handleCloseModal}
          onSubmit={handleSubmitBudget}
        />
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={deletingBudget !== null}
        title="Delete budget"
        message="Are you sure you want to delete this budget? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={confirmDeleteBudget}
        onCancel={cancelDeleteBudget}
      />
    </div>
  );
}

export default BudgetsPage;