/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000 },
  experimental: {
    optimizePackageImports: ["lucide-react", "react-icons/si", "react-icons/fa6", "react-icons/tb", "framer-motion"],
  },
  compress: true,
  poweredByHeader: false,
};
export default nextConfig;
