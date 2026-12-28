import type { NextConfig } from "next";

// The officers' tool (github.com/Thinking-Machines-NCSU/operations) is a separate Vercel project served at
// /ops on this domain (Next.js multi-zones). It runs with basePath "/ops", so paths pass through unchanged.
const OPS_ORIGIN = "https://operations-five-steel.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/ops", destination: `${OPS_ORIGIN}/ops` },
      { source: "/ops/:path+", destination: `${OPS_ORIGIN}/ops/:path+` },
    ];
  },
};

export default nextConfig;
