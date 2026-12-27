import type { APIRoute } from 'astro';

export const GET: APIRoute = ({site}) => {
  // Allow access even in previews so crawlers can see the noindex directive.
  const publish = site && import.meta.env.PUBLIC_PAGES_PREVIEW !== '1';
  const sitemap = publish ? 'Sitemap: ' + new URL(import.meta.env.BASE_URL + 'sitemap.xml', site) + '\n' : '';
  return new Response('User-agent: *\nAllow: /\n' + sitemap, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
