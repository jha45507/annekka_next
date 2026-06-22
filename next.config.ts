import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    inlineCss: true,
    cssChunking: 'strict', // or 'strict' for more aggressive chunking
    optimizePackageImports: [
      'react-icons',
      'swiper',
      'react-datepicker',
      'react-date-range',
      'yet-another-react-lightbox',
    ],
  },
  /* config options here */
  images: {
     formats: ['image/webp'],
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    qualities: [50, 75, 85, 100], // needed if you ever pass quality !== 75
    minimumCacheTTL: 60 * 60 * 24 * 30, // optional: cache 30 days instead of the new 4h default
    localPatterns: [
      {
        pathname: '/images/**',
        search: '',
      },
      {
        pathname: '/logo/**',
        search: '',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'chaardham.s3.ap-south-1.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'chaardham-testing.s3.ap-south-1.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
      },
    ],
  },
  productionBrowserSourceMaps: false,
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
