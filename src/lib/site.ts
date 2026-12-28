export const SITE_NAME = "ToolsGrove";

// NEXT_PUBLIC_SITE_URL wins (custom domain); on Vercel the production domain is provided.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://tool-grove-two.vercel.app")
).replace(/\/$/, "");

export const SOCIAL_LINKS = [
  { id: "github", label: "GitHub", href: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com" },
  { id: "twitter", label: "Twitter / X", href: process.env.NEXT_PUBLIC_TWITTER_URL || "https://x.com" },
  { id: "discord", label: "Discord", href: process.env.NEXT_PUBLIC_DISCORD_URL || "https://discord.com" },
  { id: "linkedin", label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com" },
  { id: "youtube", label: "YouTube", href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com" },
] as const;
