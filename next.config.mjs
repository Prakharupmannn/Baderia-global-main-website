
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  allowedDevOrigins: ["192.168.2.15"],

  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
