/** @type {import('next').NextConfig} */
// images.ctfassets.net is a contentful owned cdn domain that serves us our images and media assets
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
        port: '',
        pathname: '/**'
      }
    ]
  }
};

export default nextConfig;
