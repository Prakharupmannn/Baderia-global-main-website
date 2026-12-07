
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  allowedDevOrigins: ["192.168.2.9"],

  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
