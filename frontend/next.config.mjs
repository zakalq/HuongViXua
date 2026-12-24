/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Link kiểu cũ (products.html...) chuyển sang đường dẫn mới, giữ nguyên query.
  async redirects() {
    return [
      { source: "/product-detail", has: [{ type: "query", key: "slug", value: "(?<slug>.+)" }], destination: "/products/:slug", permanent: false },
      { source: "/blog-detail", has: [{ type: "query", key: "slug", value: "(?<slug>.+)" }], destination: "/blog/:slug", permanent: false },
      { source: "/product-detail", destination: "/products", permanent: false },
      { source: "/blog-detail", destination: "/blog", permanent: false },
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/:name.html", destination: "/:name", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
