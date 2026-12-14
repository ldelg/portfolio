# portfolio

Source of my personal site and interactive CV: career timeline, projects, a downloadable CV and a digital business card, in English, Italian and Spanish.

Built with Angular 22: standalone components, signals, signal forms and zoneless change detection. Every page is prerendered at build time, so the output is a plain static site.

## Stack

- Angular 22, TypeScript (strict), SCSS
- Static prerendering for `/en`, `/it`, `/es` and their `/card` and `/cv` pages
- Supabase for moderated recommendations (built, currently switched off)
- Cloudflare Pages for hosting
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) for the QR code, rendered as inline SVG
- Fraunces via [Fontsource](https://fontsource.org), self-hosted

## Getting started

Requires Node 22 or newer.

```bash
npm install
npm start
```

The dev server runs on http://localhost:4200.

| Script              | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm start`         | Dev server                                      |
| `npm run build`     | Production build with prerendering into `dist/` |
| `npm run lint`      | ESLint (angular-eslint)                         |
| `npm run typecheck` | TypeScript check without emitting               |
| `npm run cv`        | Regenerate the CV PDFs in `public/cv`           |
| `npm run preview`   | Serve the build locally with Wrangler           |
| `npm run deploy`    | Deploy the build to Cloudflare Pages            |

## Project structure

```
src/app
├── i18n/        dictionaries (en, it, es) and the language signal
├── header/      navigation, language picker, theme toggle
├── home/        hero, journey, projects, skills, background, contact
├── reviews/     recommendations list and the signal form to submit one
├── card/        business card with vCard download, QR code and print layout
├── cv/          one-page printable CV, the source of the PDF downloads
├── root/        language picker for /, which also redirects by browser language
├── profile.ts   language-independent data (links, stacks, skills)
└── seo.ts       title, meta, Open Graph, hreflang and Person JSON-LD per page
scripts/cv.mjs        prints each /cv page to PDF with headless Chrome
supabase/migrations   reviews table and row level security
```

Copy lives in `src/app/i18n`. The English dictionary defines the shape, so a missing key in Italian or Spanish is a type error.

## CV PDFs

The downloadable CVs in `public/cv` are printed from the prerendered `/en/cv`, `/it/cv` and `/es/cv` pages, so they use the same dictionaries and `profile.ts` as the site. After changing any of that copy, run:

```bash
npm run cv
```

It builds the site, serves the output locally, prints each language to A4 with headless Chrome and builds again so the new files are included. It expects `google-chrome` on the PATH; set `CHROME_BIN` to use another Chromium-based browser.

## Configuration

Settings live in `src/environments/environment.ts`:

```ts
export const environment = {
  siteUrl: 'https://lucadelgrosso.pages.dev',
  supabaseUrl: '',
  supabaseKey: '',
};
```

`siteUrl` is used for canonical links, hreflang, Open Graph, the QR code and the vCard. If you change it, update `public/robots.txt` and `public/sitemap.xml` too.

Without Supabase settings the site still works: the recommendations section shows its empty state and the form explains that recommendations are not open yet.

## Recommendations with Supabase

The recommendations section is built but not shown yet. To turn it on, add `<app-reviews id="reviews" class="section container" />` before the contact section in `home/home.html`, import `Reviews` in `home/home.ts` and add `'reviews'` to the sections in `header/header.ts`.

1. Create a project at [supabase.com](https://supabase.com).
2. Run the migration in `supabase/migrations`, either with the Supabase CLI (`supabase link` then `supabase db push`) or by pasting it into the SQL editor.
3. Copy the project URL and the publishable (anon) key from **Project Settings → API** into `environment.ts`. The key is public by design; access is enforced by row level security.

What the policies allow:

- Visitors can insert a review with name, role, text, LinkedIn URL and language only. `approved` always starts as `false`.
- Visitors can only read reviews where `approved = true`.
- Nobody except the service role can update or delete.

To publish a review, set `approved` to `true` in the Table Editor, or:

```sql
update public.reviews set approved = true where id = '…';
```

Spam protection is a hidden honeypot field, a minimum time before the form can be sent, and length and format checks in the database. There are no third-party captchas.

## Deploying to Cloudflare Pages

The build output is static, so it runs on the Cloudflare free plan.

From your machine:

```bash
npm run build
npx wrangler login
npx wrangler pages project create lucadelgrosso --production-branch main
npm run deploy
```

Or connect the repository in the Cloudflare dashboard (**Workers & Pages → Create → Pages → Connect to Git**) with:

- Build command: `npm run build`
- Build output directory: `dist/portfolio/browser`
- Environment variable: `NODE_VERSION=22`

`public/_headers` sets security headers and long-term caching for hashed assets.
