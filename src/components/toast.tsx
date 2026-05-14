"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export interface Toast {
  id: string;
  type: "success" | "error" | "info";
  message: string;
  duration?: number;
}

const toastStore: Toast[] = [];
let toastListeners: Array<(toasts: Toast[]) => void> = [];

export const useToast = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    toastListeners.push(setToasts);
    return () => {
      toastListeners = toastListeners.filter((listener) => listener !== setToasts);
    };
  }, []);

  const addToast = (type: Toast["type"], message: string, duration = 3000) => {
    const id = Math.random().toString(36).substring(7);
    const newToast: Toast = { id, type, message, duration };

    toastStore.push(newToast);
    toastListeners.forEach((listener) => listener([...toastStore]));

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  };

  const removeToast = (id: string) => {
    const index = toastStore.findIndex((t) => t.id === id);
    if (index > -1) {
      toastStore.splice(index, 1);
      toastListeners.forEach((listener) => listener([...toastStore]));
    }
  };

  return { toasts, addToast, removeToast };
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-0 right-0 z-50 p-4 space-y-2 max-w-md">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg
            backdrop-blur-sm border animation-fadeIn
            ${
              toast.type === "success"
                ? "bg-green-500/20 border-green-500/30 text-green-100"
                : toast.type === "error"
                  ? "bg-red-500/20 border-red-500/30 text-red-100"
                  : "bg-blue-500/20 border-blue-500/30 text-blue-100"
            }
          `}
        >
          <span className="flex-1">{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="hover:opacity-70 transition-opacity"
          >
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}
