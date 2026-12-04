import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

interface UseModalBehaviorOptions {
  isOpen: boolean;
  onClose: () => void;
  dialogRef: RefObject<HTMLElement | null>;
  initialFocusRef: RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useModalBehavior({
  isOpen,
  onClose,
  dialogRef,
  initialFocusRef,
}: UseModalBehaviorOptions) {
  const [isClosing, setIsClosing] = useState(false);
  const isClosingRef = useRef(false);
  const skipRestoreFocusRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  onCloseRef.current = onClose;

  const clearPendingClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const requestClose = useCallback(() => {
    if (isClosingRef.current) return;
    skipRestoreFocusRef.current = false;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onCloseRef.current();
      return;
    }

    isClosingRef.current = true;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      isClosingRef.current = false;
      setIsClosing(false);
      onCloseRef.current();
    }, 145);
  }, []);

  const closeImmediatelyAnd = useCallback(
    (afterClose: () => void) => {
      clearPendingClose();
      isClosingRef.current = false;
      setIsClosing(false);
      skipRestoreFocusRef.current = true;
      onCloseRef.current();
      afterClose();
    },
    [clearPendingClose]
  );

  useEffect(() => {
    return () => {
      clearPendingClose();
    };
  }, [clearPendingClose]);

  useEffect(() => {
    clearPendingClose();
    isClosingRef.current = false;
    setIsClosing(false);

    if (!isOpen) return;

    skipRestoreFocusRef.current = false;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      initialFocusRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        requestClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (!skipRestoreFocusRef.current) {
        previousFocusRef.current?.focus({ preventScroll: true });
      }
    };
  }, [isOpen, clearPendingClose, dialogRef, initialFocusRef, requestClose]);

  return {
    isClosing,
    requestClose,
    closeImmediatelyAnd,
  };
}
