import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 同源代理避免 HTTPS 页面直接请求 HTTP 的 8080 端口。
  async rewrites() {
    return [
      {
        source: "/artalk/:path*",
        destination: "http://127.0.0.1:8080/artalk/:path*",
      },
    ];
  },
};

export default nextConfig;
