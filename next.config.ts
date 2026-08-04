import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // pin the workspace root: an unrelated lockfile in a parent directory
  // otherwise makes Next.js/Turbopack misdetect the project root
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
