"use client";

// CONCEPT: A second, independent Context
// Real apps usually have several contexts (cart, auth, toasts, theme...)
// instead of one giant one. This one shows brief confirmation messages —
// the visible proof that "Add to cart" actually did something, which is
// easy to miss with just a button label change.

import { createContext, useContext, useState, ReactNode, useCallback } from "react";

type Toast = { id: number; message: string };

type ToastContextType = {
  showToast: (message: string) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string) => {
    const id = nextId++;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="font-mono pointer-events-auto flex items-center gap-3 border-2 border-chili bg-bg-raised px-5 py-3 text-sm text-paper shadow-[4px_4px_0_0_#ff4520] animate-[toast-in_0.2s_ease-out]"
          >
            <span className="text-chili">●</span>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
