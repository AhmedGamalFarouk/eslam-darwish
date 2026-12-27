import type { APIRoute } from 'astro';

export const GET: APIRoute = ({site}) => {
  if (!site) return new Response('User-agent: *\nAllow: /\n');
  const sitemap = new URL(import.meta.env.BASE_URL+'sitemap.xml',site);
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`, {
    headers: {'Content-Type':'text/plain; charset=utf-8'},
  });
};