import Toast from "./Toast";

import { useNotificationsStore } from "../../stores/notificationsStore";

export default function ToastContainer() {
  const toasts = useNotificationsStore((state) => state.toasts);
  const removeToast = useNotificationsStore(
    (state) => state.removeToast,
  );

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast toast={toast} onClose={removeToast} />
        </div>
      ))}
    </div>
  );
}