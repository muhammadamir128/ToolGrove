import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Old query-string links keep working.
  async redirects() {
    const fromQuery = (key: string, prefix: string) => ({
      source: "/",
      has: [{ type: "query" as const, key, value: "(?<id>[a-z0-9-]+)" }],
      destination: `${prefix}/:id`,
      permanent: true,
    });
    return [fromQuery("tool", "/tools"), fromQuery("category", "/category")];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

