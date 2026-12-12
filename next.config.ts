import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/services/amazon-uk-eu", destination: "/services/amazon-uk", permanent: true }];
  },
};

export default nextConfig;
