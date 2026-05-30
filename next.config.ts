
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  distDir: 'out',
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // تعطيل محرك Turbopack لتخفيف استهلاك الذاكرة على الموبايل
  devIndicators: {
    appIsrStatus: false,
  }
};

export default nextConfig;
