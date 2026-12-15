import { useThemeStore } from "../../stores/themeStore";

export default function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="theme-select"
        className="text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        Тема:
      </label>

      <select
        id="theme-select"
        value={theme}
        onChange={(event) =>
          setTheme(event.target.value as "light" | "dark" | "system")
        }
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="light">Світла</option>
        <option value="dark">Темна</option>
        <option value="system">Системна</option>
      </select>
    </div>
  );
}