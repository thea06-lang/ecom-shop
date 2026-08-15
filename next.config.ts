import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All images are locally generated SVG mockups shipped in /public — safe to allow.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
