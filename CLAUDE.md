# Build brief: gafaryahya.com

Personal portfolio for Gafar Yahya Abdalkreem, a senior software engineer in Riyadh. Rebuild the design in `design/Main.dc.html` as a fast static site and deploy it to Cloudflare Pages on the custom domain **gafaryahya.com**.

## How to read the design file

`design/Main.dc.html` is a visual and content spec written in a design canvas's own template format. Do not run it. In it:

- `{{ ... }}` holes, `<sc-for>` and `<sc-if>` are canvas template syntax. Treat them as loops and conditions.
- The `<script type="text/x-dc">` block at the bottom holds the real data: the six projects (`list`), the career rows (`roles`), and the interaction logic (details window open/close).
- Inline styles hold the exact sizes, spacing and colours. Match them.
- Image and PDF links of the form `/_blob/...` do not exist outside the canvas. Replace them with `/resume/...` files in `public/`.

## Stack

- **Astro**, static output, TypeScript. No UI framework unless the details window needs one. Plain Astro plus a small script is enough.
- Fonts: **Fraunces** (display, weights 500 and 700, italic too) and **Instrument Sans** (body, 400, 500, 600). Self-host them through `@fontsource` packages instead of the Google Fonts link, to avoid a third-party request.
- No analytics, no tracking, no cookie banner.

## Design tokens

| Token | Value |
| --- | --- |
| Paper | `#F2ECDF` |
| Ink | `#17140F` |
| Banknote green | `#0E5A43` |
| Muted text | `#5E574A` |
| Body text on paper | `#3A352B` |
| Hairline rule | `#CFC6B2` |
| Gallery placeholder fill | `#E3DBC9` |
| Mint (on dark only) | `#8FD3B6` |
| Muted text on dark | `#A9A391` and `#D8D2C2` |

Look: warm paper, black ink, one green. Large serif headlines with tight negative letter-spacing, thick top rules on each project row, square corners, no cards, no gradients, no shadows, no icons or emoji. Page max width 1200px with 32px side padding. Everything must work down to a 360px phone: flex rows wrap, the project numbers shrink, tap targets are at least 44px.

## Page sections, in order

1. Header: wordmark "Gafar Yahya" and nav (Selected work, Career, Right now, Say hello).
2. Hero: headline "Eight years building apps where money moves." (the last three words in italic green), intro, four actions (Email me, See what I've shipped, Download my resume, Peek at my code), and the rotated circular "8+ years in production" stamp.
3. Green band with four headline results: 650K, +70%, 30%, 2,000.
4. "Things I'm proud of": six project rows (see `list` in the script). Each has a "Read the full story" button that opens the details window.
5. "How I work": three principles.
6. "Career, in order": six rows (see `roles`).
7. "Tools, kept short."
8. "Right now": side projects, reading, studying for.
9. "Before all this": recognition, education, community.
10. Dark contact section: "Say hello. I mean it." with three options (Hiring, Coffee, Rumble), the language joke line, resume PDFs, GitHub, LinkedIn and email.

## Details window (modal)

- Opens from each project's button. Content per project: number and organisation, title, tagline, results band (hidden when empty), "What I did" list, role, tools, a three-frame gallery, an "Ask me about this project" email link and a "Back to all work" button.
- Real `<dialog>` element or equivalent: focus moves in on open and returns to the button on close, `Escape` closes it, the page behind does not scroll, and clicking the dimmed backdrop closes it.
- Each project gets its own URL hash (for example `#albiladverse`) so a window can be shared and the back button closes it.
- Gallery frames are dashed placeholders until real screenshots are added. Build the gallery to accept an array of image paths per project, and show the placeholder when the array is empty.

## Content rules

- Copy in the design is final unless it contains a bracketed placeholder.
- Keep these placeholders visible as clearly marked TODOs and list them in the README: `[Book or paper title]`, `[Author]`, `[Certification name]`, `[Issuer]`, `[Month Year]`, and `github.com/[your-username]`. The GitHub links currently point to `https://github.com/` and must be updated once the username is known.
- The certification progress bar in the design defaults to 25%. Make it a single value in one data file.
- Keep all emails as `mailto:gafar.yahya.abdalkreem@gmail.com` with the subject lines used in the design.
- Put all text content (projects, roles, principles, side projects) in data files under `src/data/`, not hard-coded in components.
- Do not invent facts, numbers, logos or screenshots.

## SEO and sharing

- Title: `Gafar Yahya | Senior Software Engineer, Riyadh`.
- Description: `Senior software engineer with eight years building banking, loyalty and payment apps. Based in Riyadh.`
- Language `en`, canonical `https://gafaryahya.com/`, Open Graph and Twitter card tags, `robots.txt`, `sitemap.xml`, and JSON-LD `Person` markup (name, job title, location, LinkedIn).
- Create a simple Open Graph image from the design tokens (paper background, headline in Fraunces).

## Accessibility and quality bar

- Semantic landmarks, one `h1`, logical heading order, visible focus styles, real buttons and links, `aria-label` on the dialog.
- Text contrast of at least 4.5:1. Respect `prefers-reduced-motion`. The design has no animation, so keep it that way.
- Lighthouse 95+ in all four categories on mobile.

## Deploy to Cloudflare Pages on gafaryahya.com

1. Push the project to a Git repository (GitHub is simplest).
2. In the Cloudflare dashboard, create a Pages project and connect that repository. Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`. Set the Node version through an `.nvmrc` file.
3. After the first deploy succeeds on the `*.pages.dev` address, open the project's Custom domains tab and add `gafaryahya.com`, then `www.gafaryahya.com`. If the domain's DNS is already on Cloudflare, the records are created for you. If not, add the DNS records Cloudflare shows at the domain registrar, or move the domain's nameservers to Cloudflare.
4. Redirect `www` to the apex domain (a single redirect rule), and keep "Always use HTTPS" on.
5. Add a `public/_headers` file with sensible security headers (`X-Content-Type-Options`, `Referrer-Policy`, a strict `Content-Security-Policy` that allows only same-origin assets) and long cache times for hashed assets.
6. Alternative without Git: `npm run build` then `npx wrangler pages deploy dist`.

## Definition of done

- Visually matches `design/Main.dc.html` at 1440px, 768px and 390px widths.
- All six details windows work with keyboard, screen reader and touch.
- Resume PDFs download from `/resume/...`.
- Placeholders are listed in `README.md` under "Still to fill in".
- Builds with zero warnings, deploys to Cloudflare Pages, and serves on `https://gafaryahya.com`.

## Suggested first steps

1. Scaffold Astro and add the fonts and tokens.
2. Move the data from the design's script into `src/data/projects.ts`, `roles.ts`, and so on.
3. Build the static sections top to bottom, then the details window.
4. Add SEO, headers and the Open Graph image, then deploy.
