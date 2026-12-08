import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import sentry from '@sentry/astro';
import { execSync } from 'child_process';

// Cloudflare Pages injects CF_PAGES_COMMIT_SHA at build time; fall back to git locally
const release = process.env.CF_PAGES_COMMIT_SHA ||
  (() => {
    try { return execSync('git rev-parse HEAD').toString().trim(); }
    catch { return 'dev'; }
  })();

export default defineConfig({
  site: 'https://gafaryahya.com',
  output: 'static',
  integrations: [
    sitemap(),
    sentry({
      dsn: process.env.PUBLIC_SENTRY_DSN,
      project: 'gafaryahya-site',
      authToken: process.env.SENTRY_AUTH_TOKEN,
      release,
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    define: {
      // Expose computed release to client-side Sentry init
      'import.meta.env.PUBLIC_SENTRY_RELEASE': JSON.stringify(release),
    },
  },
});
