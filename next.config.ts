import type { NextConfig } from 'next';
import withPWAInit from 'next-pwa';

const withPWA = withPWAInit({
  dest: 'public',
  register: false,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
  sw: 'sw.js',
  // Don't make every visitor download the songs and full-size photos up front;
  // they load when needed.
  publicExcludes: ['!noprecache/**/*', '!music/**/*', '!images/**/*'],
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Makes CDN_URL readable in the browser too (a plain env variable is server-only).
  env: {
    CDN_URL: process.env.CDN_URL ?? '',
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // 75 is Next's default; 95 is used for the portrait photo.
    qualities: [75, 95],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'd2frnqcpu20t1j.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'my-portfolio-static-content.ofc-avneesh.workers.dev',
      },
      {
        protocol: 'https',
        hostname: 'm.media-amazon.com',
        pathname: '/images/**',
      },
    ],
  },
  turbopack: {},
};

export default withPWA(nextConfig);