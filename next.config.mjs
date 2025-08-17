/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: '*.googleusercontent.com',
            port: '',
          },
          {
            protocol: 'https',
            hostname: '*.cloudinary.com',
            port: '',
          },
          {
            protocol: 'https',
            hostname: '*.unsplash.com',
            port: '',
          },
          {
            protocol: 'https',
            hostname: '*.vercel.app',
            port: '',
          },
          {
            protocol: 'https',
            hostname: '*.railway.app',
            port: '',
          },
          {
            protocol: 'http',
            hostname: 'localhost',
            port: '5000',
          },
        ],
      },
};

export default nextConfig;
