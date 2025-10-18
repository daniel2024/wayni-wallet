import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  source: '/api/randomuser/:path*',
  destination: 'https://randomuser.me/api/:path*'
};

export default nextConfig;
