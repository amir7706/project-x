import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

// 1. Define your base Next.js config
const nextConfig: NextConfig = {
  // @ts-ignore
  allowedDevOrigins: ['192.168.1.45', 'localhost:3000', '0.0.0.0:3000'],
  experimental: {},

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/api/media/file/**',
      },
      {
        protocol: 'http',
        hostname: '192.168.1.45', 
        port: '3000',
        pathname: '/api/media/file/**',
      },
    ],
  },
  
  webpack: (webpackConfig: any) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  
  turbopack: {
    root: path.resolve(dirname),
  },
}

// 2. Wrap it with Payload AFTER defining the experimental keys
const finalConfig = withPayload(nextConfig, { devBundleServerPackages: false });

// 3. Force the key back onto the final object just in case Payload stripped it
(finalConfig as any).allowedDevOrigins = ['192.168.1.45', 'localhost:3000', '0.0.0.0:3000'];

export default finalConfig;