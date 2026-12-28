import { createContext, use } from "react";

export interface ToastMessage {
  title: string;
  description?: string;
  tone?: "info" | "success" | "danger";
}

export const ToastContext = createContext<
  ((message: ToastMessage) => void) | null
>(null);

/** Returns a function that shows a toast. Needs a ToastProvider above it. */
export function useToast() {
  const toast = use(ToastContext);
  if (!toast) throw new Error("useToast needs a ToastProvider above it.");
  return toast;
}
