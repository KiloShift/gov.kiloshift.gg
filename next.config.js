/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false };
    
    // Ignore optional dependencies that may cause warnings
    config.resolve.alias = {
      ...config.resolve.alias,
      'pino-pretty': false,
    };
    
    // Ignore modules that may not be needed in browser context
    config.ignoreWarnings = [
      { module: /node_modules\/pino/ },
    ];
    
    return config;
  },
}

module.exports = nextConfig