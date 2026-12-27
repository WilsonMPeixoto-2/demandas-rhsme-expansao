import { useRef } from 'react';

/**
 * Controlled dialogs are opened by buttons outside Radix.Root rather than
 * Dialog.Trigger. Remember the actual opener via Radix's focus lifecycle.
 */
export function useDialogFocusReturn(returnFocusTo?: HTMLElement | null) {
  const opener = useRef<HTMLElement | null>(null);

  return {
    onOpenAutoFocus(event: Event) {
      const content = event.target;
      if (!(content instanceof HTMLElement)) return;
      const active = content.ownerDocument.activeElement;
      if (active instanceof HTMLElement && active !== content.ownerDocument.body &&
          !content.contains(active)) {
        opener.current = active;
      }
    },
    onCloseAutoFocus(event: Event) {
      const content = event.target;
      const document = content instanceof HTMLElement ? content.ownerDocument : undefined;
      const key = returnFocusTo?.dataset.dialogReturnKey;
      const restored = key && document ? document.querySelector<HTMLElement>(
        `[data-dialog-return-key="${CSS.escape(key)}"]`) : null;
      const target = [returnFocusTo, restored, opener.current, document?.querySelector<HTMLElement>('[data-dialog-focus-fallback]')]
        .find((element) => element?.isConnected && element.getClientRects().length > 0 &&
          !element.matches(':disabled') && !element.closest('[aria-hidden="true"], [inert]'));
      opener.current = null;
      if (target) {
        event.preventDefault();
        target.focus({ preventScroll: true });
      }
    },
  };
}
