import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Notes are MDX files on disk, so there is nothing to revalidate at runtime.
  // Everything below is static output.
  outputFileTracingIncludes: {
    "/notes/[slug]": ["./content/**/*"],
  },

  // /cv served the leadership cut, and the engineering cut lived at
  // /cv/engineer. The engineering cut is the default now, so the old URL is
  // kept alive rather than broken for anyone holding the link.
  async redirects() {
    return [{ source: "/cv/engineer", destination: "/cv", permanent: true }];
  },
};

export default nextConfig;
