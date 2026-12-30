import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const baseCsp = [
  "default-src 'self'",
  isDev ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'" : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

const splineCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://unpkg.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://app.spline.design",
  "font-src 'self' data:",
  "connect-src 'self' https://unpkg.com",
  "frame-ancestors 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

const commonHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(!isDev
    ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
    : []),
];

const immutableCacheHeader = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const mediaCacheHeader = [
  { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          ...commonHeaders,
          { key: "Content-Security-Policy", value: baseCsp },
        ],
      },
      {
        source: "/spline/:path*",
        headers: [
          ...commonHeaders,
          { key: "Content-Security-Policy", value: splineCsp },
        ],
      },
      {
        source: "/homesequence/:path*",
        headers: immutableCacheHeader,
      },
      {
        source: "/dronesequence/:path*",
        headers: immutableCacheHeader,
      },
      {
        source: "/satellitesequencev2/:path*",
        headers: immutableCacheHeader,
      },
      {
        source: "/img/:path*",
        headers: mediaCacheHeader,
      },
      {
        source: "/brochure/:path*",
        headers: mediaCacheHeader,
      },
    ];
  },
};

export default nextConfig;
