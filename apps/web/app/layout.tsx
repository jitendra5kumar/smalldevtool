import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Analytics from "@/components/Analytics";
import ScrollProgressButton from "@/components/ScrollProgressButton";
import { getHeaderNavigationSections, tools } from "@/lib/tools";
import { DEFAULT_OG_IMAGE_PATH, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const defaultTitle = "Free Online PDF, Image, AI & Developer Tools | SmallDevTool";
const defaultDescription = `Use ${tools.length} free online tools for PDF, images, code, text and calculations. No sign-up, clear limits, and most run fully in your browser.`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff"
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${SITE_NAME}`
  },
  description: defaultDescription,
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  manifest: "/manifest.webmanifest",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: absoluteUrl(DEFAULT_OG_IMAGE_PATH), width: 1200, height: 630, alt: `${SITE_NAME} - free online tools` }]
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [absoluteUrl(DEFAULT_OG_IMAGE_PATH)]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // Navigation data is computed on the server and passed down, so the full
  // tools config is not bundled into the client-side Header on every page.
  const navSections = getHeaderNavigationSections().map((section) => ({
    label: section.label,
    href: section.href,
    tools: section.tools.map((tool) => ({ slug: tool.slug, name: tool.name }))
  }));

  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <a
          href="#content"
          className="sr-only z-[60] rounded-lg bg-brand px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header sections={navSections} />
        <div id="content" tabIndex={-1} className="site-width outline-none">
          {children}
        </div>
        <Footer />
        <ScrollProgressButton />
        <Analytics />
      </body>
    </html>
  );
}
