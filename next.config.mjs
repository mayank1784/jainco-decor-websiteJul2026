/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Sanity CDN — product & category imagery
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "**" },
    ],
  },
};

export default nextConfig;
