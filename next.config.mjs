/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Allow Frankfurt region (your Appwrite region)
      {
        protocol: 'https',
        hostname: 'fra.cloud.appwrite.io',
        port: '',
        pathname: '/v1/storage/buckets/**',
      },
      // Allow global Appwrite CDN (some URLs use this)
      {
        protocol: 'https',
        hostname: 'cloud.appwrite.io',
        port: '',
        pathname: '/v1/storage/buckets/**',
      },
    ],
  },

  // 🧭 Redirect /rooms to /
  async redirects() {
    return [
      {
        source: '/rooms',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
