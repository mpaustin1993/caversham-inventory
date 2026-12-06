import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The repo root has its own package-lock.json (Neon CLI), so tell
  // Turbopack this folder is the project root.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
