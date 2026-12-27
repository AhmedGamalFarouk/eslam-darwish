import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { loadEnv } from 'vite';

const read = path => readFileSync('dist/' + path, 'utf8');
const { SITE_URL } = loadEnv('production', process.cwd(), 'SITE_URL');
const root = SITE_URL ? new URL(SITE_URL.replace(/\/?$/, '/')).href : '/';
const robots = read('robots.txt');
assert(robots.includes('Allow: /'));
if (SITE_URL) {
  assert(robots.includes('Sitemap: ' + root + 'sitemap.xml'));
} else {
  console.warn('Preview build. Set SITE_URL before publication for absolute metadata and sitemap.xml.');
}
for (const lang of ['en', 'ar']) {
  const route = lang === 'en' ? '' : 'ar/';
  const html = read(route + 'index.html');
  assert(html.includes('lang="' + lang + '" dir="' + (lang === 'en' ? 'ltr' : 'rtl') + '"'));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert(html.includes('<meta name="description" content="'));
  assert(html.includes('<link rel="canonical" href="' + root + route + '"'));
  for (const [code, path] of [['en',''], ['ar','ar/'], ['x-default','']]) {
    assert(html.includes('hreflang="' + code + '" href="' + root + path + '"'));
  }
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const author = graph.find(item => item['@type'] === 'Person');
  const book = graph.find(item => item['@type'] === 'Book');
  assert.equal(book.author['@id'], author['@id']);
  assert.equal(book.inLanguage, 'ar');
  assert.equal(author.name, 'Eslam Anwar');
  assert(html.includes('mailto:' + author.email));
  assert(html.includes('property="og:image" content="' + root + 'images/share-' + lang + '.jpg"'));
  assert(existsSync('dist/images/share-' + lang + '.jpg'));
  if (SITE_URL) assert(read('sitemap.xml').includes('<loc>' + root + route + '</loc>'));
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="' + id + '"'), id);
}
console.log('Both languages passed metadata, structured data, contact and navigation checks.');