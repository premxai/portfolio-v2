"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable; the text stays selectable */
        }
      }}
      className="font-mono text-[11px] text-muted link-quiet"
    >
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
