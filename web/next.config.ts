import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.wbbasket.ru",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.skinny-love.ru" }],
        destination: "https://skinny-love.ru/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
