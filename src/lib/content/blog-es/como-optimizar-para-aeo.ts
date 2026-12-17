import type { TranslatedPost } from "@/lib/translation-types";

// Every claim below traces to a source in the list, reused from the lessons (checked 2026-11-06).
// The Google AI guide quotes were rechecked on 2026-12-10.
const ACCESSED = "2026-11-06";

export const post: TranslatedPost = {
  locale: "es",
  slug: "como-optimizar-para-aeo",
  translationOf: "how-to-optimize-for-aeo",
  title: "Cómo optimizar para AEO: un proceso paso a paso",
  metaTitle: "Cómo optimizar para AEO (SEO para IA): proceso en 7 pasos",
  metaDescription:
    "Guía práctica de AEO: cómo aparecer en ChatGPT, AI Overviews de Google, Perplexity y Copilot, desde elegir las preguntas hasta medir qué cambió.",
  excerpt:
    "Un proceso práctico para optimizar un sitio web para las respuestas de IA en Google, ChatGPT, Perplexity, Copilot y Claude, desde elegir las preguntas hasta medir qué cambió.",
  quickAnswer:
    "Para optimizar para AEO, elige un conjunto fijo de preguntas que hacen tus compradores, registra qué páginas cita hoy cada motor de IA para esas preguntas y elimina todo lo que impida que los motores lleguen a tus páginas o las muestren. Después reescribe tus pasajes clave para que la respuesta vaya primero, mantén los datos estructurados alineados con lo que se ve en la página, consigue menciones precisas en otros sitios y vuelve a correr las mismas preguntas para ver qué cambió.",
  date: "11 de diciembre de 2026",
  publishedAt: "2026-12-11",
  category: "Guías",
  image: "/blog/how-to-optimize-for-aeo.webp",
  imageAlt:
    "Trazos en cian sobre azul marino oscuro: un camino de pasos numerados que sube hasta una tarjeta de respuesta resaltada",
  relatedSlugs: ["que-es-aeo", "como-elige-chatgpt-sus-fuentes", "aeo-vs-seo-vs-geo"],
  faqs: [
    {
      question: "¿Cuánto tarda en funcionar el AEO?",
      answer:
        "Nadie puede prometer un plazo. Algunos arreglos, como desbloquear un rastreador de búsqueda en robots.txt, se reflejan rápido: OpenAI dice que los cambios en robots.txt pueden tardar unas 24 horas en verse en sus resultados de búsqueda. El trabajo de contenido y autoridad toma más tiempo y es más difícil de atribuir, así que vuelve a correr el mismo conjunto de prompts cada mes y espera a que un cambio se sostenga en varias fechas antes de darlo por resultado.",
    },
    {
      question: "¿Necesito un archivo llms.txt para optimizar para AEO?",
      answer:
        "No. Google dice que no necesitas archivos nuevos legibles por máquinas ni archivos de texto para IA para aparecer en AI Overviews o en el Modo IA, y llms.txt es una propuesta, no un estándar. Créalo si te sale barato y tu sitio tiene documentación o páginas de ayuda que un agente podría usar, pero no esperes que cambie si te rastrean o te citan.",
    },
    {
      question: "¿Qué herramientas necesito para AEO?",
      answer:
        "Los reportes propios de las plataformas son gratuitos: Google Search Console, el reporte AI Performance de Bing Webmaster Tools y el canal AI Assistant de Google Analytics. Suma una hoja de cálculo o un rastreador de share of voice para tu conjunto de prompts, y un verificador de robots.txt para el acceso de los rastreadores. Si pagas una herramienta de visibilidad en IA, pide que te muestre sus prompts, fechas y fórmulas.",
    },
    {
      question: "¿El AEO es distinto de hacer bien el SEO?",
      answer:
        "En gran parte es SEO hecho con otro objetivo: ser la fuente citada en una respuesta, no solo un enlace posicionado. Google dice que sus funciones de IA no requieren optimizaciones especiales más allá de estar indexado y ser apto para mostrarse con un fragmento (*snippet*). Lo nuevo son los rastreadores de búsqueda de IA, el hábito de escribir respuestas que se sostienen solas y la medición de citas.",
    },
  ],
  content: `## ¿Qué implica optimizar para AEO?

La [optimización para motores de respuesta (AEO, por sus siglas en inglés *answer engine optimization*)](/glossary/aeo) consiste en hacer que tus páginas sean fáciles de alcanzar, entender y citar para los motores de respuesta. Esos motores son AI Overviews (los resúmenes generados por IA de Google) y el Modo IA (AI Mode), ChatGPT search, Perplexity, Microsoft Copilot y Claude con búsqueda web. En nuestro artículo sobre [qué es AEO](/es/blog/que-es-aeo) explicamos el concepto. Este es el proceso de trabajo para hacer SEO para IA y aparecer en ChatGPT y en Google: siete pasos, en orden, con las herramientas gratuitas que te ayudan en cada uno.

El orden importa. Medir primero te dice dónde estás parado. Corregir el acceso después hace que el trabajo de contenido realmente pueda aparecer. Y cambiar una sola cosa a la vez al final te permite saber qué funcionó.

## Paso 1: Elige las preguntas para las que quieres ser la respuesta

No se puede optimizar para la "visibilidad en IA" en general, solo para preguntas concretas. Así que empieza por escribir un conjunto fijo de prompts: entre 20 y 50 preguntas que tus compradores de verdad hacen.

Buenos lugares para encontrarlas:

- **Google Search Console.** El reporte de Rendimiento muestra las consultas que ya hacen aparecer tu sitio. Las consultas más largas y con forma de pregunta son las mejores candidatas.
- **Bing Webmaster Tools.** Su [reporte AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) lista las consultas de *grounding*, "las frases clave que usó la IA al recuperar contenido que se referenció en respuestas generadas por IA" (traducción propia).
- **Ventas y soporte.** Preguntas de llamadas de ventas, tickets de soporte y reseñas, con las palabras del propio cliente.

Anota cada prompt tal cual y dale un ID. Guarda el archivo con número de versión y, cuando agregues o reformules un prompt, anota la fecha y el motivo. Un conjunto de prompts que cambia vuelve inútil cualquier comparación posterior.

## Paso 2: Registra una línea base antes de cambiar nada

Corre cada prompt en cada motor que te interese y registra lo que devuelve. En cada respuesta, anota:

- La fecha, el motor y el modo (AI Overviews y el Modo IA son distintos).
- Si se menciona tu marca.
- Qué URLs se citan y si alguna es tuya. En ChatGPT, "selecciona Fuentes, cuando esté disponible, para ver las fuentes citadas y otros enlaces relevantes".
- Cualquier dato que la respuesta tenga mal sobre ti, como un precio viejo.

[Corre cada prompt más de una vez](/research/repeat-ai-citations). Las respuestas varían: la [documentación de Microsoft](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/reproducible-output) sobre los modelos de OpenAI que aloja dice que "si le haces la misma pregunta varias veces a un modelo Chat Completion de Azure OpenAI, es probable que obtengas una respuesta distinta". Una sola captura de pantalla es una anécdota, no una línea base.

Del registro salen tres números: tasa de mención, tasa de [citas](/glossary/citation) y [share of voice en IA](/glossary/ai-share-of-voice). Una hoja de cálculo sirve. También nuestro [Share of Voice Tracker](/tools/share-of-voice-tracker) gratuito: pegas las respuestas, cuenta las menciones y citas de cada marca y guarda cada corrida para que puedas comparar después.

Fíjate qué páginas ganan cuando tú no. Esas páginas de la competencia te muestran qué le resultó útil al motor para esa pregunta.

## Paso 3: Asegúrate de que los motores puedan llegar a tus páginas y mostrarlas

Algunos problemas te apagan una plataforma por completo, y ningún trabajo de contenido los arregla. Revísalos antes que cualquier otra cosa.

**Google.** Google dice: "No hay requisitos adicionales para aparecer en AI Overviews o en el Modo IA, ni otras optimizaciones especiales necesarias". El requisito es que la página esté "indexada y sea apta para mostrarse en la Búsqueda de Google con un fragmento". Así que revisa la indexación en Search Console y busca etiquetas \`noindex\` o \`nosnippet\` que se hayan colado en páginas que quieres que te citen. La guía de IA de Google también dice que "un sitio debe estar incluido en las funciones de IA generativa de la Búsqueda en Search Console para ser apto", así que revisa también esa configuración.

**Rastreadores de búsqueda de IA.** Cada empresa de IA tiene sus propios bots, y tu [robots.txt](/glossary/robots-txt) trata a cada uno por separado:

- [OAI-SearchBot](/glossary/oai-searchbot): OpenAI dice que "los sitios que excluyan a OAI-SearchBot no se mostrarán en las respuestas de ChatGPT search".
- [PerplexityBot](/glossary/perplexitybot): Perplexity dice que muestra y enlaza sitios en sus resultados, y que "no se usa para rastrear contenido para modelos fundacionales de IA".
- Claude-SearchBot: Anthropic dice que analiza contenido "para mejorar la relevancia y la precisión de las respuestas de búsqueda".

**Los rastreadores de entrenamiento son una decisión aparte.** [GPTBot](/glossary/gptbot) es el rastreador de entrenamiento de OpenAI: "Bloquear GPTBot indica que el contenido de un sitio no debe usarse para entrenar modelos fundacionales de IA generativa". [Google-Extended](/glossary/google-extended) controla el entrenamiento y el *grounding* de Gemini, y Google dice que "no afecta la inclusión de un sitio en la Búsqueda de Google ni se usa como señal de posicionamiento en la Búsqueda de Google". Puedes bloquear el entrenamiento y seguir permitiendo la búsqueda. El error que hay que evitar es un solo grupo de reglas que bloquee ambos.

Revisa tu robots.txt con el [verificador de rastreadores de IA](/tools/ai-crawler-checker). Después comprueba lo que pasa en realidad: una regla de la CDN o del firewall puede bloquear un bot que robots.txt permite. El [analizador de logs de bots de IA](/tools/ai-bot-log-analyzer) lee un log de acceso del servidor en tu navegador y te muestra qué bots de IA te visitan, qué descargan y con qué errores se topan. La lección sobre [cómo hacer que la IA pueda llegar a tu sitio](/lessons/make-your-site-reachable-by-ai) repasa cada rastreador y cada regla.

## Paso 4: Reescribe tus pasajes clave con la respuesta primero

Este es el núcleo de la creación de contenido para AEO. Los motores de respuesta citan pasajes, así que el pasaje que responde la pregunta tiene que funcionar por sí solo.

En cada página que importa para tu conjunto de prompts:

1. **Pon la respuesta en la primera o las dos primeras oraciones** bajo el encabezado que plantea la pregunta. Después explica.
2. **Nombra el tema dentro de la respuesta.** La guía de Microsoft para Copilot y Bing recomienda "oraciones que tengan sentido incluso cuando se sacan de contexto". "Cuesta $40 al mes" no pasa esa prueba; "El plan Pro cuesta $40 al mes" sí.
3. **Usa encabezados que digan qué responde la sección**, y listas o tablas para pasos y comparaciones.
4. **Mantén las respuestas visibles.** El consejo de Microsoft: "No escondas respuestas importantes en pestañas o menús desplegables".
5. **Agrega lo que solo tú sabes**: tus precios, resultados de pruebas, especificaciones y experiencia de primera mano.

No hace falta partir la página en fragmentos. Google dice: "No es necesario dividir tu contenido en piezas diminutas para que la IA lo entienda mejor". Escribe páginas completas para los lectores, con respuestas claras dentro de ellas.

Empieza por tus tres o cuatro páginas más importantes, no por todo el sitio. Pasa cada una por el [verificador de citabilidad](/tools/citability-checker), que te dice qué tan claramente responde preguntas la página y respalda sus afirmaciones, con correcciones concretas. La lección sobre [cómo escribir contenido citable](/lessons/writing-citable-content) profundiza más, con ejemplos de antes y después.

## Paso 5: Mantén honestos tus datos estructurados

Los [datos estructurados](/glossary/structured-data) son útiles, pero no son un atajo. La guía de IA de Google dice: "Los datos estructurados no son obligatorios para la búsqueda con IA generativa, y no hay ningún marcado especial de schema.org que necesites agregar". Microsoft les da más peso: "Schema puede etiquetar tu contenido como producto, reseña, FAQ o evento, y convertir texto plano en datos estructurados que las máquinas pueden interpretar con confianza".

En cualquier caso, hay una regla que se mantiene. Las directrices de Google dicen: "No marques contenido que no sea visible para los lectores de la página". Si tu marcado Product dice $40 y la página dice $45, corrige uno de los dos.

Un mínimo razonable es el marcado Organization en tu página de inicio y Article o Product en las páginas que corresponda. El [generador de schema](/tools/schema-generator) arma JSON-LD de Organization, Article y Product, con pistas que detectan errores comunes.

## Paso 6: Consigue menciones precisas en otros sitios

Las respuestas de IA no solo te citan a ti. Google dice que sus funciones de IA generativa "pueden mostrar lo que se dice sobre productos y servicios en toda la web, incluso en blogs, videos y discusiones de foros". Microsoft describe respuestas que "a menudo se nutren de varias fuentes para crear una sola respuesta coherente".

Por eso el sitio de reseñas, la lista comparativa y el hilo del foro que aparecieron en tu línea base también son parte de tu trabajo de AEO. Las [menciones de marca](/glossary/brand-mention) que vale la pena conseguir salen de darle a la gente algo real para citar: datos originales, un experto dispuesto a decir algo concreto o un detalle del producto que resuelva una duda común. Mantén tus propios perfiles consistentes, pide a tus clientes reseñas honestas y transparenta cualquier relación pagada. La lección sobre [autoridad más allá de tu sitio](/lessons/authority-beyond-your-site) cubre cada canal y sus reglas.

## Paso 7: Mide y luego cambia una sola cosa a la vez

Vuelve a correr el mismo conjunto de prompts un día fijo cada mes, en los mismos motores y de la misma forma, y compáralo con tu línea base. Ese mismo día, descarga los reportes propios de las plataformas:

- **Google Search Console.** El reporte de rendimiento de IA generativa "muestra datos sobre el rendimiento de tu sitio en las funciones de IA generativa de la Búsqueda de Google". Google también cuenta ese tráfico dentro del reporte de Rendimiento normal, en el tipo de búsqueda Web.
- **Bing Webmaster Tools.** El reporte AI Performance muestra las citas en "Microsoft Copilot, los resúmenes generados por IA en Bing y algunas integraciones con socios", las páginas citadas y las consultas de *grounding*.
- **Google Analytics.** El canal predeterminado AI Assistant cubre las visitas "de fuentes como ChatGPT, Gemini, Deepseek, Copilot o Grok". Google dice que excluye AI Overviews y el Modo IA, que se cuentan como Organic Search.

Cambia una sola cosa a la vez cuando puedas, y anota qué salió y cuándo. Si reescribes diez páginas, agregas marcado y lanzas una campaña de reseñas en el mismo mes, no vas a saber cuál movió el número. Y espera a que un cambio se sostenga en varias fechas antes de reportarlo. La guía de Google sobre caídas de tráfico advierte que "algunos cambios pueden surtir efecto en unos pocos días, mientras que otros podrían tardar varios meses". La lección sobre [cómo medir la visibilidad en IA](/lessons/measuring-ai-visibility) arma la rutina de reportes completa.

## ¿Qué puedes saltarte?

Algunas tácticas populares no merecen estar en la lista. Google dice: "No necesitas crear nuevos archivos legibles por máquinas, archivos de texto para IA ni marcado para aparecer en estas funciones". Un archivo [llms.txt](/glossary/llms-txt) es una propuesta, y las páginas de Google, OpenAI y Anthropic que revisamos el 28 de octubre de 2026 no documentan que lean los archivos de otros sitios (consulta [llms.txt explicado](/blog/llms-txt-explained)). Si igual quieres uno para tu documentación o tus páginas de ayuda, el [generador de llms.txt](/tools/llms-txt-generator) lo arma en unos minutos. Solo hazlo después de los pasos anteriores, no en lugar de ellos.

Desconfía también de cualquiera que te prometa citas. Nadie controla lo que escribe un motor de IA. Lo que sí controlas es si los motores pueden llegar a tus páginas, si esas páginas responden con claridad, qué dicen otros de ti y si lo mides con honestidad.

Si quieres trabajar este proceso con ejercicios y una auditoría completa de tu propio sitio, para eso está el [curso de Learn AEO](/course).`,
  sources: [
    {
      title: "AI features and your website",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
      date: "2025-12-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Optimizing your website for generative AI features on Google Search",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
      date: "2026-07-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Overview of OpenAI Crawlers",
      publisher: "OpenAI",
      url: "https://developers.openai.com/api/docs/bots",
      accessed: ACCESSED,
    },
    {
      title: "Perplexity Crawlers",
      publisher: "Perplexity",
      url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
      accessed: ACCESSED,
    },
    {
      title: "Does Anthropic crawl data from the web, and how can site owners block the crawler?",
      publisher: "Claude Help Center",
      url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
      date: "2026-11-05",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Google's common crawlers",
      publisher: "Google Crawling Infrastructure",
      url: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers",
      date: "2026-10-30",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Optimizing Your Content for Inclusion in AI Search Answers",
      publisher: "Microsoft Advertising Blog (Microsoft Bing)",
      url: "https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers",
      date: "2025-10-08",
      dateKind: "published",
      accessed: ACCESSED,
    },
    {
      title: "General structured data guidelines",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
      date: "2026-07-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "Searching the web with ChatGPT",
      publisher: "OpenAI Help Center",
      url: "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt",
      accessed: ACCESSED,
    },
    {
      title: "How to generate reproducible output with Azure OpenAI in Microsoft Foundry Models (classic)",
      publisher: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/reproducible-output",
      accessed: ACCESSED,
    },
    {
      title: "Generative AI performance report (Search)",
      publisher: "Search Console Help",
      url: "https://support.google.com/webmasters/answer/16984139",
      accessed: ACCESSED,
    },
    {
      title: "Introducing AI Performance in Bing Webmaster Tools Public Preview",
      publisher: "Bing Webmaster Blog",
      url: "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/",
      date: "2026-02-10",
      dateKind: "published",
      accessed: ACCESSED,
    },
    {
      title: "Default channel group",
      publisher: "Google Analytics Help",
      url: "https://support.google.com/analytics/answer/9756891",
      accessed: ACCESSED,
    },
    {
      title: "Debug Google Search traffic drops",
      publisher: "Google Search Central",
      url: "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops",
      date: "2025-12-10",
      dateKind: "updated",
      accessed: ACCESSED,
    },
    {
      title: "The /llms.txt file, v2",
      publisher: "llmstxt.org (Jeremy Howard)",
      url: "https://llmstxt.org/",
      date: "2026-08-10",
      dateKind: "updated",
      accessed: "2026-10-28",
    },
  ],
};
