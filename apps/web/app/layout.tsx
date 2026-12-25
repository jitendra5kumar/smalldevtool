import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import ScrollProgressButton from "@/components/ScrollProgressButton";
import { getCategories, getHeaderNavigationSections } from "@/lib/tools";
import { DEFAULT_OG_IMAGE_PATH, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const defaultTitle = "SmallDevTool - Free Online PDF, Image, AI & Developer Tools";
const defaultDescription =
  "Use 70+ free online tools for PDF, images, AI writing, text, SEO and developer tasks. No sign-up, clear limits, and many run fully in your browser.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F766E"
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
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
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
    category: section.category,
    tools: section.tools.map((tool) => ({ slug: tool.slug, name: tool.name, description: tool.description }))
  }));
  const navCategories = getCategories().map((category) => ({
    slug: category.slug,
    title: category.title,
    description: category.description
  }));

  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <ScrollToTop />
        <ScrollProgressButton />
        <div className="site-shell relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-mesh-light opacity-55" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_83%_0%,rgba(15,118,110,0.09),transparent_42%)]" />
          <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-10">
            <Header sections={navSections} categories={navCategories} />
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
