/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Served from the domain root on GitHub Pages (gizagoo.xyz): no basePath/assetPrefix.
  // trailingSlash exports each route as <route>/index.html, so /games, /licensing and
  // /contact resolve on any static host without a .html suffix.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
