import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/": ["./app/markup.html"] },
};

export default nextConfig;
