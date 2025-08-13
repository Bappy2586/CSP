/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: "dist",
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "csp.bulipetech.com/",
        port: "",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
