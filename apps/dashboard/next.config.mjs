/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  // The Meowpany kit ships TypeScript and CSS; Next compiles it like the app's own code.
  transpilePackages: ["@sitedock/brand"],
};

export default nextConfig;

