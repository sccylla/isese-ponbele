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
  const categoryOrder=["Adayeba","Health & Ìwòsàn","Protection","Wealth & Favour","Awíṣe & Command","Love & Attraction","Victory & Defence","Travel & Weather","General Oogun"];
  const categoryOf=x=>{
    const t=plain([x.title,x.titleEnglish,x.subtitle].join(" "));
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
  const fresh=C.filter(x=>x.source==="scheduled");
  C=[...fresh,...mixEntries(C.filter(x=>x.source!=="scheduled").map(x=>({...x,category:x.category||categoryOf(x)})))];
  const linkFor=x=>x.source==="scheduled"?"/oogun/"+encodeURIComponent(x.slug):"oogun-document.html?id="+encodeURIComponent(x.id);
  const HOME_ORDER=[...C];
  const categoryLabels={"Adayeba":"Adayeba","Health & Ìwòsàn":"Ìwòsàn · Traditional medicine","Protection":"Ààbò · Protection","Wealth & Favour":"Awúre · Prosperity & favour","Awíṣe & Command":"Awíṣe · Sacred speech","Love & Attraction":"Ìfẹ́ · Affection","Victory & Defence":"Ìṣẹ́gun · Victory & defence","Travel & Weather":"Ìrìnàjò · Travel & weather","General Oogun":"Òògùn · General tradition"};
  const displayCategory=x=>categoryLabels[x.category||categoryOf(x)]||x.category||categoryOf(x);
  const titleOf=x=>x.id==="baba-21"?"EYONU":x.id==="baba-26"?"MAYEHUN":x.title;
  const whatsappUrl=x=>"https://wa.me/2347047604452?text="+encodeURIComponent(
    `Hello Isese Ponbele, I would like to buy an access code for ${titleOf(x)} (${x.id}). Please send me the price and payment details.`
  );
  const whatsappIcon='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.1 4.2a11.5 11.5 0 0 0-9.9 17.4L4.5 27.8l6.4-1.7a11.5 11.5 0 1 0 5.2-21.9Zm0 20.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.8 1 1-3.7-.2-.4a9.4 9.4 0 1 1 8.7 4.8Zm5.2-7c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-4-3.4-.3-.5.3-.5.8-1.7.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>';
  // Public excerpts only. Keep access-controlled content out of the catalogue.
  const samples = {
    "iwosan2-001": ["Male pawpaw flowers"],
    "iwosan2-002": ["Efo Gbure"],
    "iwosan2-003": ["Ewe Apasa"],
    "iwosan2-004": ["Lime peel"],
    "iwosan2-005": ["Ewe Odundun"],
    "iwosan2-006": ["Snail water"],
    "iwosan2-007": ["Akogun"],
    "iwosan2-008": ["Ewe Efinrin"],
    "iwosan2-009": ["Cassava"],
    "iwosan2-010": ["Salt"],
    "iwosan2-011": ["Ewu Ogan"],
    "iwosan2-012": ["Bitter kola"],
    "iwosan2-013": ["Foreign liquor"],
    "iwosan2-014": ["Kola or Olooji"],
    "iwosan2-015": ["Aluko feather"],
    "iwosan2-016": ["Aidan"],
    "iwosan2-017": ["Pandoro bark"],
    "iwosan2-018": ["Ewe Koropo"],
    "iwosan2-019": ["Bara"],
    "iwosan2-020": ["Egbo Sapo"],
    "iwosan2-021": ["Unripe plantain"],
    "iwosan2-022": ["Eso Pandoro"],
    "iwosan2-023": ["Sugar cubes"],
    "iwosan2-024": ["Beef"],
    "iwosan2-025": ["Urine"],
    "iwosan2-026": ["Ata leaves"],
    "iwosan2-027": ["Ata Ijosi"],
    "iwosan2-028": ["Ewedu"],
    "iwosan2-029": ["Ewe Ailu"],
    "iwosan2-030": ["Omo Atare"],
    "iwosan2-031": ["Unripe plantain"],
    "iwosan2-032": ["Ejirin"],
    "iwosan2-033": ["Epo Idin"],
    "iwosan2-034": ["Ikumu Ojia"],
    "iwosan2-035": ["Eja Aro"],
    "iwosan2-036": ["Male duck blood"],
    "iwosan2-037": ["Obu Otoyo"],
    "iwosan2-038": ["Ewe Oparun"],
    "iwosan2-039": ["Bitter leaves"],
    "iwosan2-040": ["Egbo Orin"],
    "iwosan2-041": ["Oronro Malu"],
    "iwosan2-042": ["Awusa bark"],
    "iwosan2-043": ["Iyeye bark"],
    "iwosan2-044": ["Ewe Iyalode Funfun"],
    "iwosan2-045": ["Bara"],
    "iwosan2-046": ["Ewe Egele"],
    "iwosan2-047": ["Inabiri root"],
    "iwosan2-048": ["Corn silk"],
    "iwosan2-049": ["Sugar cubes"],
    "iwosan2-050": ["Coconut water"],
    "iwosan2-051": ["White onion"],
    "iwosan2-052": ["Egbo Tude"],
    "iwosan2-053": ["Ewe Botuje"],
    "iwosan2-054": ["Corn silk"],
    "iwosan2-055": ["Sugar cubes"],
    "iwosan2-056": ["Eru Alamo"],
    "iwosan2-057": ["Black soap"],
    "iwosan2-058": ["Guava leaves"],
    "iwosan2-059": ["Ifon root"],
    "iwosan2-060": ["Ewe Lapalapa Funfun"],
    "iwosan2-061": ["Garlic"],
    "iwosan2-062": ["Akerejupon fruit"],
    "iwosan2-063": ["Ewe Akoko"],
    "iwosan2-064": ["Neem leaves"],
    "iwosan2-065": ["Ipeta bark"],
    "iwosan2-066": ["Kola nuts"],
    "iwosan2-067": ["Egbo Iyere"],
    "iwosan2-068": ["Pear seeds"],
    "iwosan2-069": ["Epakun"],
    "iwosan2-070": ["Ewe Yunyun"],
    "iwosan2-071": ["Onion"],
    "iwosan2-072": ["Laali leaves"],
    "iwosan2-073": ["Turtle shell"],
    "iwosan2-074": ["Omo Atare"],
    "iwosan2-075": ["Orombo"],
    "iwosan2-076": ["Wild honey"],
    "iwosan2-077": ["Aloe vera"],
    "iwosan2-078": ["Ororo egg"],
    "iwosan2-079": ["Ewe Ma-fowo-kan-omo-mi"],
    "iwosan2-080": ["Iru Woro"],
    "iwosan2-081": ["Pandoro bark"],
    "iwosan2-082": ["Pandoro bark"],
    "iwosan2-083": ["Egusi Bara"],
    "iwosan2-084": ["Efo Ebolo"],
    "iwosan2-085": ["Baobab bark"],
    "iwosan2-086": ["Botuje seeds"],
    "iwosan2-087": ["Palm oil"],
    "iwosan2-088": ["Ginger"],
    "iwosan2-089": ["Isirigu root"],
    "iwosan2-090": ["Tomato leaves"],
    "iwosan2-091": ["Epo Igi Jebo"],
    "iwosan2-092": ["Bomubomu fruit"],
    "iwosan2-093": ["Enu Opire"],
    "iwosan2-094": ["Sawerepepe fruit"],
    "iwosan2-095": ["Black soap"],
    "iwosan2-096": ["Dog bone"],
    "iwosan2-097": ["Iyere"],
    "iwosan2-098": ["Ewe Ipin"],
    "iwosan2-099": ["Bitter-leaf root"],
    "iwosan2-100": ["Ogede Omimi"],
    "iwosan2-101": ["Abo Alangba"],
    "iwosan2-102": ["Ewe Awede"],
    "iwosan2-103": ["Eso Lapa Funfun"],
    "iwosan2-104": ["Ewe Ojiji"],
    "iwosan2-105": ["Ewe Doro"],
    "iwosan2-106": ["Abere"],
    "iwosan2-107": ["Egbo Akogun"],
    "iwosan2-108": ["Ewe Bomubomu"],
    "iwosan2-109": ["Obu Otoyo"],
    "iwosan2-110": ["Oruwo root"],
    "iwosan2-111": ["Cashew leaves"],
    "iwosan2-112": ["Black soap"],
    "iwosan2-113": ["Fresh bitter leaf"],
    "iwosan2-114": ["Eso Isin"],
    "iwosan2-115": ["Sugar cubes"],
    "iwosan2-116": ["Shea butter"],
    "iwosan2-117": ["Egbo Tude"],
    "iwosan2-118": ["Eru Alamo"],
    "iwosan2-119": ["Ripe plantain"],
    "iwosan2-120": ["Lime juice"],
    "iwosan2-121": ["Alubosa Onisu Funfun"],
    "iwosan2-122": ["Pear seeds"],
    "iwosan2-123": ["Bara"],
    "iwosan2-124": ["Onion"],
    "iwosan2-125": ["Mango leaves"],
    "iwosan2-126": ["Tude root"],
    "iwosan2-127": ["Corn silk"],
    "iwosan2-128": ["Ewe Bomubomu"],
    "iwosan2-129": ["Baobab bark"],
    "iwosan2-130": ["Egbo Ako Ibepe"],
    "iwosan2-131": ["Obi Abata"],
    "iwosan2-132": ["Elulu bird"],
    "iwosan2-133": ["Grofa leaves"],
    "iwosan2-134": ["Atare"],
    "iwosan2-135": ["Unripe pineapple"],
    "iwosan2-136": ["Unripe plantain"],
    "iwosan2-137": ["Mango seeds"],
    "iwosan2-138": ["Avocado seed"],
    "iwosan2-139": ["Avocado seed"],
    "iwosan2-140": ["Garlic"],
    "iwosan2-141": ["Bitter kola"],
    "iwosan2-142": ["Ginger"],
    "iwosan2-143": ["Scent leaves"],
    "iwosan2-144": ["Aloe vera"],
    "iwosan2-145": ["Vegetable leaves"],
    "iwosan2-146": ["Pawpaw leaves"],
    "iwosan2-147": ["Ginger"],
    "iwosan2-148": ["Corn silk"],
    "iwosan2-149": ["Lime orange"],
    "iwosan2-150": ["Garlic"],
    "iwosan2-151": ["Dried pawpaw leaves"],
    "iwosan2-152": ["Honey"],
    "iwosan2-153": ["Onion"],
    "iwosan2-154": ["Lime juice"],
    "iwosan2-155": ["Guava leaves"],
    "iwosan2-156": ["Okra"],
    "iwosan2-157": ["White onion"],
    "iwosan2-158": ["Bitter kola"],
    "iwosan2-159": ["Ginger"],
    "iwosan2-160": ["Honey"],
    "iwosan2-161": ["Olive oil"],
    "iwosan2-162": ["Bird pepper"],
    "iwosan2-163": ["Palm kernel seeds"],
    "iwosan2-164": ["Pumpkin leaves"],
    "iwosan2-165": ["Aloe vera gel"],
    "iwosan2-166": ["Ginger"],
    "iwosan2-167": ["Egbo Igi Epin"],
    "iwosan2-168": ["Atapari-obuko root"],
    "iwosan2-169": ["Red Omonigelegele"],
    "iwosan2-170": ["Ipeta"],
    "iwosan2-171": ["Ewe Ipin"],
    "iwosan2-172": ["Atare"],
    "iwosan2-173": ["Epo Pupa"],
    "iwosan2-174": ["Asunwon sap"],
    "iwosan2-175": ["Eso Tagiri"],
    "iwosan2-176": ["Ewe Ato"],
    "iwosan2-177": ["Lime juice"],
    "iwosan2-178": ["Atare"],
    "iwosan2-179": ["Awusa root"],
    "iwosan2-180": ["Awusa leaves"],
    "iwosan2-181": ["Ori"],
    "iwosan2-182": ["Epa Ikun"],
    "iwosan2-183": ["Aidan fruit"],
    "iwosan2-184": ["Neem root"],
    "iwosan2-185": ["Ewe Ailu"],
    "iwosan2-186": ["Cloves"],
    "iwosan2-187": ["Bagaruwa"],
    "iwosan2-188": ["Cloves"],
    "iwosan2-189": ["Guava leaves"],
    "iwosan2-190": ["Coconut"],
    "awise-4": ["Irawo Ile leaves", "Jeminiho leaves"],
    "awise-5": ["Fox bone"],
    "awise-7": ["Fresh okete tongue"],
    "awise-8": ["Palm oil", "Akese wool"],
    "awise-9": ["Oka head with Ase"],
    "awise-11": ["Ataare", "Lime leaf"],
    "awise-15": ["chameleon", "red ata ijosin"],
    "awise-16": ["Grass from a grave"],
    "awise-17": ["Ram horn", "Bitter leaves"],
    "awise-18": ["Yanrin leaves"],
    "awise-19": ["Chameleon tail"],
    "awise-22": ["Broom tips", "Ataare"],
    "awise-23": ["Kola nut", "Ataare"],
    "awise-24": ["Bean cake", "Kuluso"],
    "awise-25": ["oniyemiye leaves", "akoko leaves"],
    "baba-3": ["Ewe gbegi"],
    "baba-5": ["Ewe ijokun", "Ewe ibo"],
    "baba-7": ["Ewe Oorungo", "Eedu Oju Aro"],
    "baba-8": ["A cow horn", "One large snail"],
    "baba-9": ["Atare seeds", "Maize grains"],
    "baba-10": ["Ewe gbure", "Water"],
    "baba-12": ["Ewe ajeobale", "Atare"],
    "baba-14": ["Ewe eti ologbo", "Ewe jiwinni"],
    "baba-15": ["Ose dudu", "Alubosa elewe"],
    "baba-20": ["Ewe sawerepepe", "Ewe etiponla"],
    "baba-21": ["Ewe rerinkomi"],
    "baba-22": ["Ewe disoke", "Ewe wonjo"],
    "baba-25": ["Egbo obi abata", "Egbo orogbo"],
    "baba-26": ["Ewe amoniseni", "Ewe jeminiho"],
    "baba-27": ["Ewe ina pupa", "Ewe esisi"],
    "baba-28": ["Owo eyo", "Ewe daiko"],
    "baba-30": ["Ewe asawawa", "Ewe ojuusaju"],
    "baba-32": ["Alubosa elewe", "Ose dudu"],
    "baba-41": ["Oruka baba", "Ewe apada tutu"],
    "baba-43": ["Ewe Eyinolobe tutu", "Isu"],
    "baba-44": ["Epo Orogbo"],
    "baba-45": ["Ewe Kileefimise"],
    "baba-46": ["Iyerosun", "Opon Ifa"],
    "baba-50": ["Leaves gathered from a farm"],
    "baba-51": ["Ako Alangba", "Abo Alangba"],
    "baba-53": ["Adigbonoku", "Omo Atare"],
    "baba-54": ["Isu Koko", "Ori Oka"],
    "baba-55": ["Okete oojo", "Pelepele"],
    "baba-57": ["Eso Ako Ibepe OR Ewe Bara", "Omi"],
    "baba-61": ["Ewe Orijin oojo", "Ewe Ewuro oojo"],
    "baba-62": ["Ado", "Cloth"],
    "baba-63": ["Obi Alawe", "Abere"],
    "baba-65": ["Ewe Ako Emido", "Eepo Igba"],
    "baba-67": ["Ewe Igbayinrin", "Iru"],
    "baba-71": ["Eso Ibepe ti Eye jeku lori igi"],
    "baba-72": ["Ewe Sawerepepe oojo", "Ori Alangba oojo"],
    "baba-73": ["Ewe Orijin", "Eja Aro Gbigbe"],
    "baba-74": ["Ewe Aduro Sasa", "Ori Olongbo to ni irun"],
    "baba-75": ["Ewe Ewuro oojo", "Ewe Ajeobale oojo"],
    "baba-76": ["Eepo Obo", "Eepo Igi Nla"],
    "baba-77": ["Ewe Anu", "Ewe Ola"],
    "baba-78": ["Eye Alapandede", "Odidi Atare"],
    "baba-79": ["Esuru Pupa", "Ako Alangba"],
    "baba-80": ["Odidi Opolo Gbigbe", "Epo Obo"],
    "baba-81": ["Ewe Ewuro oojo tikoluju", "Adin"],
    "baba-82": ["Ewe Omisinmisin Olokun", "Omi Agbon"],
    "baba-83": ["Eha Ide", "Eha Oje"],
    "baba-84": ["Eru Alamo", "Epo Obo"],
    "baba-85": ["Eru Alamo", "Epo Obo"],
    "baba-86": ["Ewe Misinmisin Gogoro"],
    "baba-87": ["Eru Alamo", "Kerewu"],
    "baba-88": ["Epo Obo"],
    "baba-89": ["Ewe Esinsin Funfun", "Ewe Birana"],
    "baba-90": ["Imi Ojo Pupa", "Eru Alamo"],
    "baba-92": ["Aran Ope Gbigbe", "Eru Alamo"],
    "baba-93": ["Epo Obo", "Ikun Ojia"],
    "baba-94": ["Epo Obo", "Ose Dudu"],
    "baba-95": ["Ori Aparo", "Eru Alamo"],
    "baba-96": ["Efun", "Osun"],
    "baba-97": ["Enu Opiye", "Oju Ologbo / Eso Werenjeje"],
    "baba-98": ["Ikun Ojia", "Epo Obo"],
    "baba-99": ["Ewe Ajeobale", "Ewe Iyalode Funfun"],
    "baba-100": ["Ewe Mafiowokan Omomi", "Ewe Oparun"],
    "baba-101": ["Ewe Oparun / Ewe Pabirun", "Epo Obo"],
    "baba-102": ["Epo Obo", "Ewe Bomubomu"],
    "baba-103": ["Iyagbe Ayekoto", "Eku Asin Gbigbe"],
    "baba-104": ["Ewe Mafiowokan Omomi", "Ewe Ajeobale"],
    "baba-105": ["Ewe Bobo Awodi", "Ewe Yanrin"],
    "baba-106": ["Eso Bomubomu OR Oje Omu", "Ifun Pepeye"],
    "baba-107": ["Ewe Tude", "Egbo Tude"],
    "baba-108": ["Ori Oka", "Epo Obo"],
    "baba-109": ["Ewe Etiponla", "Ewe Alupaida"],
    "baba-110": ["Igbin Apinu", "Eru Oju Aro"],
    "baba-111": ["Epo Obo"],
    "baba-112": ["Oju Oro", "Osibata"],
    "baba-113": ["Epo Obo", "Ewe Ajeobale"],
    "baba-114": ["Eso Akoko"],
    "baba-115": ["Ori Oka ti oni Ase lenu", "Iru Oga"],
    "baba-116": ["Ewe Abamoda", "Ewe Alupaida"],
    "baba-117": ["Eran Ewure ti o ti bimo ri", "Ojuda / cord"],
    "baba-118": ["Digi", "Afomo Igikigi"],
    "baba-119": ["Odidi Igun", "Odidi Akala"],
    "baba-120": ["Ileke Itun", "Ileke Ifa"],
    "baba-121": ["Ori Ikun", "Odidi Atare"],
    "baba-122": ["Ori Panduku Ako", "Eye Ologesa"],
    "baba-123": ["Odidi Panduku", "Ori Ijimere"],
    "baba-126": ["Ewe Orijin", "Omonigedegede Tutu"],
    "baba-128": ["Ose", "Oyin"],
    "baba-129": ["Eyele", "Agbebo Adie"],
    "baba-131": ["Isawuru", "Ewe Oniyemeye"],
    "baba-133": ["Okuta Idaro", "Ado Ijamo"],
    "baba-136": ["Okan Akile Ojuda", "Okan Malu Dudu"],
    "baba-137": ["Ori Ewure ti o ti bimo ri, with hair", "Eye Kowe"],
    "baba-140": ["Ako Eye Ega", "Abo Eye Ega"],
    "baba-141": ["Ewe Ebe / Ewe Gegemu", "Ori"],
    "baba-142": ["Ewe Alukerese", "Iyere"],
    "baba-143": ["Ori Ologbo", "Oga Gbigbe to pe"],
    "baba-144": ["Ori Oka to ni Ase", "Ewe Aje / Ewe Sefunsefun"],
    "baba-145": ["Ewe Ajarere Pupa"],
    "baba-146": ["Eku Asin", "Oruka"],
    "baba-147": ["Odidi Ori Igun to pe dada", "Epo Obo"],
    "baba-148": ["Eyin Ororo", "Omi Agbon"],
    "baba-149": ["Ado Ato", "Afatan Irun Ori Wa"],
    "baba-150": ["Fitila Oloju Kan", "Eran Elede Tutu"],
    "baba-151": ["Epo Obo", "Ewe Iyalode"],
    "baba-152": ["Ewe Egele", "Omonile"],
    "baba-154": ["Akuko Adie Asa", "Eyele Funfun"],
    "baba-155": ["Oga Aye", "Iyo"],
    "baba-156": ["Ewe Atewogba", "Ata Ijosin"],
    "baba-157": ["Ewe Lapalapa Funfun", "Ewe Iyeye"],
    "baba-159": ["Ako Alangba to pon dada", "Odidi Atare Nla"],
    "baba-160": ["Ewe Abamoda", "Ata Ijosin"],
    "baba-161": ["Eye Ega", "Ikode"],
    "baba-162": ["Ewe Patanmo"],
    "baba-163": ["Epo Obo", "Eedu Oju Aro"],
    "baba-164": ["Epo Obo", "Ekuru"],
    "baba-165": ["Ewe Tangiri", "Iyere"],
    "baba-166": ["Ewe Tannaposo Tutu", "Ewe Etiponola Tutu"],
    "baba-167": ["Ori Oka", "Itaku Akese"],
    "baba-168": ["Ori Ako Ologbo", "Ewe Oriji"],
    "baba-169": ["Eran Elede", "Omunu Ewe Ewuro oojo"],
    "baba-170": ["Itanna Imi Esu", "Odidi Atare"],
    "baba-171": ["Opolo Gbigbe", "Alakan Gbigbe"],
    "baba-172": ["Irun Were", "Aso Were"],
    "baba-173": ["Pali Oti Schnapps", "Ewe Etiponla"],
    "baba-174": ["Eye Kowe Dudu", "Oga Gbigbe"],
    "baba-175": ["Ase Oga", "Ewe Alupaida"],
    "baba-176": ["Ewe Ewuro oojo", "Epo Obo"],
    "baba-177": ["Iyere Osun", "Isasun Nla Tuntun"],
    "baba-178": ["Eja Ojiji Aye", "Ewe Owu Akese Pupa oojo"],
    "baba-179": ["Eepo Obo", "Eso Lahaa Funfun"],
    "baba-180": ["Agbon", "Eepo Obo"],
    "baba-181": ["Ori Ologbo ti o ni irun", "Ewe Orijin"],
    "baba-182": ["Omi Agbon", "Ogun / piece of iron"],
    "baba-183": ["Ori Aparo", "Orogbo"],
    "baba-184": ["Apa Osi Aguntan", "Eku Asin"],
    "baba-185": ["Egbo Akoko", "Ewe Akoko"],
    "baba-186": ["Owo Eyo", "Atare"],
    "baba-190": ["Igba to ti fo", "Esinsin"]
  };
  const description=x=>{if(x.id==="baba-21")return "Traditional favour / acceptance preparation";if(x.id==="baba-26")return "Traditional “refuse me not” preparation";return String(x.subtitle||x.titleEnglish||"").replace(/^\(|\)$/g,"").trim();};
  const purpose=x=>plain(description(x))===plain(titleOf(x))?"":description(x);
  const materialsOf=x=>Array.isArray(x.sample)?x.sample:samples[x.id]||[];
  function excerpt(x,detail=false){
    const items=materialsOf(x);
    return `<div class="formula-sample">${detail?"":'<div class="oogun-material-header"><strong>Àwọn èròjà</strong><span>Materials preview</span></div>'}${items.length?`<ul>${items.map(name=>`<li>${esc(name)}</li>`).join("")}</ul>`:`<p class="oogun-no-sample">${x.restricted?"Description only":"No materials preview available"}</p>`}</div>`;
  }
  function matches(x,query){return !query||plain([titleOf(x),x.titleEnglish,description(x),x.category,displayCategory(x),...materialsOf(x)].join(" ")).includes(query);}
  const card=x=>`<article class="oogun-preview-card heritage-formula-card">
    <a class="oogun-card-identity" href="${linkFor(x)}"><span class="oogun-seal" aria-hidden="true"><img src="/assets/isese-ponbele-logo-polished.webp" alt="" loading="lazy" width="46" height="46"></span><span class="oogun-category-pill">${esc(displayCategory(x))}</span><span class="oogun-card-arrow" aria-hidden="true">↗</span></a>
    <div class="oogun-card-content"><h3><a class="oogun-title-link" href="${linkFor(x)}">${esc(titleOf(x))}</a></h3>
    ${purpose(x)?`<p class="oogun-card-purpose">${esc(purpose(x))}</p>`:""}
    ${excerpt(x)}</div>
    <a class="oogun-preview-action" href="${linkFor(x)}"><span>View preview</span><span aria-hidden="true">→</span></a>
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
        categories.map(x=>`<button class="chip" type="button" data-oogun-category="${esc(x)}">${esc(categoryLabels[x]||x)}</button>`).join("");
    }
    const filters=[...document.querySelectorAll("[data-oogun-category]")];
    let category="all";
    const draw=()=>{
      const q=plain(search?.value).trim();
      const rows=C.filter(x=>(category==="all"||x.category===category)&&matches(x,q));
      const count=document.getElementById("oogun-result-count");if(count)count.textContent=`${rows.length} ${rows.length===1?"entry":"entries"}`;
      list.innerHTML=rows.map(card).join("")||'<p class="oogun-empty" role="status">No matching formulas.</p>';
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
    document.title=titleOf(x)+" — Isese Ponbele";
    const renderLocked=(msg="")=>{
      docRoot.innerHTML=`<article class="oogun-detail heritage-formula-detail">
        <header class="oogun-detail-hero"><div class="oogun-hero-inner"><div class="oogun-detail-brand"><img src="/assets/isese-ponbele-logo-polished.webp" width="56" height="56" alt="Isese Ponbele"><span>${esc(displayCategory(x))}</span></div><h1>${esc(titleOf(x))}</h1>${purpose(x)?`<p class="oogun-detail-purpose">${esc(purpose(x))}</p>`:""}${x.bilingual?`<p class="oogun-detail-language">English · Yorùbá</p>`:""}</div></header>
        <div class="oogun-detail-layout"><section class="oogun-paper"><h2 class="oogun-panel-title">Àwọn èròjà</h2><p class="oogun-panel-subtitle">Selected materials</p>${excerpt(x,true)}<div class="oogun-preview-rule"></div><p class="oogun-access-caption">${x.restricted?"This entry contains traditional documentation.":"Preparation and usage are reserved for paid access."}</p></section>
        <aside class="unlock-panel oogun-access-panel" aria-label="Formula access"><div class="oogun-lock-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/></svg></div><h2>${x.restricted?"Access the documentation":"Read the complete formula"}</h2><p>Buy an access code on WhatsApp or enter a code you already have.</p>
          <a class="whatsapp-code-btn" href="${whatsappUrl(x)}" target="_blank" rel="noopener">${whatsappIcon}<span>Buy access code</span></a>
          <form id="oogun-unlock-form"><label for="oogun-password">Your access code</label><div class="oogun-code-row"><input id="oogun-password" type="password" autocomplete="current-password" placeholder="Enter access code" required><button class="btn btn-gold" type="submit">Unlock</button></div></form>
          <p class="unlock-error" role="status" id="oogun-unlock-error">${esc(msg)}</p>
        </aside></div>
      </article>`;
      let saved="";try{saved=sessionStorage.getItem("oogun_access_password")||""}catch(e){}
      const input=document.querySelector("#oogun-password"); if(input&&saved) input.value=saved;
      document.querySelector("#oogun-unlock-form")?.addEventListener("submit",async e=>{
        e.preventDefault();
        const password=input.value.trim();
        const button=e.currentTarget.querySelector("button"); button.disabled=true; button.textContent="Unlocking…";
        try{
          const r=await fetch("/api/oogun",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:x.id,password})});
          const data=await r.json();
          if(!r.ok) throw new Error(data.error||"Access denied");
          try{sessionStorage.setItem("oogun_access_password",password)}catch(e){}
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
        const title=titleOf({...d,title:d.titleOriginal||d.title});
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
      if(d.source==="scheduled"){
        body=`<div class="oogun-formatted-document">
          <header class="oogun-formula-heading"><h2 class="oogun-formula-title">${esc(d.title)}</h2>
          <p class="oogun-formula-subtitle">${esc(d.subtitle)}</p></header>
          <section class="oogun-material-section"><h3 class="oogun-material-heading">Materials needed:</h3>${materialList(d.materials)}</section>
          ${d.sections.map(section=>`<section class="oogun-copy-section"><h3 class="oogun-section-heading">${esc(section.heading)}</h3>
          <div class="oogun-source-text">${renderText(section.lines.join("\n"))}</div></section>`).join("")}
        </div>`;
      }else if(bilingual){
        body=`<div class="oogun-language-tabs" role="tablist" aria-label="Document language">
            <button class="active" type="button" data-oogun-lang="en">English</button>
            <button type="button" data-oogun-lang="yo">Yorùbá</button>
          </div>
          <section class="oogun-lang-panel active" data-oogun-panel="en">${block("en")}</section>
          <section class="oogun-lang-panel" data-oogun-panel="yo" hidden>${block("yo")}</section>`;
      }else{
        const raw=sectionize(d.content||"");
        body=formulaBlock({
          title:titleOf(d),
          subtitle:purpose(d),
          materials:raw.materials,
          preparation:raw.preparation||(!raw.materials.length&&!raw.usage?d.content:""),
          usage:raw.usage,
          lang:"en"
        });
      }
      docRoot.innerHTML=`<article class="protected-document open secure-oogun-document heritage-formula-document"><div class="oogun-open-brand"><img src="/assets/isese-ponbele-logo-polished.webp" alt="Isese Ponbele" width="45" height="45"><span>${esc(displayCategory(x))}</span></div>${body}</article>`;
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