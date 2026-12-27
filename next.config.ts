import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : "standalone",
  trailingSlash: true,
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["lucide-react"],
  },
  ...(isStaticExport
    ? {}
    : {
        async redirects() {
          return [
            {
              source: "/:path*",
              has: [{ type: "host", value: "www.muiruri.top" }],
              destination: "https://muiruri.top/:path*",
              permanent: true,
            },
          ];
        },
        async headers() {
          return [
            {
              source: "/_next/static/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
            {
              source: "/images/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value:
                    "public, max-age=2592000, stale-while-revalidate=86400",
                },
              ],
            },
            {
              source: "/docs/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=86400, stale-while-revalidate=604800",
                },
              ],
            },
            {
              source: "/llms.txt",
              headers: [
                {
                  key: "Content-Type",
                  value: "text/markdown; charset=utf-8",
                },
                {
                  key: "Cache-Control",
                  value: "public, max-age=3600",
                },
                {
                  key: "Link",
                  value: '</.well-known/ard.json>; rel="ard"',
                },
              ],
            },
            {
              source: "/.well-known/:path*",
              headers: [
                {
                  key: "Content-Type",
                  value: "application/json; charset=utf-8",
                },
                {
                  key: "Cache-Control",
                  value: "public, max-age=3600",
                },
              ],
            },
            {
              source: "/(admin|api|healthz)(.*)",
              headers: [
                {
                  key: "X-Robots-Tag",
                  value: "noindex, nofollow",
                },
              ],
            },
            {
              source: "/(.*)",
              headers: [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
                {
                  key: "Cross-Origin-Opener-Policy",
                  value: "same-origin",
                },
                {
                  key: "Cross-Origin-Resource-Policy",
                  value: "same-origin",
                },
                { key: "X-DNS-Prefetch-Control", value: "on" },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
