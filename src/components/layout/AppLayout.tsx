import { useState } from "react";
import { Outlet } from "react-router";

import Header from "./Header";
import Sidebar from "./Sidebar";

function AppLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function handleOpenMenu() {
    setIsMobileMenuOpen(true);
  }

  function handleCloseMenu() {
    setIsMobileMenuOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar
        isMobileOpen={isMobileMenuOpen}
        onClose={handleCloseMenu}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={handleOpenMenu} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;