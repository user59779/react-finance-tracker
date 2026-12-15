import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";

import { router } from "./app/router";
import ThemeManager from "./components/layout/ThemeManager";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeManager />
    <RouterProvider router={router} />
  </StrictMode>,
);