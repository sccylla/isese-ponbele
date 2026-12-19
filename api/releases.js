const {previews,loadedCount}=require('../lib/releases.cjs');
const site='https://www.onisese.ng';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=x=>site+'/oogun/'+encodeURIComponent(x.slug);
const purpose=x=>String(x.subtitle||'').replace(/^\(|\)$/g,'').trim();
const logo='/assets/isese-ponbele-logo-polished.webp';
const wa=x=>'https://wa.me/2347047604452?text='+encodeURIComponent('Hello Isese Ponbele, I would like to buy an access code for '+x.title+' ('+x.id+'). Please send me the price and payment details.');
const gate=x=>'/oogun-document.html?id='+encodeURIComponent(x.id);
const materials=(x,detail=false)=>'<div class="formula-sample">'+(detail?'':'<div class="oogun-material-header"><strong>Àwọn èròjà</strong><span>Materials preview</span></div>')+((x.sample||[]).length?'<ul>'+x.sample.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul>':'<p class="oogun-no-sample">No materials preview available</p>')+'</div>';
const card=x=>'<article class="oogun-preview-card heritage-formula-card"><a class="oogun-card-identity" href="'+url(x)+'"><span class="oogun-seal" aria-hidden="true"><img src="'+logo+'" alt="" loading="lazy" width="46" height="46"></span><span class="oogun-category-pill">'+esc(x.category||'Òògùn')+'</span><span class="oogun-card-arrow" aria-hidden="true">↗</span></a><div class="oogun-card-content"><h3><a class="oogun-title-link" href="'+url(x)+'">'+esc(x.title)+'</a></h3>'+((purpose(x)&&purpose(x).toLowerCase()!==x.title.toLowerCase())?'<p class="oogun-card-purpose">'+esc(purpose(x))+'</p>':'')+materials(x)+'</div><a class="oogun-preview-action" href="'+url(x)+'"><span>View preview</span><span aria-hidden="true">→</span></a></article>';
const detail=x=>'<article class="oogun-detail heritage-formula-detail"><header class="oogun-detail-hero"><div class="oogun-hero-inner"><div class="oogun-detail-brand"><img src="'+logo+'" width="56" height="56" alt="Isese Ponbele"><span>'+esc(x.category||'Òògùn')+'</span></div><h1>'+esc(x.title)+'</h1>'+((purpose(x)&&purpose(x).toLowerCase()!==x.title.toLowerCase())?'<p class="oogun-detail-purpose">'+esc(purpose(x))+'</p>':'')+'</div></header><div class="oogun-detail-layout"><section class="oogun-paper"><h2 class="oogun-panel-title">Àwọn èròjà</h2><p class="oogun-panel-subtitle">Selected materials</p>'+materials(x,true)+'<div class="oogun-preview-rule"></div><p class="oogun-access-caption">Preparation and usage are reserved for paid access.</p></section><aside class="unlock-panel oogun-access-panel" aria-label="Formula access"><div class="oogun-lock-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/></svg></div><h2>Read the complete formula</h2><p>Buy an access code on WhatsApp or enter a code you already have.</p><a class="whatsapp-code-btn" href="'+esc(wa(x))+'" target="_blank" rel="noopener">Buy access code on WhatsApp</a><a class="oogun-enter-code" href="'+gate(x)+'">Enter access code</a></aside></div></article>';
module.exports=(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  const rows=previews();
  const slug=String(req.query?.slug||'');
  if(slug==='sitemap'){
    res.setHeader('Content-Type','application/xml; charset=utf-8');
    const page=(loc,date)=>'<url><loc>'+esc(loc)+'</loc>'+(date?'<lastmod>'+date+'</lastmod>':'')+'</url>';
    return res.end('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
      [page(site+'/oogun/latest',rows[0]?.date),...rows.map(x=>page(url(x),x.date))].join('\n')+'\n</urlset>');
  }
  const item=rows.find(x=>x.slug===slug);
  if(!item&&slug!=='latest'){
    res.statusCode=404;
    res.setHeader('X-Robots-Tag','noindex');
    return res.end('Document not found');
  }
  const title=item?item.title+' | Isese Ponbele':'Latest Òògùn formulas | Isese Ponbele';
  const description=item?item.title+' — '+(purpose(item)?purpose(item)+'. ':'')+'Explore the traditional materials preview and access the complete documentation.':'Discover the latest Yoruba Òògùn formulas and preview selected materials in the Isese Ponbele collection.';
  const canonical=item?url(item):site+'/oogun/latest';
  const related=rows.filter(x=>x!==item).slice(0,item?6:rows.length);
  const heading=item?detail(item):'<section class="oogun-library-hero"><div class="oogun-hero-inner"><div class="oogun-detail-brand"><img src="'+logo+'" width="56" height="56" alt="Isese Ponbele"><span>Òògùn &amp; Ìwòsàn</span></div><h1>Latest formulas</h1><p>Browse the newest additions to our traditional formula collection. Preview selected materials before purchasing access.</p><a class="oogun-hero-link" href="/oogun.html">Browse the full collection →</a></div></section>';
  const list=related.length?'<section><div class="oogun-archive-heading"><h2>'+(item?'Explore more formulas':'New additions')+'</h2>'+(!item?'<span class="oogun-result-count">'+related.length+' entries</span>':'')+'</div><div class="oogun-preview-grid">'+related.map(card).join('')+'</div></section>':'';
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag','index, follow');
  if(!item)res.setHeader('X-Library-Count',String(loadedCount()));
  res.end('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#25170f">'+
  '<title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="index,follow"><link rel="canonical" href="'+esc(canonical)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:image" content="'+site+'/assets/opon-ifa.webp">'+
  '<link rel="preload" href="/assets/baloo-2-yo.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css?v=baloo-1"><link rel="stylesheet" href="/edition.css?v=baloo-1"><link rel="stylesheet" href="/formula-samples.css?v=heritage-2"><link rel="icon" href="'+logo+'" type="image/webp"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6737830482121192" crossorigin="anonymous"></script></head>'+
  '<body class="oogun-release-page"><header class="heritage-release-header"><div class="container"><a class="brand" href="/"><img src="'+logo+'" width="48" height="48" alt=""><span>ISESE PONBELE</span></a><nav aria-label="Site navigation"><a href="/isese.html">Ìṣẹ̀ṣe</a><a href="/oogun.html">Òògùn</a><a href="/ifa.html">Ifá</a></nav></div></header>'+
  '<main class="heritage-release-main"><nav class="oogun-reader-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/oogun.html">Òògùn &amp; Ìwòsàn</a>'+(item?'<span>/</span><a href="/oogun/latest">Latest formulas</a>':'<span>/</span><span>Latest formulas</span>')+'</nav>'+heading+list+'</main><footer class="heritage-release-footer">© 2026 ISESE PONBELE · <a href="/oogun.html">Òògùn &amp; Ìwòsàn</a></footer></body></html>');
};
