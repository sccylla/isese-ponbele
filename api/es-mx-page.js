const fs = require('node:fs/promises');
const path = require('node:path');
const dictionary = require('./dictionary');
const word = require('./word');
const orisa = require('./orisa');
const releases = require('./releases');

const origin = 'https://www.onisese.ng';
const staticPages = new Set([
  'index.html', 'about.html', 'consultation.html', 'credits.html', 'dictionary.html',
  'heritage.html', 'ifa.html', 'isese.html', 'odu-ifa.html', 'oogun.html',
  'oogun-document.html', 'orisas.html', 'orisa.html', 'store.html', 'yoruba-culture.html',
  'heritage/isese-calendar.html', 'heritage/learn-yoruba.html', 'heritage/yoruba-history.html',
  'heritage/yoruba-leaves.html', 'heritage/yoruba-names.html', 'heritage/yoruba-proverbs.html'
]);

const entryPage = /^(?:odu|heritage\/plants)\/[a-z0-9]+(?:-[a-z0-9]+)*\.html$/;
const publishedRecord = /^(word|orisa|oogun)\/([^/?#\\]{1,200})$/u;
const emptyPage = '<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><title>Página no encontrada</title></head><body><h1>Página no encontrada</h1><p><a href="/es-mx/sitio">Regresar a Isese Ponbele</a></p></body></html>';

function queryValue(input) {
  return typeof input === 'string' ? input : undefined;
}

function localize(html, source, res) {
  // A base URL keeps relative URLs for the existing media, CSS and script bundles working.
  const original = source === 'index.html' ? '/' : '/' + source;
  const sourceUrl = origin + original;
  const base = new URL('.', sourceUrl).pathname;
  const data = '<base href="' + origin + base + '"><meta name="isese-source-path" content="' +
    original.replace(/[&<>"']/g, encodeURIComponent) + '"><script defer src="/es-mx/interfaz.js?v=1"></script>';
  const headers = html.replace(/<html\b([^>]*)>/i, (_tag, attrs) =>
    '<html' + attrs.replace(/\s+lang\s*=\s*["'][^"']*["']/i, '') + ' lang="es-MX">');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // The fully translated Spanish guides are indexed in sitemap-es-mx.xml.
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  return res.end(headers.replace(/<head\b[^>]*>/i, '$&' + data));
}

function renderExisting(handler, req, res, source, query) {
  // These existing read-only handlers render HTML with setHeader, statusCode and end.
  const response = {
    statusCode: 200,
    setHeader(name, value) {
      if (name.toLowerCase() !== 'x-robots-tag') res.setHeader(name, value);
    },
    end(html) {
      res.statusCode = response.statusCode;
      return localize(/^<!doctype html>/i.test(html) ? html : emptyPage, source, res);
    }
  };
  return handler({ method: req.method, query }, response);
}

module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.statusCode = 405;
    return res.end('Método no permitido');
  }

  const source = queryValue(req.query?.source) ?? 'index.html';
  if (source === 'orisa.html') {
    const slug = queryValue(req.query?.id) || 'orunmila';
    res.statusCode = 302;
    res.setHeader('Location', /^[a-z-]+$/.test(slug)
      ? '/es-mx/sitio/orisa/' + encodeURIComponent(slug)
      : '/es-mx/sitio/orisas.html');
    return res.end();
  }
  if (source === 'dictionary' || /^dictionary\/(?:[a-z]|other)$/.test(source)) {
    const letter = source === 'dictionary' ? '' : source.slice('dictionary/'.length);
    return renderExisting(dictionary, req, res, source, {letter, page: queryValue(req.query?.page)});
  }

  const match = source.match(publishedRecord);
  if (match) {
    const [, area, slug] = match;
    // Sitemap output belongs to the original public XML route, never to this HTML view.
    if (!(area === 'oogun' && slug === 'sitemap')) {
      return renderExisting({word, orisa, oogun: releases}[area], req, res, source, {slug});
    }
  }

  if (staticPages.has(source) || entryPage.test(source)) {
    try {
      const html = await fs.readFile(path.join(process.cwd(), source), 'utf8');
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300');
      return localize(html, source, res);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  return res.end(emptyPage);
};
