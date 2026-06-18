import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import ScrollProgressButton from "@/components/ScrollProgressButton";
import "./globals.css";

const dynamicSchemaScript = `
(function () {

  const SITE = {
    name: "SmallDevTool",
    url: "https://smalldevtool.com/",
    logo: "https://smalldevtool.com/",
    author: "Rahman",
    language: "en-US"
  };

  const pageUrl = window.location.href.split('#')[0];
  const pageTitle = document.title || SITE.name;

  const description =
    document.querySelector('meta[name="description"]')?.content ||
    pageTitle;

  const image =
    document.querySelector('meta[property="og:image"]')?.content ||
    SITE.logo;

  const published =
    document.querySelector('meta[property="article:published_time"]')?.content ||
    document.querySelector('time[datetime]')?.getAttribute('datetime') ||
    new Date().toISOString();

  const modified =
    document.querySelector('meta[property="article:modified_time"]')?.content ||
    published;

  const isHome =
    pageUrl.replace(/\\/$/, '') === SITE.url.replace(/\\/$/, '');

  const schema = [];

  schema.push({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE.name,
    "url": SITE.url,
    "logo": {
      "@type": "ImageObject",
      "url": SITE.logo
    }
  });

  if (isHome) {

    schema.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": SITE.name,
      "url": SITE.url,
      "description": description,
      "inLanguage": SITE.language,
      "publisher": {
        "@type": "Organization",
        "name": SITE.name
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": SITE.url + "/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    });

  } else {

    schema.push({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": pageTitle,
      "description": description,
      "image": [image],
      "url": pageUrl,
      "datePublished": published,
      "dateModified": modified,
      "inLanguage": SITE.language,
      "author": {
        "@type": "Person",
        "name": SITE.author
      },
      "publisher": {
        "@type": "Organization",
        "name": SITE.name,
        "logo": {
          "@type": "ImageObject",
          "url": SITE.logo
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": pageUrl
      }
    });

  }

  const existing = document.getElementById('dynamic-schema');
  if (existing) existing.remove();

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = 'dynamic-schema';
  script.textContent = JSON.stringify(schema);

  document.head.appendChild(script);

})();
`;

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
      <head>
        <script dangerouslySetInnerHTML={{ __html: dynamicSchemaScript }} />
      </head>
      <body className="antialiased">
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
