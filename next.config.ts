import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Notes are MDX files on disk, so there is nothing to revalidate at runtime.
  // Everything below is static output.
  outputFileTracingIncludes: {
    "/notes/[slug]": ["./content/**/*"],
  },
};

export default nextConfig;
