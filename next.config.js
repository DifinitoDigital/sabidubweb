/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'hrytlltqpgvsonvkozoo.supabase.co',
      'i.pravatar.cc',
      'images.unsplash.com',
      'logo.clearbit.com'
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hrytlltqpgvsonvkozoo.supabase.co',
        pathname: '/**',
      },
    ],
  },
  // Preview and deployment addresses (*.vercel.app) must never show up on Google:
  // the real site is www.sabidub.com. (sabidubweb.vercel.app itself is a
  // domain-level 308 redirect to www.sabidub.com, set in the Vercel project.)
  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?<host>.*)\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/competition',
        destination: '/leaderboard',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
