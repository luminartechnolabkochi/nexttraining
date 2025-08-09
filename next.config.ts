import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Enable static HTML export
  trailingSlash: true, // Optional: adds / to all paths for static hosting
  images: {
    unoptimized: true, // Required if using Next Image with static export
  },
};

export default nextConfig;
