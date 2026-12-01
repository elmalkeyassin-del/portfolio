import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Vercel handles Next.js builds natively — no special output mode needed */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
