import { createBrowserRouter } from "react-router";

import AppLayout from "../components/layout/AppLayout";

import DashboardPage from "../pages/DashboardPage";
import TransactionsPage from "../pages/TransactionsPage";
import CategoriesPage from "../pages/CategoriesPage";
import BudgetsPage from "../pages/BudgetsPage";
import GoalsPage from "../pages/GoalsPage";
import SettingsPage from "../pages/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: DashboardPage,
      },
      {
        path: "transactions",
        Component: TransactionsPage,
      },
      {
        path: "categories",
        Component: CategoriesPage,
      },
      {
        path: "budgets",
        Component: BudgetsPage,
      },
      {
        path: "goals",
        Component: GoalsPage,
      },
      {
        path: "settings",
        Component: SettingsPage,
      },
    ],
  },
]);