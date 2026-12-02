import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Shopify-hosted product photos
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
  },
};
module.exports = {
  allowedDevOrigins: ['192.168.0.112'],
}

export default nextConfig;
