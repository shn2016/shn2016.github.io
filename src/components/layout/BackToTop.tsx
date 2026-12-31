"use client";

import { ArrowUp } from "lucide-react";

function backToTop() {
  const { pathname, search, hash } = window.location;
  if (hash) {
    window.history.replaceState(window.history.state, "", pathname + search);
  }
  document.querySelector<HTMLElement>(".wordmark")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

export function BackToTop() {
  return (
    <button className="text-link" type="button" onClick={backToTop}>
      Back to top <ArrowUp size={16} aria-hidden />
    </button>
  );
}
