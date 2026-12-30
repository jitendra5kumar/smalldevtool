const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Content-Security-Policy", value: "base-uri 'self'; form-action 'self'; frame-ancestors 'none'" }
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  trailingSlash: false,
  images: {
    // One format and a long cache keep the number of image conversions low.
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1200, 1920],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" }
    ]
  },
  poweredByHeader: false,
  compress: true,
  experimental: {
    // Import only the icons that are used instead of the whole icon library.
    optimizePackageImports: ["lucide-react"]
  },
  webpack(config) {
    // pdf.js asks for this Node module only outside a browser, where we never use it.
    config.resolve.alias.canvas = false;
    return config;
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Removed: neither could return real data without a paid data source.
      { source: "/tools/backlink-checker", destination: "/category/text-tools", permanent: true },
      { source: "/tools/keyword-rank-checker", destination: "/category/text-tools", permanent: true },
      // Routes that do not have an index page.
      { source: "/tools", destination: "/categories", permanent: true },
      { source: "/category", destination: "/categories", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true },
      // Old post addresses that Google still shows.
      { source: "/blog/best-free-pdf-tools-online-complete-guide", destination: "/blog/best-free-pdf-tools-online", permanent: true },
      { source: "/blog/color-theory-in-web-design-complete-guide", destination: "/blog/color-theory-web-design", permanent: true },
      { source: "/blog/document-converter-guide-convert-any-file-format", destination: "/blog/document-converter-guide-all-formats", permanent: true },
      { source: "/blog/qr-code-generator-uses-benefits-best-practices", destination: "/blog/qr-code-generator-uses-benefits", permanent: true }
    ];
  }
};

export default nextConfig;
