import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Icon } from "./Icons";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  size?: "md" | "lg";
};

/**
 * Accessible, scroll-locking dialog with backdrop blur, Escape-to-close and a
 * simple focus trap. Children unmount when closed, so dialog state resets.
 */
export function Modal({ open, onClose, label, children, size = "lg" }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={() => closeRef.current()}
        className="absolute inset-0 h-full w-full animate-fade-in cursor-default bg-ink/60 backdrop-blur-[6px]"
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "thin-scroll relative z-10 max-h-[93dvh] w-full animate-modal-in overflow-y-auto rounded-t-[28px] bg-paper shadow-[0_60px_120px_-40px_rgba(0,0,0,0.6)] outline-none sm:max-h-[88dvh] sm:rounded-[28px]",
          size === "lg" ? "sm:max-w-3xl" : "sm:max-w-xl"
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Round close button used inside dialogs. */
export function ModalClose({
  onClose,
  className,
  tone = "light",
}: {
  onClose: () => void;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close dialog"
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-ink",
        tone === "dark"
          ? "border-paper/25 bg-ink/40 text-paper backdrop-blur-sm"
          : "border-ink/12 bg-cream text-ink hover:border-lime",
        className
      )}
    >
      <Icon name="close" className="h-4 w-4" />
    </button>
  );
}
