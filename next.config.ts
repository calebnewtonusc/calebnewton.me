import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 828, 1080, 1200, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256],
    qualities: [75, 90, 92, 95],
  },

  // Visit counts (private repo calebnewtonusc/visit-log). The script is a copy kept in
  // public/visits/t.js; only the saves are passed on, through this site's own address.
  async rewrites() {
    return [
      {
        source: "/visits/e",
        destination: "https://visit-log.up.railway.app/e",
      },
    ];
  },

  // Aggressive caching for static assets - icons and images load once then serve from cache
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
