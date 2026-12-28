import { CircleCheck, Info, OctagonAlert, X } from "lucide-react";
import { Toast as Radix } from "radix-ui";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import { IconButton } from "../IconButton/IconButton";
import { cx } from "../cx";
import { ToastContext, type ToastMessage } from "./ToastContext";
import styles from "./Toast.module.css";

export interface ToastProviderProps {
  children: ReactNode;
  /** Milliseconds a toast stays. It waits while it has the pointer or focus. */
  duration?: number;
}

const tones = {
  info: { icon: Info, label: "Information" },
  success: { icon: CircleCheck, label: "Success" },
  danger: { icon: OctagonAlert, label: "Error" },
};

/**
 * When to use: once around the app. Then call `useToast()` for a short
 * confirmation that is fine to miss, such as "Progress exported". It goes away
 * by itself, so anything that must be read or acted on belongs in a Banner. F8
 * moves focus to the toasts.
 */
export function ToastProvider({
  children,
  duration = 6000,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<(ToastMessage & { id: number })[]>([]);
  const nextId = useRef(0);

  const show = useCallback((message: ToastMessage) => {
    const id = nextId.current++;
    setToasts((list) => [...list, { ...message, id }]);
  }, []);

  return (
    <ToastContext value={show}>
      <Radix.Provider duration={duration} swipeDirection="right">
        {children}
        {toasts.map(({ id, title, description, tone = "info" }) => (
          <Radix.Root
            key={id}
            type="background"
            onOpenChange={(open) => {
              if (!open) setToasts((list) => list.filter((t) => t.id !== id));
            }}
            className={cx(styles.root, styles[tone])}
          >
            <Icon
              icon={tones[tone].icon}
              size={24}
              label={tones[tone].label}
              className={styles.icon}
            />
            <div className={styles.body}>
              <Radix.Title className={styles.title}>{title}</Radix.Title>
              {description && (
                <Radix.Description>{description}</Radix.Description>
              )}
            </div>
            <Radix.Close asChild>
              <IconButton
                label="Dismiss message"
                icon={X}
                className={styles.dismiss}
              />
            </Radix.Close>
          </Radix.Root>
        ))}
        <Radix.Viewport className={styles.viewport} />
      </Radix.Provider>
    </ToastContext>
  );
}
