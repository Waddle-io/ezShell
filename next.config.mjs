import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    // Les liens de la doc sont écrits en /docs/<langue>/... : /docs mène à la langue par défaut.
    return [{ source: "/docs", destination: "/docs/fr", permanent: false }];
  },
};

export default withMDX(nextConfig);
