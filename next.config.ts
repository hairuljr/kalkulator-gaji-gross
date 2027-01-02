import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build mandiri (.next/standalone) untuk image Docker di VPS.
  output: "standalone",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
