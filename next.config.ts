import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ofgzmeamqbpshvfninej.supabase.co",
        pathname: "/storage/v1/object/public/article-covers/**",
      },
    ],
  },
};

export default nextConfig;