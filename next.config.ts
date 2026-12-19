import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    // /work moved to /projects in the 2027 redesign. Keep every old URL working.
    return [
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/work/:slug", destination: "/projects/:slug", permanent: true },
      { source: "/research", destination: "/lab", permanent: false },
    ];
  },
};

export default nextConfig;
