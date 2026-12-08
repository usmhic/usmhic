import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

const isGithubPages = process.env.GITHUB_PAGES_BASE_PATH === "true";
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const basePath = isGithubPages ? `/${repo}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Static export
  output: "export",

  // Required for static export
  images: {
    unoptimized: true,
  },

  // Produces folder/index.html
  trailingSlash: true,

  // Automatically configure GitHub Pages
  basePath,
  assetPrefix: isGithubPages ? `/${repo}/` : undefined,

  // Lets plain <img> tags (gallery photos) resolve under the base path
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  // Better build reliability
  poweredByHeader: false,
  compress: true,

  experimental: {
    optimizePackageImports: [
      "fumadocs-ui",
      "lucide-react",
    ],
  },
};

export default withMDX(nextConfig);
