import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  images: {
    localPatterns: [
      {
        pathname: '/images/**',
        search: '',
      },
    ],
    remotePatterns: [new URL( "https://chaardham.s3.ap-south-1.amazonaws.com/**")],
  },
};

export default nextConfig;
