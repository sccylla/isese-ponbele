(() => {
  'use strict';
  const sourcePath = document.querySelector('meta[name="isese-source-path"]')?.content;
  if (!sourcePath) return;

  const mount = '/es-mx/sitio';
  const original = new URL(sourcePath, location.origin);
  const phrases = new Map("Home|Inicio\nStore|Tienda\nConsultation|Consulta\nEncyclopedia|Enciclopedia\nHeritage encyclopedia|Enciclopedia del patrimonio\nYoruba botanical encyclopedia|Enciclopedia botánica yoruba\nYoruba Dictionary|Diccionario yoruba\nYoruba dictionary|Diccionario yoruba\nDictionary|Diccionario\nAbout|Acerca de\nAbout Isese Ponbele|Acerca de Isese Ponbele\nKnowledge|Conocimiento\nResources|Recursos\nYoruba Traditional Knowledge House|Casa de conocimientos tradicionales yoruba\nYoruba Culture|Cultura yoruba\nYoruba culture|Cultura yoruba\nand tradition|y tradición\nYoruba culture and tradition|Cultura y tradición yoruba\nSearch|Buscar\nSearch the Yoruba dictionary|Buscar en el diccionario yoruba\nExplore Ifá, meet the Òrìṣà and discover the meanings behind Yoruba words, names and everyday expressions.|Explora Ifá, conoce a los Òrìṣà y descubre el significado de palabras, nombres y expresiones yoruba.\nTry|Prueba\nBrowse A–Z →|Explorar de la A a la Z →\nDivination tray ↗|Bandeja de adivinación ↗\nExplore by subject|Explorar por tema\nReading guides ↓|Guías de lectura ↓\nYoruba religion, ancestors and the customs of the home.|Religión yoruba, ancestros y costumbres del hogar.\nDivination, the Odù and the verses of Ifá.|Adivinación, Odù y versos de Ifá.\nRead profiles from Ajé and Àyàn to Ṣàngó and Yemọja.|Consulta los perfiles de Ajé, Àyàn, Ṣàngó, Yemọja y otros Òrìṣà.\nNames, festivals, arts and the stories families pass on.|Nombres, festividades, artes y relatos que transmiten las familias.\nOogun Archive|Archivo de Òògùn\nOogun Library|Biblioteca de Òògùn\nOpen Oogun Library →|Abrir la biblioteca de Òògùn →\nOpen the Oogun Library|Abrir la biblioteca de Òògùn\nPreview selected materials for free. A paid access code is required to open a document.|Consulta gratis los materiales de muestra. Para abrir un documento completo necesitas un código de acceso de pago.\nSearch formulas or materials…|Buscar fórmulas o materiales…\nFrom the Knowledge House|De la casa de conocimientos\nIn-depth guides to Yoruba culture, Ìṣẹ̀ṣe, Ifá, Òrìṣà and living traditional knowledge.|Guías sobre cultura yoruba, Ìṣẹ̀ṣe, Ifá, Òrìṣà y saberes tradicionales.\nIFÁ STUDY|ESTUDIO DE IFÁ\nUnderstanding Ọ̀pẹ̀lẹ̀ Divination|Cómo se entiende la adivinación con Ọ̀pẹ̀lẹ̀\nA detailed introduction to the divination chain, its place within Ifá and its wider Yoruba cultural context.|Una introducción a la cadena de adivinación, su lugar en Ifá y su contexto en la cultura yoruba.\nHERBS & ÒSANYÌN|PLANTAS Y ÒSANYÌN\nYoruba Leaves, Knowledge and Òsanyìn|Hojas, saberes yoruba y Òsanyìn\nExplore plant terminology, cultural knowledge and the place of Òsanyìn within Yoruba tradition.|Conoce los nombres de las plantas y el lugar de Òsanyìn en la tradición yoruba.\nÒRÌṢÀ DIRECTORY|DIRECTORIO DE ÒRÌṢÀ\nA Guide to Òrìṣà and Yoruba Sacred Power|Guía de los Òrìṣà y el poder sagrado yoruba\nExplore major Òrìṣà, their histories, associations and cultural significance.|Conoce los principales Òrìṣà, sus historias y su significado cultural.\nMemory, Performance and Cultural Continuity|Memoria, expresión artística y continuidad cultural\nLanguage, performance, ancestral memory and the traditions that keep Yoruba heritage alive.|Lengua, artes, memoria ancestral y tradiciones que mantienen vivo el patrimonio yoruba.\nFurther reading|Para seguir leyendo\nRead Full Guide →|Leer la guía completa →\nThe Odù Ifá →|Los Odù de Ifá →\nÒrúnmìlà and Ifá →|Òrúnmìlà e Ifá →\nỌ̀sányìn and leaves →|Ọ̀sányìn y las hojas →\nEgúngún and ancestry →|Egúngún y los ancestros →\nHow Yoruba tones work →|Cómo funcionan los tonos del yoruba →\nFollow Isese Ponbele|Sigue a Isese Ponbele\nFeatured Products|Productos destacados\nBrowse botanical products from the Isese Ponbele store.|Explora los productos botánicos de la tienda Isese Ponbele.\nView All Products →|Ver todos los productos →\nYoruba Heritage Encyclopedia|Enciclopedia del patrimonio yoruba\nExplore all collections →|Explorar todas las colecciones →\nYoruba Names and Meanings|Nombres yoruba y sus significados\nYoruba names and meanings|Nombres yoruba y sus significados\nYoruba Proverbs and Their Meanings|Proverbios yoruba y sus significados\nYoruba proverbs|Proverbios yoruba\nYoruba Leaves and Botanical Encyclopedia|Enciclopedia de hojas y botánica yoruba\nYoruba History, Kingdoms and Oral Heritage|Historia, reinos y patrimonio oral yoruba\nYoruba history and folklore|Historia y tradición oral yoruba\nLearn Yoruba: Greetings, Tones and Everyday Phrases|Aprende yoruba: saludos, tonos y frases cotidianas\nLearn Yoruba|Aprende yoruba\nYoruba Calendar and Isese Festivals|Calendario yoruba y festividades de Ìṣẹ̀ṣe\nIsese calendar|Calendario Ìṣẹ̀ṣe\nExplore Ifá and the Odù|Explora Ifá y los Odù\nA Yoruba name can preserve family history, express gratitude or describe the circumstances of a birth.|Un nombre yoruba puede preservar la historia familiar, expresar gratitud o describir las circunstancias de un nacimiento.\nÒwe is a form of figurative speech that makes a lesson memorable.|Òwe es una forma de lenguaje figurado que ayuda a recordar una enseñanza.\nLearn Yoruba plant names alongside English and botanical names.|Consulta nombres de plantas en yoruba, inglés y la nomenclatura botánica.\nYoruba heritage spans cities, kingdoms, family histories, art and oral traditions across southwestern Nigeria, neighbouring countries and the wider diaspora.|El patrimonio yoruba abarca ciudades, reinos, historias familiares, arte y tradiciones orales del suroeste de Nigeria, los países vecinos y la diáspora.\nBegin with greetings, introductions and everyday expressions.|Empieza con saludos, presentaciones y expresiones cotidianas.\nExplore the names of the seven modern weekdays and the recurring four-day cycle used in some Yoruba traditional communities.|Conoce los nombres yoruba de los días de la semana y el ciclo de cuatro días de algunas comunidades tradicionales.\nReference collections are currently in English.|Algunos textos de las colecciones se conservan en su idioma original.\nIsese Ponbele Store|Tienda Isese Ponbele\nBooks, educational resources, cultural materials and traditional craft from the Isese Ponbele knowledge house.|Libros, recursos educativos, materiales culturales y artesanías tradicionales de Isese Ponbele.\nBrowse products|Explorar productos\nMade for study, culture and the knowledge house.|Recursos para el estudio y la cultura.\nBrowse the current store categories and enquire directly about available items.|Explora las categorías de la tienda y pregunta directamente por los artículos disponibles.\nOpen store|Abrir la tienda\nShop|Tienda\nOrder now|Pedir ahora\nORDER NOW|PEDIR AHORA\nORDER VIA WHATSAPP|PEDIR POR WHATSAPP\nOrder on WhatsApp|Pedir por WhatsApp\nPrevious product|Producto anterior\nNext product|Siguiente producto\nPrevious products|Productos anteriores\nNext products|Productos siguientes\nProduct carousel|Carrusel de productos\nThe Odù Ifá|Los Odù de Ifá\nOdù Ifá Encyclopedia|Enciclopedia de los Odù de Ifá\n← Odù Ifá directory|← Directorio de Odù Ifá\nSearch Odu|Buscar Odù\nSearch an Odù…|Buscar un Odù…\nFilter Odu|Filtrar Odù\nAll signs|Todos los signos\nPrincipal signs|Signos principales\nDerived signs|Signos derivados\nReading the signature|Lectura de la firma\nOpen individual page|Abrir la ficha individual\nIndividual verses and traditional narratives are not yet documented in this entry.|Esta ficha aún no reúne los versos y relatos tradicionales.\nIfá guide|Guía de Ifá\nBuy Full Apola Odu|Comprar el Apola Odù completo\nClose documentary|Cerrar el artículo\nNo matching Odù.|No se encontraron Odù.\nOju Odu|Ojú Odù\nOmo Odu|Ọmọ Odù\nTraditional Yoruba preparations and sacred knowledge. Browse the collection by name or material and preview selected ingredients.|Preparaciones y conocimientos tradicionales yoruba. Explora la colección por nombre o material y consulta los ingredientes de muestra.\nExplore the latest formulas →|Explorar fórmulas recientes →\nSearch the archive|Buscar en el archivo\nSearch the collection|Buscar en la colección\nSearch by name or material|Buscar por nombre o material\nLatest formulas|Fórmulas recientes\nNew additions|Incorporaciones recientes\nBrowse the full collection →|Explorar la colección completa →\nBrowse the newest additions to our traditional formula collection. Preview selected materials before purchasing access.|Consulta las incorporaciones recientes a la colección. Revisa los materiales de muestra antes de comprar el acceso.\nView preview|Ver muestra\nMaterials preview|Vista previa de materiales\nSelected materials|Materiales seleccionados\nNo materials preview available|Vista previa de materiales no disponible\nNo matching formulas.|No se encontraron fórmulas.\nNo archive entries match this search.|No se encontraron entradas en el archivo.\nBuy access code|Comprar código de acceso\nBuy access code on WhatsApp|Comprar código de acceso por WhatsApp\nEnter access code|Ingresar código de acceso\nYour access code|Tu código de acceso\nUnlock|Desbloquear\nUnlocking…|Abriendo…\nAccess denied|Acceso denegado\nDocument not found.|Documento no encontrado.\nRead the complete formula|Leer la fórmula completa\nAccess the documentation|Abrir la documentación\nFormula access|Acceso a la fórmula\nBuy an access code on WhatsApp or enter a code you already have.|Compra un código de acceso por WhatsApp o ingresa el que ya tienes.\nPreparation and usage are reserved for paid access.|La preparación y el uso están disponibles con acceso de pago.\nThis entry contains traditional documentation.|Esta entrada contiene documentación tradicional.\nExplore more formulas|Explorar más fórmulas\nShow more|Mostrar más\nShow fewer|Mostrar menos\nDocument language|Idioma del documento\nEnglish · Yorùbá|Inglés · Yorùbá\nEveryday Yoruba|Yoruba cotidiano\nÌṣẹ̀ṣe & Ifá|Ìṣẹ̀ṣe e Ifá\nCulture & Society|Cultura y sociedad\nNames & Places|Nombres y lugares\nSlang & Speech|Habla coloquial\nGeneral Yoruba|Yoruba general\nBrowse the language|Explorar la lengua\nFind a word|Buscar una palabra\nSearch with or without Yoruba tone marks.|Busca con o sin las marcas tonales del yoruba.\n✦ Discover a random word|✦ Descubrir una palabra al azar\nYoruba → English|Yoruba → Inglés\nBrowse every Yoruba word A–Z|Explorar las palabras yoruba de la A a la Z\nLoad more words|Cargar más palabras\nLanguage note:|Nota sobre la lengua:\nSearch results|Resultados de búsqueda\nBrowse all words|Explorar todas las palabras\nBrowse the Yoruba dictionary A–Z|Diccionario yoruba de la A a la Z\nBrowse the A–Z dictionary|Explorar el diccionario de la A a la Z\nDictionary search|Buscar en el diccionario\nDictionary pages|Páginas del diccionario\nBrowse words by first letter|Explorar palabras por letra inicial\nPrevious page|Página anterior\nNext page|Siguiente página\nBrowse A–Z|Explorar de la A a la Z\nNo matching word found.|No se encontró una palabra.\nTry a plain spelling without tone marks or search an English meaning.|Prueba sin marcas tonales o busca un significado en inglés.\nDictionary search could not load.|No se pudo cargar la búsqueda del diccionario.\nOpen dictionary search|Abrir la búsqueda del diccionario\nChoose a letter to browse every word and its English meaning. Prefer searching?|Elige una letra para explorar las palabras con su significado en inglés. ¿Prefieres buscar?\nPronunciation|Pronunciación\nMeaning|Significado\nContext|Contexto\nVariants:|Variantes:\nRelated words|Palabras relacionadas\nRecent words|Palabras recientes\nClose|Cerrar\nView full dictionary entry →|Ver la entrada completa →\nOpen the Yoruba Dictionary|Abrir el diccionario yoruba\nWord not found.|No se encontró la palabra.\nAbout our editorial approach|Acerca de nuestro enfoque editorial\nSources and credits|Fuentes y créditos\nPrivate consultation|Consulta privada\nSpeak with Isese Ponbele.|Habla con Isese Ponbele.\nA private space for consultation, cultural questions, research enquiries and store assistance.|Un espacio privado para consultas, preguntas culturales, investigación y ayuda con la tienda.\nConsultation request|Solicitud de consulta\nName|Nombre\nEmail / WhatsApp|Correo o WhatsApp\nCountry|País\nSubject|Asunto\nType of enquiry|Tipo de consulta\nÒrìṣà / cultural question|Pregunta sobre Òrìṣà o cultura\nOogun archive question|Pregunta sobre el archivo de Òògùn\nStore enquiry|Consulta sobre la tienda\nResearch / collaboration|Investigación o colaboración\nMessage|Mensaje\nPrepare consultation request|Preparar solicitud de consulta\nPrepared request|Solicitud preparada\nCopy request|Copiar solicitud\nCopied|Copiado\nSelect and copy the text|Selecciona y copia el texto\nPrivate & clear|Privacidad y claridad\nA calm space for your enquiry.|Un espacio para tu consulta.\nShare only the background needed for your enquiry. Your message is prepared clearly for direct follow-up with Isese Ponbele.|Comparte solo la información necesaria para tu consulta. Puedes preparar el mensaje para dar seguimiento con Isese Ponbele.\nUse a clear subject.|Escribe un asunto claro.\nInclude only the background needed for the enquiry.|Incluye solo los datos necesarios para la consulta.\nFor store requests, mention the product name.|Para preguntas sobre la tienda, incluye el nombre del producto.\nFor research, include the scope and intended use.|Para investigación, describe el alcance y el uso previsto.\nPlant directory|Directorio de plantas\nSearch by Yoruba, English or scientific name.|Busca por nombre yoruba, en inglés o científico.\nYoruba botanical knowledge →|Conocimiento botánico yoruba →\nYoruba botanical knowledge|Conocimiento botánico yoruba\nSearch plants|Buscar plantas\nYoruba, English or botanical name|Nombre yoruba, en inglés o botánico\nPlant part|Parte de la planta\nPlant category|Categoría de la planta\nAll plant parts|Todas las partes\nAll categories|Todas las categorías\nAll themes|Todos los temas\nSearch entries|Buscar entradas\nSearch this collection|Buscar en esta colección\nSearch title, name or meaning|Buscar por título, nombre o significado\nFilter by theme|Filtrar por tema\nNo matching entries.|No se encontraron entradas.\nNo matching plants.|No se encontraron plantas.\nEpo igi — Bark|Epo igi — Corteza\nEwe — Leaves|Ewe — Hojas\nGbongbo — Roots|Gbongbo — Raíces\nIrugbin — Seeds|Irugbin — Semillas\nEso — Fruits|Eso — Frutos\nIgi — Wood|Igi — Madera\nIgi / stems — Stems|Igi — Tallos\nIsu — Tubers|Isu — Tubérculos\nOdodo — Flowers|Ododo — Flores\nEpo — Oil|Epo — Aceite\nLeaves|Hojas\nBark|Corteza\nRoots|Raíces\nSeeds|Semillas\nFruits|Frutos\nWood|Madera\nStems|Tallos\nShoots|Brotes\nTubers|Tubérculos\nFlowers|Flores\nOil|Aceite\nRhizomes|Rizomas\nWhole plant|Planta completa\nPods|Vainas\nFibre|Fibra\nResin|Resina\nSap|Savia\nBulbs|Bulbos\nCorms|Cormos\nTrees and shrubs|Árboles y arbustos\nFruit trees|Árboles frutales\nTraditional herbs and shrubs|Hierbas y arbustos tradicionales\nNuts and seeds|Nueces y semillas\nPalms|Palmas\nWrapping leaves|Hojas para envolver\nSpices and aromatic fruits|Especias y frutos aromáticos\nClimbers and vines|Trepadoras y enredaderas\nFood and farm crops|Alimentos y cultivos\nAromatic herbs|Hierbas aromáticas\nSucculents|Suculentas\nVegetables and greens|Verduras y hortalizas\nAquatic plants|Plantas acuáticas\nFibre crops|Cultivos de fibra\nBotanical identification|Identificación botánica\nDistinguishing features|Características distintivas\nPlant details|Datos de la planta\nYoruba name|Nombre yoruba\nEnglish name|Nombre en inglés\nBotanical name|Nombre botánico\nBotanical family|Familia botánica\nCategory|Categoría\nPlant parts|Partes de la planta\nRelated botanical materials|Materiales botánicos relacionados\nRead plant profile|Leer la ficha\nPhotograph unavailable|Fotografía no disponible\nVerified photograph unavailable|Fotografía verificada no disponible\n← Browse all plants|← Explorar todas las plantas\nPhotographs and plant-part details are credited on individual profiles.|Cada ficha identifica las fotografías y las partes de la planta.\nLeaves, tree bark, roots, seeds, fruits, wood and oils from the farms, forests and botanical markets of Yorubaland, including materials used in Yoruba culture and Isese.|Hojas, cortezas, raíces, semillas, frutos, maderas y aceites de las granjas, bosques y mercados de la región yoruba, incluidos materiales usados en la cultura yoruba y en Ìṣẹ̀ṣe.\nBotanical name records|Registros de nombres botánicos\nYoruba botanical materials|Materiales botánicos yoruba\nPlant vocabulary|Vocabulario botánico\nPlants in Isese and Yoruba life|Plantas en Ìṣẹ̀ṣe y en la vida yoruba\nLeaves, bark and roots|Hojas, cortezas y raíces\nSeeds, fruits and pods|Semillas, frutos y vainas\nExplore more|Explorar más\nLanguage learning|Aprendizaje de la lengua\nHistory and folklore|Historia y tradición oral\nNames|Nombres\nProverbs|Proverbios\nCalendar|Calendario\nYoruba Òrìṣà|Òrìṣà yoruba\nRead publication →|Leer publicación →\nOn this page|En esta página\nCore themes|Temas centrales\nKey themes|Temas principales\nRelated Òrìṣà|Òrìṣà relacionados\nClassification|Clasificación\nYORUBA CULTURAL PUBLICATION|PUBLICACIÓN SOBRE CULTURA YORUBA\nAll Òrìṣà profiles →|Todos los perfiles de Òrìṣà →\nShrines, towns and traditions|Santuarios, pueblos y tradiciones\nView cultural image credits|Créditos de las imágenes culturales\nCultural image credits.|Créditos de las imágenes culturales.\nPhotography & documentation|Fotografía y documentación\nMission • Documentation • Cultural Context|Misión • Documentación • Contexto cultural\nOur purpose|Nuestro propósito\nHow we handle cultural variation|Cómo tratamos las variantes culturales\nSources and documentation|Fuentes y documentación\nCorrections and growth|Correcciones y ampliaciones\nContinue through the knowledge house|Sigue explorando la casa de conocimientos\nSee also|Ver también\nAll|Todo\nBreadcrumb|Ruta de navegación\nPrimary navigation|Navegación principal\nSite navigation|Navegación del sitio\nOpen navigation|Abrir navegación\nClose navigation|Cerrar navegación\nRead more|Leer más\nLanguage|Idioma\nStart date|Fecha inicial\nChoose a date|Elige una fecha\nCalculate|Calcular\nPronounce|Pronunciar\nThis is a matching day in your four-day cycle.|Este día coincide con el ciclo de cuatro días.\nPreserving Yoruba knowledge. Empowering generations. Rooted in tradition, relevant for today.|Preservamos el conocimiento yoruba y lo acercamos a nuevas generaciones.\nAll rights reserved.|Todos los derechos reservados.\nKnowledge • Culture • Spirituality • Community|Conocimiento • Cultura • Espiritualidad • Comunidad\nGenerations.|Generaciones.\nMore reading|Más lecturas".split('\n').filter(Boolean).map(line => line.split('|')));
  const htmlPages = new Set([
    '/index.html', '/about.html', '/consultation.html', '/credits.html',
    '/dictionary.html', '/heritage.html', '/ifa.html', '/isese.html', '/odu-ifa.html',
    '/oogun.html', '/oogun-document.html', '/orisas.html', '/orisa.html', '/store.html',
    '/yoruba-culture.html', '/heritage/isese-calendar.html', '/heritage/learn-yoruba.html',
    '/heritage/yoruba-history.html', '/heritage/yoruba-leaves.html',
    '/heritage/yoruba-names.html', '/heritage/yoruba-proverbs.html'
  ]);
  const wordOrPublication = /^\/(?:word|orisa|oogun)\/[^/]+$/;
  const browsePage = /^\/dictionary(?:\/(?:[a-z]|other))?$/;
  const itemPage = /^\/(?:odu|heritage\/plants)\/[a-z0-9-]+\.html$/;
  const humanAttributes = ['placeholder', 'title', 'alt', 'aria-label'];
  const ignored = 'script, style, textarea, template, [lang="yo"], [data-es-fixed]';

  function translated(text) {
    const trimmed = text.trim();
    if (!trimmed) return text;
    let next = phrases.get(trimmed);
    if (!next) {
      const dynamic = [
        [/^Words beginning with (.+)$/, 'Palabras que empiezan con $1'],
        [/^Yoruba words beginning with (.+?)( — continued)?$/, 'Palabras yoruba que empiezan con $1'],
        [/^Show product (\d+)$/, 'Mostrar producto $1'],
        [/^Order (.+) on WhatsApp$/, 'Pedir $1 por WhatsApp'],
        [/^Photograph of (.+)$/, 'Fotografía de $1'],
        [/^All (.+) profiles →$/, 'Todos los perfiles de $1 →'],
        [/^(.+) — Odù Ifá \| Isese Ponbele$/, '$1 — Odù de Ifá | Isese Ponbele'],
        [/^(.+) in Yoruba: Meaning and Pronunciation \| Isese Ponbele$/, '$1 en yoruba: significado y pronunciación | Isese Ponbele'],
        [/^(.+) \| Yoruba Botanical Encyclopedia$/, '$1 | Enciclopedia botánica yoruba'],
        [/^(.+) \| Isese Ponbele$/, match => {
          const title = match.slice(0, -' | Isese Ponbele'.length);
          return (phrases.get(title) || title) + ' | Isese Ponbele';
        }]
      ];
      for (const [pattern, replacement] of dynamic) {
        if (pattern.test(trimmed)) {
          next = trimmed.replace(pattern, replacement);
          break;
        }
      }
    }
    return next && next !== trimmed
      ? text.slice(0, text.indexOf(trimmed)) + next + text.slice(text.indexOf(trimmed) + trimmed.length)
      : text;
  }

  function localizedLink(raw) {
    if (!raw || raw === '#') return raw;
    if (raw.startsWith('#')) return location.pathname + location.search + raw;
    let url;
    try { url = new URL(raw, original); } catch { return raw; }
    if (![location.hostname, 'www.onisese.ng', 'onisese.ng'].includes(url.hostname)) return raw;
    const route = url.pathname;
    if (route === '/' || route === '/index.html') return mount + url.search + url.hash;
    if (htmlPages.has(route) || browsePage.test(route) || itemPage.test(route) ||
        (wordOrPublication.test(route) && route !== '/oogun/sitemap')) {
      return mount + route + url.search + url.hash;
    }
    return raw;
  }

  function translateRequest(node) {
    const lines = node.textContent.split('\n');
    if (lines[0] !== 'ISESE PONBELE — CONSULTATION REQUEST') return;
    const labels = ['Name', 'Email / WhatsApp', 'Country', 'Subject', 'Enquiry type'];
    const es = ['Nombre', 'Correo o WhatsApp', 'País', 'Asunto', 'Tipo de consulta'];
    lines[0] = 'ISESE PONBELE — SOLICITUD DE CONSULTA';
    labels.forEach((label, i) => {
      const line = i + 2;
      if (lines[line]?.startsWith(label + ': ')) {
        let value = lines[line].slice(label.length + 2);
        if (label === 'Enquiry type') value = translated(value);
        lines[line] = es[i] + ': ' + value;
      }
    });
    if (lines[8] === 'Message:') lines[8] = 'Mensaje:';
    node.textContent = lines.join('\n');
  }

  function translateText(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest(ignored)) return;
    const output = parent.closest('#request-text');
    if (output) {
      translateRequest(output);
      return;
    }

    const option = parent.closest('option');
    const next = translated(node.nodeValue);
    if (next === node.nodeValue) return;
    // The visible text of an option is also its value unless the markup says otherwise.
    if (option && !option.hasAttribute('value')) option.setAttribute('value', option.value);
    node.nodeValue = next;
  }

  function translateElement(element) {
    if (element.closest(ignored)) return;
    if (element.matches('a[href]') && element.hreflang !== 'en') {
      const href = element.getAttribute('href');
      const next = localizedLink(href);
      if (next !== href) element.setAttribute('href', next);
    }
    for (const attr of humanAttributes) {
      const value = element.getAttribute(attr);
      if (value === null) continue;
      const next = translated(value);
      if (next !== value) element.setAttribute(attr, next);
    }
  }

  function translateSubtree(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateText(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(ignored)) return;
    translateElement(root);
    for (const element of root.querySelectorAll('a[href], [placeholder], [title], [alt], [aria-label]')) {
      translateElement(element);
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (const node of texts) translateText(node);
  }

  function installLanguageSwitch() {
    const nav = document.querySelector('.nav-links, .heritage-nav nav, header nav, main nav');
    const existing = nav?.querySelector('a[hreflang="es-MX"], a[href^="/es-mx/"]');
    const target = existing || document.createElement('a');
    target.setAttribute('data-es-fixed', '');
    target.href = original.pathname + location.search + location.hash;
    target.hreflang = 'en';
    target.lang = 'en';
    target.textContent = 'English';
    if (!existing && nav) nav.append(target);
    if (!nav) {
      const controls = document.createElement('nav');
      controls.setAttribute('aria-label', 'Idioma');
      controls.style.cssText = 'max-width:68rem;margin:1rem auto;padding:0 1rem';
      controls.append(target);
      document.body.prepend(controls);
    }
  }

  installLanguageSwitch();
  const guideLink = document.querySelector('.ip-reading-es a');
  if (guideLink) {
    guideLink.href = '/es-mx/';
    guideLink.textContent = 'Guías en español';
  }

  const homeSearch = document.querySelector('#home-dictionary-form');
  const homeInput = document.querySelector('#home-dictionary-input');
  if (homeSearch && homeInput) {
    homeSearch.addEventListener('submit', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      location.assign(mount + '/dictionary.html?q=' + encodeURIComponent(homeInput.value.trim()));
    }, true);
  }
  document.title = translated(document.title);
  translateSubtree(document.body);
  new MutationObserver(events => {
    for (const event of events) {
      if (event.type === 'characterData') translateText(event.target);
      else if (event.type === 'attributes') translateElement(event.target);
      else for (const node of event.addedNodes) translateSubtree(node);
    }
  }).observe(document.body, {
    childList: true,
    characterData: true,
    attributes: true,
    subtree: true,
    attributeFilter: ['href', ...humanAttributes]
  });
})();
