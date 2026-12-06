import type { NextConfig } from "next";

const api = process.env.API_URL ?? "http://localhost:8085";

const nextConfig: NextConfig = {
  // The browser only ever talks to this site; these paths are passed on to the Spring Boot API.
  async rewrites() {
    return [
      { source: "/api/orders", destination: `${api}/api/orders` },
      { source: "/api/orders/track", destination: `${api}/api/orders/track` },
      { source: "/api/newsletter", destination: `${api}/api/newsletter` },
      { source: "/api/products/:slug", destination: `${api}/api/products/:slug` },
      { source: "/art/:file", destination: `${api}/art/:file` },
      { source: "/uploads/:file", destination: `${api}/uploads/:file` },
    ];
  },
};

export default nextConfig;
