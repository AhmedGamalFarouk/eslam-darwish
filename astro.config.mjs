import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const { SITE_URL } = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), 'SITE_URL');
const site = SITE_URL ? new URL(SITE_URL) : undefined;
if (site) {
  if (!/^https?:$/.test(site.protocol) || site.search || site.hash || site.username || site.password) {
    throw new Error('SITE_URL must be a public HTTP(S) address without credentials, query or fragment.');
  }
  if (!site.pathname.endsWith('/')) site.pathname += '/';
}

export default defineConfig({
  site: site?.origin,
  base: site?.pathname || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  integrations: site ? [{
    name: 'production-sitemap',
    hooks: {
      'astro:config:setup'({ injectRoute }) {
        injectRoute({ pattern: '/sitemap.xml', entrypoint: './src/sitemap.ts' });
      }
    }
  }] : []
});