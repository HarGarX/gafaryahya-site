# gafaryahya.com

Personal portfolio for Gafar Yahya Abdalkreem. Built with Astro, deployed to Cloudflare Pages.

## Development

```bash
nvm use
npm install
npm run dev
```

## Build & deploy

```bash
npm run build
npx wrangler pages deploy dist
```

## Still to fill in

The following placeholders need real content before the site is complete:

- **`[Book or paper title]`** — in the "Reading" section under "Right now"
- **`[Author]`** — author of the book or paper above
- **`[Certification name]`** — in the "Studying for" section under "Right now"
- **`[Issuer]`** — issuer of the certification above
- **`[Month Year]`** — target date for the certification
- **`github.com/[your-username]`** — GitHub profile link (appears in the hero, side projects, and contact footer)

All placeholders are in `src/components/RightNow.astro` and `src/components/Contact.astro`. The GitHub link also appears in `src/components/Hero.astro`.

## Analytics

The site uses **Microsoft Clarity** for free heatmaps, session recordings, and user insights.

Set the `PUBLIC_CLARITY_ID` environment variable in Cloudflare Pages (Settings > Environment variables) to your Clarity project ID. Clarity loads only when this variable is set.

Cloudflare Web Analytics is also available via the Cloudflare dashboard (injected automatically when enabled).
