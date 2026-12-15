import { useState } from "react";

import TransactionsTable from "../features/transactions/components/TransactionsTable";
import TransactionModal from "../features/transactions/components/TransactionModal";

import Pagination from "../components/ui/Pagination";
import ConfirmDialog from "../components/ui/ConfirmDialog";

import { useTransactionsStore } from "../stores/transactionsStore";
import { useCategoriesStore } from "../stores/categoriesStore";
import { useNotificationsStore } from "../stores/notificationsStore";

import type {
  Transaction,
  TransactionType,
} from "../types/transaction";

import type {
  TransactionSortField,
  SortDirection,
} from "../types/sorting";

function TransactionsPage() {
  const transactions = useTransactionsStore(
    (state) => state.transactions,
  );

  const addTransaction = useTransactionsStore(
    (state) => state.addTransaction,
  );

  const updateTransaction = useTransactionsStore(
    (state) => state.updateTransaction,
  );

  const deleteTransaction = useTransactionsStore(
    (state) => state.deleteTransaction,
  );

  const categories = useCategoriesStore(
    (state) => state.categories,
  );

  const addToast = useNotificationsStore(
    (state) => state.addToast,
  );

  // Filters
  const [filter, setFilter] = useState<TransactionType | "all">("all");
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");

  // Sorting
  const [sortField, setSortField] =
    useState<TransactionSortField>("date");

  const [sortDirection, setSortDirection] =
    useState<SortDirection>("desc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const [deletingTransactionId, setDeletingTransactionId] =
    useState<string | null>(null);

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    if (filter !== "all" && transaction.type !== filter) {
      return false;
    }

    const normalizedSearch = search.trim().toLowerCase();

    if (normalizedSearch) {
      const category = categories.find(
        (item) => item.id === transaction.categoryId,
      );

      const matchesTitle = transaction.title
        .toLowerCase()
        .includes(normalizedSearch);

      const matchesCategory = category?.name
        .toLowerCase()
        .includes(normalizedSearch);

      if (!matchesTitle && !matchesCategory) {
        return false;
      }
    }

    if (categoryId && transaction.categoryId !== categoryId) {
      return false;
    }

    if (dateFrom && transaction.date < dateFrom) {
      return false;
    }

    if (dateTo && transaction.date > dateTo) {
      return false;
    }

    if (
      minAmount !== "" &&
      transaction.amount < Number(minAmount)
    ) {
      return false;
    }

    if (
      maxAmount !== "" &&
      transaction.amount > Number(maxAmount)
    ) {
      return false;
    }

    return true;
  });

  // Sort transactions
  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => {
      let comparison = 0;

      switch (sortField) {
        case "date":
          comparison = a.date.localeCompare(b.date);
          break;

        case "amount":
          comparison = a.amount - b.amount;
          break;

        case "title":
          comparison = a.title.localeCompare(b.title, "uk-UA");
          break;

        case "category": {
          const categoryA = categories.find(
            (category) => category.id === a.categoryId,
          );

          const categoryB = categories.find(
            (category) => category.id === b.categoryId,
          );

          comparison = (categoryA?.name ?? "").localeCompare(
            categoryB?.name ?? "",
            "uk-UA",
          );

          break;
        }
      }

      return sortDirection === "asc"
        ? comparison
        : -comparison;
    },
  );

  // Pagination calculations
  const totalPages = Math.max(
    1,
    Math.ceil(sortedTransactions.length / pageSize),
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const paginatedTransactions = sortedTransactions.slice(
    startIndex,
    endIndex,
  );

  // Add transaction
  function handleAddTransaction(
    newTransaction: Omit<Transaction, "id">,
  ) {
    addTransaction(newTransaction);

    setCurrentPage(1);
    setIsModalOpen(false);

    addToast("success", "Транзакцію успішно додано!");
  }

  // Edit transaction
  function handleEditTransaction(
    updatedTransaction: Omit<Transaction, "id">,
  ) {
    if (!editingTransaction) {
      return;
    }

    updateTransaction(editingTransaction.id, updatedTransaction);

    setEditingTransaction(null);

    addToast("success", "Транзакцію успішно оновлено!");
  }

  // Confirm transaction deletion
  function handleConfirmDelete() {
    if (!deletingTransactionId) {
      return;
    }

    deleteTransaction(deletingTransactionId);

    setDeletingTransactionId(null);

    addToast("success", "Транзакцію успішно видалено!");
  }

  // Open edit modal
  function openEditModal(transaction: Transaction) {
    setEditingTransaction(transaction);
  }

  // Close modals
  function closeModal() {
    setIsModalOpen(false);
    setEditingTransaction(null);
  }

  // Reset filters
  function resetFilters() {
    setFilter("all");
    setSearch("");
    setCategoryId("");
    setDateFrom("");
    setDateTo("");
    setMinAmount("");
    setMaxAmount("");

    setCurrentPage(1);
  }

  // Change page size
  function handlePageSizeChange(newPageSize: number) {
    setPageSize(newPageSize);
    setCurrentPage(1);
  }

  const hasActiveFilters =
    filter !== "all" ||
    search !== "" ||
    categoryId !== "" ||
    dateFrom !== "" ||
    dateTo !== "" ||
    minAmount !== "" ||
    maxAmount !== "";

  const hasTransactions = transactions.length > 0;
  const hasFilteredTransactions = sortedTransactions.length > 0;

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Transactions
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Manage all your income and expenses.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          + Add Transaction
        </button>
      </div>

      {/* Filters */}
      <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold text-slate-800 dark:text-white">
              All Transactions
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Search and filter your financial activities.
            </p>
          </div>

          {/* Transaction type filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setCurrentPage(1);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              All
            </button>

            <button
              type="button"
              onClick={() => {
                setFilter("income");
                setCurrentPage(1);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === "income"
                  ? "bg-green-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              Income
            </button>

            <button
              type="button"
              onClick={() => {
                setFilter("expense");
                setCurrentPage(1);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === "expense"
                  ? "bg-red-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              Expenses
            </button>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5 dark:border-gray-700">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {/* Search */}
            <div className="md:col-span-2 xl:col-span-3">
              <label
                htmlFor="transaction-search"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
              >
                Search
              </label>

              <input
                id="transaction-search"
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by transaction title or category..."
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:ring-blue-900"
              />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="transaction-category-filter"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
              >
                Category
              </label>

              <select
                id="transaction-category-filter"
                value={categoryId}
                onChange={(event) => {
                  setCategoryId(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value="">All categories</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name} (
                    {category.type === "income" ? "Income" : "Expense"})
                  </option>
                ))}
              </select>
            </div>

            {/* Date from */}
            <div>
              <label
                htmlFor="date-from"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
              >
                Date From
              </label>

              <input
                id="date-from"
                type="date"
                value={dateFrom}
                max={dateTo || undefined}
                onChange={(event) => {
                  setDateFrom(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Date to */}
            <div>
              <label
                htmlFor="date-to"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
              >
                Date To
              </label>

              <input
                id="date-to"
                type="date"
                value={dateTo}
                min={dateFrom || undefined}
                onChange={(event) => {
                  setDateTo(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Minimum amount */}
            <div>
              <label
                htmlFor="min-amount"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
              >
                Minimum Amount
              </label>

              <input
                id="min-amount"
                type="number"
                value={minAmount}
                onChange={(event) => {
                  setMinAmount(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Maximum amount */}
            <div>
              <label
                htmlFor="max-amount"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
              >
                Maximum Amount
              </label>

              <input
                id="max-amount"
                type="number"
                value={maxAmount}
                onChange={(event) => {
                  setMaxAmount(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="No limit"
                min="0"
                step="0.01"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          {/* Filter results and reset */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-gray-700">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Matching transactions:{" "}
              <span className="font-semibold text-slate-800 dark:text-white">
                {filteredTransactions.length}
              </span>
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Sorting */}
      <section className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div>
          <h2 className="font-semibold text-slate-800 dark:text-white">
            Sorting
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Choose how transactions should be ordered.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div>
            <label
              htmlFor="sort-field"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
            >
              Sort By
            </label>

            <select
              id="sort-field"
              value={sortField}
              onChange={(event) =>
                setSortField(
                  event.target.value as TransactionSortField,
                )
              }
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="title">Title</option>
              <option value="category">Category</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="sort-direction"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300"
            >
              Direction
            </label>

            <select
              id="sort-direction"
              value={sortDirection}
              onChange={(event) =>
                setSortDirection(
                  event.target.value as SortDirection,
                )
              }
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>
      </section>

      {/* Transactions list */}
      {!hasTransactions ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-gray-600 dark:bg-gray-800">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl dark:bg-blue-950">
            💳
          </div>

          <h2 className="mt-4 text-lg font-semibold text-slate-800 dark:text-white">
            Ще немає транзакцій
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Додай перший дохід або витрату, щоб почати вести облік фінансів.
          </p>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Додати першу транзакцію
          </button>
        </div>
      ) : !hasFilteredTransactions ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-gray-600 dark:bg-gray-800">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-2xl dark:bg-amber-950">
            🔎
          </div>

          <h2 className="mt-4 text-lg font-semibold text-slate-800 dark:text-white">
            Транзакцій не знайдено
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Спробуй змінити пошуковий запит або параметри фільтрації.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            Скинути фільтри
          </button>
        </div>
      ) : (
        <>
          <TransactionsTable
            transactions={paginatedTransactions}
            onEdit={openEditModal}
            onDelete={setDeletingTransactionId}
          />

          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={sortedTransactions.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={handlePageSizeChange}
          />
        </>
      )}

      {/* Add transaction modal */}
      {isModalOpen && (
        <TransactionModal
          onClose={closeModal}
          onSubmit={handleAddTransaction}
        />
      )}

      {/* Edit transaction modal */}
      {editingTransaction && (
        <TransactionModal
          initialTransaction={editingTransaction}
          onClose={closeModal}
          onSubmit={handleEditTransaction}
        />
      )}

      {/* Delete confirmation dialog */}
      <ConfirmDialog
        isOpen={deletingTransactionId !== null}
        title="Видалити транзакцію?"
        message="Цю дію неможливо скасувати. Транзакцію буде остаточно видалено."
        confirmText="Видалити"
        cancelText="Скасувати"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTransactionId(null)}
      />
    </div>
  );
}

export default TransactionsPage;