import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // If your repo is NOT named "username.github.io", uncomment and set this:
  // basePath: "/your-repo-name",
};

export default nextConfig;
