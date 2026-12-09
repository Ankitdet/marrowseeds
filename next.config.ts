import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emits a fully static site to ./out — upload its contents to GoDaddy's public_html.
  output: "export",
  // /about -> /about/index.html, which Apache serves without any rewrite rules.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
