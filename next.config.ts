import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const remotePatterns: NonNullable<NextConfig['images']>['remotePatterns'] = [
  { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
  { protocol: 'http', hostname: 'localhost' },
]

if (process.env['VERCEL_PROJECT_PRODUCTION_URL']) {
  remotePatterns.push({ protocol: 'https', hostname: process.env['VERCEL_PROJECT_PRODUCTION_URL'] })
}
if (process.env['VERCEL_URL'] && process.env['VERCEL_URL'] !== process.env['VERCEL_PROJECT_PRODUCTION_URL']) {
  remotePatterns.push({ protocol: 'https', hostname: process.env['VERCEL_URL'] })
}

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  outputFileTracingIncludes: {
    '/api/**/*': ['./src/collections/**/*', './src/globals/**/*'],
  },
}

export default withPayload(nextConfig)
