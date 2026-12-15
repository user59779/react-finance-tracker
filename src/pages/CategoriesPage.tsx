import { useState } from "react";

import CategoryModal from "../features/categories/components/CategoryModal";

import ConfirmDialog from "../components/ui/ConfirmDialog";

import { useCategoriesStore } from "../stores/categoriesStore";
import { useTransactionsStore } from "../stores/transactionsStore";
import { useNotificationsStore } from "../stores/notificationsStore";

import type { Category } from "../types/category";

function CategoriesPage() {
  const categories = useCategoriesStore(
    (state) => state.categories,
  );

  const addCategory = useCategoriesStore(
    (state) => state.addCategory,
  );

  const updateCategory = useCategoriesStore(
    (state) => state.updateCategory,
  );

  const deleteCategory = useCategoriesStore(
    (state) => state.deleteCategory,
  );

  const transactions = useTransactionsStore(
    (state) => state.transactions,
  );

  const addToast = useNotificationsStore(
    (state) => state.addToast,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingCategory, setEditingCategory] =
    useState<Category | null>(null);

  const [deletingCategory, setDeletingCategory] =
    useState<Category | null>(null);

  const [error, setError] = useState("");

  const incomeCategories = categories.filter(
    (category) => category.type === "income",
  );

  const expenseCategories = categories.filter(
    (category) => category.type === "expense",
  );

  // Add category
  function handleAddCategory(
    newCategory: Omit<Category, "id">,
  ) {
    const categoryExists = categories.some(
      (category) =>
        category.name.trim().toLowerCase() ===
          newCategory.name.trim().toLowerCase() &&
        category.type === newCategory.type,
    );

    if (categoryExists) {
      setError("A category with this name already exists.");
      return;
    }

    addCategory({
      ...newCategory,
      name: newCategory.name.trim(),
    });

    setError("");
    setIsModalOpen(false);

    addToast("success", "Category successfully added.");
  }

  // Edit category
  function handleEditCategory(
    updatedCategory: Omit<Category, "id">,
  ) {
    if (!editingCategory) {
      return;
    }

    const categoryExists = categories.some(
      (category) =>
        category.id !== editingCategory.id &&
        category.name.trim().toLowerCase() ===
          updatedCategory.name.trim().toLowerCase() &&
        category.type === updatedCategory.type,
    );

    if (categoryExists) {
      setError("A category with this name already exists.");
      return;
    }

    updateCategory(editingCategory.id, {
      ...updatedCategory,
      name: updatedCategory.name.trim(),
    });

    setEditingCategory(null);
    setError("");

    addToast("success", "Category successfully updated.");
  }

  // Request category deletion
  function handleDeleteCategory(category: Category) {
    const isUsed = transactions.some(
      (transaction) => transaction.categoryId === category.id,
    );

    if (isUsed) {
      setError(
        `Cannot delete "${category.name}" because it is used by existing transactions.`,
      );

      addToast(
        "error",
        "This category is used by existing transactions.",
      );

      return;
    }

    setError("");
    setDeletingCategory(category);
  }

  // Confirm category deletion
  function confirmDeleteCategory() {
    if (!deletingCategory) {
      return;
    }

    deleteCategory(deletingCategory.id);

    setDeletingCategory(null);
    setError("");

    addToast("success", "Category successfully deleted.");
  }

  // Open add modal
  function openAddModal() {
    setEditingCategory(null);
    setError("");
    setIsModalOpen(true);
  }

  // Open edit modal
  function openEditModal(category: Category) {
    setError("");
    setEditingCategory(category);
  }

  // Close modals
  function closeModal() {
    setIsModalOpen(false);
    setEditingCategory(null);
    setError("");
  }

  // Render category list
  function renderCategoryList(categoryList: Category[]) {
    if (categoryList.length === 0) {
      return (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center dark:border-gray-600 dark:bg-gray-800">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-2xl dark:bg-gray-700">
            📂
          </div>

          <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">
            No categories yet
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
            Add a category to organize your financial activities.
          </p>
        </div>
      );
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categoryList.map((category) => {
          const transactionCount = transactions.filter(
            (transaction) =>
              transaction.categoryId === category.id,
          ).length;

          return (
            <div
              key={category.id}
              className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="min-w-0">
                <h3 className="truncate font-semibold text-slate-800 dark:text-white">
                  {category.name}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  {transactionCount}{" "}
                  {transactionCount === 1
                    ? "transaction"
                    : "transactions"}
                </p>
              </div>

              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => openEditModal(category)}
                  className="rounded-lg px-3 py-2 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:hover:bg-blue-950"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteCategory(category)}
                  className="rounded-lg px-3 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-950"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Categories
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
            Manage your income and expense categories.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          + Add Category
        </button>
      </div>

      {/* Error message */}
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
            className="shrink-0 text-lg leading-none text-red-500 hover:text-red-700"
          >
            ×
          </button>
        </div>
      )}

      {/* Income categories */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              Income Categories
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Categories used to organize your income.
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700 dark:bg-green-950 dark:text-green-300">
            {incomeCategories.length}
          </span>
        </div>

        {renderCategoryList(incomeCategories)}
      </section>

      {/* Expense categories */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              Expense Categories
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Categories used to organize your expenses.
            </p>
          </div>

          <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700 dark:bg-red-950 dark:text-red-300">
            {expenseCategories.length}
          </span>
        </div>

        {renderCategoryList(expenseCategories)}
      </section>

      {/* Add category modal */}
      {isModalOpen && (
        <CategoryModal
          onClose={closeModal}
          onSubmit={handleAddCategory}
        />
      )}

      {/* Edit category modal */}
      {editingCategory && (
        <CategoryModal
          initialCategory={editingCategory}
          onClose={closeModal}
          onSubmit={handleEditCategory}
        />
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={deletingCategory !== null}
        title="Delete category?"
        message={
          deletingCategory
            ? `Are you sure you want to delete "${deletingCategory.name}"? This action cannot be undone.`
            : ""
        }
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={confirmDeleteCategory}
        onCancel={() => setDeletingCategory(null)}
      />
    </div>
  );
}

export default CategoriesPage;