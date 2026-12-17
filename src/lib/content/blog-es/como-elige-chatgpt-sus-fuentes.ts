import type { TranslatedPost } from "@/lib/translation-types";

// Every claim below traces to a source opened on 2026-10-28.
// OpenAI's help center and openai.com pages returned HTTP 403 to the fetcher
// that day, so they are not cited and nothing here relies on them.

export const post: TranslatedPost = {
  locale: "es",
  slug: "como-elige-chatgpt-sus-fuentes",
  translationOf: "how-chatgpt-chooses-sources",
  title: "Cómo elige ChatGPT qué fuentes citar",
  metaTitle: "Cómo elige ChatGPT sus fuentes: lo que documenta OpenAI",
  metaDescription:
    "Qué documenta OpenAI sobre cómo ChatGPT elige y cita fuentes: sus rastreadores, robots.txt y OAI-SearchBot, y los pasos para aparecer en ChatGPT.",
  excerpt:
    "Lo que OpenAI realmente documenta sobre ChatGPT search, sus tres rastreadores y robots.txt, lo que deja fuera y los pasos que se desprenden de ahí.",
  quickAnswer:
    "OpenAI no publica un algoritmo de ranking para ChatGPT search. Lo que sí documenta es la puerta de entrada: los sitios que bloquean OAI-SearchBot en robots.txt no aparecerán en las respuestas de ChatGPT search, así que permitir ese rastreador, en robots.txt y desde sus rangos de IP publicados, es lo que la propia OpenAI recomienda.",
  date: "11 de diciembre de 2026",
  publishedAt: "2026-12-11",
  category: "Plataformas",
  image: "/blog/how-chatgpt-chooses-sources.webp",
  imageAlt:
    "Un núcleo de IA escanea un anillo de páginas web y atrae una página dorada con un haz de luz",
  relatedSlugs: ["que-es-aeo", "como-optimizar-para-aeo", "aeo-vs-seo-vs-geo"],
  faqs: [
    {
      question: "¿Bloquear GPTBot saca mi sitio de ChatGPT search?",
      answer:
        "No, según la documentación de rastreadores de OpenAI. GPTBot es el rastreador de entrenamiento y OpenAI describe cada configuración como independiente. La visibilidad en búsqueda la controla OAI-SearchBot, así que puedes permitir OAI-SearchBot y bloquear GPTBot.",
    },
    {
      question: "¿Cuánto tarda un cambio en robots.txt en reflejarse en ChatGPT search?",
      answer:
        "OpenAI dice que sus sistemas pueden tardar unas 24 horas en ajustarse después de que actualizas robots.txt.",
    },
    {
      question: "¿Puedo pagar o enviar mi sitio para que ChatGPT lo cite?",
      answer:
        "Las páginas de OpenAI citadas en este artículo no describen ningún formulario de envío, ninguna ubicación pagada para conseguir citas ni factores de ranking. Lo que documentan es el acceso de los rastreadores, así que el paso que sí controlas es dejar que OAI-SearchBot llegue a tus páginas.",
    },
    {
      question: "¿ChatGPT-User decide si aparezco en ChatGPT search?",
      answer:
        "No. OpenAI afirma que ChatGPT-User no se usa para determinar si un contenido puede aparecer en Search. Se encarga de las acciones que inicia el usuario, y OpenAI aclara que las reglas de robots.txt podrían no aplicarse a él.",
    },
  ],
  content: `## ¿OpenAI explica cómo elige ChatGPT sus fuentes?

Solo en parte. OpenAI documenta qué rastreador decide si tu sitio puede aparecer en ChatGPT search y cómo permitirlo o bloquearlo. Ninguna de las páginas de OpenAI citadas en este artículo describe cómo ChatGPT clasifica, pondera o elige entre las páginas elegibles. Así que cualquiera que te venda la fórmula exacta del posicionamiento en ChatGPT está adivinando.

Con lo que sí puedes trabajar es con lo que OpenAI publica: los rastreadores, las reglas de robots.txt que los gobiernan y, para desarrolladores, una descripción de cómo se comporta su herramienta de búsqueda web en la API. Este artículo repasa cada punto y luego los pasos prácticos para aparecer en ChatGPT que se desprenden de ahí.

## ¿Qué rastreadores de OpenAI importan y qué hace cada uno?

La [página de rastreadores de OpenAI](https://developers.openai.com/api/docs/bots) enumera distintos user agents, cada uno con una función distinta. Estos son los tres que importan para la mayoría de los sitios:

| User agent | Para qué sirve, según OpenAI | ¿Afecta a ChatGPT search? |
| --- | --- | --- |
| [OAI-SearchBot](/glossary/oai-searchbot) | Mostrar sitios web en las funciones de búsqueda de ChatGPT | Sí |
| [GPTBot](/glossary/gptbot) | Rastrear contenido que puede usarse para entrenar sus modelos fundacionales de IA generativa | No, es la vía para excluirte del entrenamiento |
| ChatGPT-User | Acciones iniciadas por el usuario en ChatGPT, Custom GPTs y GPT Actions | No |

La página también menciona OAI-AdsBot, que revisa las páginas de destino enviadas como anuncios en ChatGPT y solo visita esas páginas.

OpenAI describe cada configuración como independiente. Puedes permitir OAI-SearchBot para aparecer en la búsqueda y al mismo tiempo bloquear GPTBot para excluirte del entrenamiento. Si permites ambos, OpenAI dice que puede usar los resultados de un mismo rastreo para los dos fines y así evitar rastrear dos veces.

## ¿Qué rastreador decide si pueden citarte?

OAI-SearchBot. OpenAI lo dice sin rodeos: "Los sitios que se excluyan de OAI-SearchBot no se mostrarán en las respuestas de ChatGPT search" (traducción propia). La misma página aclara que esos sitios todavía pueden aparecer como enlaces de navegación y da a los editores una sola recomendación: "recomendamos permitir OAI-SearchBot en el archivo robots.txt de tu sitio", además de permitir las solicitudes que llegan desde los rangos de IP que OpenAI publica.

De la tabla anterior salen dos confusiones frecuentes:

- **Bloquear GPTBot no es bloquear la búsqueda.** GPTBot es el rastreador de entrenamiento. Bloquearlo, en palabras de OpenAI, "indica que el contenido de un sitio no debe usarse para entrenar modelos fundacionales de IA generativa".
- **ChatGPT-User no es la puerta de entrada a la búsqueda.** OpenAI afirma que "ChatGPT-User no se usa para determinar si un contenido puede aparecer en Search". Descarga páginas cuando la acción de un usuario lo requiere, no rastrea la web de forma automática, y OpenAI aclara que las reglas de robots.txt podrían no aplicarse a él.

Los cambios no son instantáneos. OpenAI dice que "pueden pasar unas 24 horas desde que un sitio actualiza su robots.txt hasta que nuestros sistemas se ajustan".

## ¿Qué revela la guía de búsqueda web de la API?

La [guía de búsqueda web de OpenAI](https://developers.openai.com/api/docs/guides/tools-web-search) describe la herramienta de búsqueda que los desarrolladores llaman a través de su API. Es documentación para quienes construyen productos, no una descripción de la app de ChatGPT, así que tómala como una ventana a cómo está diseñada la tecnología de búsqueda de OpenAI y no como una declaración sobre el ranking de ChatGPT. Tres puntos resultan útiles:

1. **Buscar es opcional para el modelo.** La guía dice que "el modelo puede elegir buscar en la web o no según el contenido del prompt de entrada". Sin búsqueda, esa respuesta no tiene citas web.
2. **Consultado no es lo mismo que citado.** Los desarrolladores pueden pedir la lista completa de las URL que consultó el modelo, y la guía señala que esa lista suele ser más larga que la de citas en línea. Que te recuperen no garantiza que te citen.
3. **Las citas deben estar a la vista.** La guía exige que las citas en línea "se muestren de forma claramente visible y en las que se pueda hacer clic en tu interfaz de usuario" cuando se muestran resultados web a los usuarios finales.

Con los modelos de razonamiento, la guía dice que el modelo puede hacer varias búsquedas, abrir páginas y buscar dentro de ellas antes de decidir parar. Eso encaja con el patrón general de recuperación que explica la lección gratuita sobre [cómo eligen sus fuentes los motores de respuesta](/lessons/how-answer-engines-choose-sources): recuperar candidatos, fundamentar la respuesta en unos pocos pasajes y citar esos pasajes.

## ¿Qué no documenta OpenAI?

Sé claro contigo mismo y con tus stakeholders sobre los vacíos. Las páginas citadas aquí no describen:

- un algoritmo de ranking ni una lista de factores de ranking para ChatGPT search
- cuántas fuentes citará una respuesta, ni por qué se cita una página elegible en lugar de otra
- una forma de enviar páginas o de solicitar citas

Cualquier cosa que se presente como "los factores de ranking de ChatGPT" es una inferencia hecha desde afuera, no documentación de OpenAI. Trátala como una hipótesis por probar, no como una regla.

## ¿Qué deberías hacer, según la documentación?

Los pasos de abajo son los que se desprenden de lo que OpenAI publica. Ninguno garantiza una cita; lo que hacen es eliminar los motivos por los que no podrían citarte.

### 1. Permite OAI-SearchBot en robots.txt

Si quieres aparecer en ChatGPT search pero mantener tu contenido fuera del entrenamiento, un archivo [robots.txt](/glossary/robots-txt) como este expresa ambas decisiones:

\`\`\`robots
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /
\`\`\`

Según el estándar de robots.txt, el [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html), "los rastreadores DEBEN usar una coincidencia que no distinga mayúsculas de minúsculas para encontrar el grupo que corresponde al token de producto". Si ningún grupo nombra al rastreador, este sigue tu grupo \`User-agent: *\`. Por eso, un \`Disallow: /\` general bajo \`*\` también bloquea OAI-SearchBot, a menos que le des su propio grupo.

### 2. Revisa lo que está delante de robots.txt

El RFC 9309 también dice que las reglas de robots.txt "no son una forma de autorización de acceso". Un firewall, una configuración de gestión de bots o una regla de la CDN pueden bloquear un rastreador que tu robots.txt permite. OpenAI publica rangos de IP para cada rastreador y recomienda permitir los de OAI-SearchBot (\`openai.com/searchbot.json\`), así que verifica que tu configuración de seguridad lo haga. Puedes probar la parte del user agent con el [verificador de rastreadores de IA](/tools/ai-crawler-checker).

### 3. Dale un día al cambio y luego verifica

Como OpenAI dice que los cambios en robots.txt pueden tardar unas 24 horas en aplicarse, revisa los [logs de tu servidor](/tools/ai-bot-log-analyzer) en busca de solicitudes de OAI-SearchBot después de ese plazo y no de inmediato. OpenAI señala que, cuando sus rastreadores descargan robots.txt, puede agregar una marca "robots.txt" a la cadena del user agent, lo que te ayuda a identificar esas solicitudes.

### 4. Haz que la página merezca la cita

Una vez resuelto el acceso, la palanca que queda es la página en sí. OpenAI no publica pautas de contenido para ChatGPT search, así que esto es práctica, no una regla documentada: pon una respuesta directa cerca del inicio, enfoca cada sección en una sola pregunta y expresa los datos en texto plano que un modelo pueda extraer como pasaje. La lección sobre [cómo eligen sus fuentes los motores de respuesta](/lessons/how-answer-engines-choose-sources) y las entradas del glosario sobre [cita](/glossary/citation) y [grounding](/glossary/grounding) explican por qué importa la claridad a nivel de pasaje.

## En resumen

OpenAI documenta la puerta de entrada, no el ranking. Permite OAI-SearchBot, decide por separado qué hacer con GPTBot, asegúrate de que nada delante de tu servidor bloquee el rastreador que permitiste y espera un día antes de verificar. Más allá de eso, nadie fuera de OpenAI puede decirte exactamente por qué se cita una página en lugar de otra, y conviene desconfiar de quien diga que sí puede.
`,
  sources: [
    {
      title: "Overview of OpenAI Crawlers",
      publisher: "OpenAI",
      url: "https://developers.openai.com/api/docs/bots",
      accessed: "2026-10-28",
    },
    {
      title: "Web search (API guide)",
      publisher: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/tools-web-search",
      accessed: "2026-10-28",
    },
    {
      title: "RFC 9309: Robots Exclusion Protocol",
      publisher: "RFC Editor (IETF)",
      url: "https://www.rfc-editor.org/rfc/rfc9309.html",
      date: "2022-09",
      dateKind: "published",
      accessed: "2026-10-28",
    },
  ],
};
