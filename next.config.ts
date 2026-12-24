import type { NextConfig } from "next";
import { oldFrameHostRedirects } from "./old-frame-host-redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return oldFrameHostRedirects;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
