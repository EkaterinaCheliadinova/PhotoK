import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static export, written to ./out
  images: { unoptimized: true }, // the Next.js image loader needs a server
};

export default nextConfig;
