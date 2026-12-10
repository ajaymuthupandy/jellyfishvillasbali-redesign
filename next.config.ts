import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve resized WebP and keep each optimized image cached for a month,
    // so Vercel transforms every source image as rarely as possible.
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
