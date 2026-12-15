import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { useTransactionsStore } from "../../../stores/transactionsStore";
import { useCategoriesStore } from "../../../stores/categoriesStore";

import { formatCurrency } from "../../../utils/formatCurrency";

interface ExpensesByCategoryProps {
  startDate: string;
  endDate: string;
}

interface CategoryExpense {
  category: string;
  amount: number;
}

const CHART_COLORS = [
  "#3b82f6",
  "#16a34a",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#64748b",
  "#84cc16",
  "#f97316",
];

function ExpensesByCategory({
  startDate,
  endDate,
}: ExpensesByCategoryProps) {
  const transactions = useTransactionsStore(
    (state) => state.transactions,
  );

  const categories = useCategoriesStore(
    (state) => state.categories,
  );

  // Select expenses within the selected period
  const expenseTransactions = transactions.filter(
    (transaction) =>
      transaction.type === "expense" &&
      transaction.date >= startDate &&
      transaction.date <= endDate,
  );

  // Group expenses by category
  const expensesByCategory = new Map<string, number>();

  for (const transaction of expenseTransactions) {
    const currentAmount =
      expensesByCategory.get(transaction.categoryId) ?? 0;

    expensesByCategory.set(
      transaction.categoryId,
      currentAmount + transaction.amount,
    );
  }

  // Prepare chart data
  const chartData: CategoryExpense[] = Array.from(
    expensesByCategory.entries(),
  )
    .map(([categoryId, amount]) => {
      const category = categories.find(
        (item) => item.id === categoryId,
      );

      return {
        category: category?.name ?? "Unknown category",
        amount,
      };
    })
    .sort((a, b) => b.amount - a.amount);

  // Calculate total expenses
  const totalExpenses = chartData.reduce(
    (total, item) => total + item.amount,
    0,
  );

  const hasExpenses = chartData.length > 0;

  return (
    <section className="min-w-0 space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:space-y-6 sm:p-6 dark:border-slate-700 dark:bg-slate-800">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
          Expenses by Category
        </h2>

        <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
          See how your expenses are distributed across categories.
        </p>
      </div>

      {/* Total expenses */}
      <div className="rounded-lg bg-red-50 p-3 sm:p-4 dark:bg-red-500/10">
        <p className="text-sm font-medium text-red-700 dark:text-red-400">
          Total Expenses
        </p>

        <p className="mt-2 break-words text-xl font-bold text-red-700 sm:text-2xl dark:text-red-400">
          {formatCurrency(totalExpenses)}
        </p>
      </div>

      {hasExpenses ? (
        <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-center lg:gap-6">
          {/* Pie chart */}
          <div className="h-64 min-w-0 w-full sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="amount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius="45%"
                  outerRadius="75%"
                  paddingAngle={3}
                  minAngle={2}
                >
                  {chartData.map((item, index) => (
                    <Cell
                      key={item.category}
                      fill={
                        CHART_COLORS[
                          index % CHART_COLORS.length
                        ]
                      }
                      stroke="none"
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) =>
                    formatCurrency(Number(value))
                  }
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #e2e8f0",
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Category list */}
          <div className="min-w-0 space-y-4">
            {chartData.map((item, index) => {
              const percentage =
                (item.amount / totalExpenses) * 100;

              const color =
                CHART_COLORS[index % CHART_COLORS.length];

              return (
                <div key={item.category} className="min-w-0">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2">
                      <span
                        className="mt-1 h-3 w-3 shrink-0 rounded-full"
                        style={{
                          backgroundColor: color,
                        }}
                      />

                      <span className="break-words text-sm font-medium text-slate-700 dark:text-slate-300">
                        {item.category}
                      </span>
                    </div>

                    <span className="shrink-0 text-right text-sm font-semibold text-slate-800 dark:text-white">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>

                  <p className="mt-1 text-right text-xs text-slate-400 dark:text-slate-500">
                    {percentage.toFixed(1)}%
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex min-h-56 items-center justify-center rounded-lg border border-dashed border-slate-200 p-5 dark:border-slate-700">
          <div className="text-center">
            <p className="font-medium text-slate-600 dark:text-slate-300">
              No expenses yet
            </p>

            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
              Add an expense transaction to see your statistics.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default ExpensesByCategory;