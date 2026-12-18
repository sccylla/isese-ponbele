const {gunzipSync}=require('node:zlib');
const day=86400000;
const batches=[
  {key:'OOGUN_ADAYEBA25',parts:8,count:25,start:'2026-12-18T03:00:00Z',name:'Adayeba'}
];
let documents;
function load(){
  if(documents) return documents;
  const rows=[];
  for(const b of batches){
    const parts=Array.from({length:b.parts},(_,i)=>process.env[b.key+'_'+i]);
    if(!parts.some(Boolean)&&process.env.VERCEL_ENV!=='production')continue;
    if(parts.some(x=>!x))throw Error('Incomplete formula batch');
    const entries=JSON.parse(gunzipSync(Buffer.from(parts.join(''),'base64')).toString('utf8'));
    if(entries.length!==b.count)throw Error('Unexpected number of documents');
    entries.forEach((x,i)=>{
      const at=Date.parse(b.start)+Math.floor(i/5)*day;
      const date=new Date(at).toISOString().slice(0,10);
      rows.push({...x,at,date,sourceName:b.name,source:'scheduled',category:b.name,
        archiveDate:new Date(at).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).toUpperCase()});
    });
  }
  documents=rows.sort((a,b)=>b.at-a.at);
  return documents;
}
function released(now=Date.now()){return load().filter(x=>x.at<=now)}
function previews(now=Date.now()){
  return released(now).map(({id,title,subtitle,slug,source,sourceName,category,archiveDate,sample,date})=>
    ({id,title,subtitle,slug,source,sourceName,category,archiveDate,sample,date}));
}
module.exports={released,previews,loadedCount:()=>load().length};
