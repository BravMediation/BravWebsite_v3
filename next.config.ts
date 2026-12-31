import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Schedule a Session now lives on Pricing. Temporary, so the page can return with real booking.
  redirects: async () => [{ source: "/session", destination: "/pricing", permanent: false }],
};

export default nextConfig;
