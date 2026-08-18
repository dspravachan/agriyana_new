import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

// ─── Auto-Copy Archana Farm Assets ─────────────────────────────────────────
try {
  const sourceDir = "C:\\Users\\User\\OneDrive\\Desktop\\AGRIYANA WEB\\Agriyana_images\\archana_farm";
  const targetDir = path.join(process.cwd(), "public", "farms", "archana-farm");

  if (fs.existsSync(sourceDir)) {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const mapping = [
      { src: "WhatsApp Image 2026-08-12 at 5.43.11 PM.jpeg", dest: "cover.jpg" },
      { src: "as.jpeg", dest: "img1.jpg" },
      { src: "WhatsApp Image 2026-08-04 at 7.00.54 PM.jpeg", dest: "img2.jpg" },
      { src: "WhatsApp Image 2026-08-12 at 5.43..jpeg", dest: "img3.jpg" },
    ];

    for (const item of mapping) {
      const srcPath = path.join(sourceDir, item.src);
      const destPath = path.join(targetDir, item.dest);
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
} catch (e) {
  console.error("Error auto-copying Archana Farm images:", e);
}

// ─── Auto-Copy Team Members Assets ────────────────────────────────────────
try {
  const membersSourceDir = "C:\\Users\\User\\OneDrive\\Desktop\\AGRIYANA WEB\\Agriyana_images\\members";
  const membersTargetDir = path.join(process.cwd(), "public", "members");

  if (fs.existsSync(membersSourceDir)) {
    if (!fs.existsSync(membersTargetDir)) {
      fs.mkdirSync(membersTargetDir, { recursive: true });
    }

    const memberMapping = [
      { subFolder: "Managing Director", src: "naveen-r-s.jpg", dest: "naveen-r-s.jpg" },
      { subFolder: "ceo", src: "harsha-d-n.jpeg", dest: "harsha-d-n.jpeg" },
      { subFolder: "cto", src: "pooja-m-s.jpeg", dest: "pooja-m-s.jpeg" },
      { subFolder: "operation_manager", src: "archana-c-s.jpeg", dest: "archana-c-s.jpeg" },
    ];

    for (const item of memberMapping) {
      const srcPath = path.join(membersSourceDir, item.subFolder, item.src);
      const destPath = path.join(membersTargetDir, item.dest);
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
} catch (e) {
  console.error("Error auto-copying Team Members images:", e);
}

// ─── Auto-Copy Event Poster Assets ────────────────────────────────────────
try {
  const posterSourceKn = "C:\\Users\\User\\OneDrive\\Desktop\\WhatsApp Image 2026-08-15 at 4.35.01 PM.jpeg";
  let posterSourceEn = "C:\\Users\\User\\.gemini\\antigravity\\brain\\c60b45e1-7c01-434d-8004-fe1b6253b565\\nati_habba_poster_english_1786989021038.png";
  const eventsTargetDir = path.join(process.cwd(), "public", "events");

  if (!fs.existsSync(eventsTargetDir)) {
    fs.mkdirSync(eventsTargetDir, { recursive: true });
  }

  if (!fs.existsSync(posterSourceEn)) {
    const brainDir = "C:\\Users\\User\\.gemini\\antigravity\\brain";
    if (fs.existsSync(brainDir)) {
      const dirs = fs.readdirSync(brainDir);
      for (const d of dirs) {
        const p = path.join(brainDir, d);
        if (fs.statSync(p).isDirectory()) {
          const files = fs.readdirSync(p);
          const found = files.find((f: string) => f.startsWith("nati_habba_poster_english") && f.endsWith(".png"));
          if (found) {
            posterSourceEn = path.join(p, found);
            break;
          }
        }
      }
    }
  }

  if (fs.existsSync(posterSourceKn)) {
    fs.copyFileSync(posterSourceKn, path.join(eventsTargetDir, "nati-habba-poster.jpeg"));
  }
  if (fs.existsSync(posterSourceEn)) {
    fs.copyFileSync(posterSourceEn, path.join(eventsTargetDir, "nati-habba-poster-en.png"));
  }
} catch (e) {
  console.error("Error auto-copying Event poster images:", e);
}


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
    qualities: [75, 85, 90, 95],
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

