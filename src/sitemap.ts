import type { APIRoute } from 'astro';
import { paths } from './catalog';

export const GET: APIRoute = ({site}) => {
  const base = new URL(import.meta.env.BASE_URL, site);
  const entries = Object.values(paths).flatMap(pair => {
    const en = new URL(pair.en, base);
    const ar = new URL(pair.ar, base);
    return [en, ar].map(loc => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>
    <image:image><image:loc>${new URL('images/front.webp', base)}</image:loc></image:image>
  </url>`);
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>`, {headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
