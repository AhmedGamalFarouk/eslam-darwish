import { defineConfig } from 'astro/config';
import { deployment } from './scripts/deployment.mjs';

const { site, preview } = deployment(process.env.NODE_ENV);

export default defineConfig({
  site: site?.origin,
  base: site?.pathname || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  vite: { define: { 'import.meta.env.PUBLIC_PAGES_PREVIEW': JSON.stringify(preview ? '1' : '0') } },
  integrations: site && !preview ? [{
    name: 'production-sitemap',
    hooks: {
      'astro:config:setup'({ injectRoute }) {
        injectRoute({ pattern: '/sitemap.xml', entrypoint: './src/sitemap.ts' });
      }
    }
  }] : []
});
