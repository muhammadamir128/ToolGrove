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
};

export default nextConfig;

