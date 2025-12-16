const { ModuleFederationPlugin } = require('webpack').container;

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: undefined,
  
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.plugins.push(
        new ModuleFederationPlugin({
          name: 'remote',
          filename: 'static/chunks/remoteEntry.js',
          exposes: {
            './Button': './src/components/Button',
            './Counter': './src/components/Counter',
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