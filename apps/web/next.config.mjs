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
      // One canonical host: send www to the apex domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.smalldevtool.com" }],
        destination: "https://smalldevtool.com/:path*",
        permanent: true
      },
      // Routes that do not have an index page.
      { source: "/tools", destination: "/categories", permanent: true },
      { source: "/category", destination: "/categories", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true }
    ];
  }
};

export default nextConfig;
