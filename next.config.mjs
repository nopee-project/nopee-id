/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Config-level redirect: reliable 307 + Location header (a redirect()
    // inside a statically prerendered page emits 307 with no Location).
    return [{ source: '/admin', destination: '/login', permanent: false }];
  },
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
