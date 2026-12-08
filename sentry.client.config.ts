import * as Sentry from '@sentry/astro';

Sentry.init({
  dsn: import.meta.env.PUBLIC_SENTRY_DSN,
  environment: import.meta.env.MODE,
  release: import.meta.env.PUBLIC_SENTRY_RELEASE,

  // Sample everything on a low-traffic personal site; adjust if quota becomes an issue
  tracesSampleRate: 1.0,
  profilesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,

  // Attach stack traces to captureMessage calls too, not just exceptions
  attachStacktrace: true,

  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.browserProfilingIntegration(),
    Sentry.replayIntegration({
      // Show real text and images in replays — no PII on a portfolio
      maskAllText: false,
      blockAllMedia: false,
    }),
    // Capture failed fetch / XHR as errors with full request context
    Sentry.httpClientIntegration(),
    // Explicit breadcrumb config (defaults are already all-on; listed for clarity)
    Sentry.breadcrumbsIntegration({
      console: true,
      dom: true,
      fetch: true,
      history: true,
      xhr: true,
    }),
  ],

  // Ignore common browser noise that would waste quota
  ignoreErrors: [
    'ResizeObserver loop limit exceeded',
    'ResizeObserver loop completed with undelivered notifications',
    /^Script error\.?$/,
    'Non-Error promise rejection captured',
    'Load failed',
    'Failed to fetch',
    'NetworkError when attempting to fetch resource',
    'The Internet connection appears to be offline',
  ],

  // Drop errors whose stack trace originates from browser extensions
  denyUrls: [
    /chrome-extension:\/\//i,
    /moz-extension:\/\//i,
    /safari-extension:\/\//i,
    /^chrome:\/\//i,
    /extensions\//i,
  ],

  beforeSend(event, hint) {
    const error = hint?.originalException;
    if (error instanceof Error && error.stack) {
      if (
        error.stack.includes('chrome-extension://') ||
        error.stack.includes('moz-extension://')
      ) {
        return null;
      }
    }
    return event;
  },
});
