import { useEffect } from "react";

import type { Toast as ToastData } from "../../stores/notificationsStore";

interface ToastProps {
  toast: ToastData;
  onClose: (id: string) => void;
}

const toastStyles = {
  success: {
    container:
      "border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200",
    icon: "✓",
    label: "Успішно",
  },
  error: {
    container:
      "border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200",
    icon: "!",
    label: "Помилка",
  },
  info: {
    container:
      "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200",
    icon: "i",
    label: "Інформація",
  },
};

export default function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onClose(toast.id);
    }, 4000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toast.id, onClose]);

  const styles = toastStyles[toast.type];

  return (
    <div
      role={toast.type === "error" ? "alert" : "status"}
      className={`flex w-full items-start gap-3 rounded-xl border p-4 shadow-lg ${styles.container}`}
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current font-bold">
        {styles.icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-semibold">{styles.label}</p>
        <p className="mt-1 break-words text-sm">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={() => onClose(toast.id)}
        aria-label="Закрити сповіщення"
        className="rounded p-1 text-current opacity-70 transition hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}