import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The 3D open world is a static build in public/world. The board game stays at /.
  async redirects() {
    return [{ source: '/world', destination: '/world/index.html', permanent: false }];
  },
};

export default nextConfig;
