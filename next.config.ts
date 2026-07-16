import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "firebasestorage.googleapis.com",
      // Foto profil Google (login dengan Google)
      "lh3.googleusercontent.com",
    ],
  },
};

export default nextConfig;