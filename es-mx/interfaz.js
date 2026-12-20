(() => {
  'use strict';
  const sourcePath = document.querySelector('meta[name="isese-source-path"]')?.content;
  if (!sourcePath) return;

  const { localizedLink } = window.ISESE_SPANISH_ROUTES;
  const original = new URL(sourcePath, location.origin);
  const phrases = new Map(`Home|Inicio
Store|Tienda
Consultation|Consulta
Encyclopedia|Enciclopedia
Heritage encyclopedia|Enciclopedia del patrimonio
Yoruba botanical encyclopedia|Enciclopedia botánica yoruba
Yoruba Dictionary|Diccionario yoruba
Yoruba dictionary|Diccionario yoruba
Dictionary|Diccionario
About|Acerca de
About Isese Ponbele|Acerca de Isese Ponbele
Knowledge|Conocimiento
Resources|Recursos
Yoruba Traditional Knowledge House|Casa de conocimientos tradicionales yoruba
Yoruba Culture|Cultura yoruba
Yoruba culture|Cultura yoruba
and tradition|y tradición
Yoruba culture and tradition|Cultura y tradición yoruba
Search|Buscar
Search the Yoruba dictionary|Buscar en el diccionario yoruba
Explore Ifá, meet the Òrìṣà and discover the meanings behind Yoruba words, names and everyday expressions.|Explora Ifá, conoce a los Òrìṣà y descubre el significado de palabras, nombres y expresiones yoruba.
Try|Prueba
Browse A–Z →|Explorar de la A a la Z →
Divination tray ↗|Bandeja de adivinación ↗
Explore by subject|Explorar por tema
Reading guides ↓|Guías de lectura ↓
Yoruba religion, ancestors and the customs of the home.|Religión yoruba, ancestros y costumbres del hogar.
Divination, the Odù and the verses of Ifá.|Adivinación, Odù y versos de Ifá.
Read profiles from Ajé and Àyàn to Ṣàngó and Yemọja.|Consulta los perfiles de Ajé, Àyàn, Ṣàngó, Yemọja y otros Òrìṣà.
Names, festivals, arts and the stories families pass on.|Nombres, festividades, artes y relatos que transmiten las familias.
Oogun Archive|Archivo de Òògùn
Oogun Library|Biblioteca de Òògùn
Open Oogun Library →|Abrir la biblioteca de Òògùn →
Open the Oogun Library|Abrir la biblioteca de Òògùn
Preview selected materials for free. A paid access code is required to open a document.|Consulta gratis los materiales de muestra. Para abrir un documento completo necesitas un código de acceso de pago.
Search formulas or materials…|Buscar fórmulas o materiales…
From the Knowledge House|De la casa de conocimientos
In-depth guides to Yoruba culture, Ìṣẹ̀ṣe, Ifá, Òrìṣà and living traditional knowledge.|Guías sobre cultura yoruba, Ìṣẹ̀ṣe, Ifá, Òrìṣà y saberes tradicionales.
IFÁ STUDY|ESTUDIO DE IFÁ
Understanding Ọ̀pẹ̀lẹ̀ Divination|Cómo se entiende la adivinación con Ọ̀pẹ̀lẹ̀
A detailed introduction to the divination chain, its place within Ifá and its wider Yoruba cultural context.|Una introducción a la cadena de adivinación, su lugar en Ifá y su contexto en la cultura yoruba.
HERBS & ÒSANYÌN|PLANTAS Y ÒSANYÌN
Yoruba Leaves, Knowledge and Òsanyìn|Hojas, saberes yoruba y Òsanyìn
Explore plant terminology, cultural knowledge and the place of Òsanyìn within Yoruba tradition.|Conoce los nombres de las plantas y el lugar de Òsanyìn en la tradición yoruba.
ÒRÌṢÀ DIRECTORY|DIRECTORIO DE ÒRÌṢÀ
A Guide to Òrìṣà and Yoruba Sacred Power|Guía de los Òrìṣà y el poder sagrado yoruba
Explore major Òrìṣà, their histories, associations and cultural significance.|Conoce los principales Òrìṣà, sus historias y su significado cultural.
Memory, Performance and Cultural Continuity|Memoria, expresión artística y continuidad cultural
Language, performance, ancestral memory and the traditions that keep Yoruba heritage alive.|Lengua, artes, memoria ancestral y tradiciones que mantienen vivo el patrimonio yoruba.
Further reading|Para seguir leyendo
Read Full Guide →|Leer la guía completa →
The Odù Ifá →|Los Odù de Ifá →
Òrúnmìlà and Ifá →|Òrúnmìlà e Ifá →
Ọ̀sányìn and leaves →|Ọ̀sányìn y las hojas →
Egúngún and ancestry →|Egúngún y los ancestros →
How Yoruba tones work →|Cómo funcionan los tonos del yoruba →
Follow Isese Ponbele|Sigue a Isese Ponbele
Featured Products|Productos destacados
Browse botanical products from the Isese Ponbele store.|Explora los productos botánicos de la tienda Isese Ponbele.
View All Products →|Ver todos los productos →
Yoruba Heritage Encyclopedia|Enciclopedia del patrimonio yoruba
Explore all collections →|Explorar todas las colecciones →
Yoruba Names and Meanings|Nombres yoruba y sus significados
Yoruba names and meanings|Nombres yoruba y sus significados
Yoruba Proverbs and Their Meanings|Proverbios yoruba y sus significados
Yoruba proverbs|Proverbios yoruba
Yoruba Leaves and Botanical Encyclopedia|Enciclopedia de hojas y botánica yoruba
Yoruba History, Kingdoms and Oral Heritage|Historia, reinos y patrimonio oral yoruba
Yoruba history and folklore|Historia y tradición oral yoruba
Learn Yoruba: Greetings, Tones and Everyday Phrases|Aprende yoruba: saludos, tonos y frases cotidianas
Learn Yoruba|Aprende yoruba
Yoruba Calendar and Isese Festivals|Calendario yoruba y festividades de Ìṣẹ̀ṣe
Isese calendar|Calendario Ìṣẹ̀ṣe
Explore Ifá and the Odù|Explora Ifá y los Odù
A Yoruba name can preserve family history, express gratitude or describe the circumstances of a birth.|Un nombre yoruba puede preservar la historia familiar, expresar gratitud o describir las circunstancias de un nacimiento.
Òwe is a form of figurative speech that makes a lesson memorable.|Òwe es una forma de lenguaje figurado que ayuda a recordar una enseñanza.
Learn Yoruba plant names alongside English and botanical names.|Consulta nombres de plantas en yoruba, inglés y la nomenclatura botánica.
Yoruba heritage spans cities, kingdoms, family histories, art and oral traditions across southwestern Nigeria, neighbouring countries and the wider diaspora.|El patrimonio yoruba abarca ciudades, reinos, historias familiares, arte y tradiciones orales del suroeste de Nigeria, los países vecinos y la diáspora.
Begin with greetings, introductions and everyday expressions.|Empieza con saludos, presentaciones y expresiones cotidianas.
Explore the names of the seven modern weekdays and the recurring four-day cycle used in some Yoruba traditional communities.|Conoce los nombres yoruba de los días de la semana y el ciclo de cuatro días de algunas comunidades tradicionales.
Reference collections are currently in English.|Algunos textos de las colecciones se conservan en su idioma original.
Isese Ponbele Store|Tienda Isese Ponbele
Books, educational resources, cultural materials and traditional craft from the Isese Ponbele knowledge house.|Libros, recursos educativos, materiales culturales y artesanías tradicionales de Isese Ponbele.
Browse products|Explorar productos
Made for study, culture and the knowledge house.|Recursos para el estudio y la cultura.
Browse the current store categories and enquire directly about available items.|Explora las categorías de la tienda y pregunta directamente por los artículos disponibles.
Open store|Abrir la tienda
Shop|Tienda
Order now|Pedir ahora
ORDER NOW|PEDIR AHORA
ORDER VIA WHATSAPP|PEDIR POR WHATSAPP
Order on WhatsApp|Pedir por WhatsApp
Previous product|Producto anterior
Next product|Siguiente producto
Previous products|Productos anteriores
Next products|Productos siguientes
Product carousel|Carrusel de productos
The Odù Ifá|Los Odù de Ifá
Odù Ifá Encyclopedia|Enciclopedia de los Odù de Ifá
← Odù Ifá directory|← Directorio de Odù Ifá
Search Odu|Buscar Odù
Search an Odù…|Buscar un Odù…
Filter Odu|Filtrar Odù
All signs|Todos los signos
Principal signs|Signos principales
Derived signs|Signos derivados
Reading the signature|Lectura de la firma
Open individual page|Abrir la ficha individual
Individual verses and traditional narratives are not yet documented in this entry.|Esta ficha aún no reúne los versos y relatos tradicionales.
Ifá guide|Guía de Ifá
Buy Full Apola Odu|Comprar el Apola Odù completo
Close documentary|Cerrar el artículo
No matching Odù.|No se encontraron Odù.
Oju Odu|Ojú Odù
Omo Odu|Ọmọ Odù
Traditional Yoruba preparations and sacred knowledge. Browse the collection by name or material and preview selected ingredients.|Preparaciones y conocimientos tradicionales yoruba. Explora la colección por nombre o material y consulta los ingredientes de muestra.
Explore the latest formulas →|Explorar fórmulas recientes →
Search the archive|Buscar en el archivo
Search the collection|Buscar en la colección
Search by name or material|Buscar por nombre o material
Latest formulas|Fórmulas recientes
New additions|Incorporaciones recientes
Browse the full collection →|Explorar la colección completa →
Browse the newest additions to our traditional formula collection. Preview selected materials before purchasing access.|Consulta las incorporaciones recientes a la colección. Revisa los materiales de muestra antes de comprar el acceso.
View preview|Ver muestra
Materials preview|Vista previa de materiales
Selected materials|Materiales seleccionados
No materials preview available|Vista previa de materiales no disponible
No matching formulas.|No se encontraron fórmulas.
No archive entries match this search.|No se encontraron entradas en el archivo.
Buy access code|Comprar código de acceso
Buy access code on WhatsApp|Comprar código de acceso por WhatsApp
Enter access code|Ingresar código de acceso
Your access code|Tu código de acceso
Unlock|Desbloquear
Unlocking…|Abriendo…
Access denied|Acceso denegado
Document not found.|Documento no encontrado.
Read the complete formula|Leer la fórmula completa
Access the documentation|Abrir la documentación
Formula access|Acceso a la fórmula
Buy an access code on WhatsApp or enter a code you already have.|Compra un código de acceso por WhatsApp o ingresa el que ya tienes.
Preparation and usage are reserved for paid access.|La preparación y el uso están disponibles con acceso de pago.
This entry contains traditional documentation.|Esta entrada contiene documentación tradicional.
Explore more formulas|Explorar más fórmulas
Show more|Mostrar más
Show fewer|Mostrar menos
Document language|Idioma del documento
English · Yorùbá|Inglés · Yorùbá
Everyday Yoruba|Yoruba cotidiano
Ìṣẹ̀ṣe & Ifá|Ìṣẹ̀ṣe e Ifá
Culture & Society|Cultura y sociedad
Names & Places|Nombres y lugares
Slang & Speech|Habla coloquial
General Yoruba|Yoruba general
Browse the language|Explorar la lengua
Find a word|Buscar una palabra
Search with or without Yoruba tone marks.|Busca con o sin las marcas tonales del yoruba.
✦ Discover a random word|✦ Descubrir una palabra al azar
Yoruba → English|Yoruba → Inglés
Browse every Yoruba word A–Z|Explorar las palabras yoruba de la A a la Z
Load more words|Cargar más palabras
Language note:|Nota sobre la lengua:
Search results|Resultados de búsqueda
Browse all words|Explorar todas las palabras
Browse the Yoruba dictionary A–Z|Diccionario yoruba de la A a la Z
Browse the A–Z dictionary|Explorar el diccionario de la A a la Z
Dictionary search|Buscar en el diccionario
Dictionary pages|Páginas del diccionario
Browse words by first letter|Explorar palabras por letra inicial
Previous page|Página anterior
Next page|Siguiente página
Browse A–Z|Explorar de la A a la Z
No matching word found.|No se encontró una palabra.
Try a plain spelling without tone marks or search an English meaning.|Prueba sin marcas tonales o busca un significado en inglés.
Dictionary search could not load.|No se pudo cargar la búsqueda del diccionario.
Open dictionary search|Abrir la búsqueda del diccionario
Choose a letter to browse every word and its English meaning. Prefer searching?|Elige una letra para explorar las palabras con su significado en inglés. ¿Prefieres buscar?
Pronunciation|Pronunciación
Meaning|Significado
Context|Contexto
Variants:|Variantes:
Related words|Palabras relacionadas
Recent words|Palabras recientes
Close|Cerrar
View full dictionary entry →|Ver la entrada completa →
Open the Yoruba Dictionary|Abrir el diccionario yoruba
Word not found.|No se encontró la palabra.
About our editorial approach|Acerca de nuestro enfoque editorial
Sources and credits|Fuentes y créditos
Private consultation|Consulta privada
Speak with Isese Ponbele.|Habla con Isese Ponbele.
A private space for consultation, cultural questions, research enquiries and store assistance.|Un espacio privado para consultas, preguntas culturales, investigación y ayuda con la tienda.
Consultation request|Solicitud de consulta
Name|Nombre
Email / WhatsApp|Correo o WhatsApp
Country|País
Subject|Asunto
Type of enquiry|Tipo de consulta
Òrìṣà / cultural question|Pregunta sobre Òrìṣà o cultura
Oogun archive question|Pregunta sobre el archivo de Òògùn
Store enquiry|Consulta sobre la tienda
Research / collaboration|Investigación o colaboración
Message|Mensaje
Prepare consultation request|Preparar solicitud de consulta
Prepared request|Solicitud preparada
Copy request|Copiar solicitud
Copied|Copiado
Select and copy the text|Selecciona y copia el texto
Private & clear|Privacidad y claridad
A calm space for your enquiry.|Un espacio para tu consulta.
Share only the background needed for your enquiry. Your message is prepared clearly for direct follow-up with Isese Ponbele.|Comparte solo la información necesaria para tu consulta. Puedes preparar el mensaje para dar seguimiento con Isese Ponbele.
Use a clear subject.|Escribe un asunto claro.
Include only the background needed for the enquiry.|Incluye solo los datos necesarios para la consulta.
For store requests, mention the product name.|Para preguntas sobre la tienda, incluye el nombre del producto.
For research, include the scope and intended use.|Para investigación, describe el alcance y el uso previsto.
Plant directory|Directorio de plantas
Search by Yoruba, English or scientific name.|Busca por nombre yoruba, en inglés o científico.
Yoruba botanical knowledge →|Conocimiento botánico yoruba →
Yoruba botanical knowledge|Conocimiento botánico yoruba
Search plants|Buscar plantas
Yoruba, English or botanical name|Nombre yoruba, en inglés o botánico
Plant part|Parte de la planta
Plant category|Categoría de la planta
All plant parts|Todas las partes
All categories|Todas las categorías
All themes|Todos los temas
Search entries|Buscar entradas
Search this collection|Buscar en esta colección
Search title, name or meaning|Buscar por título, nombre o significado
Filter by theme|Filtrar por tema
No matching entries.|No se encontraron entradas.
No matching plants.|No se encontraron plantas.
Epo igi — Bark|Epo igi — Corteza
Ewe — Leaves|Ewe — Hojas
Gbongbo — Roots|Gbongbo — Raíces
Irugbin — Seeds|Irugbin — Semillas
Eso — Fruits|Eso — Frutos
Igi — Wood|Igi — Madera
Igi / stems — Stems|Igi — Tallos
Isu — Tubers|Isu — Tubérculos
Ododo — Flowers|Ododo — Flores
Epo — Oil|Epo — Aceite
Leaves|Hojas
Bark|Corteza
Roots|Raíces
Seeds|Semillas
Fruits|Frutos
Wood|Madera
Stems|Tallos
Shoots|Brotes
Tubers|Tubérculos
Flowers|Flores
Oil|Aceite
Rhizomes|Rizomas
Whole plant|Planta completa
Pods|Vainas
Fibre|Fibra
Resin|Resina
Sap|Savia
Bulbs|Bulbos
Corms|Cormos
Trees and shrubs|Árboles y arbustos
Fruit trees|Árboles frutales
Traditional herbs and shrubs|Hierbas y arbustos tradicionales
Nuts and seeds|Nueces y semillas
Palms|Palmas
Wrapping leaves|Hojas para envolver
Spices and aromatic fruits|Especias y frutos aromáticos
Climbers and vines|Trepadoras y enredaderas
Food and farm crops|Alimentos y cultivos
Aromatic herbs|Hierbas aromáticas
Succulents|Suculentas
Vegetables and greens|Verduras y hortalizas
Aquatic plants|Plantas acuáticas
Fibre crops|Cultivos de fibra
Botanical identification|Identificación botánica
Distinguishing features|Características distintivas
Plant details|Datos de la planta
Yoruba name|Nombre yoruba
English name|Nombre en inglés
Botanical name|Nombre botánico
Botanical family|Familia botánica
Category|Categoría
Plant parts|Partes de la planta
Related botanical materials|Materiales botánicos relacionados
Read plant profile|Leer la ficha
Photograph unavailable|Fotografía no disponible
Verified photograph unavailable|Fotografía verificada no disponible
← Browse all plants|← Explorar todas las plantas
Photographs and plant-part details are credited on individual profiles.|Cada ficha identifica las fotografías y las partes de la planta.
Leaves, tree bark, roots, seeds, fruits, wood and oils from the farms, forests and botanical markets of Yorubaland, including materials used in Yoruba culture and Isese.|Hojas, cortezas, raíces, semillas, frutos, maderas y aceites de las granjas, bosques y mercados de la región yoruba, incluidos materiales usados en la cultura yoruba y en Ìṣẹ̀ṣe.
Botanical name records|Registros de nombres botánicos
Yoruba botanical materials|Materiales botánicos yoruba
Plant vocabulary|Vocabulario botánico
Plants in Isese and Yoruba life|Plantas en Ìṣẹ̀ṣe y en la vida yoruba
Leaves, bark and roots|Hojas, cortezas y raíces
Seeds, fruits and pods|Semillas, frutos y vainas
Explore more|Explorar más
Language learning|Aprendizaje de la lengua
History and folklore|Historia y tradición oral
Names|Nombres
Proverbs|Proverbios
Calendar|Calendario
Yoruba Òrìṣà|Òrìṣà yoruba
Read publication →|Leer publicación →
On this page|En esta página
Core themes|Temas centrales
Key themes|Temas principales
Related Òrìṣà|Òrìṣà relacionados
Classification|Clasificación
YORUBA CULTURAL PUBLICATION|PUBLICACIÓN SOBRE CULTURA YORUBA
All Òrìṣà profiles →|Todos los perfiles de Òrìṣà →
Shrines, towns and traditions|Santuarios, pueblos y tradiciones
View cultural image credits|Créditos de las imágenes culturales
Cultural image credits.|Créditos de las imágenes culturales.
Photography & documentation|Fotografía y documentación
Mission • Documentation • Cultural Context|Misión • Documentación • Contexto cultural
Our purpose|Nuestro propósito
How we handle cultural variation|Cómo tratamos las variantes culturales
Sources and documentation|Fuentes y documentación
Corrections and growth|Correcciones y ampliaciones
Continue through the knowledge house|Sigue explorando la casa de conocimientos
See also|Ver también
All|Todo
Breadcrumb|Ruta de navegación
Primary navigation|Navegación principal
Site navigation|Navegación del sitio
Open navigation|Abrir navegación
Close navigation|Cerrar navegación
Read more|Leer más
Language|Idioma
Start date|Fecha inicial
Choose a date|Elige una fecha
Calculate|Calcular
Pronounce|Pronunciar
This is a matching day in your four-day cycle.|Este día coincide con el ciclo de cuatro días.
Preserving Yoruba knowledge. Empowering generations. Rooted in tradition, relevant for today.|Preservamos el conocimiento yoruba y lo acercamos a nuevas generaciones.
All rights reserved.|Todos los derechos reservados.
Knowledge • Culture • Spirituality • Community|Conocimiento • Cultura • Espiritualidad • Comunidad
Generations.|Generaciones.
More reading|Más lecturas
About the project|Acerca del proyecto
Back to Ifá|Volver a Ifá
← Back to Ifá|← Volver a Ifá
Explore the Odù Ifá|Explora los Odù de Ifá
Ifá: the living wisdom of Òrúnmìlà|Ifá, la sabiduría viva de Òrúnmìlà
In this guide|En esta guía
Page contents|Contenido de la página
First leg · right|Primera rama · derecha
Second leg · left|Segunda rama · izquierda
Swap legs|Intercambiar las ramas
Principal Odù|Odù principal
Mixed Odù|Odù combinado
Find a date in your local four-day cycle|Consulta una fecha en tu ciclo local de cuatro días
Confirmed local observance|Fecha confirmada en tu comunidad
Date to check|Fecha que quieres consultar
All topics|Todos los temas
Topic|Tema
Weekdays|Días de la semana
Traditional cycle|Ciclo tradicional
Festivals|Festividades
Months|Meses
Calendar vocabulary|Vocabulario del calendario
Seasons|Estaciones
Documentation|Documentación
Civil and traditional time|Calendario civil y tradicional
Festival timing|Fechas de las festividades
Using the cycle calculator|Cómo usar la calculadora del ciclo
In-depth guide|Guía detallada
Botanical|Botánica
Search Yoruba dictionary|Buscar en el diccionario yoruba
Search Yoruba or English meaning…|Buscar por palabra yoruba o significado en inglés…
Dictionary sections|Secciones del diccionario
Dictionary page not found|Página del diccionario no encontrada
Other words|Otras palabras
OTHER|OTRAS
← Yoruba Dictionary|← Diccionario yoruba
Pronunciation ·|Pronunciación ·
noun|sustantivo
verb|verbo
adjective|adjetivo
adverb|adverbio
pronoun|pronombre
number|numeral
exclamation|exclamación
name|nombre
Slang & Colloquial|Habla coloquial
Search formulas and preview materials|Buscar fórmulas y ver materiales de muestra
Search by name, purpose or material…|Buscar por nombre, propósito o material…
Latest Òògùn formulas|Fórmulas recientes de Òògùn
Invalid or expired access password|El código de acceso no es válido o ha vencido.
Health & Ìwòsàn|Salud e Ìwòsàn
Protection|Protección
Wealth & Favour|Prosperidad y favor
Awíṣe & Command|Awíṣe y mandato
Love & Attraction|Amor y atracción
Victory & Defence|Victoria y defensa
Travel & Weather|Viajes y clima
General Oogun|Òògùn general
Ìwòsàn · Traditional medicine|Ìwòsàn · Medicina tradicional
Ààbò · Protection|Ààbò · Protección
Awúre · Prosperity & favour|Awúre · Prosperidad y favor
Awíṣe · Sacred speech|Awíṣe · Palabra sagrada
Ìfẹ́ · Affection|Ìfẹ́ · Afecto
Ìṣẹ́gun · Victory & defence|Ìṣẹ́gun · Victoria y defensa
Ìrìnàjò · Travel & weather|Ìrìnàjò · Viajes y clima
Òògùn · General tradition|Òògùn · Tradición general
Herbal Products|Productos herbales
BOTANICAL FORMULA|FÓRMULA BOTÁNICA
MEN’S HERBAL FORMULA|FÓRMULA HERBAL PARA HOMBRES
HERBAL COMBO|COMBINACIÓN HERBAL
Traditional botanical blend|Mezcla botánica tradicional
Traditional herbal blend for men|Mezcla herbal tradicional para hombres
Traditional herbal combo|Combinación herbal tradicional
Botanical blend|Mezcla botánica
Traditional formula|Fórmula tradicional
Herbal blend|Mezcla herbal
Men’s formula|Fórmula para hombres
Combo pack|Paquete combinado
Traditional herbal product|Producto herbal tradicional
IP HERBSELIXIR herbal product. Contact us for product information, directions and availability.|Producto herbal de IP HERBSELIXIR. Contáctanos para conocer sus indicaciones y disponibilidad.
IP HERBSELIXIR combo pack supplied as liquid and powder. Contact us for product information, directions and availability.|Paquete de IP HERBSELIXIR en presentación líquida y en polvo. Contáctanos para conocer sus indicaciones y disponibilidad.
Describe your enquiry clearly.|Describe tu consulta con claridad.
Isese Ponbele home|Inicio de Isese Ponbele
Isese Ponbele social media|Redes sociales de Isese Ponbele
Chat with Isese Ponbele on WhatsApp|Chatea con Isese Ponbele en WhatsApp
Pause icon animations|Pausar las animaciones de los iconos
Play icon animations|Reproducir las animaciones de los iconos
Oogun & Ìwòsàn|Òògùn e Ìwòsàn
Oogun & Iwosan|Òògùn e Ìwòsàn
Òògùn & Ìwòsàn|Òògùn e Ìwòsàn
Search Oogun previews|Buscar muestras de Òògùn
Open Oogun Library|Abrir la biblioteca de Òògùn
Browse dictionary words|Explorar palabras del diccionario
Isese & Ifa|Ìṣẹ̀ṣe e Ifá
Yoruba language • culture • traditional knowledge|Lengua yoruba • cultura • saberes tradicionales`.split('\n').filter(Boolean).map(line => line.split('|')));
  const humanAttributes = ['placeholder', 'title', 'alt', 'aria-label'];
  const ignored = 'script, style, textarea, template, [lang="yo"], [data-es-fixed], .oogun-source-text';

  function translated(text) {
    const trimmed = text.trim();
    if (!trimmed) return text;
    let next = phrases.get(trimmed);
    if (!next) {
      const dynamic = [
        [/^Words beginning with (.+)$/, 'Palabras que empiezan con $1'],
        [/^More words beginning with (.+)$/, 'Más palabras que empiezan con $1'],
        [/^Yoruba words beginning with (.+?)( — continued)?$/, (_match, letter, continued) =>
          'Palabras yoruba que empiezan con ' + (phrases.get(letter) || letter) + (continued ? ' — continuación' : '')],
        [/^Read (.+)$/, 'Leer $1'],
        [/^This is (\d+) day\(s\) after the preceding matching day; the next matching day is (\d+) day\(s\) away\.$/,
          (_match, since, until) => 'Han pasado ' + since + (since === '1' ? ' día' : ' días') +
            ' desde la última coincidencia. ' + (until === '1' ? 'Falta 1 día' : 'Faltan ' + until + ' días') + ' para la siguiente.'],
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
    if (element.matches('a[href]') && !element.hreflang) {
      const href = element.getAttribute('href');
      const next = localizedLink(href, original, location);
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
    const existing = nav?.querySelector('a[hreflang="es-MX"]');
    const target = existing || document.createElement('a');
    target.setAttribute('data-es-fixed', '');
    function updateTarget() {
      target.href = original.pathname + location.search + location.hash;
    }
    updateTarget();
    addEventListener('hashchange', updateTarget);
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
  if (original.pathname === '/') {
    const home = document.querySelector('.nav-links [data-nav="home"]');
    home?.classList.add('active');
    home?.setAttribute('aria-current', 'page');
  }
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
      location.assign(homeSearch.action + '?q=' + encodeURIComponent(homeInput.value.trim()));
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
