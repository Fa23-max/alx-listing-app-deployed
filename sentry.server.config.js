import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN_HERE", // Replace with your actual Sentry DSN
  tracesSampleRate: 1.0,
  debug: false,
});
