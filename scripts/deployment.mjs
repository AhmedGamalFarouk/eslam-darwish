import { loadEnv } from 'vite';

export function resolveDeployment(env) {
  const preview = env.CF_PAGES === '1' && Boolean(env.CF_PAGES_BRANCH)
    && env.CF_PAGES_BRANCH !== (env.PRODUCTION_BRANCH || 'main');

  // Pages injects a deployment URL which may contain a commit hash or branch alias.
  let address = env.SITE_URL?.trim();
  if (!address && env.CF_PAGES_URL) {
    const url = new URL(env.CF_PAGES_URL);
    const project = url.hostname.match(/(?:^|\.)([a-z0-9-]+)\.pages\.dev$/);
    address = project ? 'https://' + project[1] + '.pages.dev/' : url.origin;
  }
  if (!address) {
    if (env.CF_PAGES === '1') throw new Error('Missing CF_PAGES_URL. Set SITE_URL to your production URL.');
    return { preview, site: undefined };
  }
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
