const { ModuleFederationPlugin } = require('webpack').container;

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: undefined,
  
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      config.plugins.push(
        new ModuleFederationPlugin({
          name: 'host',
          remotes: {
            remote: 'remote@http://localhost:3001/_next/static/chunks/remoteEntry.js',
          },
          shared: {
            react: {
              singleton: true,
              requiredVersion: false,
              eager: false, // Changed from default
            },
            'react-dom': {
              singleton: true,
              requiredVersion: false,
              eager: false, // Changed from default
            },
          },
        })
      );
      
      // Disable code splitting for better Module Federation compatibility
      config.optimization = {
        ...config.optimization,
        runtimeChunk: false,
        splitChunks: false,
      };
    }

    return config;
  },
};

module.exports = nextConfig;