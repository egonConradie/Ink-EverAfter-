/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Placeholder SVGs and future photography are served locally from /public.
    // Modern formats are requested first for optimized delivery (Section 13).
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
