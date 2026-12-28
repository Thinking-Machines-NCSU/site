import type { NextConfig } from "next";

// The officers' tool (github.com/Thinking-Machines-NCSU/operations) is a separate Vercel project served at
// /ops on this domain (Next.js multi-zones). It runs with basePath "/ops", so paths pass through unchanged.
const OPS_ORIGIN = "https://operations-five-steel.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // For Next.js prefetches, Vercel rewrites the path to /ops/page.segments/... before these rules run, and
      // the officers' tool answers that with a 404. Send them to the page itself; the request headers say the rest.
      { source: "/ops\\.segments/(.+)\\.segment\\.rsc", destination: `${OPS_ORIGIN}/ops` },
      { source: "/ops/:path(.+)\\.segments/:segment(.+)\\.segment\\.rsc", destination: `${OPS_ORIGIN}/ops/:path` },
      { source: "/ops", destination: `${OPS_ORIGIN}/ops` },
      { source: "/ops/:path+", destination: `${OPS_ORIGIN}/ops/:path+` },
    ];
  },
};

export default nextConfig;
