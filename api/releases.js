const {previews,loadedCount}=require('../lib/releases.cjs');
const site='https://www.onisese.ng';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=x=>site+'/oogun/'+encodeURIComponent(x.slug);
const purpose=x=>x.subtitle.replace(/^\(|\)$/g,'');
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
  const title=item?item.title+' | Isese Ponbele':'Latest Oogun formulas | Isese Ponbele';
  const description=item?purpose(item)+'. Selected materials include '+item.sample.join(' and ')+'. Paid access code required for the full document.':'Browse the latest additions to the Isese Ponbele Oogun Library. Preview selected materials before buying an access code.';
  const canonical=item?url(item):site+'/oogun/latest';
  const links=rows.filter(x=>x!==item).slice(0,item?5:rows.length).map(x=>
    `<li><a href="${url(x)}">${esc(x.title)}</a><br>${esc(purpose(x))} · <time datetime="${x.date}">${x.archiveDate}</time></li>`).join('');
  const section=item?`<p>${esc(item.sourceName)} · <time datetime="${item.date}">${item.archiveDate}</time></p>
    <h1>${esc(item.title)}</h1><p>${esc(item.subtitle)}</p>
    <div class="formula-sample"><strong>Selected materials</strong><ul>${item.sample.map(m=>'<li>'+esc(m)+'</li>').join('')}</ul></div>
    <p><strong>Paid access code required</strong></p>
    <a class="btn btn-dark" href="/oogun-document.html?id=${encodeURIComponent(item.id)}">Buy or enter access code →</a>`:
    '<h1>Latest Oogun formulas</h1><p>Preview selected materials for free. A paid access code is required to open a document.</p>';
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag','index, follow');
  if(!item)res.setHeader('X-Library-Count',String(loadedCount()));
  res.end(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title><meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${site}/assets/opon-ifa.webp">
  <link rel="stylesheet" href="/styles.css?v=baloo-1"><link rel="stylesheet" href="/edition.css?v=baloo-1"><link rel="stylesheet" href="/formula-samples.css?v=paid-1">
  <link rel="icon" href="/assets/isese-ponbele-logo-polished.webp">
  <style>.browse-shell{max-width:860px;margin:auto;padding:32px 5% 70px;overflow-wrap:anywhere}.browse-shell nav{margin-bottom:36px}.browse-shell h1{font-size:clamp(28px,5vw,50px)}.browse-shell p{margin:14px 0}.browse-shell a.btn{color:#fff2d6}.browse-shell ol{list-style:none;padding:0}.browse-shell ol li{padding:16px 0;border-bottom:1px solid #d5c9b5}.browse-shell li a{font-size:20px;font-weight:700}.browse-shell h2{margin:36px 0 0}</style>
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6737830482121192" crossorigin="anonymous"></script>
  </head><body><main class="browse-shell"><nav><a href="/">Isese Ponbele</a> / <a href="/oogun.html">Oogun Library</a>${item?' / <a href="/oogun/latest">Latest formulas</a>':''}</nav>
  <article>${section}</article>${links?'<h2>'+(item?'More formulas':'New releases')+'</h2><ol>'+links+'</ol>':''}
  <p><a href="/oogun.html">Browse the full Oogun Library →</a></p></main></body></html>`);
};
