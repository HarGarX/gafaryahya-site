import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import sentry from '@sentry/astro';

export default defineConfig({
  site: 'https://gafaryahya.com',
  output: 'static',
  integrations: [
    sitemap(),
    sentry({
      dsn: process.env.PUBLIC_SENTRY_DSN,
      project: 'gafaryahya-site',
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
});
