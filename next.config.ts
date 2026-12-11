import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
  typescript:{
    ignoreBuildErrors: true
  },
  eslint:{
      ignoreDuringBuilds:true
  },
  experimental: {
    authInterrupts: true,
  },
};

export default nextConfig;
