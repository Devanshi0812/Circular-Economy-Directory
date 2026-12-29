import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Circular-Economy-Directory",
  assetPrefix: "/Circular-Economy-Directory/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;