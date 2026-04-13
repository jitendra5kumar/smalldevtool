import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import ScrollProgressButton from "@/components/ScrollProgressButton";
import "./globals.css";

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const displayFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://smalldevtool.com"),
  title: {
    default: "SmallDevTool - Professional Online Tools Platform",
    template: "%s | SmallDevTool"
  },
  description: "Premium online tools platform for PDF, image, AI, converters, text, and developer workflows.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SmallDevTool",
    description: "Modern SaaS-grade tools platform with premium UX for high-volume usage.",
    type: "website"
  },
  keywords: ["PDF tools", "image tools", "AI tools", "developer tools", "online converters"],
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        <ScrollToTop />
        <ScrollProgressButton />
        <div className="site-shell relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-mesh-light opacity-55" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_83%_0%,rgba(15,118,110,0.09),transparent_42%)]" />
          <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-10">
            <Header />
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
