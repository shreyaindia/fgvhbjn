import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb', // MUST HAVE THIS FOR VIDEO/AUDIO
    },
  },
};

export default nextConfig;