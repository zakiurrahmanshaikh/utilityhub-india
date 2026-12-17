import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: false,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/tools/margin-calculator",
        destination: "/tools/profit-margin-calculator",
        permanent: true,
      },
      {
        source: "/tools/amazon-fee-calculator",
        destination: "/tools/amazon-india-fee-calculator",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
```[cite: 78]

Ise `next.config.ts` mein paste karke commit kar dein; iske baad Vercel automatically naya build deploy kar dega.
