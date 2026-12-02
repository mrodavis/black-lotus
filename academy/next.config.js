/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,

  // The Academy lives inside the main site's repo; keep Next from reaching up
  // into the parent folder for its root or its ESLint config.
  outputFileTracingRoot: __dirname,
  eslint: { ignoreDuringBuilds: true },

  // Dev server only: let compiled pages go after a minute idle.
  onDemandEntries: { maxInactiveAge: 60 * 1000, pagesBufferLength: 4 },

  async redirects() {
    return [
      { source: "/construction", destination: "/learning-paths/programs/construction-core", permanent: false },
      { source: "/osha", destination: "/learning-paths/programs/osha-30", permanent: false },
    ];
  },
};

module.exports = nextConfig;
