/** @type {import('next').NextConfig} */
const path = require("path");

const HOME_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/plain"; title="LLM Site Summary"',
  '</llms-full.txt>; rel="alternate"; type="text/plain"; title="Full LLM Context"',
  '</index.md>; rel="alternate"; type="text/markdown"; title="Markdown Representation"',
  '</.well-known/mcp/server-card.json>; rel="service-meta"; type="application/json"; title="MCP Server Card"',
  '</api/mcp>; rel="service"; type="application/json"; title="MCP Endpoint"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</rss.xml>; rel="alternate"; type="application/rss+xml"; title="Blog RSS Feed"',
].join(", ");

const nextConfig = {
  output: "standalone",
  compress: true,
  poweredByHeader: false,

  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": path.resolve(__dirname, "src"),
    };
    return config;
  },

  distDir: ".next",

  images: {
    unoptimized: true,
    dangerouslyAllowSVG: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/",
        headers: [
          { key: "Link", value: HOME_LINK_HEADER },
          { key: "Vary", value: "Accept" },
        ],
      },
      {
        source: "/:path*\\.(png|jpg|jpeg|svg|webp|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
