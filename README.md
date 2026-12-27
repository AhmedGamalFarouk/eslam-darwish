# Eslam Anwar

A bilingual Astro site for the Egyptian author of **أنا ونعيم الجهل**. The English page lives at `/`, the Arabic version at `/ar/`. Both pages are static HTML. JavaScript adds book rotation, language switching within the excerpt, a mobile menu and email copying.

## Local development

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

## Build and publish

Set `SITE_URL` to the final public URL in your hosting environment, or copy `.env.example` to `.env` for a local build. Include the repository subpath if the site is hosted below a domain root. Then run the build and preview commands.

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` to the address specified in `SITE_URL`. The build checks language alternates, canonical URLs, the author and book schema, social cards, contact details, and fragment links. It also checks the sitemap when a public address is set.

Without `SITE_URL`, the build is for preview. It uses relative paths and skips the absolute XML sitemap. Rebuild with the real URL before publishing. Submit the resulting `sitemap.xml` in Search Console once the domain is verified.

## Content

- `src/components/Author.astro` holds the name, book title, email, and introductory text.
- `src/components/Reading.astro` contains the book description, excerpts, author introduction and contact section. Add a verified publisher link to the book description when available.
- `src/components/Search.astro` renders the metadata and linked JSON-LD for the author and book.
- `public/images/` holds the front, back and spine panels from the supplied jacket, the generated valley illustration, and two 1200 × 630 social cards. The English rendering of the Arabic title and selected passages is descriptive. No English edition is advertised.
- Fontsource packages provide local fonts. The source artwork and book text remain with their respective rights holders.
