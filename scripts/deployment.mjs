import { loadEnv } from 'vite';

export function resolveDeployment(env) {
  const preview = env.CF_PAGES === '1' && Boolean(env.CF_PAGES_BRANCH)
    && env.CF_PAGES_BRANCH !== (env.PRODUCTION_BRANCH || 'main');

  // Publish only the stable Pages hostname, even on hash and branch deployments.
  if (env.CF_PAGES === '1' || env.CF_PAGES_URL) {
    if (!env.CF_PAGES_URL) throw new Error('Missing Cloudflare Pages deployment URL (CF_PAGES_URL).');
    const { hostname } = new URL(env.CF_PAGES_URL);
    const project = hostname.match(/(?:^|\.)([a-z0-9-]+)\.pages\.dev$/);
    if (!project) throw new Error('Expected a pages.dev hostname in CF_PAGES_URL.');
    return { preview, site: new URL('https://' + project[1] + '.pages.dev/') };
  }

  // Optional local testing only.
  const address = env.SITE_URL?.trim();
  if (!address) return { preview, site: undefined };
  const site = new URL(address);
  if (!/^https?:$/.test(site.protocol) || site.search || site.hash || site.username || site.password
      || /[&<>"]/.test(site.pathname)) {
    throw new Error('SITE_URL must be an HTTP(S) address without credentials, query or fragment.');
  }
  if (!site.pathname.endsWith('/')) site.pathname += '/';
  return { preview, site };
}

export function deployment(mode = 'production') {
  return resolveDeployment(loadEnv(mode, process.cwd(), ['SITE_URL', 'CF_PAGES', 'PRODUCTION_BRANCH']));
}
