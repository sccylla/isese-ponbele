(async()=>{
  let C=window.OOGUN_CATALOG||[];
  try{
    const r=await fetch("/api/oogun?catalog=iwosan2",{headers:{"Accept":"application/json"}});
    if(r.ok){
      const data=await r.json();
      const ids=new Set(C.map(x=>x.id));
      C=[...C,...(data.entries||[]).filter(x=>!ids.has(x.id))];
    }
  }catch(e){}
  const esc=v=>String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
  const plain=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const categoryOrder=["Health & Ìwòsàn","Protection","Wealth & Favour","Awíṣe & Command","Love & Attraction","Victory & Defence","Travel & Weather","General Oogun"];
  const categoryOf=x=>{
    const t=plain([x.title,x.titleEnglish,x.subtitle,x.preview,x.contentPreview,x.sourceName].join(" "));
    if(x.source==="iwosan2") return "Health & Ìwòsàn";
    if(/(awise|afohunse|apase|asoribe|olugbohun|mayehun|ase inu|command|utterance|voice|word|statement)/.test(t)) return "Awíṣe & Command";
    if(/(aabo|idaabobo|protect|protection|isori|ikujenjo|magun|attack|harmful|death|iku|sudden attack)/.test(t)) return "Protection";
    if(/(isegun|segun|victory|overcom|opposition|revolt|enemy|defence|defense)/.test(t)) return "Victory & Defence";
    if(/(owo|money|wealth|financial|prosper|gbese|debt|ola|aje|favour|favor|anu|isore)/.test(t)) return "Wealth & Favour";
    if(/(ife|love|attract|afeeri|aferi|obinrin|iyawo|husband|wife|sentiment|eyonu|arisoyin)/.test(t)) return "Love & Attraction";
    if(/(ojo|rain|iji|storm|irinajo|travel|journey|ode|hunting)/.test(t)) return "Travel & Weather";
    return "General Oogun";
  };
  const mixEntries=items=>{
    const sourceOrder=["baba","iwosan2","awise"];
    const buckets=new Map();
    items.forEach(x=>{
      const key=x.source||"other";
      if(!buckets.has(key)) buckets.set(key,[]);
      buckets.get(key).push(x);
    });
    const keys=[...sourceOrder.filter(k=>buckets.has(k)),...[...buckets.keys()].filter(k=>!sourceOrder.includes(k))];
    const mixed=[];
    let more=true;
    while(more){
      more=false;
      keys.forEach(k=>{
        const bucket=buckets.get(k);
        if(bucket&&bucket.length){mixed.push(bucket.shift());more=true;}
      });
    }
    return mixed;
  };
  C=mixEntries(C.map(x=>({...x,category:x.category||categoryOf(x)})));
  const HOME_ORDER=[...C];
  const ARCHIVE_DATE="08 OCT 2026";
  const whatsappUrl=x=>"https://wa.me/2347047604452?text="+encodeURIComponent("Hello Isese Ponbele, I need an access code for the Oogun document: "+x.title);
  const whatsappIcon='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.1 4.2a11.5 11.5 0 0 0-9.9 17.4L4.5 27.8l6.4-1.7a11.5 11.5 0 1 0 5.2-21.9Zm0 20.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.8 1 1-3.7-.2-.4a9.4 9.4 0 1 1 8.7 4.8Zm5.2-7c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-4-3.4-.3-.5.3-.5.8-1.7.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>';
  // Public excerpts only. Keep access-controlled content out of the catalogue.
  const samples = {
"iwosan2-001": {
"items": [
"Male pawpaw flowers"
]
},
"iwosan2-002": {
"items": [
"Efo Gbure"
]
},
"iwosan2-003": {
"items": [
"Ewe Apasa"
]
},
"iwosan2-004": {
"items": [
"Lime peel"
]
},
"iwosan2-005": {
"items": [
"Ewe Odundun"
]
},
"iwosan2-006": {
"items": [
"Snail water"
]
},
"iwosan2-007": {
"items": [
"Akogun"
]
},
"iwosan2-008": {
"items": [
"Ewe Efinrin"
]
},
"iwosan2-009": {
"items": [
"Cassava"
]
},
"iwosan2-010": {
"items": [
"Salt"
]
},
"iwosan2-011": {
"items": [
"Ewu Ogan"
]
},
"iwosan2-012": {
"items": [
"Bitter kola"
]
},
"iwosan2-013": {
"items": [
"Foreign liquor"
]
},
"iwosan2-014": {
"items": [
"Kola or Olooji"
]
},
"iwosan2-015": {
"items": [
"Aluko feather"
]
},
"iwosan2-016": {
"items": [
"Aidan"
]
},
"iwosan2-017": {
"items": [
"Pandoro bark"
]
},
"iwosan2-018": {
"items": [
"Ewe Koropo"
]
},
"iwosan2-019": {
"items": [
"Bara"
]
},
"iwosan2-020": {
"items": [
"Egbo Sapo"
]
},
"iwosan2-021": {
"items": [
"Unripe plantain"
]
},
"iwosan2-022": {
"items": [
"Eso Pandoro"
]
},
"iwosan2-023": {
"items": [
"Sugar cubes"
]
},
"iwosan2-024": {
"items": [
"Beef"
]
},
"iwosan2-025": {
"items": [
"Urine"
]
},
"iwosan2-026": {
"items": [
"Ata leaves"
]
},
"iwosan2-027": {
"items": [
"Ata Ijosi"
]
},
"iwosan2-028": {
"items": [
"Ewedu"
]
},
"iwosan2-029": {
"items": [
"Ewe Ailu"
]
},
"iwosan2-030": {
"items": [
"Omo Atare"
]
},
"iwosan2-031": {
"items": [
"Unripe plantain"
]
},
"iwosan2-032": {
"items": [
"Ejirin"
]
},
"iwosan2-033": {
"items": [
"Epo Idin"
]
},
"iwosan2-034": {
"items": [
"Ikumu Ojia"
]
},
"iwosan2-035": {
"items": [
"Eja Aro"
]
},
"iwosan2-036": {
"items": [
"Male duck blood"
]
},
"iwosan2-037": {
"items": [
"Obu Otoyo"
]
},
"iwosan2-038": {
"items": [
"Ewe Oparun"
]
},
"iwosan2-039": {
"items": [
"Bitter leaves"
]
},
"iwosan2-040": {
"items": [
"Egbo Orin"
]
},
"iwosan2-041": {
"items": [
"Oronro Malu"
]
},
"iwosan2-042": {
"items": [
"Awusa bark"
]
},
"iwosan2-043": {
"items": [
"Iyeye bark"
]
},
"iwosan2-044": {
"items": [
"Ewe Iyalode Funfun"
]
},
"iwosan2-045": {
"items": [
"Bara"
]
},
"iwosan2-046": {
"items": [
"Ewe Egele"
]
},
"iwosan2-047": {
"items": [
"Inabiri root"
]
},
"iwosan2-048": {
"items": [
"Corn silk"
]
},
"iwosan2-049": {
"items": [
"Sugar cubes"
]
},
"iwosan2-050": {
"items": [
"Coconut water"
]
},
"iwosan2-051": {
"items": [
"White onion"
]
},
"iwosan2-052": {
"items": [
"Egbo Tude"
]
},
"iwosan2-053": {
"items": [
"Ewe Botuje"
]
},
"iwosan2-054": {
"items": [
"Corn silk"
]
},
"iwosan2-055": {
"items": [
"Sugar cubes"
]
},
"iwosan2-056": {
"items": [
"Eru Alamo"
]
},
"iwosan2-057": {
"items": [
"Black soap"
]
},
"iwosan2-058": {
"items": [
"Guava leaves"
]
},
"iwosan2-059": {
"items": [
"Ifon root"
]
},
"iwosan2-060": {
"items": [
"Ewe Lapalapa Funfun"
]
},
"iwosan2-061": {
"items": [
"Garlic"
]
},
"iwosan2-062": {
"items": [
"Akerejupon fruit"
]
},
"iwosan2-063": {
"items": [
"Ewe Akoko"
]
},
"iwosan2-064": {
"items": [
"Neem leaves"
]
},
"iwosan2-065": {
"items": [
"Ipeta bark"
]
},
"iwosan2-066": {
"items": [
"Kola nuts"
]
},
"iwosan2-067": {
"items": [
"Egbo Iyere"
]
},
"iwosan2-068": {
"items": [
"Pear seeds"
]
},
"iwosan2-069": {
"items": [
"Epakun"
]
},
"iwosan2-070": {
"items": [
"Ewe Yunyun"
]
},
"iwosan2-071": {
"items": [
"Onion"
]
},
"iwosan2-072": {
"items": [
"Laali leaves"
]
},
"iwosan2-073": {
"items": [
"Turtle shell"
]
},
"iwosan2-074": {
"items": [
"Omo Atare"
]
},
"iwosan2-075": {
"items": [
"Orombo"
]
},
"iwosan2-076": {
"items": [
"Wild honey"
]
},
"iwosan2-077": {
"items": [
"Aloe vera"
]
},
"iwosan2-078": {
"items": [
"Ororo egg"
]
},
"iwosan2-079": {
"items": [
"Ewe Ma-fowo-kan-omo-mi"
]
},
"iwosan2-080": {
"items": [
"Iru Woro"
]
},
"iwosan2-081": {
"items": [
"Pandoro bark"
]
},
"iwosan2-082": {
"items": [
"Pandoro bark"
]
},
"iwosan2-083": {
"items": [
"Egusi Bara"
]
},
"iwosan2-084": {
"items": [
"Efo Ebolo"
]
},
"iwosan2-085": {
"items": [
"Baobab bark"
]
},
"iwosan2-086": {
"items": [
"Botuje seeds"
]
},
"iwosan2-087": {
"items": [
"Palm oil"
]
},
"iwosan2-088": {
"items": [
"Ginger"
]
},
"iwosan2-089": {
"items": [
"Isirigu root"
]
},
"iwosan2-090": {
"items": [
"Tomato leaves"
]
},
"iwosan2-091": {
"items": [
"Epo Igi Jebo"
]
},
"iwosan2-092": {
"items": [
"Bomubomu fruit"
]
},
"iwosan2-093": {
"items": [
"Enu Opire"
]
},
"iwosan2-094": {
"items": [
"Sawerepepe fruit"
]
},
"iwosan2-095": {
"items": [
"Black soap"
]
},
"iwosan2-096": {
"items": [
"Dog bone"
]
},
"iwosan2-097": {
"items": [
"Iyere"
]
},
"iwosan2-098": {
"items": [
"Ewe Ipin"
]
},
"iwosan2-099": {
"items": [
"Bitter-leaf root"
]
},
"iwosan2-100": {
"items": [
"Ogede Omimi"
]
},
"iwosan2-101": {
"items": [
"Abo Alangba"
]
},
"iwosan2-102": {
"items": [
"Ewe Awede"
]
},
"iwosan2-103": {
"items": [
"Eso Lapa Funfun"
]
},
"iwosan2-104": {
"items": [
"Ewe Ojiji"
]
},
"iwosan2-105": {
"items": [
"Ewe Doro"
]
},
"iwosan2-106": {
"items": [
"Abere"
]
},
"iwosan2-107": {
"items": [
"Egbo Akogun"
]
},
"iwosan2-108": {
"items": [
"Ewe Bomubomu"
]
},
"iwosan2-109": {
"items": [
"Obu Otoyo"
]
},
"iwosan2-110": {
"items": [
"Oruwo root"
]
},
"iwosan2-111": {
"items": [
"Cashew leaves"
]
},
"iwosan2-112": {
"items": [
"Black soap"
]
},
"iwosan2-113": {
"items": [
"Fresh bitter leaf"
]
},
"iwosan2-114": {
"items": [
"Eso Isin"
]
},
"iwosan2-115": {
"items": [
"Sugar cubes"
]
},
"iwosan2-116": {
"items": [
"Shea butter"
]
},
"iwosan2-117": {
"items": [
"Egbo Tude"
]
},
"iwosan2-118": {
"items": [
"Eru Alamo"
]
},
"iwosan2-119": {
"items": [
"Ripe plantain"
]
},
"iwosan2-120": {
"items": [
"Lime juice"
]
},
"iwosan2-121": {
"items": [
"Alubosa Onisu Funfun"
]
},
"iwosan2-122": {
"items": [
"Pear seeds"
]
},
"iwosan2-123": {
"items": [
"Bara"
]
},
"iwosan2-124": {
"items": [
"Onion"
]
},
"iwosan2-125": {
"items": [
"Mango leaves"
]
},
"iwosan2-126": {
"items": [
"Tude root"
]
},
"iwosan2-127": {
"items": [
"Corn silk"
]
},
"iwosan2-128": {
"items": [
"Ewe Bomubomu"
]
},
"iwosan2-129": {
"items": [
"Baobab bark"
]
},
"iwosan2-130": {
"items": [
"Egbo Ako Ibepe"
]
},
"iwosan2-131": {
"items": [
"Obi Abata"
]
},
"iwosan2-132": {
"items": [
"Elulu bird"
]
},
"iwosan2-133": {
"items": [
"Grofa leaves"
]
},
"iwosan2-134": {
"items": [
"Atare"
]
},
"iwosan2-135": {
"items": [
"Unripe pineapple"
]
},
"iwosan2-136": {
"items": [
"Unripe plantain"
]
},
"iwosan2-137": {
"items": [
"Mango seeds"
]
},
"iwosan2-138": {
"items": [
"Avocado seed"
]
},
"iwosan2-139": {
"items": [
"Avocado seed"
]
},
"iwosan2-140": {
"items": [
"Garlic"
]
},
"iwosan2-141": {
"items": [
"Bitter kola"
]
},
"iwosan2-142": {
"items": [
"Ginger"
]
},
"iwosan2-143": {
"items": [
"Scent leaves"
]
},
"iwosan2-144": {
"items": [
"Aloe vera"
]
},
"iwosan2-145": {
"items": [
"Vegetable leaves"
]
},
"iwosan2-146": {
"items": [
"Pawpaw leaves"
]
},
"iwosan2-147": {
"items": [
"Ginger"
]
},
"iwosan2-148": {
"items": [
"Corn silk"
]
},
"iwosan2-149": {
"items": [
"Lime orange"
]
},
"iwosan2-150": {
"items": [
"Garlic"
]
},
"iwosan2-151": {
"items": [
"Dried pawpaw leaves"
]
},
"iwosan2-152": {
"items": [
"Honey"
]
},
"iwosan2-153": {
"items": [
"Onion"
]
},
"iwosan2-154": {
"items": [
"Lime juice"
]
},
"iwosan2-155": {
"items": [
"Guava leaves"
]
},
"iwosan2-156": {
"items": [
"Okra"
]
},
"iwosan2-157": {
"items": [
"White onion"
]
},
"iwosan2-158": {
"items": [
"Bitter kola"
]
},
"iwosan2-159": {
"items": [
"Ginger"
]
},
"iwosan2-160": {
"items": [
"Honey"
]
},
"iwosan2-161": {
"items": [
"Olive oil"
]
},
"iwosan2-162": {
"items": [
"Bird pepper"
]
},
"iwosan2-163": {
"items": [
"Palm kernel seeds"
]
},
"iwosan2-164": {
"items": [
"Pumpkin leaves"
]
},
"iwosan2-165": {
"items": [
"Aloe vera gel"
]
},
"iwosan2-166": {
"items": [
"Ginger"
]
},
"iwosan2-167": {
"items": [
"Egbo Igi Epin"
]
},
"iwosan2-168": {
"items": [
"Atapari-obuko root"
]
},
"iwosan2-169": {
"items": [
"Red Omonigelegele"
]
},
"iwosan2-170": {
"items": [
"Ipeta"
]
},
"iwosan2-171": {
"items": [
"Ewe Ipin"
]
},
"iwosan2-172": {
"items": [
"Atare"
]
},
"iwosan2-173": {
"items": [
"Epo Pupa"
]
},
"iwosan2-174": {
"items": [
"Asunwon sap"
]
},
"iwosan2-175": {
"items": [
"Eso Tagiri"
]
},
"iwosan2-176": {
"items": [
"Ewe Ato"
]
},
"iwosan2-177": {
"items": [
"Lime juice"
]
},
"iwosan2-178": {
"items": [
"Atare"
]
},
"iwosan2-179": {
"items": [
"Awusa root"
]
},
"iwosan2-180": {
"items": [
"Awusa leaves"
]
},
"iwosan2-181": {
"items": [
"Ori"
]
},
"iwosan2-182": {
"items": [
"Epa Ikun"
]
},
"iwosan2-183": {
"items": [
"Aidan fruit"
]
},
"iwosan2-184": {
"items": [
"Neem root"
]
},
"iwosan2-185": {
"items": [
"Ewe Ailu"
]
},
"iwosan2-186": {
"items": [
"Cloves"
]
},
"iwosan2-187": {
"items": [
"Bagaruwa"
]
},
"iwosan2-188": {
"items": [
"Cloves"
]
},
"iwosan2-189": {
"items": [
"Guava leaves"
]
},
"iwosan2-190": {
"items": [
"Coconut"
]
},
"awise-1": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-2": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-3": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-4": {
"items": [
"Irawo Ile leaves",
"Jeminiho leaves"
]
},
"awise-5": {
"items": [
"Fox bone"
]
},
"awise-6": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-7": {
"items": [
"Fresh okete tongue"
]
},
"awise-8": {
"items": [
"Palm oil",
"Akese wool"
]
},
"awise-9": {
"items": [
"Oka head with Ase"
]
},
"awise-10": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-11": {
"items": [
"Ataare",
"Lime leaf"
]
},
"awise-12": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-13": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-14": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-15": {
"items": [
"chameleon",
"red ata ijosin"
]
},
"awise-16": {
"items": [
"Grass from a grave"
]
},
"awise-17": {
"items": [
"Ram horn",
"Bitter leaves"
]
},
"awise-18": {
"items": [
"Yanrin leaves"
]
},
"awise-19": {
"items": [
"Chameleon tail"
]
},
"awise-20": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-21": "Description only. This entry covers the traditional purpose without preparation or usage.",
"awise-22": {
"items": [
"Broom tips",
"Ataare"
]
},
"awise-23": {
"items": [
"Kola nut",
"Ataare"
]
},
"awise-24": {
"items": [
"Bean cake",
"Kuluso"
]
},
"awise-25": {
"items": [
"oniyemiye leaves",
"akoko leaves"
]
},
"baba-3": {
"items": [
"Ewe gbegi"
],
"note": "The leaves are ground for a bathing soap."
},
"baba-4": "Description only. This entry covers the traditional purpose without preparation or usage.",
"baba-5": {
"items": [
"Ewe ijokun",
"Ewe ibo"
],
"note": "The leaves are used in an amulet."
},
"baba-7": {
"items": [
"Ewe Oorungo",
"Eedu Oju Aro"
],
"note": "The leaves are pounded for a soap preparation."
},
"baba-8": {
"items": [
"A cow horn",
"One large snail"
],
"note": "The preparation is kept in a horn."
},
"baba-9": {
"items": [
"Atare seeds",
"Maize grains"
],
"note": "Atare seeds and maize are ground into powder."
},
"baba-10": {
"items": [
"Ewe gbure",
"Water"
],
"note": "The preparation begins with Gbure leaves in water."
},
"baba-12": {
"items": [
"Ewe ajeobale",
"Atare"
],
"note": "The leaves are arranged for an amulet."
},
"baba-13": "Description only. This entry covers the traditional purpose without preparation or usage.",
"baba-14": {
"items": [
"Ewe eti ologbo",
"Ewe jiwinni"
],
"note": "The two leaves are pounded together."
},
"baba-15": {
"items": [
"Ose dudu",
"Alubosa elewe"
],
"note": "The preparation starts with black soap and leafy onion."
},
"baba-16": "Description only. This entry covers the traditional purpose without preparation or usage.",
"baba-17": "Spoken Ayajo. The materials vary with the purpose of the recitation.",
"baba-18": "A description of Kanako and its connection to Egbe. No complete formula is available.",
"baba-20": {
"items": [
"Ewe sawerepepe",
"Ewe etiponla"
],
"note": "The formula includes powder."
},
"baba-21": {
"items": [
"Ewe rerinkomi"
],
"note": "Rerinkomi leaves are pounded first."
},
"baba-22": {
"items": [
"Ewe disoke",
"Ewe wonjo"
],
"note": "The two leaves are pounded together."
},
"baba-23": "Description only. This entry covers the traditional purpose without preparation or usage.",
"baba-24": "Description only. This entry covers the traditional purpose without preparation or usage.",
"baba-25": {
"items": [
"Egbo obi abata",
"Egbo orogbo"
],
"note": "The roots are pounded together."
},
"baba-26": {
"items": [
"Ewe amoniseni",
"Ewe jeminiho"
]
},
"baba-27": {
"items": [
"Ewe ina pupa",
"Ewe esisi"
]
},
"baba-28": {
"items": [
"Owo eyo",
"Ewe daiko"
]
},
"baba-30": {
"items": [
"Ewe asawawa",
"Ewe ojuusaju"
],
"note": "The preparation starts with four kinds of leaves."
},
"baba-32": {
"items": [
"Alubosa elewe",
"Ose dudu"
],
"note": "The leafy onion is pounded first."
},
"baba-41": {
"items": [
"Oruka baba",
"Ewe apada tutu"
],
"note": "The formula includes powder."
},
"baba-43": {
"items": [
"Ewe Eyinolobe tutu",
"Isu"
]
},
"baba-44": {
"items": [
"Epo Orogbo"
]
},
"baba-45": {
"items": [
"Ewe Kileefimise"
]
},
"baba-46": {
"items": [
"Iyerosun",
"Opon Ifa"
],
"note": "Iyerosun is spread on the Opon Ifa."
},
"baba-50": {
"items": [
"Leaves gathered from a farm"
],
"note": "Leaves are gathered from both sides of a farm."
},
"baba-51": {
"items": [
"Ako Alangba",
"Abo Alangba"
],
"note": "The formula includes soap."
},
"baba-53": {
"items": [
"Adigbonoku",
"Omo Atare"
]
},
"baba-54": {
"items": [
"Isu Koko",
"Ori Oka"
]
},
"baba-55": {
"items": [
"Okete oojo",
"Pelepele"
]
},
"baba-57": {
"items": [
"Eso Ako Ibepe OR Ewe Bara",
"Omi"
],
"note": "The preparation starts with grinding."
},
"baba-61": {
"items": [
"Ewe Orijin oojo",
"Ewe Ewuro oojo"
],
"note": "The formula includes soap."
},
"baba-62": {
"items": [
"Ado",
"Cloth"
]
},
"baba-63": {
"items": [
"Obi Alawe",
"Abere"
]
},
"baba-65": {
"items": [
"Ewe Ako Emido",
"Eepo Igba"
],
"note": "The formula includes powder."
},
"baba-67": {
"items": [
"Ewe Igbayinrin",
"Iru"
],
"note": "Ewe Igbayinrin is ground first."
},
"baba-71": {
"items": [
"Eso Ibepe ti Eye jeku lori igi"
],
"note": "The formula includes powder."
},
"baba-72": {
"items": [
"Ewe Sawerepepe oojo",
"Ori Alangba oojo"
],
"note": "The formula includes soap."
},
"baba-73": {
"items": [
"Ewe Orijin",
"Eja Aro Gbigbe"
],
"note": "The preparation is divided into stages."
},
"baba-74": {
"items": [
"Ewe Aduro Sasa",
"Ori Olongbo to ni irun"
],
"note": "The formula includes soap."
},
"baba-75": {
"items": [
"Ewe Ewuro oojo",
"Ewe Ajeobale oojo"
],
"note": "The formula includes soap."
},
"baba-76": {
"items": [
"Eepo Obo",
"Eepo Igi Nla"
],
"note": "The formula includes powder."
},
"baba-77": {
"items": [
"Ewe Anu",
"Ewe Ola"
],
"note": "The leaves are dried first."
},
"baba-78": {
"items": [
"Eye Alapandede",
"Odidi Atare"
],
"note": "The formula includes powder."
},
"baba-79": {
"items": [
"Esuru Pupa",
"Ako Alangba"
],
"note": "The preparation begins with drying."
},
"baba-80": {
"items": [
"Odidi Opolo Gbigbe",
"Epo Obo"
],
"note": "The formula includes soap."
},
"baba-81": {
"items": [
"Ewe Ewuro oojo tikoluju",
"Adin"
],
"note": "The formula includes soap."
},
"baba-82": {
"items": [
"Ewe Omisinmisin Olokun",
"Omi Agbon"
]
},
"baba-83": {
"items": [
"Eha Ide",
"Eha Oje"
]
},
"baba-84": {
"items": [
"Eru Alamo",
"Epo Obo"
]
},
"baba-85": {
"items": [
"Eru Alamo",
"Epo Obo"
]
},
"baba-86": {
"items": [
"Ewe Misinmisin Gogoro"
]
},
"baba-87": {
"items": [
"Eru Alamo",
"Kerewu"
]
},
"baba-88": {
"items": [
"Epo Obo"
]
},
"baba-89": {
"items": [
"Ewe Esinsin Funfun",
"Ewe Birana"
]
},
"baba-90": {
"items": [
"Imi Ojo Pupa",
"Eru Alamo"
]
},
"baba-91": "Description only. This entry covers the traditional purpose without preparation or usage.",
"baba-92": {
"items": [
"Aran Ope Gbigbe",
"Eru Alamo"
]
},
"baba-93": {
"items": [
"Epo Obo",
"Ikun Ojia"
],
"note": "The formula includes soap."
},
"baba-94": {
"items": [
"Epo Obo",
"Ose Dudu"
],
"note": "Epo Obo is pounded first."
},
"baba-95": {
"items": [
"Ori Aparo",
"Eru Alamo"
],
"note": "The formula includes soap."
},
"baba-96": {
"items": [
"Efun",
"Osun"
],
"note": "The formula includes soap."
},
"baba-97": {
"items": [
"Enu Opiye",
"Oju Ologbo / Eso Werenjeje"
],
"note": "The formula includes soap."
},
"baba-98": {
"items": [
"Ikun Ojia",
"Epo Obo"
],
"note": "The formula includes soap."
},
"baba-99": {
"items": [
"Ewe Ajeobale",
"Ewe Iyalode Funfun"
],
"note": "The formula includes soap."
},
"baba-100": {
"items": [
"Ewe Mafiowokan Omomi",
"Ewe Oparun"
],
"note": "The formula includes soap."
},
"baba-101": {
"items": [
"Ewe Oparun / Ewe Pabirun",
"Epo Obo"
],
"note": "The formula includes soap."
},
"baba-102": {
"items": [
"Epo Obo",
"Ewe Bomubomu"
],
"note": "The formula includes soap."
},
"baba-103": {
"items": [
"Iyagbe Ayekoto",
"Eku Asin Gbigbe"
]
},
"baba-104": {
"items": [
"Ewe Mafiowokan Omomi",
"Ewe Ajeobale"
],
"note": "The formula includes soap."
},
"baba-105": {
"items": [
"Ewe Bobo Awodi",
"Ewe Yanrin"
],
"note": "The formula includes soap."
},
"baba-106": {
"items": [
"Eso Bomubomu OR Oje Omu",
"Ifun Pepeye"
]
},
"baba-107": {
"items": [
"Ewe Tude",
"Egbo Tude"
],
"note": "The formula includes soap."
},
"baba-108": {
"items": [
"Ori Oka",
"Epo Obo"
]
},
"baba-109": {
"items": [
"Ewe Etiponla",
"Ewe Alupaida"
],
"note": "The formula includes soap."
},
"baba-110": {
"items": [
"Igbin Apinu",
"Eru Oju Aro"
],
"note": "The formula includes soap."
},
"baba-111": {
"items": [
"Epo Obo"
],
"note": "Epo Obo is ground first."
},
"baba-112": {
"items": [
"Oju Oro",
"Osibata"
],
"note": "The formula includes soap."
},
"baba-113": {
"items": [
"Epo Obo",
"Ewe Ajeobale"
],
"note": "The formula includes soap."
},
"baba-114": {
"items": [
"Eso Akoko"
],
"note": "The formula includes powder."
},
"baba-115": {
"items": [
"Ori Oka ti oni Ase lenu",
"Iru Oga"
]
},
"baba-116": {
"items": [
"Ewe Abamoda",
"Ewe Alupaida"
]
},
"baba-117": {
"items": [
"Eran Ewure ti o ti bimo ri",
"Ojuda / cord"
]
},
"baba-118": {
"items": [
"Digi",
"Afomo Igikigi"
]
},
"baba-119": {
"items": [
"Odidi Igun",
"Odidi Akala"
]
},
"baba-120": {
"items": [
"Ileke Itun",
"Ileke Ifa"
]
},
"baba-121": {
"items": [
"Ori Ikun",
"Odidi Atare"
],
"note": "The formula includes powder."
},
"baba-122": {
"items": [
"Ori Panduku Ako",
"Eye Ologesa"
],
"note": "The formula includes powder."
},
"baba-123": {
"items": [
"Odidi Panduku",
"Ori Ijimere"
],
"note": "The materials are arranged in three sets."
},
"baba-124": "The Ese Ifa mentions Eku and Eja in connection with the covenant.",
"baba-126": {
"items": [
"Ewe Orijin",
"Omonigedegede Tutu"
],
"note": "The formula includes a soap and a powder."
},
"baba-128": {
"items": [
"Ose",
"Oyin"
]
},
"baba-129": {
"items": [
"Eyele",
"Agbebo Adie"
]
},
"baba-131": {
"items": [
"Isawuru",
"Ewe Oniyemeye"
]
},
"baba-133": {
"items": [
"Okuta Idaro",
"Ado Ijamo"
],
"note": "Okuta Idaro is ground first."
},
"baba-136": {
"items": [
"Okan Akile Ojuda",
"Okan Malu Dudu"
],
"note": "The formula includes soap."
},
"baba-137": {
"items": [
"Ori Ewure ti o ti bimo ri, with hair",
"Eye Kowe"
]
},
"baba-140": {
"items": [
"Ako Eye Ega",
"Abo Eye Ega"
]
},
"baba-141": {
"items": [
"Ewe Ebe / Ewe Gegemu",
"Ori"
]
},
"baba-142": {
"items": [
"Ewe Alukerese",
"Iyere"
],
"note": "The preparation begins with grinding the leaves."
},
"baba-143": {
"items": [
"Ori Ologbo",
"Oga Gbigbe to pe"
],
"note": "The formula includes powder."
},
"baba-144": {
"items": [
"Ori Oka to ni Ase",
"Ewe Aje / Ewe Sefunsefun"
],
"note": "The formula includes soap."
},
"baba-145": {
"items": [
"Ewe Ajarere Pupa"
],
"note": "Ewe Ajarere Pupa is pounded first."
},
"baba-146": {
"items": [
"Eku Asin",
"Oruka"
]
},
"baba-147": {
"items": [
"Odidi Ori Igun to pe dada",
"Epo Obo"
],
"note": "The formula includes soap."
},
"baba-148": {
"items": [
"Eyin Ororo",
"Omi Agbon"
],
"note": "The preparation starts with a cooked egg."
},
"baba-149": {
"items": [
"Ado Ato",
"Afatan Irun Ori Wa"
]
},
"baba-150": {
"items": [
"Fitila Oloju Kan",
"Eran Elede Tutu"
]
},
"baba-151": {
"items": [
"Epo Obo",
"Ewe Iyalode"
],
"note": "Epo Obo is ground first."
},
"baba-152": {
"items": [
"Ewe Egele",
"Omonile"
]
},
"baba-154": {
"items": [
"Akuko Adie Asa",
"Eyele Funfun"
]
},
"baba-155": {
"items": [
"Oga Aye",
"Iyo"
]
},
"baba-156": {
"items": [
"Ewe Atewogba",
"Ata Ijosin"
],
"note": "The leaves are ground first."
},
"baba-157": {
"items": [
"Ewe Lapalapa Funfun",
"Ewe Iyeye"
]
},
"baba-159": {
"items": [
"Ako Alangba to pon dada",
"Odidi Atare Nla"
],
"note": "The formula includes powder."
},
"baba-160": {
"items": [
"Ewe Abamoda",
"Ata Ijosin"
],
"note": "Ewe Abamoda is ground first."
},
"baba-161": {
"items": [
"Eye Ega",
"Ikode"
]
},
"baba-162": {
"items": [
"Ewe Patanmo"
]
},
"baba-163": {
"items": [
"Epo Obo",
"Eedu Oju Aro"
],
"note": "The formula includes soap."
},
"baba-164": {
"items": [
"Epo Obo",
"Ekuru"
]
},
"baba-165": {
"items": [
"Ewe Tangiri",
"Iyere"
],
"note": "The preparation begins with grinding."
},
"baba-166": {
"items": [
"Ewe Tannaposo Tutu",
"Ewe Etiponola Tutu"
],
"note": "The preparation begins with grinding."
},
"baba-167": {
"items": [
"Ori Oka",
"Itaku Akese"
]
},
"baba-168": {
"items": [
"Ori Ako Ologbo",
"Ewe Oriji"
],
"note": "The formula includes soap."
},
"baba-169": {
"items": [
"Eran Elede",
"Omunu Ewe Ewuro oojo"
],
"note": "The formula includes soap."
},
"baba-170": {
"items": [
"Itanna Imi Esu",
"Odidi Atare"
]
},
"baba-171": {
"items": [
"Opolo Gbigbe",
"Alakan Gbigbe"
]
},
"baba-172": {
"items": [
"Irun Were",
"Aso Were"
]
},
"baba-173": {
"items": [
"Pali Oti Schnapps",
"Ewe Etiponla"
]
},
"baba-174": {
"items": [
"Eye Kowe Dudu",
"Oga Gbigbe"
],
"note": "The formula includes powder."
},
"baba-175": {
"items": [
"Ase Oga",
"Ewe Alupaida"
]
},
"baba-176": {
"items": [
"Ewe Ewuro oojo",
"Epo Obo"
],
"note": "The formula includes soap."
},
"baba-177": {
"items": [
"Iyere Osun",
"Isasun Nla Tuntun"
]
},
"baba-178": {
"items": [
"Eja Ojiji Aye",
"Ewe Owu Akese Pupa oojo"
],
"note": "The formula includes soap."
},
"baba-179": {
"items": [
"Eepo Obo",
"Eso Lahaa Funfun"
]
},
"baba-180": {
"items": [
"Agbon",
"Eepo Obo"
],
"note": "The formula includes soap."
},
"baba-181": {
"items": [
"Ori Ologbo ti o ni irun",
"Ewe Orijin"
]
},
"baba-182": {
"items": [
"Omi Agbon",
"Ogun / piece of iron"
],
"note": "The formula includes soap."
},
"baba-183": {
"items": [
"Ori Aparo",
"Orogbo"
]
},
"baba-184": {
"items": [
"Apa Osi Aguntan",
"Eku Asin"
]
},
"baba-185": {
"items": [
"Egbo Akoko",
"Ewe Akoko"
],
"note": "The formula uses more than one part of the Akoko plant."
},
"baba-186": {
"items": [
"Owo Eyo",
"Atare"
],
"note": "The preparation starts with a new Isasun."
},
"baba-190": {
"items": [
"Igba to ti fo",
"Esinsin"
],
"note": "The formula includes powder."
}
};
  function preview(x){
    const sample=samples[x.id];
    if(typeof sample==="string") return {label:"About this entry",text:sample};
    if(!sample) return {label:"About this entry",text:x.contentPreview||x.preview};
    return {label:"Formula preview",text:sample.items.join(" · "),note:sample.note};
  }
  const description=x=>(x.subtitle||x.titleEnglish||x.preview||"").replace(/^\(|\)$/g,"").trim();
  const purpose=x=>plain(description(x))===plain(x.title)?"":description(x);
  function excerpt(x){
    const {label,text,note}=preview(x);
    return `<div class="formula-sample"><strong>${label}</strong>
      <p>${esc(text)}</p>${note?`<p class="sample-note">${esc(note)}</p>`:""}
    </div>`;
  }
  function matches(x,query){
    const sample=preview(x);
    return !query || plain([x.title,x.titleEnglish,x.subtitle,x.preview,x.contentPreview,x.category,x.sourceName,sample.text,sample.note].join(" ")).includes(query);
  }
  const card=x=>`<article class="oogun-preview-card">
    <div class="oogun-card-top"><span class="oogun-date">${esc(x.archiveDate||ARCHIVE_DATE)}</span><span class="locked-pill">🔒 Protected</span></div>
    <span class="oogun-category-pill">${esc(x.category||categoryOf(x))}</span>
    <h3><a class="oogun-title-link" href="oogun-document.html?id=${encodeURIComponent(x.id)}">${esc(x.title)}</a></h3>
    ${purpose(x)?`<p class="oogun-card-purpose">${esc(purpose(x))}</p>`:""}
    ${excerpt(x)}
    <a class="text-link" href="oogun-document.html?id=${encodeURIComponent(x.id)}">View document →</a>
  </article>`;

  const home=document.querySelector("#oogun-home-preview");
  if(home){
    const search=document.querySelector("#oogun-home-search");
    const more=document.querySelector("#oogun-home-more");
    let expanded=false;
    const draw=()=>{
      const q=plain(search?.value).trim();
      const rows=HOME_ORDER.filter(x=>matches(x,q));
      const shown=expanded||q?rows:rows.slice(0,12);
      home.classList.toggle("show-all",expanded||!!q);
      home.innerHTML=shown.map(card).join("")||'<p role="status">No matching formulas.</p>';
      if(more){
        more.hidden=!!q||rows.length<=12;
        more.textContent=expanded?"Show fewer":"Show more";
      }
    };
    search?.addEventListener("input",draw);
    more?.addEventListener("click",()=>{expanded=!expanded;draw();});
    draw();
  }

  const list=document.querySelector("#oogun-library-list");
  if(list){
    const search=document.querySelector("#oogun-library-search");
    const filterWrap=document.querySelector("#oogun-category-filters");
    const present=new Set(C.map(x=>x.category));
    const categories=categoryOrder.filter(x=>present.has(x));
    if(filterWrap){
      filterWrap.innerHTML=`<button class="chip active" type="button" data-oogun-category="all">All</button>`+
        categories.map(x=>`<button class="chip" type="button" data-oogun-category="${esc(x)}">${esc(x)}</button>`).join("");
    }
    const filters=[...document.querySelectorAll("[data-oogun-category]")];
    let category="all";
    const draw=()=>{
      const q=plain(search?.value).trim();
      const rows=C.filter(x=>(category==="all"||x.category===category)&&matches(x,q));
      list.innerHTML=rows.map(card).join("")||'<p role="status">No matching formulas.</p>';
    };
    search?.addEventListener("input",draw);
    filters.forEach(b=>b.addEventListener("click",()=>{category=b.dataset.oogunCategory;filters.forEach(x=>x.classList.toggle("active",x===b));draw();}));
    draw();
  }

  const docRoot=document.querySelector("#oogun-document-root");
  if(docRoot){
    const id=new URLSearchParams(location.search).get("id");
    const x=C.find(v=>v.id===id);
    if(!x){docRoot.innerHTML='<div class="empty-state">Document not found.</div>';return;}
    document.title=x.title+" — Isese Ponbele";
    const renderLocked=(msg="")=>{
      docRoot.innerHTML=`<article class="protected-document">
        <div class="document-kicker"><span>${esc(x.sourceName)}</span><span>${esc(x.archiveDate||ARCHIVE_DATE)}</span>${x.page?`<span>Page ${esc(x.page)}</span>`:""}</div>
        <h1>${esc(x.title)}</h1>
        ${purpose(x)?`<p class="doc-subtitle">${esc(purpose(x))}</p>`:""}
        ${excerpt(x)}
        ${x.bilingual?`<span class="bilingual-preview-pill">English + Yorùbá</span>`:""}
        <div class="unlock-panel">
          <div><span class="lock-icon">🔒</span><h2>Protected Oogun document</h2><p>Enter your individual access code, or request one directly on WhatsApp.</p></div>
          <a class="whatsapp-code-btn" href="${whatsappUrl(x)}" target="_blank" rel="noopener">${whatsappIcon}<span>Get access code on WhatsApp</span></a>
          <form id="oogun-unlock-form"><input id="oogun-password" type="password" autocomplete="current-password" placeholder="Access code" required><button class="btn btn-gold" type="submit">Unlock document</button></form>
          <p class="unlock-error" id="oogun-unlock-error">${esc(msg)}</p>
        </div>
      </article>`;
      const saved=sessionStorage.getItem("oogun_access_password")||"";
      const input=document.querySelector("#oogun-password"); if(input&&saved) input.value=saved;
      document.querySelector("#oogun-unlock-form")?.addEventListener("submit",async e=>{
        e.preventDefault();
        const password=input.value.trim();
        const button=e.currentTarget.querySelector("button"); button.disabled=true; button.textContent="Unlocking…";
        try{
          const r=await fetch("/api/oogun",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:x.id,password})});
          const data=await r.json();
          if(!r.ok) throw new Error(data.error||"Access denied");
          sessionStorage.setItem("oogun_access_password",password);
          renderOpen(data.document);
        }catch(err){renderLocked(err.message||"Access denied");}
      });
    };
    const renderOpen=d=>{
      const renderText=v=>esc(v||"").replace(/\n/g,"<br>");
      const cleanMaterial=v=>String(v||"").replace(/^[\s•●▪◦*\-]+/,"").trim();
      const sectionize=raw=>{
        const out={materials:[],preparation:"",usage:""};
        const prep=[],usage=[];
        let mode="";
        String(raw||"").replace(/\r/g,"").split("\n").forEach(rawLine=>{
          const line=rawLine.trim();
          if(!line){
            if(mode==="preparation") prep.push("");
            if(mode==="usage") usage.push("");
            return;
          }
          const heading=line.replace(/\*+/g,"").replace(/:$/,"").trim().toUpperCase();
          if(/^(MATERIALS(?: NEEDED)?|AWON EROJA)$/.test(heading)){mode="materials";return;}
          if(/^(PREPARATION|PROCEDURE|METHOD|IPESE)$/.test(heading)){mode="preparation";return;}
          if(/^(USAGE|USE|PLACEMENT|APPLICATION|DIRECTIONS?|HOW TO USE|LILO)$/.test(heading)){mode="usage";return;}
          if(mode==="materials"){
            const item=cleanMaterial(rawLine);
            if(item) out.materials.push(item);
          }else if(mode==="preparation"){
            prep.push(line.replace(/^\s*/,""));
          }else if(mode==="usage"){
            usage.push(line.replace(/^\s*/,""));
          }
        });
        out.preparation=prep.join("\n").replace(/\n{3,}/g,"\n\n").trim();
        out.usage=usage.join("\n").replace(/\n{3,}/g,"\n\n").trim();
        return out;
      };
      const materialList=arr=>`<ul class="oogun-material-list">${(arr||[]).filter(Boolean).map(v=>`<li>${esc(v)}</li>`).join("")}</ul>`;
      const formulaBlock=({title,subtitle,materials,preparation,usage,lang})=>{
        const yoruba=lang==="yo";
        const materialHeading=yoruba?"Awon eroja:":"Materials needed:";
        const prepHeading=yoruba?"IPESE":"PREPARATION";
        const usageHeading=yoruba?"LILO":"USAGE";
        return `<div class="oogun-formatted-document">
          <header class="oogun-formula-heading">
            <h2 class="oogun-formula-title">${esc(title)}</h2>
            ${subtitle?`<p class="oogun-formula-subtitle">${esc(subtitle)}</p>`:""}
          </header>
          <section class="oogun-material-section">
            <h3 class="oogun-material-heading">${materialHeading}</h3>
            ${materialList(materials)}
          </section>
          ${preparation?`<section class="oogun-copy-section"><h3 class="oogun-section-heading">${prepHeading}</h3><div class="oogun-source-text" data-protected-content>${renderText(preparation)}</div></section>`:""}
          ${usage?`<section class="oogun-copy-section"><h3 class="oogun-section-heading">${usageHeading}</h3><div class="oogun-source-text" data-protected-content>${renderText(usage)}</div></section>`:""}
        </div>`;
      };
      const bilingual=!!(d.bilingual&&(d.preparationEnglish||d.preparationYoruba||d.contentEnglish||d.contentYoruba));
      const block=(lang)=>{
        const english=lang==="en";
        const raw=sectionize(english?d.contentEnglish:d.contentYoruba);
        const title=d.titleOriginal||d.title;
        const subtitle=english
          ? (d.subtitle||((d.titleEnglish&&d.titleEnglish!==title)?`(${d.titleEnglish})`:""))
          : (d.subtitle||"");
        const materials=(english?(d.materialsEnglish||[]):(d.materialsYoruba||[]));
        const preparation=english
          ? (d.preparationEnglish||raw.preparation||d.contentEnglish||"")
          : (d.preparationYoruba||raw.preparation||d.contentYoruba||"");
        const usage=english?(d.usageEnglish||raw.usage||""):(d.usageYoruba||raw.usage||"");
        return formulaBlock({
          title,
          subtitle,
          materials:materials.length?materials:raw.materials,
          preparation,
          usage,
          lang
        });
      };
      let body="";
      if(bilingual){
        body=`<div class="oogun-language-tabs" role="tablist" aria-label="Document language">
            <button class="active" type="button" data-oogun-lang="en">English</button>
            <button type="button" data-oogun-lang="yo">Yorùbá</button>
          </div>
          <section class="oogun-lang-panel active" data-oogun-panel="en">${block("en")}</section>
          <section class="oogun-lang-panel" data-oogun-panel="yo" hidden>${block("yo")}</section>`;
      }else{
        const raw=sectionize(d.content||"");
        body=formulaBlock({
          title:d.title,
          subtitle:d.subtitle||"",
          materials:raw.materials,
          preparation:raw.preparation||(!raw.materials.length&&!raw.usage?d.content:""),
          usage:raw.usage,
          lang:"en"
        });
      }
      docRoot.innerHTML=`<article class="protected-document open secure-oogun-document">${body}</article>`;
      if(bilingual){
        const buttons=[...docRoot.querySelectorAll("[data-oogun-lang]")];
        const panels=[...docRoot.querySelectorAll("[data-oogun-panel]")];
        buttons.forEach(btn=>btn.addEventListener("click",()=>{
          const lang=btn.dataset.oogunLang;
          buttons.forEach(b=>b.classList.toggle("active",b===btn));
          panels.forEach(p=>{const on=p.dataset.oogunPanel===lang;p.hidden=!on;p.classList.toggle("active",on);});
        }));
      }
      enableContentProtection();
    };
    renderLocked();
  }

  const enableContentProtection=()=>{
    const root=document.querySelector(".secure-oogun-document");
    if(!root||root.dataset.protectionReady==="1") return;
    root.dataset.protectionReady="1";

    const blocked=e=>{e.preventDefault();e.stopPropagation();};
    ["copy","cut","contextmenu","dragstart","selectstart"].forEach(type=>root.addEventListener(type,blocked,{capture:true}));

    const shield=document.createElement("div");
    shield.className="oogun-capture-shield";
    shield.setAttribute("aria-hidden","true");
    document.body.appendChild(shield);

    let shieldTimer=0;
    const flashShield=()=>{
      document.body.classList.add("oogun-capture-blocked");
      clearTimeout(shieldTimer);
      shieldTimer=setTimeout(()=>document.body.classList.remove("oogun-capture-blocked"),1100);
    };

    const handleCaptureKey=e=>{
      const key=String(e.key||"").toLowerCase();
      const mod=e.ctrlKey||e.metaKey;
      const macCapture=e.metaKey&&e.shiftKey&&["3","4","5"].includes(key);
      const blockedShortcut=mod&&["c","x","a","s","p","u"].includes(key);
      if(blockedShortcut||key==="printscreen"||macCapture){
        blocked(e);
        flashShield();
        if(navigator.clipboard&&(key==="printscreen"||macCapture)) navigator.clipboard.writeText("").catch(()=>{});
      }
    };
    document.addEventListener("keydown",handleCaptureKey,true);
    document.addEventListener("keyup",handleCaptureKey,true);

    window.addEventListener("beforeprint",()=>document.body.classList.add("oogun-capture-blocked"));
    window.addEventListener("afterprint",()=>document.body.classList.remove("oogun-capture-blocked"));
    window.addEventListener("blur",()=>document.body.classList.add("oogun-window-unfocused"));
    window.addEventListener("focus",()=>document.body.classList.remove("oogun-window-unfocused"));
    window.addEventListener("pagehide",()=>document.body.classList.add("oogun-window-unfocused"));
    document.addEventListener("visibilitychange",()=>document.body.classList.toggle("oogun-window-unfocused",document.hidden));
  };

  const manager=document.querySelector("#access-manager-root")||document.querySelector("#access-generator-form");
  if(manager){
    const scope=document.querySelector("#access-scope");
    if(scope) scope.innerHTML='<option value="all">All protected Oogun documents</option>'+C.map(x=>`<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("");
    document.querySelector("#access-generator-form")?.addEventListener("submit",async e=>{
      e.preventDefault();
      const fd=new FormData(e.currentTarget);
      const out=document.querySelector("#generated-access");
      out.textContent="Generating…";
      try{
        const r=await fetch("/api/generate-password",{method:"POST",headers:{"Content-Type":"application/json","x-admin-key":String(fd.get("adminKey")||"")},body:JSON.stringify({label:fd.get("label"),days:Number(fd.get("days")||30),scope:fd.get("scope")})});
        const data=await r.json(); if(!r.ok) throw new Error(data.error||"Could not generate password");
        out.innerHTML=`<strong>Individual password</strong><code id="access-code">${esc(data.password)}</code><small>Recipient: ${esc(data.label)} · Expires: ${esc(new Date(data.expiresAt).toLocaleString())}</small><button type="button" class="btn btn-dark" id="copy-access">Copy password</button>`;
        document.querySelector("#copy-access")?.addEventListener("click",async()=>{await navigator.clipboard.writeText(data.password);document.querySelector("#copy-access").textContent="Copied ✓";});
      }catch(err){out.textContent=err.message||"Could not generate password";}
    });
  }
})();