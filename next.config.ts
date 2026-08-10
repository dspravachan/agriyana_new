import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ─── Static Export for Hostinger ─────────────────────────────────────────
  // Generates a fully static HTML/CSS/JS build that can be uploaded to any
  // standard web host (Hostinger, cPanel, shared hosting) without a Node.js
  // server. All pages are pre-rendered at build time.
  output: "export",

  // ─── Trailing Slash ───────────────────────────────────────────────────────
  // Ensures /about/ works the same as /about on static hosts (creates
  // /about/index.html instead of /about.html, preventing 404s on refresh).
  trailingSlash: true,

  // ─── Image Optimization ───────────────────────────────────────────────────
  // next/image optimization requires a Node.js server. For static export,
  // we disable the optimizer so images are served as-is. The <Image>
  // component still handles lazy loading, srcSet, and sizes correctly.
  images: {
    unoptimized: true,
    qualities: [75, 85, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  turbopack: {
    root: __dirname,
  },
  reactStrictMode: true,
};

export default nextConfig;
