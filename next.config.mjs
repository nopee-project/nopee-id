/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'shgwxrvhlpcfmyslixfl.supabase.co', pathname: '/storage/v1/object/public/product-images/**' },
      { protocol: 'https', hostname: 'www.nopee.id', pathname: '/assets/**' },
      { protocol: 'https', hostname: 'nopee.id', pathname: '/assets/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
  },
};
export default nextConfig;
