"use client";

import { useLayoutEffect, useRef, type KeyboardEvent } from "react";

// Mount only while open. Native modal dialogs make the underlying page inert.
export function useModalDialog(opener: HTMLElement | null) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const { body, documentElement: root } = document;
    const bodyOverflow = body.style.overflow;
    const rootOverflow = root.style.overflow;
    body.style.overflow = root.style.overflow = "hidden";
    element.showModal();
    element.querySelector("button")?.focus({ preventScroll: true });

    return () => {
      element.close();
      body.style.overflow = bodyOverflow;
      root.style.overflow = rootOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [opener]);

  // Keep Tab within the dialog even in browsers that tab to the address bar.
  function trapTab(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, [tabindex='0']");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (document.activeElement === event.currentTarget) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return { dialog, trapTab };
}
