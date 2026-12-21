import type { Metadata } from "next";
import type { ReactNode } from "react";

// Admin screens must never appear in search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true }
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
