import type { StatisticsPeriod } from "../../../types/statistics";

interface StatisticsPeriodFilterProps {
  period: StatisticsPeriod;
  onPeriodChange: (period: StatisticsPeriod) => void;

  startDate: string;
  endDate: string;

  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
}

const PERIOD_OPTIONS: {
  value: StatisticsPeriod;
  label: string;
}[] = [
  {
    value: "today",
    label: "Today",
  },
  {
    value: "thisWeek",
    label: "This Week",
  },
  {
    value: "thisMonth",
    label: "This Month",
  },
  {
    value: "thisYear",
    label: "This Year",
  },
  {
    value: "custom",
    label: "Custom Range",
  },
];

function StatisticsPeriodFilter({
  period,
  onPeriodChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: StatisticsPeriodFilterProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Statistics Period
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Select the period for your financial statistics.
        </p>
      </div>

      {/* Period buttons */}
      <div className="mt-5 flex flex-wrap gap-2">
        {PERIOD_OPTIONS.map((option) => {
          const isActive = period === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onPeriodChange(option.value)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Custom date range */}
      {period === "custom" && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="statistics-start-date"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Start Date
            </label>

            <input
              id="statistics-start-date"
              type="date"
              value={startDate}
              max={endDate}
              onChange={(event) =>
                onStartDateChange(event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="statistics-end-date"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              End Date
            </label>

            <input
              id="statistics-end-date"
              type="date"
              value={endDate}
              min={startDate}
              onChange={(event) =>
                onEndDateChange(event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default StatisticsPeriodFilter;