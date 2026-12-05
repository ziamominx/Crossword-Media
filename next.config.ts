import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
  },
  async redirects() {
    return [
      {
        source: "/services/media-advertising",
        destination: "/services/connecting-audiences",
        permanent: true,
      },
      {
        source: "/digital-social-media",
        destination: "/services/digital-social-media",
        permanent: true,
      },
      {
        source: "/brands-influencers-podcasts",
        destination: "/services/brands-influencers",
        permanent: true,
      },
      {
        source: "/services/digital-performance",
        destination: "/services/digital-social-media",
        permanent: true,
      },
      {
        source: "/services/pr-content-brand-influence",
        destination: "/services/brands-influencers",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
