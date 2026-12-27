# Eslam Anwar

Static bilingual Astro website for the Egyptian author of **أنا ونعيم الجهل**. Each language has an author profile and a dedicated page for the book. The cover, synopsis, selected passages and answers are available in the HTML without JavaScript.

| Content | English | Arabic |
| --- | --- | --- |
| Author | `/` | `/ar/` |
| Book | `/books/ana-wa-naim-al-jahl/` | `/ar/books/ana-wa-naim-al-jahl/` |

## Cloudflare Pages

Connect the GitHub repository in Pages. Use **main** as the production branch and leave the root directory at the repository root. Choose **Astro** with **npm run build** as the build command and **dist** as the output folder. The project pins Node in `.node-version`. No server adapter or Functions are required.

- **Default Pages address.** Leave `SITE_URL` empty. The build derives the stable project address from `CF_PAGES_URL`, stripping deployment hashes and branch aliases.
- **Custom domain.** After connecting the domain, set `SITE_URL` to its full HTTPS address in Pages, then rebuild. Apply the same value to preview builds if their canonical links should reference the custom domain. Redirect secondary domains to the primary domain after verifying the live site.
- **Preview branches.** Builds where `CF_PAGES_BRANCH` differs from `main` carry a noindex directive and omit the sitemap. Set `PRODUCTION_BRANCH` in both environments if you rename the production branch.
- **After launch.** Check the live canonical URLs, `/robots.txt`, `/sitemap.xml` and an invalid path. Verify that production pages are indexable and that the custom 404 returns HTTP 404. Check crawler access at the Cloudflare edge. Submit the sitemap in Google Search Console and Bing Webmaster Tools.

See [Pages build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/), [preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/), and [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/).

## Development

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for deployment URL tests. `npm run build` produces static files, then validates the four pages, local links and anchors, unique metadata, reciprocal language links, JSON-LD relationships, sharing cards, indexing directives, sitemap policy and 404 page. Run `npm run preview` to inspect the result.

Outside Cloudflare, set `SITE_URL` in the environment or copy `.env.example` to `.env` for a production-style build. With no domain configured, local builds use relative URLs and omit the sitemap.

## Content

- `src/catalog.ts` contains author details, book information, routes and localized search copy.
- `src/components/Author.astro` and `Reading.astro` contain the interactive jacket, author introduction and excerpts. `src/pages/[...path].astro` builds the two book pages from the same catalog.
- `src/components/Search.astro` connects both languages to the same author and Arabic book. All answers are reader-visible. They are based on the supplied cover and author information.
- `public/images/` contains the supplied cover panels, generated desert panorama and four 1200 × 630 sharing cards. Fontsource provides local fonts.

The English title is a descriptive translation. Only selected back-cover passages have been translated. Add publisher details, an ISBN, available editions and purchase links only when confirmed by the author.
