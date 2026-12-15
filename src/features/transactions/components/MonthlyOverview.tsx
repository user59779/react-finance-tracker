import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useTransactionsStore } from "../../../stores/transactionsStore";

import { formatCurrency } from "../../../utils/formatCurrency";

interface MonthlyOverviewProps {
  startDate: string;
  endDate: string;
}

interface ChartDataItem {
  key: string;
  label: string;
  income: number;
  expenses: number;
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function MonthlyOverview({
  startDate,
  endDate,
}: MonthlyOverviewProps) {
  const transactions = useTransactionsStore(
    (state) => state.transactions,
  );

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  const isValidRange =
    !Number.isNaN(start.getTime()) &&
    !Number.isNaN(end.getTime()) &&
    startDate <= endDate;

  const differenceInDays = isValidRange
    ? Math.round(
        (end.getTime() - start.getTime()) /
          (1000 * 60 * 60 * 24),
      ) + 1
    : 0;

  // Use daily grouping for short periods
  const useDailyGrouping = differenceInDays <= 31;

  // Create chart buckets
  const chartData: ChartDataItem[] = [];

  if (isValidRange) {
    if (useDailyGrouping) {
      const currentDate = new Date(start);

      while (currentDate <= end) {
        const key = formatDate(currentDate);

        chartData.push({
          key,
          label: currentDate.toLocaleDateString("uk-UA", {
            day: "2-digit",
            month: "short",
          }),
          income: 0,
          expenses: 0,
        });

        currentDate.setDate(currentDate.getDate() + 1);
      }
    } else {
      const currentDate = new Date(
        start.getFullYear(),
        start.getMonth(),
        1,
      );

      while (currentDate <= end) {
        const year = currentDate.getFullYear();
        const month = String(
          currentDate.getMonth() + 1,
        ).padStart(2, "0");

        const key = `${year}-${month}`;

        chartData.push({
          key,
          label: currentDate.toLocaleDateString("uk-UA", {
            month: "short",
            year: "numeric",
          }),
          income: 0,
          expenses: 0,
        });

        currentDate.setMonth(currentDate.getMonth() + 1);
      }
    }
  }

  // Calculate income and expenses for each bucket
  const filteredTransactions = transactions.filter(
    (transaction) =>
      transaction.date >= startDate &&
      transaction.date <= endDate,
  );

  for (const transaction of filteredTransactions) {
    const key = useDailyGrouping
      ? transaction.date
      : transaction.date.slice(0, 7);

    const bucket = chartData.find(
      (item) => item.key === key,
    );

    if (!bucket) {
      continue;
    }

    if (transaction.type === "income") {
      bucket.income += transaction.amount;
    } else {
      bucket.expenses += transaction.amount;
    }
  }

  // Calculate totals
  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );

  const totalExpenses = filteredTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );

  const balance = totalIncome - totalExpenses;

  const summaryCards = [
    {
      title: "Income",
      amount: totalIncome,
      styles:
        "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
    },
    {
      title: "Expenses",
      amount: totalExpenses,
      styles:
        "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
    },
    {
      title: "Balance",
      amount: balance,
      styles:
        "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    },
  ];

  return (
    <section className="min-w-0 space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:space-y-6 sm:p-6 dark:border-slate-700 dark:bg-slate-800">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
          Income & Expenses Overview
        </h2>

        <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
          Financial activity for the selected period.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {summaryCards.map((card) => (
          <div
            key={card.title}
            className={`min-w-0 rounded-lg p-3 sm:p-4 ${card.styles}`}
          >
            <p className="text-sm font-medium">
              {card.title}
            </p>

            <p className="mt-2 break-words text-lg font-bold sm:text-xl">
              {formatCurrency(card.amount)}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      {isValidRange && filteredTransactions.length > 0 ? (
        <div className="h-64 min-w-0 w-full sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 10,
                right: 4,
                left: -20,
                bottom: 5,
              }}
              barGap={4}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#94a3b8"
                opacity={0.25}
              />

              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                interval="preserveStartEnd"
                minTickGap={12}
              />

              <YAxis
                tickFormatter={(value: number) =>
                  value.toLocaleString("uk-UA")
                }
                tick={{ fontSize: 10, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                width={55}
              />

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

              <Legend
                wrapperStyle={{
                  fontSize: 12,
                  paddingTop: 12,
                }}
              />

              <Bar
                dataKey="income"
                name="Income"
                fill="#16a34a"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />

              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex min-h-56 items-center justify-center rounded-lg border border-dashed border-slate-200 p-5 dark:border-slate-700">
          <div className="text-center">
            <p className="font-medium text-slate-600 dark:text-slate-300">
              No transactions yet
            </p>

            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
              Add transactions to see your financial statistics.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default MonthlyOverview;