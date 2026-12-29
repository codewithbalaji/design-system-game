import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useRef, type ReactNode } from "react";
import { IconButton } from "../IconButton/IconButton";
import { cx } from "../cx";
import styles from "./Modal.module.css";

export interface ModalProps {
  open: boolean;
  /** Called with `false` on Escape, the close button and a press outside. */
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Read out together with the title when the modal opens. */
  description?: string | undefined;
  children?: ReactNode;
  /** The buttons. Put the main action last. */
  footer?: ReactNode;
  className?: string | undefined;
}

/**
 * When to use: a decision or short task that has to be finished or closed
 * before going on, such as confirming a reset. For a message, use Banner or
 * Toast. Focus stays inside, and returns to where it was after closing.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  className,
}: ModalProps) {
  const opener = useRef<Element | null>(null);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay}>
          <Dialog.Content
            className={cx(styles.root, className)}
            {...(!description && { "aria-describedby": undefined })}
            // Radix returns focus only to its own trigger, and there is none.
            onOpenAutoFocus={() => {
              opener.current = document.activeElement;
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              if (opener.current instanceof HTMLElement) opener.current.focus();
            }}
          >
            <div className={styles.header}>
              <Dialog.Title className={styles.title}>{title}</Dialog.Title>
              <Dialog.Close asChild>
                <IconButton label="Close" icon={X} className={styles.close} />
              </Dialog.Close>
            </div>
            {description && (
              <Dialog.Description>{description}</Dialog.Description>
            )}
            {children}
            {footer && <div className={styles.footer}>{footer}</div>}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
