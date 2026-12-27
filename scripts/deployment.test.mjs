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

test('Pages ignores local URL settings and requires the assigned pages.dev hostname', () => {
  const env = { ...production, SITE_URL: 'http://localhost:4341/' };
  assert.equal(resolveDeployment(env).site.href, 'https://author-demo.pages.dev/');
  assert.throws(() => resolveDeployment({ ...env, CF_PAGES_URL: '' }), /CF_PAGES_URL/);
  assert.throws(() => resolveDeployment({ ...env, CF_PAGES_URL: 'https://example.org/' }), /pages.dev/);
  assert.equal(resolveDeployment({ SITE_URL: env.SITE_URL }).site.href, env.SITE_URL);
});

test('Keep previews separate while linking to the production Pages address', () => {
  const env = { ...production, CF_PAGES_BRANCH: 'review', CF_PAGES_URL: 'https://review.author-demo.pages.dev' };
  assert.equal(resolveDeployment(env).site.href, 'https://author-demo.pages.dev/');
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
