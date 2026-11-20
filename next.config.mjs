const cache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];

const nextConfig = {
  images: {
    localPatterns: [{ pathname: "/**" }],
  },
  turbopack: {
    root: import.meta.dirname,
  },
  async headers() {
    return [
      { source: "/videos/:path*", headers: cache },
      { source: "/images/:path*", headers: cache },
    ];
  },
};

export default nextConfig;
