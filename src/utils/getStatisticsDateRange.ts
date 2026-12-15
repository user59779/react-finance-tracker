import type { StatisticsPeriod } from "../types/statistics";

export interface DateRange {
  startDate: string;
  endDate: string;
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getStatisticsDateRange(
  period: StatisticsPeriod,
  customStartDate: string,
  customEndDate: string,
): DateRange {
  const today = new Date();

  const endDate = formatDate(today);

  switch (period) {
    case "today": {
      return {
        startDate: endDate,
        endDate,
      };
    }

    case "thisWeek": {
      const start = new Date(today);

      const dayOfWeek = start.getDay();
      const daysSinceMonday = (dayOfWeek + 6) % 7;

      start.setDate(start.getDate() - daysSinceMonday);

      return {
        startDate: formatDate(start),
        endDate,
      };
    }

    case "thisMonth": {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);

      return {
        startDate: formatDate(start),
        endDate,
      };
    }

    case "thisYear": {
      const start = new Date(today.getFullYear(), 0, 1);

      return {
        startDate: formatDate(start),
        endDate,
      };
    }

    case "custom": {
      return {
        startDate: customStartDate,
        endDate: customEndDate,
      };
    }

    default: {
      return {
        startDate: endDate,
        endDate,
      };
    }
  }
}
