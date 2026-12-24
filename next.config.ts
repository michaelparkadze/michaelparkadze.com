import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Notes are MDX files on disk, so there is nothing to revalidate at runtime.
  // Everything below is static output.
  outputFileTracingIncludes: {
    "/notes/[slug]": ["./content/**/*"],
  },

  // Two URLs that have been published and should not break: the engineering CV
  // cut moved from /cv/engineer to the bare /cv, and the first note was renamed
  // after its subject so that it reads as a topic in the notes list.
  async redirects() {
    return [
      { source: "/cv/engineer", destination: "/cv", permanent: true },
      {
        source: "/notes/nobody-asked-the-engineer",
        destination: "/notes/deadlines",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
