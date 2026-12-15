import { useState } from "react";

import GoalCard from "../features/goals/components/GoalCard";
import GoalModal, {
  type GoalFormData,
} from "../features/goals/components/GoalModal";

import ConfirmDialog from "../components/ui/ConfirmDialog";

import { useGoalsStore } from "../stores/goalsStore";
import { useNotificationsStore } from "../stores/notificationsStore";

import type { Goal } from "../types/goal";

import { getGoalProgress } from "../features/goals/utils/goalUtils";

import { formatCurrency } from "../utils/formatCurrency";

function GoalsPage() {
  const goals = useGoalsStore(
    (state) => state.goals,
  );

  const addGoal = useGoalsStore(
    (state) => state.addGoal,
  );

  const updateGoal = useGoalsStore(
    (state) => state.updateGoal,
  );

  const deleteGoal = useGoalsStore(
    (state) => state.deleteGoal,
  );

  const addContribution = useGoalsStore(
    (state) => state.addContribution,
  );

  const addToast = useNotificationsStore(
    (state) => state.addToast,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingGoal, setEditingGoal] =
    useState<Goal | undefined>(undefined);

  const [deletingGoal, setDeletingGoal] =
    useState<Goal | null>(null);

  const [contributingGoal, setContributingGoal] =
    useState<Goal | null>(null);

  const [contributionAmount, setContributionAmount] =
    useState("");

  const [contributionError, setContributionError] =
    useState("");

  // Calculate summary
  const totalTarget = goals.reduce(
    (total, goal) => total + goal.targetAmount,
    0,
  );

  const totalSaved = goals.reduce(
    (total, goal) => total + goal.currentAmount,
    0,
  );

  const completedGoals = goals.filter(
    (goal) => getGoalProgress(goal).status === "completed",
  ).length;

  const activeGoals = goals.filter(
    (goal) => getGoalProgress(goal).status === "inProgress",
  ).length;

  // Open create modal
  function handleCreateGoal() {
    setEditingGoal(undefined);
    setIsModalOpen(true);
  }

  // Open edit modal
  function handleEditGoal(goal: Goal) {
    setEditingGoal(goal);
    setIsModalOpen(true);
  }

  // Close create/edit modal
  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingGoal(undefined);
  }

  // Create or update goal
  function handleSubmitGoal(data: GoalFormData) {
    if (editingGoal) {
      updateGoal(editingGoal.id, data);

      addToast(
        "success",
        "Financial goal updated successfully.",
      );
    } else {
      addGoal(data);

      addToast(
        "success",
        "Financial goal created successfully.",
      );
    }

    handleCloseModal();
  }

  // Ask for deletion confirmation
  function handleDeleteGoal(goalId: string) {
    const goal = goals.find(
      (item) => item.id === goalId,
    );

    if (!goal) {
      return;
    }

    setDeletingGoal(goal);
  }

  // Confirm deletion
  function confirmDeleteGoal() {
    if (!deletingGoal) {
      return;
    }

    deleteGoal(deletingGoal.id);

    addToast(
      "success",
      "Financial goal deleted successfully.",
    );

    setDeletingGoal(null);
  }

  // Cancel deletion
  function cancelDeleteGoal() {
    setDeletingGoal(null);
  }

  // Open contribution modal
  function handleAddContribution(goal: Goal) {
    setContributingGoal(goal);
    setContributionAmount("");
    setContributionError("");
  }

  // Close contribution modal
  function handleCloseContribution() {
    setContributingGoal(null);
    setContributionAmount("");
    setContributionError("");
  }

  // Submit contribution
  function handleSubmitContribution(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!contributingGoal) {
      return;
    }

    const amount = Number(contributionAmount);

    if (
      contributionAmount.trim() === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setContributionError(
        "Please enter a valid amount greater than zero.",
      );

      return;
    }

    addContribution(contributingGoal.id, amount);

    addToast(
      "success",
      `${formatCurrency(amount)} added to "${contributingGoal.title}".`,
    );

    handleCloseContribution();
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Financial Goals
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Set savings goals and track your progress.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateGoal}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
        >
          + Create Goal
        </button>
      </div>

      {/* Summary */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total goals */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total Goals
          </p>

          <p className="mt-3 text-2xl font-bold text-slate-800 dark:text-slate-100">
            {goals.length}
          </p>
        </div>

        {/* Total saved */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total Saved
          </p>

          <p className="mt-3 text-2xl font-bold text-green-600 dark:text-green-400">
            {formatCurrency(totalSaved)}
          </p>
        </div>

        {/* Total target */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total Target
          </p>

          <p className="mt-3 text-2xl font-bold text-slate-800 dark:text-slate-100">
            {formatCurrency(totalTarget)}
          </p>
        </div>

        {/* Completed goals */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Completed Goals
          </p>

          <p className="mt-3 text-2xl font-bold text-blue-600 dark:text-blue-400">
            {completedGoals}
          </p>

          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            {activeGoals} currently in progress
          </p>
        </div>
      </section>

      {/* Goals list */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
            Your Goals
          </h2>

          <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
            Track your savings and work towards your targets.
          </p>
        </div>

        {goals.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {goals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onEdit={handleEditGoal}
                onDelete={handleDeleteGoal}
                onAddContribution={handleAddContribution}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-64 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800">
            <div className="max-w-md px-4 py-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl dark:bg-blue-950">
                🎯
              </div>

              <p className="font-semibold text-slate-700 dark:text-slate-200">
                No financial goals yet
              </p>

              <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
                Create your first savings goal and start tracking your progress.
              </p>

              <button
                type="button"
                onClick={handleCreateGoal}
                className="mt-4 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Create Goal
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Create/edit goal modal */}
      {isModalOpen && (
        <GoalModal
          key={editingGoal?.id ?? "new-goal"}
          goal={editingGoal}
          onClose={handleCloseModal}
          onSubmit={handleSubmitGoal}
        />
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={deletingGoal !== null}
        title="Delete financial goal"
        message="Are you sure you want to delete this financial goal? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={confirmDeleteGoal}
        onCancel={cancelDeleteGoal}
      />

      {/* Contribution modal */}
      {contributingGoal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseContribution();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contribution-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-800"
          >
            <div className="mb-5">
              <h2
                id="contribution-title"
                className="text-xl font-bold text-slate-800 dark:text-slate-100"
              >
                Add Contribution
              </h2>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Add money to your goal:{" "}
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {contributingGoal.title}
                </span>
              </p>
            </div>

            <div className="mb-5 rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500 dark:text-slate-400">
                  Already saved
                </span>

                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {formatCurrency(contributingGoal.currentAmount)}
                </span>
              </div>

              <div className="mt-2 flex justify-between gap-3 text-sm">
                <span className="text-slate-500 dark:text-slate-400">
                  Target
                </span>

                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {formatCurrency(contributingGoal.targetAmount)}
                </span>
              </div>
            </div>

            <form
              onSubmit={handleSubmitContribution}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="contribution-amount"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Contribution amount
                </label>

                <input
                  id="contribution-amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={contributionAmount}
                  onChange={(event) => {
                    setContributionAmount(event.target.value);
                    setContributionError("");
                  }}
                  placeholder="Enter amount"
                  autoFocus
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-blue-900"
                />

                {contributionError && (
                  <p
                    role="alert"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {contributionError}
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCloseContribution}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Add Money
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default GoalsPage;