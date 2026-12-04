
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  allowedDevOrigins: ["192.168.2.9"],

  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
