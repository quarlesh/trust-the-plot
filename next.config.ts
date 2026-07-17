import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL("https://i.gr-assets.com/images/**")],
  },
};

export default nextConfig;
