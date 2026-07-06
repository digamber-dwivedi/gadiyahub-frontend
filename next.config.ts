/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "standalone",
  reactStrictMode: false,

  compiler: {
    removeConsole: isProd ? { exclude: ["error"] } : false,
  },
  // logging: {
  //   fetches: {
  //     fullUrl: true,
  //   },
  // },
  // experimental: {
  //   missingSuspenseWithCSRBailout: false,
  // },
  images: {
    // unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gadiyahub.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "gadiyadekho-media.s3.ap-south-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "example.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.thrustzone.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "tpc.googlesyndication.com",
        pathname: "/**",
      },
    ],
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },

      {
        source: "/_next/image/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, immutable",
          },
        ],
      },

      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
    ];
  },

  /**
   * Webpack optimizations
   */
  webpack(config: any, { isServer }: any) {
    const webpack = require("webpack");

    // Remove moment.js locales (bundle size reduce)
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /^\.\/locale$/,
        contextRegExp: /moment$/,
      }),
    );

    // Node fallbacks for client bundle
    if (!isServer) {
      config.resolve.fallback = {
        ...(config.resolve.fallback || {}),
        fs: false,
        path: false,
        os: false,
      };
    }

    return config;
  },
};

module.exports = nextConfig;
