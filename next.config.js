/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  serverExternalPackages: [
    "@aws-sdk/client-s3",
    "@aws-sdk/s3-request-presigner",
    "better-sqlite3",
    "shiki",
    "rehype-pretty-code",
  ],
};

module.exports = nextConfig;
