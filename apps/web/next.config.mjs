/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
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
  async redirects() {
    return [
      // Routes that do not have an index page.
      { source: "/tools", destination: "/categories", permanent: true },
      { source: "/category", destination: "/categories", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true }
    ];
  }
};

export default nextConfig;
