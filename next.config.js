/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return ["englehartlaundry.com", "www.englehartlaundry.com"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://www.englehartlaundry.ca/:path*",
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
