import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const origin = 'https://www.avunorstudio.store';
const html = readFileSync('public/index.html', 'utf8');
assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
assert(html.includes(`rel="canonical" href="${origin}/"`));
assert(html.includes('Design &amp; Marketing Studio for Web, Apps &amp; SaaS'));
assert(html.includes('Website development</h3>'));
assert(html.includes('Mobile app development</h3>'));
assert(html.includes('SaaS development</h3>'));
assert(html.includes('id="products"'));
assert(html.includes('ClientBrief</h3>'));
assert(html.includes('https://www.clientbrief.online/'));
assert(html.includes('href="products.html"'));
assert(html.includes('name="theme-color" content="#000000"'));
assert(html.includes('rel="alternate" type="text/markdown" href="/services.md"'));
assert(html.includes('rel="ai-catalog" href="/.well-known/ai-catalog.json"'));
assert(html.includes('src="motion-3d.js"'));
assert(!/<meta name="robots"[^>]*noindex/i.test(html));

const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const organization = schema['@graph'].find(item => item['@type'] === 'Organization');
const webSite = schema['@graph'].find(item => item['@type'] === 'WebSite');
const homeFaq = schema['@graph'].find(item => item['@type'] === 'FAQPage');
assert.equal(organization.url, origin + '/');
assert.equal(organization.name, 'AVUNOR Studio');
assert.equal(webSite.name, 'AVUNOR Studio');
assert(organization.disambiguatingDescription && organization.disambiguatingDescription.includes('avunor.com'));
assert.deepEqual(organization.sameAs, ['https://github.com/Avunor-studio', 'https://github.com/Avunor-studio/website']);
assert.equal(organization.email, 'avunorstudio@gmail.com');
assert.equal(organization.telephone, '+919442041516');
assert(homeFaq && homeFaq.mainEntity.length >= 4);
assert(!JSON.stringify(schema).includes('aggregateRating'));
assert(!JSON.stringify(schema).includes('reviewRating'));

const social = readFileSync('public/social-preview.png');
assert.equal(social.readUInt32BE(16), 1200);
assert.equal(social.readUInt32BE(20), 630);

const sitemap = readFileSync('public/sitemap.xml', 'utf8');
assert.equal((sitemap.match(/<loc>/g) || []).length, 5);
assert(sitemap.includes(`<loc>${origin}/</loc>`));
assert(sitemap.includes(`<loc>${origin}/products.html</loc>`));
assert(!sitemap.includes('#'));

const robots = readFileSync('public/robots.txt', 'utf8');
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert(!/^Disallow:\s*\/\s*$/m.test(robots));

const { default: worker } = await import(pathToFileURL(process.cwd() + '/dist/server/index.js'));
const titles = new Set();
for (const file of ['website-development.html', 'mobile-app-development.html', 'saas-development.html']) {
  const page = readFileSync('public/' + file, 'utf8');
  const url = origin + '/' + file;
  assert.equal((page.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert(page.includes(`rel="canonical" href="${url}"`));
  assert(page.includes(`property="og:url" content="${url}"`));
  assert(!page.includes('src="reviews.js"'));
  assert(page.includes('id="contact-launcher"'));
  assert(page.includes('id="contact-links"'));
  assert(page.includes('<a href="/">AVUNOR Studio</a>'));
  assert(page.includes('customers worldwide'));
  assert(html.includes(`href="${file}"`));
  assert(sitemap.includes(`<loc>${url}</loc>`));
  titles.add(page.match(/<title>(.*?)<\/title>/)[1]);
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const service = data['@graph'].find(item => item['@type'] === 'Service');
  const breadcrumb = data['@graph'].find(item => item['@type'] === 'BreadcrumbList');
  const faq = data['@graph'].find(item => item['@type'] === 'FAQPage');
  assert.equal(service.url, url);
  assert.equal(service.areaServed, 'Worldwide');
  assert.equal(service.provider['@id'], origin + '/#organization');
  assert.deepEqual(breadcrumb.itemListElement.map(item => item.item), [origin + '/', url]);
  assert.equal(faq.mainEntity.length, 4);
  assert(faq.mainEntity.every(item => item['@type'] === 'Question'));
  for (const anchor of page.matchAll(/href="(#[^"]+)"/g)) assert(page.includes(`id="${anchor[1].slice(1)}"`), file + ': ' + anchor[1]);
  const response = await worker.fetch(new Request(url), {});
  assert.equal(response.status, 200);
  assert((await response.text()).includes(`rel="canonical" href="${url}"`));
}
assert.equal(titles.size, 3);

// Verify dedicated Products page featuring ClientBrief
{
  const file = 'products.html';
  const page = readFileSync('public/' + file, 'utf8');
  const url = origin + '/' + file;
  assert.equal((page.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert(page.includes(`rel="canonical" href="${url}"`));
  assert(page.includes(`property="og:url" content="${url}"`));
  assert(!page.includes('src="reviews.js"'));
  assert(page.includes('<a href="/">AVUNOR Studio</a>'));
  assert(page.includes('ClientBrief'));
  assert(page.includes('https://www.clientbrief.online/'));
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const app = data['@graph'].find(item => item['@type'] === 'SoftwareApplication');
  const breadcrumb = data['@graph'].find(item => item['@type'] === 'BreadcrumbList');
  const faq = data['@graph'].find(item => item['@type'] === 'FAQPage');
  assert.equal(app.name, 'ClientBrief');
  assert.equal(app.url, 'https://www.clientbrief.online/');
  assert.deepEqual(breadcrumb.itemListElement.map(item => item.item), [origin + '/', url]);
  assert.equal(faq.mainEntity.length, 4);
  for (const anchor of page.matchAll(/href="(#[^"]+)"/g)) assert(page.includes(`id="${anchor[1].slice(1)}"`), file + ': ' + anchor[1]);
  const response = await worker.fetch(new Request(url), {});
  assert.equal(response.status, 200);
  assert((await response.text()).includes('https://www.clientbrief.online/'));
}

// Verify static & AEO discovery assets through the built worker
for (const [asset, type] of [
  ['robots.txt', 'text/plain'],
  ['sitemap.xml', 'application/xml'],
  ['llms.txt', 'text/plain'],
  ['llms-full.txt', 'text/plain'],
  ['services.md', 'text/markdown'],
  ['.well-known/ai-catalog.json', 'application/json'],
  ['social-preview.png', 'image/png'],
  ['avunor-symbol.png', 'image/png'],
  ['clientbrief-icon.svg', 'image/svg+xml'],
]) {
  const response = await worker.fetch(new Request(origin + '/' + asset), {});
  assert.equal(response.status, 200, asset);
  assert(response.headers.get('Content-Type').startsWith(type), asset);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), readFileSync('public/' + asset));
}

// Verify Accept: text/markdown content negotiation on `/` for AI agents
const mdHome = await worker.fetch(new Request(origin + '/', { headers: { Accept: 'text/markdown' } }), {});
assert.equal(mdHome.status, 200);
assert(mdHome.headers.get('Content-Type').startsWith('text/markdown'));
assert.equal(mdHome.headers.get('Vary'), 'Accept');
assert((await mdHome.text()).includes('# AVUNOR Studio'));

const htmlHome = await worker.fetch(new Request(origin + '/', { headers: { Accept: 'text/html' } }), {});
assert.equal(htmlHome.status, 200);
assert(htmlHome.headers.get('Content-Type').startsWith('text/html'));
assert(htmlHome.headers.get('Link').includes('/llms.txt'));

const missing = await worker.fetch(new Request(origin + '/missing-page'), {});
assert.equal(missing.status, 404);
console.log('Passed: canonical URL, metadata, service headings, organization & FAQ schema, sitemap, robots, AEO discovery files, Markdown negotiation, image sizes, binary asset integrity, and 404 handling.');
