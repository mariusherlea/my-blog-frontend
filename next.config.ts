
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/blog",
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
