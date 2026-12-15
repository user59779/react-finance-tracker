import { useSettingsStore } from "../stores/settingsStore";
import type { Currency } from "../stores/settingsStore";
import { formatCurrency } from "../utils/formatCurrency";

const currencyOptions: {
  value: Currency;
  label: string;
  description: string;
}[] = [
  {
    value: "UAH",
    label: "Українська гривня (UAH)",
    description: "₴",
  },
  {
    value: "USD",
    label: "Долар США (USD)",
    description: "$",
  },
  {
    value: "EUR",
    label: "Євро (EUR)",
    description: "€",
  },
];

export default function SettingsPage() {
  const currency = useSettingsStore((state) => state.currency);
  const setCurrency = useSettingsStore((state) => state.setCurrency);
  const resetSettings = useSettingsStore((state) => state.resetSettings);

  function handleReset() {
    const confirmed = window.confirm(
      "Відновити налаштування за замовчуванням?",
    );

    if (confirmed) {
      resetSettings();
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Налаштування
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Налаштуй вигляд і параметри свого фінансового трекера.
        </p>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Валюта
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Вибери валюту, яка використовуватиметься для відображення
            фінансових сум у застосунку.
          </p>
        </div>

        <div className="space-y-3">
          {currencyOptions.map((option) => (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition ${
                currency === option.value
                  ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/30"
                  : "border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="currency"
                  value={option.value}
                  checked={currency === option.value}
                  onChange={() => setCurrency(option.value)}
                  className="h-4 w-4 accent-blue-600"
                />

                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {option.label}
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Символ: {option.description}
                  </p>
                </div>
              </div>

              {currency === option.value && (
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  Вибрано
                </span>
              )}
            </label>
          ))}
        </div>

        <div className="mt-6 rounded-lg bg-gray-50 p-4 dark:bg-gray-700/50">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Приклад відображення суми:
          </p>

          <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(12345.67)}
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Загальні налаштування
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Відновлення початкових налаштувань застосунку.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              Скинути налаштування
            </p>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Повернути валюту до гривні.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            Скинути налаштування
          </button>
        </div>
      </section>
    </div>
  );
}