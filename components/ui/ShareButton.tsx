"use client";

import { useState } from "react";

/**
 * Share this page: the phone's own share sheet where there is one (WhatsApp, Instagram,
 * whatever the visitor has), otherwise copy the link.
 */
export function ShareButton({ title, text }: { title: string; text?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function share() {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (e) {
        // Closing the sheet isn't an error worth showing.
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button
      type="button"
      onClick={share}
      className="border border-white/20 px-4 py-3 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors hover:border-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <span aria-live="polite">{state === "copied" ? "Link copied ✓" : state === "failed" ? "Couldn't copy" : "Share ⤴"}</span>
    </button>
  );
}
