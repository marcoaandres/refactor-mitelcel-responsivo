import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns:[
      {
        protocol: 'https',
        hostname: 'www.telcel.com',
      }
    ],
  }
};

export default nextConfig;
