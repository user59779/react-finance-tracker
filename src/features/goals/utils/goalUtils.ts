import type { Goal } from "../../../types/goal";

export type GoalStatus = "completed" | "overdue" | "inProgress";

export interface GoalProgress {
  percentage: number;
  remaining: number;
  status: GoalStatus;
}

export function getGoalProgress(goal: Goal): GoalProgress {
  const percentage =
    goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;

  const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);

  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  let status: GoalStatus = "inProgress";

  if (goal.currentAmount >= goal.targetAmount) {
    status = "completed";
  } else if (goal.deadline < todayString) {
    status = "overdue";
  }

  return {
    percentage,
    remaining,
    status,
  };
}

export function formatGoalDeadline(deadline: string): string {
  if (!deadline) {
    return "No deadline";
  }

  const date = new Date(`${deadline}T00:00:00`);

  return date.toLocaleDateString("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
