/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Giữ URL cũ (products.html, cart.html...) để link và getCurrentPage() trong app.js chạy nguyên.
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/:name.html", destination: "/:name" },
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
