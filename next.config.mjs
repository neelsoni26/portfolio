import { withContentlayer } from "next-contentlayer";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // This allows images from any domain (useful for templates)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

// This wrapper is CRITICAL. It tells Next.js to build your content.
export default withContentlayer(nextConfig);