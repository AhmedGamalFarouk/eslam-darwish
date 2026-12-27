import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDeployment } from './deployment.mjs';

const production = {
  CF_PAGES: '1',
  CF_PAGES_URL: 'https://4cb34b62.author-demo.pages.dev',
  CF_PAGES_BRANCH: 'main',
};

test('Never canonicalize to an ephemeral deployment or branch alias', () => {
  for (const prefix of ['4cb34b62.', 'next.', '']) {
    const data = resolveDeployment({ ...production, CF_PAGES_URL: 'https://' + prefix + 'author-demo.pages.dev' });
    assert.equal(data.site.href, 'https://author-demo.pages.dev/');
    assert.equal(data.preview, false);
  }
});

test('The public address wins, including a subdirectory', () => {
  const data = resolveDeployment({ ...production, SITE_URL: 'https://example.org/author' });
  assert.equal(data.site.href, 'https://example.org/author/');
});

test('Keep previews separate from production even with a custom domain', () => {
  const env = { ...production, CF_PAGES_BRANCH: 'review', SITE_URL: 'https://example.org' };
  assert.equal(resolveDeployment(env).preview, true);
  assert.equal(resolveDeployment({ ...env, PRODUCTION_BRANCH: 'review' }).preview, false);
});

test('Validate addresses and allow local builds without a domain', () => {
  assert.equal(resolveDeployment({}).site, undefined);
  assert.throws(() => resolveDeployment({ CF_PAGES: '1' }));
  for (const SITE_URL of ['file:///site', 'https://example.org/?q=1', 'https://example.org/#book']) {
    assert.throws(() => resolveDeployment({ SITE_URL }));
  }
});
