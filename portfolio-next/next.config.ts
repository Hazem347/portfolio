import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Use empty turbopack config to silence the "webpack config with turbopack" error
  turbopack: {},
};

export default nextConfig;
