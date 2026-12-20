const fs = require('node:fs/promises');
const path = require('node:path');
const { parse } = require('parse5');
const { mount, origin, pageRoute, localizedLink } = require('../es-mx/rutas');
const dictionary = require('./dictionary');
const word = require('./word');
const orisa = require('./orisa');
const releases = require('./releases');

const emptyPage = '<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><title>Página no encontrada</title></head><body><h1>Página no encontrada</h1><p><a href="/es-mx/sitio">Regresar a Isese Ponbele</a></p></body></html>';

function queryValue(input) {
  return typeof input === 'string' ? input : undefined;
}

function localize(html, source, req, res) {
  const original = new URL(source === 'index.html' ? '/' : '/' + source, origin);
  const current = new URL(req.url || '/', origin);
  current.searchParams.delete('source');
  current.pathname = source === 'index.html' ? mount : mount + original.pathname;
  const edits = [];

  function replace(location, text) {
    edits.push({ start: location.startOffset, end: location.endOffset, text });
  }

  function visit(node) {
    const tag = node.sourceCodeLocation;
    if (node.tagName === 'html' && tag?.startTag) {
      if (tag.attrs?.lang) replace(tag.attrs.lang, 'lang="es-MX"');
      else edits.push({ start: tag.startTag.endOffset - 1, end: tag.startTag.endOffset - 1, text: ' lang="es-MX"' });
    }
    if (node.tagName === 'head' && tag?.startTag) {
      const data = '<base href="' + new URL('.', original).pathname + '">' +
        '<meta name="isese-source-path" content="' + escapeAttribute(original.pathname) + '">' +
        '<script defer src="/es-mx/rutas.js?v=2"></script><script defer src="/es-mx/interfaz.js?v=2"></script>';
      edits.push({ start: tag.startTag.endOffset, end: tag.startTag.endOffset, text: data });
    }

    const attribute = { a: 'href', area: 'href', form: 'action' }[node.tagName];
    const location = tag?.attrs?.[attribute];
    if (location && !node.attrs.some(attr => attr.name === 'hreflang')) {
      const raw = node.attrs.find(attr => attr.name === attribute).value;
      const next = localizedLink(raw, original, current);
      if (next !== raw) replace(location, attribute + '="' + escapeAttribute(next) + '"');
    }
    for (const child of node.childNodes || []) visit(child);
  }

  visit(parse(html, { sourceCodeLocationInfo: true }));
  edits.sort((a, b) => a.start - b.start);
  let output = '';
  let offset = 0;
  for (const edit of edits) {
    output += html.slice(offset, edit.start) + edit.text;
    offset = edit.end;
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  return res.end(output + html.slice(offset));
}

function escapeAttribute(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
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
      return localize(/^<!doctype html>/i.test(html) ? html : emptyPage, source, req, res);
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
  const route = pageRoute(source);
  if (route?.area === 'dictionary') {
    return renderExisting(dictionary, req, res, source, {letter: route.letter, page: queryValue(req.query?.page)});
  }
  if (route?.area) {
    return renderExisting({word, orisa, oogun: releases}[route.area], req, res, source, {slug: route.slug});
  }
  if (route?.file) {
    try {
      const html = await fs.readFile(path.join(process.cwd(), route.file), 'utf8');
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300');
      return localize(html, source, req, res);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  return res.end(emptyPage);
};
