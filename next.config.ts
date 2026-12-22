import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is the 3D open world: a static build in public/world, served at /.
  // The earlier board game (src/app) is preserved on the board-game branch.
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/world/index.html' }], afterFiles: [], fallback: [] };
  },
  async redirects() {
    return [
      { source: '/world', destination: '/', permanent: false },
    ];
  },
};

export default nextConfig;
