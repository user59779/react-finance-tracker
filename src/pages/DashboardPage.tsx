import { useState } from "react";
import { Link } from "react-router";

import MonthlyOverview from "../features/transactions/components/MonthlyOverview";
import ExpensesByCategory from "../features/transactions/components/ExpensesByCategory";
import RecentTransactions from "../features/transactions/components/RecentTransactions";
import StatisticsPeriodFilter from "../features/transactions/components/StatisticsPeriodFilter";

import { useTransactionsStore } from "../stores/transactionsStore";

import type { StatisticsPeriod } from "../types/statistics";

import { formatCurrency } from "../utils/formatCurrency";
import { getStatisticsDateRange } from "../utils/getStatisticsDateRange";

function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getFirstDayOfMonth(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}-01`;
}

function DashboardPage() {
  const transactions = useTransactionsStore(
    (state) => state.transactions,
  );

  // Selected statistics period
  const [period, setPeriod] =
    useState<StatisticsPeriod>("thisMonth");

  // Custom date range
  const [customStartDate, setCustomStartDate] = useState(
    getFirstDayOfMonth,
  );

  const [customEndDate, setCustomEndDate] = useState(
    getTodayDate,
  );

  // Calculate the actual date range
  const { startDate, endDate } = getStatisticsDateRange(
    period,
    customStartDate,
    customEndDate,
  );

  // Filter transactions by selected period
  const filteredTransactions = transactions.filter(
    (transaction) =>
      transaction.date >= startDate &&
      transaction.date <= endDate,
  );

  // Calculate income
  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );

  // Calculate expenses
  const totalExpenses = filteredTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );

  // Calculate balance
  const balance = totalIncome - totalExpenses;

  // Recent transactions are independent of the selected period
  const recentTransactions = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const summaryCards = [
    {
      title: "Total Balance",
      amount: balance,
      description: "Income minus expenses",
      amountColor:
        "text-slate-800 dark:text-white",
    },
    {
      title: "Total Income",
      amount: totalIncome,
      description: "Income for the selected period",
      amountColor:
        "text-green-600 dark:text-green-400",
    },
    {
      title: "Total Expenses",
      amount: totalExpenses,
      description: "Expenses for the selected period",
      amountColor:
        "text-red-600 dark:text-red-400",
    },
  ];

  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      {/* Page header */}
      <header>
        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl dark:text-white">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Welcome to your personal finance dashboard.
        </p>
      </header>

      {/* Statistics period filter */}
      <section className="min-w-0">
        <StatisticsPeriodFilter
          period={period}
          onPeriodChange={setPeriod}
          startDate={customStartDate}
          endDate={customEndDate}
          onStartDateChange={setCustomStartDate}
          onEndDateChange={setCustomEndDate}
        />
      </section>

      {/* Summary cards */}
      <section
        aria-label="Financial summary"
        className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3"
      >
        {summaryCards.map((card) => (
          <article
            key={card.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors sm:p-6 dark:border-slate-700 dark:bg-slate-800"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {card.title}
            </p>

            <p
              className={`mt-3 break-words text-2xl font-bold sm:text-3xl ${card.amountColor}`}
            >
              {formatCurrency(card.amount)}
            </p>

            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
              {card.description}
            </p>
          </article>
        ))}
      </section>

      {/* Income and expenses chart */}
      <section className="min-w-0">
        <MonthlyOverview
          startDate={startDate}
          endDate={endDate}
        />
      </section>

      {/* Expenses by category */}
      <section className="min-w-0">
        <ExpensesByCategory
          startDate={startDate}
          endDate={endDate}
        />
      </section>

      {/* Recent transactions */}
      <section className="min-w-0 space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              Recent Transactions
            </h2>

            <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
              Your latest financial activities.
            </p>
          </div>

          <Link
            to="/transactions"
            className="inline-flex min-h-11 w-fit items-center text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            View All
          </Link>
        </div>

        <div className="min-w-0">
          <RecentTransactions
            transactions={recentTransactions}
          />
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;