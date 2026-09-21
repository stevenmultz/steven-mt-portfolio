import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Prefer AVIF (smaller) then WebP over the legacy JPEG/PNG pipeline
    formats: ['image/avif', 'image/webp'],
    // Cache optimized images for 24h in Vercel's edge cache
    minimumCacheTTL: 86400,
  },

  // Enable gzip/brotli compression for all responses
  compress: true,

  // Remove the X-Powered-By: Next.js header (minor security hardening)
  poweredByHeader: false,

  experimental: {
    // Tree-shake large packages so only actually-used modules are bundled.
    // gsap and @react-three/* export many sub-modules; this cuts JS bundle size.
    optimizePackageImports: ['gsap', '@gsap/react', 'three', '@react-three/fiber', '@react-three/drei'],
  },
};

export default nextConfig;
