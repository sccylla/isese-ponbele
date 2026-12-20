const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const spanishPage = require('../api/es-mx-page');
const { mount, origin, pageRoute } = require('../es-mx/rutas');
const config = require('../vercel.json');

async function render(source, search = '', method = 'GET') {
  const response = {
    statusCode: 200,
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    end(html) { this.html = html; }
  };
  const query = { ...Object.fromEntries(new URLSearchParams(search)), source };
  await spanishPage({ method, query, url: mount + '/' + source + search }, response);
  return response;
}

test('Spanish navigation and search use the original templates with Spanish URLs before scripts run', async () => {
  const home = await render('index.html');
  assert.equal(home.statusCode, 200);
  assert.match(home.html, /<html lang="es-MX"/);
  assert.match(home.html, /<base href="\/">/);
  assert.match(home.html, /<form action="\/es-mx\/sitio\/dictionary\.html"/);
  assert.match(home.html, /href="\/es-mx\/sitio\/word\/ase"/);
  assert.match(home.html, /href="\/es-mx\/sitio\/heritage\.html"/);
  assert.match(home.html, /href="\/es-mx\/sitio#latest"/);
  assert.match(home.html, /src="app\.js\?/);
  assert.match(home.html, /href="https:\/\/wa\.me\//);

  const dir = await render('dictionary/a', '?page=2');
  assert.equal(dir.statusCode, 200);
  assert.match(dir.html, /href="\/es-mx\/sitio\/dictionary\/a\?page=3"/);
  assert.match(dir.html, /href="\/es-mx\/sitio\/word\/[^"]+"/);
  assert.equal((await render('dictionary/a', '?page=9999')).statusCode, 404);
});

test('Spanish feature routes serve the same entries and keep the existing document gate', async () => {
  for (const [source, content] of [
    ['word/ase', /<h1[^>]*>Ase<\/h1>/],
    ['orisa/orunmila', /Òrúnmìlà/],
    ['odu/eji-ogbe.html', /Èjì Ogbè/],
    ['heritage/plants/akerejupon.html', /Palisota hirsuta/],
    ['oogun/latest', /class="oogun-library-hero"/],
    ['oogun-document.html', /id="oogun-document-root"/]
  ]) {
    const response = await render(source);
    assert.equal(response.statusCode, 200, source);
    assert.match(response.html, content);
  }
  const orisa = await render('orisa.html', '?id=orunmila');
  assert.equal(orisa.statusCode, 302);
  assert.equal(orisa.headers.Location, mount + '/orisa/orunmila');
  for (const path of ['access-manager.html', 'admin-analytics.html', 'oogun/sitemap', 'word/no-such-entry']) {
    assert.equal((await render(path)).statusCode, 404, path);
  }
  assert.equal((await render('oogun-document.html', '', 'POST')).statusCode, 405);
});

test('the published sitemap routes map to Spanish pages and the guides keep their separate routes', () => {
  let count = 0;
  for (const sitemap of ['pages', 'browse', 'dictionary', 'heritage', 'botanical', 'odu']) {
    const xml = fs.readFileSync('sitemap-' + sitemap + '.xml', 'utf8');
    for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const pathname = new URL(loc, origin).pathname;
      if (/^\/heritage\/(fr|pt|yo)\.html$/.test(pathname)) continue;
      assert.ok(pageRoute(decodeURIComponent(pathname.slice(1)) || 'index.html'), loc);
      count++;
    }
  }
  assert.ok(count > 4000);
  assert.ok(config.rewrites.some(route => route.source === '/es-mx/sitio/'));
  assert.ok(config.rewrites.some(route => route.destination === '/es-mx/index.html'));
  const guide = fs.readFileSync('es-mx/plantas-yoruba.html', 'utf8');
  assert.match(guide, /href="\/es-mx\/sitio\/heritage\/yoruba-leaves\.html#plant-directory"/);
  assert.match(guide, /href="\/heritage\/yoruba-leaves\.html" lang="en"/);
});
