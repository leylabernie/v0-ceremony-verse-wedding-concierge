/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: false },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  trailingSlash: true,
  // Let proxy.ts canonicalize page URLs (host+slash+legacy) in ONE 308 to
  // https://www.ceremonyverse.com/.../ to avoid GSC multi-hop chains.
  // Skip Next's built-in trailing-slash redirect — proxy handles it.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // Review invitation link — external, temporary (302) so destination can move.
      { source: '/review', destination: 'https://www.trustpilot.com/evaluate/ceremonyverse.com', permanent: false },
      { source: '/review/', destination: 'https://www.trustpilot.com/evaluate/ceremonyverse.com', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }],
      },
      { source: '/terms', headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] },
      { source: '/terms/', headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] },
      { source: '/checklist-preferences', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/checklist-preferences/', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/nurture-preferences', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/nurture-preferences/', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ]
  },
}

export default nextConfig
