import type { NextConfig } from "next";

/**
 * The site is exported as plain static files (`out/`), so it can be hosted anywhere.
 *
 * - `npm run build`        -> site served from the domain root (Vercel, Netlify, custom domain)
 * - `npm run build:pages`  -> site served from https://ahmedbutt53.github.io/personal-portfolio/
 */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoName = "personal-portfolio";
const basePath = isGitHubPages ? `/${repoName}` : "";

const siteUrl = isGitHubPages
  ? `https://ahmedbutt53.github.io/${repoName}`
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
};

export default nextConfig;
