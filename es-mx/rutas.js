(() => {
  const mount = '/es-mx/sitio';
  const origin = 'https://www.onisese.ng';
  const staticPages = new Set([
    'index.html', 'about.html', 'consultation.html', 'credits.html', 'dictionary.html',
    'heritage.html', 'ifa.html', 'isese.html', 'odu-ifa.html', 'oogun.html',
    'oogun-document.html', 'orisas.html', 'orisa.html', 'store.html', 'yoruba-culture.html',
    'heritage/isese-calendar.html', 'heritage/learn-yoruba.html', 'heritage/yoruba-history.html',
    'heritage/yoruba-leaves.html', 'heritage/yoruba-names.html', 'heritage/yoruba-proverbs.html'
  ]);

  function pageRoute(source) {
    if (staticPages.has(source) || /^(?:odu|heritage\/plants)\/[a-z0-9]+(?:-[a-z0-9]+)*\.html$/.test(source)) {
      return { file: source };
    }
    if (source === 'dictionary' || /^dictionary\/(?:[a-z]|other)$/.test(source)) {
      return { area: 'dictionary', letter: source.slice('dictionary/'.length) };
    }
    const record = /^(word|orisa|oogun)\/([^/?#\\]{1,200})$/u.exec(source);
    if (record && source !== 'oogun/sitemap') return { area: record[1], slug: record[2] };
    return null;
  }

  function localizedLink(raw, original, current) {
    if (!raw || raw === '#') return raw;
    if (raw.startsWith('#')) return current.pathname + current.search + raw;
    let url;
    try { url = new URL(raw, original); } catch { return raw; }
    if (!['http:', 'https:'].includes(url.protocol) ||
        ![original.hostname, 'www.onisese.ng', 'onisese.ng'].includes(url.hostname)) return raw;
    const pathname = url.pathname;
    if (pathname === '/' || pathname === '/index.html') return mount + url.search + url.hash;
    let source;
    try { source = decodeURIComponent(pathname.slice(1)); } catch { return raw; }
    if (pageRoute(source)) return mount + pathname + url.search + url.hash;
    return raw;
  }

  const routes = { mount, origin, pageRoute, localizedLink };
  if (typeof module === 'object' && module.exports) module.exports = routes;
  else window.ISESE_SPANISH_ROUTES = routes;
})();
