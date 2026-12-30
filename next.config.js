/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: '/category/glp-1-natural-companions',
        destination: '/glp-1',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
