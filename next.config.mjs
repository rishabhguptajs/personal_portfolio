/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  // the year in commits page is one plain html file in public/
  async rewrites() {
    return [{ source: "/wrapped", destination: "/wrapped.html" }];
  },
  // these old pages are now sections of the home page
  async redirects() {
    return ["works", "contact"].map((id) => ({
      source: `/${id}`,
      destination: `/#${id}`,
      permanent: false,
    }));
  },
};
export default nextConfig;
