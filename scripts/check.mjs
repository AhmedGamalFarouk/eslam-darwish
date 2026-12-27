import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { deployment } from './deployment.mjs';

const read = path => readFileSync('dist/' + path, 'utf8');
const { site, preview } = deployment();
const root = site?.href || '/';
const base = site?.pathname || '/';
const publish = site && !preview;
const robots = read('robots.txt');
assert(robots.includes('Allow: /'));
assert.equal(existsSync('dist/sitemap.xml'), Boolean(publish), 'Sitemap availability');
const xml = publish ? read('sitemap.xml') : '';
if (publish) {
  assert(robots.includes('Sitemap: ' + root + 'sitemap.xml'));
  assert.equal([...xml.matchAll(/<loc>/g)].length, 4);
  assert(xml.includes('<image:loc>' + root + 'images/front.webp</image:loc>'));
} else {
  assert(!robots.includes('Sitemap:'));
  if (!site) console.warn('Local build without SITE_URL. Sitemap omitted.');
}
const guide = read('llms.txt');
for (const route of ['', 'ar/', 'books/ana-wa-naim-al-jahl/', 'ar/books/ana-wa-naim-al-jahl/']) {
  assert(guide.includes('](' + root + route + ')'), 'llms.txt is missing ' + route);
}
assert(read('404.html').includes('content="noindex,follow"'));
const titles = new Set();
const descriptions = new Set();
const bookPath = 'books/ana-wa-naim-al-jahl/';
for (const path of ['', bookPath]) {
  for (const lang of ['en', 'ar']) {
    const route = (lang === 'en' ? '' : 'ar/') + path;
    const html = read(route + 'index.html');
    const page = root + route;
    const body = html.split('<body>')[1];
    assert(html.includes('lang="' + lang + '" dir="' + (lang === 'en' ? 'ltr' : 'rtl') + '"'));
    assert.equal((body.match(/<h1\b/g) || []).length, 1);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert(title && description && !titles.has(title) && !descriptions.has(description), 'Unique metadata for ' + route);
    titles.add(title);
    descriptions.add(description);
    assert(html.includes('name="robots" content="' + (preview ? 'noindex' : 'index') + ',follow'));
    assert(html.includes('<link rel="canonical" href="' + page + '"'));
    assert(html.includes('property="og:url" content="' + page + '"'));
    const record = xml.split('<url>').find(row => row.includes('<loc>' + page + '</loc>'));
    for (const [code, target] of [['en',path], ['ar','ar/' + path], ['x-default',path]]) {
      const alternate = 'hreflang="' + code + '" href="' + root + target + '"';
      assert(html.includes(alternate), 'Missing language link on ' + route);
      if (publish) assert(record?.includes(alternate), 'Missing language link in sitemap for ' + route);
    }
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const entity = type => graph.find(item => item['@type'] === type);
    const author = entity('Person');
    const book = entity('Book');
    const webPage = entity(path ? 'WebPage' : 'ProfilePage');
    assert.equal(webPage.url, page);
    assert.equal(webPage.mainEntity['@id'], (path ? book : author)['@id']);
    assert.equal(book.author['@id'], author['@id']);
    assert.equal(book.url, root + 'ar/' + bookPath);
    assert.equal(book.name, 'أنا ونعيم الجهل');
    assert.equal(book.inLanguage, 'ar');
    assert.equal(book.image['@id'], entity('ImageObject')['@id']);
    assert.equal(author.name, 'Eslam Anwar');
    assert.equal(author.alternateName, 'إسلام أنور');
    assert.equal((body.match(/aria-current=/g) || []).length, 1, 'One current menu item on ' + route);
    assert(body.includes('mailto:' + author.email));
    assert(body.includes('href="' + base + (lang === 'en' ? 'ar/' : '') + path + '"'));
    if (path) {
      assert(body.includes(book.description));
      assert.equal([...body.matchAll(/<h3\b/g)].length, 5);
      const trail = entity('BreadcrumbList').itemListElement;
      assert.deepEqual(trail.map(step => step.item), [root + (lang === 'en' ? '' : 'ar/'), page]);
      assert(['en', 'ar'].every(code => body.includes('<blockquote lang="' + code + '"')), 'Parallel excerpt');
    } else assert(body.includes('href="' + base + route + bookPath + '"'));
    const card = 'images/' + (path ? 'book-' : 'share-') + lang + '.jpg';
    assert(html.includes('property="og:image" content="' + root + card + '"'));
    assert(html.includes('name="twitter:image" content="' + root + card + '"'));
    assert(existsSync('dist/' + card));
    for (const [,link] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (!link.startsWith('#') && !link.startsWith('/')) continue;
      const [location, hash] = link.split('#');
      assert(!location || location.startsWith(base), 'Wrong base path for ' + link);
      const local = location ? location.slice(base.length) : route;
      const file = local === '' || local.endsWith('/') ? local + 'index.html' : local;
      assert(existsSync('dist/' + file), 'Broken link ' + link);
      if (hash) assert(read(file).includes('id="' + hash + '"'), 'Missing anchor ' + link);
    }
  }
}
console.log('Checked all four pages, local links, metadata, language alternates, schema, robots, sitemap policy and 404.');
