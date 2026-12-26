export const SITE_NAME = "ToolsGrove";

// NEXT_PUBLIC_SITE_URL wins (custom domain); on Vercel the production domain is provided.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://tool-grove-two.vercel.app")
).replace(/\/$/, "");
