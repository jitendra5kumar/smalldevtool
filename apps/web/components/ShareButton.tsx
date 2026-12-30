"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";

/** Opens the share menu of the device. Without one, the link is copied. */
export default function ShareButton({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ url, title });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // The visitor closed the menu, or the browser blocked the clipboard.
    }
  }

  return (
    <button type="button" className="btn-secondary" onClick={() => void share()}>
      <Share2 className="h-4 w-4" aria-hidden="true" />
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
