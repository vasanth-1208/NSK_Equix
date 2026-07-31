import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ds055uzetaobb.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
