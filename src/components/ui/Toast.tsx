"use client";

import { useState, useCallback, useContext, useEffect, createContext } from "react";
import { X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastData {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  description?: string;
  duration?: number;
}

type ToastContextType = {
  toasts: ToastData[];
  toast: (data: Omit<ToastData, "id">) => void;
  dismiss: (id: string) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

function ToastContainer({ toasts, dismiss }: { toasts: ToastData[]; dismiss: (id: string) => void }) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-full max-w-sm"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
      ))}
    </div>
  );
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastData;
  onDismiss: (id: string) => void;
}) {
  const [visible, setVisible] = useState(true);

  const colors = {
    success: "border-l-emerald-500 bg-surface",
    error: "border-l-red-500 bg-surface",
    warning: "border-l-amber-500 bg-surface",
    info: "border-l-blue-400 bg-surface",
  };

  const icons = {
    success: <Check className="h-4 w-4 text-emerald-400" />,
    error: <X className="h-4 w-4 text-red-400" />,
    warning: <span className="text-amber-400 text-lg leading-none">!</span>,
    info: <span className="text-blue-400 text-lg leading-none">i</span>,
  };

  const handleExit = useCallback(() => {
    setVisible(false);
    setTimeout(() => onDismiss(toast.id), 200);
  }, [toast.id, onDismiss]);

  useEffect(() => {
    const timer = setTimeout(handleExit, toast.duration || 4000);
    return () => clearTimeout(timer);
  }, [toast.duration, handleExit]);

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-lg border-l-2 shadow-lg shadow-black/30 transition-all",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
        colors[toast.type]
      )}
    >
      <div className="flex-shrink-0 mt-0.5">{icons[toast.type]}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{toast.title}</p>
        {toast.description && (
          <p className="text-xs text-gray-400 mt-0.5">{toast.description}</p>
        )}
      </div>
      <button
        onClick={handleExit}
        className="flex-shrink-0 text-gray-500 hover:text-foreground transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const toast = useCallback((data: Omit<ToastData, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...data, id }]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      <ToastContainer toasts={toasts} dismiss={dismiss} />
    </ToastContext.Provider>
  );
};

const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
};

export { ToastProvider, useToast };
