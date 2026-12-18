const words = require('./dictionary-data.json');
const {sorted, positions, browsePath} = require('../lib/dictionary.cjs');

const SITE = 'https://www.onisese.ng';
const bySlug = new Map(words.map(x => [x.slug, x]));
const byTerm = new Map(words.map(x => [String(x.term || '').toLowerCase(), x]));

function esc(v='') {
  return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function page(entry) {
  const position = positions.get(entry.slug);
  const neighbours = sorted.slice(Math.max(0,position.index-4),position.index+5).filter(word=>word.slug!==entry.slug);
  const browse = browsePath(position.letter, position.page);
  const canonical = SITE + '/word/' + encodeURIComponent(entry.slug);
  const title = entry.term + ' in Yoruba: Meaning and Pronunciation | Isese Ponbele';
  const desc = String(entry.meaning || entry.context || ('Meaning of ' + entry.term + ' in Yoruba')).slice(0,155);
  const related = (entry.related || []).map(name => {
    const match = byTerm.get(String(name).toLowerCase());
    const href = match ? '/word/' + encodeURIComponent(match.slug) : '/dictionary.html?q=' + encodeURIComponent(name);
    return '<a href="' + href + '">' + esc(name) + '</a>';
  }).join('');
  const variants = (entry.aliases || []).length
    ? '<div class="variants"><strong>Variants:</strong> ' + entry.aliases.map(esc).join(' · ') + '</div>' : '';
  const jsonLd = JSON.stringify({
    '@context':'https://schema.org',
    '@type':'DefinedTerm',
    name:entry.term,
    description:entry.meaning || entry.context || '',
    url:canonical,
    inDefinedTermSet:{'@type':'DefinedTermSet',name:'Isese Ponbele Yoruba Dictionary',url:SITE+'/dictionary.html'}
  }).replace(/</g,'\\u003c');

  return '<!doctype html><html lang="en"><head><link rel="preload" href="/assets/baloo-2-yo.woff2" as="font" type="font/woff2" crossorigin><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(title) + '</title><meta name="description" content="' + esc(desc) + '">' +
    '<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">' +
    '<link rel="canonical" href="' + esc(canonical) + '"><link rel="icon" type="image/webp" href="/assets/isese-ponbele-logo-polished.webp">' +
    '<meta name="twitter:card" content="summary"><meta property="og:image" content="https://www.onisese.ng/assets/isese-ponbele-logo-polished.webp"><meta property="og:type" content="article"><meta property="og:title" content="' + esc(title) + '">' +
    '<meta property="og:description" content="' + esc(desc) + '"><meta property="og:url" content="' + esc(canonical) + '">' +
    '<link rel="stylesheet" href="/styles.css?v=baloo-1"><script type="application/ld+json">' + jsonLd + '</script>' +
    '<style>.word-page{min-height:70vh;background:#ead8bc;padding:54px 0 70px}.word-shell{max-width:900px;margin:auto;padding:0 24px}.word-back{display:inline-flex;margin-bottom:24px;color:#81572c;text-decoration:none;font-weight:800;font-size:.78rem}.word-card{background:#fff8ed;border:1px solid #d5bd99;border-radius:12px;padding:clamp(26px,5vw,54px);box-shadow:0 18px 42px rgba(64,36,17,.08)}.word-type{font-size:.66rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:#9a682f}.word-title{font-family:var(--type);font-size:clamp(3rem,8vw,6rem);line-height:.9;margin:12px 0 24px;color:#31180b}.word-meaning{font-size:1.2rem;line-height:1.65;color:#30261e;font-weight:700}.word-context{font-size:1rem;line-height:1.7;color:#655444;margin-top:15px}.variants{margin-top:18px;color:#745532;line-height:1.6}.related{display:flex;flex-wrap:wrap;gap:8px;margin-top:28px}.related a{padding:8px 11px;border-radius:999px;background:#efe0c7;color:#664522;text-decoration:none;font-size:.72rem;font-weight:800}.word-note{margin-top:24px;padding-top:18px;border-top:1px solid #e3cfb0;color:#806c58;font-size:.72rem;line-height:1.6}@media(max-width:600px){.word-page{padding-top:30px}.word-shell{padding:0 15px}.word-card{padding:24px 18px}.word-meaning{font-size:1.05rem}}</style><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6737830482121192" crossorigin="anonymous"></script><link rel="stylesheet" href="/edition.css?v=baloo-1"></head><body>' +
    '<header class="site-header"><div class="container nav"><a class="brand" href="/"><img src="/assets/isese-ponbele-logo-polished.webp" alt="Isese Ponbele"><span class="brand-copy"><strong>ISESE PONBELE</strong><small>Yoruba Traditional Knowledge House</small></span></a><button class="menu-btn" type="button" aria-expanded="false" aria-label="Open navigation"><span></span></button><nav class="nav-links"><a href="/">Home</a><a href="/orisas.html">Orisa</a><a href="/oogun.html">Oogun & Iwosan</a><a href="/dictionary.html">Dictionary</a><a href="/store.html">Store</a></nav></div></header>' +
    '<script defer src="/reading.js"></script><main class="word-page"><div class="word-shell"><a class="word-back" href="/dictionary.html">← Yoruba Dictionary</a><article class="word-card">' +
    '<div class="word-type">' + esc(entry.partOfSpeech || entry.category || 'Yoruba word') + '</div>' +
    '<h1 class="word-title" lang="yo">' + esc(entry.term) + '</h1><p class="word-reading">Pronunciation · <span lang="yo">' + esc(entry.reading) + '</span> ' + esc(entry.ipa || '') + '</p><div class="word-meaning">' + esc(entry.meaning || '') + '</div>' +
    (entry.context ? '<div class="word-context">' + esc(entry.context) + '</div>' : '') + variants +
    (related ? '<div class="related">' + related + '</div>' : '') +
    '<div class="word-note">Pronunciation guides use Yoruba tone marks. Acute (á) marks high tone, grave (à) marks low tone, and an unaccented vowel has mid tone. Phonetic transcriptions appear between slashes where available. Meanings can vary by dialect, region and context.</div>' +
    '</article><nav class="related" aria-label="Browse dictionary words"><a href="' + esc(browse) + '">More words beginning with ' + esc(position.letter.toUpperCase()) + '</a>' +
    neighbours.map(word => '<a href="/word/' + encodeURIComponent(word.slug) + '">' + esc(word.term) + '</a>').join('') +
    '</nav></div></main><footer class="site-footer"><div class="container"><div class="footer-bottom"><span>© Isese Ponbele</span><span>Yoruba language • culture • traditional knowledge</span></div></div></footer></body></html>';
}

module.exports = (req,res) => {
  const slug = String(req.query.slug || '').replace(/^\/+|\/+$/g,'');
  const entry = bySlug.get(slug);
  if(!entry){
    res.statusCode = 404;
    res.setHeader('X-Robots-Tag','noindex, follow');
    res.setHeader('Content-Type','text/html; charset=utf-8');
    return res.end('<!doctype html><html><head><link rel="preload" href="/assets/baloo-2-yo.woff2" as="font" type="font/woff2" crossorigin><meta name="robots" content="noindex"><link rel="stylesheet" href="/styles.css?v=baloo-1"><title>Word not found</title><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6737830482121192" crossorigin="anonymous"></script><link rel="stylesheet" href="/edition.css?v=baloo-1"></head><body><p>Word not found. <a href="/dictionary.html">Open the Yoruba Dictionary</a>.</p></body></html>');
  }
  res.statusCode = 200;
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','public, max-age=0, s-maxage=86400, stale-while-revalidate=604800');
  res.setHeader('X-Robots-Tag','index, follow');
  res.end(page(entry));
};
