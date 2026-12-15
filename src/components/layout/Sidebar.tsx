import { NavLink } from "react-router";

interface SidebarProps {
  isMobileOpen: boolean;
  onClose: () => void;
}

const navigation = [
  {
    name: "Dashboard",
    path: "/",
  },
  {
    name: "Transactions",
    path: "/transactions",
  },
  {
    name: "Categories",
    path: "/categories",
  },
  {
    name: "Budgets",
    path: "/budgets",
  },
  {
    name: "Goals",
    path: "/goals",
  },
  {
    name: "Settings",
    path: "/settings",
  },
];

function Sidebar({ isMobileOpen, onClose }: SidebarProps) {
  const navigationContent = (
    <>
      <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-700">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          My Finance
        </h2>

        <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
          Personal Finance Tracker
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-4 dark:border-slate-700">
        <p className="text-xs text-slate-400 dark:text-slate-500">
          My Finance Tracker
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex dark:border-slate-700 dark:bg-slate-900">
        {navigationContent}
      </aside>

      {/* Mobile sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="absolute inset-0 h-full w-full bg-black/50"
          />

          {/* Sidebar panel */}
          <aside
            id="mobile-navigation"
            className="relative flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-end border-b border-slate-200 p-3 dark:border-slate-700">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {navigationContent}
          </aside>
        </div>
      )}
    </>
  );
}

export default Sidebar;