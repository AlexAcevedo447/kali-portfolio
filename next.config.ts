import type { NextConfig } from "next";

const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactCompiler: true,
  typedRoutes: true,
} satisfies NextConfig;

export default nextConfig;
