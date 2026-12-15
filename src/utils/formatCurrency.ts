import { useSettingsStore } from "../stores/settingsStore";

export function formatCurrency(amount: number): string {
  const currency = useSettingsStore.getState().currency;

  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
