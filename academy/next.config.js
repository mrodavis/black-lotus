/** @type {import('next').NextConfig} */

/**
 * Microsoft Office and the OAP courses came over from BEOC Digital with a
 * medical-office storyline and are being rewritten for the trades. Until that
 * is done their pages redirect to the home page, where they're listed as
 * coming soon. Set ACADEMY_SHOW_OFFICE=1 locally to review them.
 */
const officeHidden = process.env.ACADEMY_SHOW_OFFICE !== "1";

const nextConfig = {
  reactStrictMode: true,

  // The Academy lives inside the main site's repo; keep Next from reaching up
  // into the parent folder for its root or its ESLint config.
  outputFileTracingRoot: __dirname,
  eslint: { ignoreDuringBuilds: true },

  // Dev server only: let compiled pages go after a minute idle.
  onDemandEntries: { maxInactiveAge: 60 * 1000, pagesBufferLength: 4 },

  async redirects() {
    const rules = [
      { source: "/construction", destination: "/learning-paths/programs/construction-core", permanent: false },
      { source: "/osha", destination: "/learning-paths/programs/osha-30", permanent: false },
    ];
    if (officeHidden) {
      rules.push(
        { source: "/learning-paths/ms-office", destination: "/#foundations", permanent: false },
        { source: "/learning-paths/ms-office/:path*", destination: "/#foundations", permanent: false },
        { source: "/learning-paths/office-assistant", destination: "/#foundations", permanent: false },
        { source: "/learning-paths/office-assistant/:path*", destination: "/#foundations", permanent: false },
        { source: "/learning-paths/certification", destination: "/#foundations", permanent: false }
      );
    }
    return rules;
  },
};

module.exports = nextConfig;
