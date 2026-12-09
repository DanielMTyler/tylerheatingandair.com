import type { NextConfig } from "next";

// Plain static export: `next build` writes the whole site as HTML/CSS/JS
// files to `out/`. Cloudflare Pages serves them directly (404.html included),
// so no Worker or Pages Function runs on any visit.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
