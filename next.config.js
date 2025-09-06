const { withSentryConfig } = require("@sentry/nextjs");

const nextConfig = {
  // Your existing Next.js config
};

const sentryWebpackPluginOptions = {
  silent: true,
  org: "your-org-name",
  project: "your-project-name",
};

module.exports = withSentryConfig(nextConfig, sentryWebpackPluginOptions);
