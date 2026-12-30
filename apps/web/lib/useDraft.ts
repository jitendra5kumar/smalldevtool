"use client";

import { useEffect, useState } from "react";

/** State that survives a reload. It is kept in this browser only. */
export function useDraft<T extends object>(key: string, start: () => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key) || "null");
      if (saved && typeof saved === "object") return { ...start(), ...saved };
    } catch {
      // Storage is blocked or the draft is damaged.
    }
    return start();
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Storage is blocked or full. The form still works.
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [key, value]);

  return [value, setValue, () => setValue(start())] as const;
}
