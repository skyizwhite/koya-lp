"use client";

import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";

export function CopyButton({ text, labels }: { text: string; labels: Record<State, string> }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 shrink-0 cursor-pointer px-3 font-sans text-sm text-night-muted transition-colors hover:text-white"
    >
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
