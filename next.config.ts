import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.18", "localhost"],

  turbopack: {
    root: process.cwd(),
  },

  images: {
    qualities: [70, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/lbs3zryh/image/upload/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/iqflnx83/image/upload/**",
      },
    ],
  },

  reactStrictMode: false,
};

export default nextConfig;