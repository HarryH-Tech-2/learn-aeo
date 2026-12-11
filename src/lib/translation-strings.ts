import type { Locale } from "./translation-types";

/** The page chrome around a translated post. The site's navbar and footer stay English. */
export const UI: Record<
  Locale,
  {
    languageName: string;
    home: string;
    blogIndexTitle: string;
    blogIndexMetaTitle: string;
    blogIndexDescription: string;
    blogIndexIntro: string;
    minRead: (n: number) => string;
    by: string;
    quickAnswer: string;
    inThisArticle: string;
    faq: string;
    sources: string;
    sourcesNote: string;
    published: string;
    updated: string;
    checked: string;
    opensInNewTab: string;
    related: string;
    readInEnglish: string;
    translationNote: string;
    otherLanguage: string;
    inBodyLink: (lessonPath: string) => string;
    ctaTitle: string;
    ctaTitleAccent: string;
    ctaBody: string;
    ctaButton: string;
    ctaFootnote: string;
    allPosts: string;
    months: string[];
  }
> = {
  es: {
    languageName: "Español",
    home: "Inicio",
    blogIndexTitle: "Guías de AEO en español",
    blogIndexMetaTitle: "Guías de AEO en español: SEO para respuestas de IA",
    blogIndexDescription:
      "Guías en español sobre optimización para motores de respuesta (AEO): qué es, cómo se diferencia del SEO y del GEO, y cómo conseguir que ChatGPT y Google te citen.",
    blogIndexIntro:
      "Guías sobre optimización para motores de respuesta (AEO) para profesionales del marketing: cómo eligen sus fuentes ChatGPT, Perplexity y los AI Overviews de Google, y qué hacer para que citen tus páginas.",
    minRead: (n) => `${n} min de lectura`,
    by: "Por",
    quickAnswer: "Respuesta rápida",
    inThisArticle: "En este artículo",
    faq: "Preguntas frecuentes",
    sources: "Fuentes",
    sourcesNote: "Las fuentes están en inglés.",
    published: "Publicado el",
    updated: "Actualizado el",
    checked: "Consultado el",
    opensInNewTab: "(se abre en una pestaña nueva)",
    related: "Artículos relacionados",
    readInEnglish: "Read in English",
    translationNote: "Traducción del original en inglés.",
    otherLanguage: "Ler em português",
    inBodyLink: (p) =>
      `**Pruébalo mientras lees:** [toma la primera lección gratis](${p}) (en inglés) y ve cómo ChatGPT y otras herramientas de búsqueda con IA eligen sus fuentes.`,
    ctaTitle: "¿Quieres que las respuestas de IA",
    ctaTitleAccent: "citen tus páginas?",
    ctaBody:
      "La lección 1 sigue una pregunta desde el prompt hasta la respuesta final, para que veas cómo ChatGPT y otras herramientas de búsqueda con IA eligen sus fuentes. El curso está en inglés.",
    ctaButton: "Empieza la lección 1 gratis",
    ctaFootnote:
      "La lección 1 es gratis con tu cuenta de Google o tu correo. En la mayoría de los países de América Latina, el precio del curso completo se ajusta automáticamente al poder adquisitivo local.",
    allPosts: "Todas las guías en español",
    months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  },
  pt: {
    languageName: "Português",
    home: "Início",
    blogIndexTitle: "Guias de AEO em português",
    blogIndexMetaTitle: "Guias de AEO em português: SEO para respostas de IA",
    blogIndexDescription:
      "Guias em português sobre otimização para mecanismos de resposta (AEO): o que é, como se diferencia de SEO e GEO, e como ser citado pelo ChatGPT e pelo Google.",
    blogIndexIntro:
      "Guias sobre otimização para mecanismos de resposta (AEO) para profissionais de marketing: como o ChatGPT, o Perplexity e os AI Overviews do Google escolhem suas fontes, e o que fazer para que citem as suas páginas.",
    minRead: (n) => `${n} min de leitura`,
    by: "Por",
    quickAnswer: "Resposta rápida",
    inThisArticle: "Neste artigo",
    faq: "Perguntas frequentes",
    sources: "Fontes",
    sourcesNote: "As fontes estão em inglês.",
    published: "Publicado em",
    updated: "Atualizado em",
    checked: "Consultado em",
    opensInNewTab: "(abre em uma nova aba)",
    related: "Artigos relacionados",
    readInEnglish: "Read in English",
    translationNote: "Tradução do original em inglês.",
    otherLanguage: "Leer en español",
    inBodyLink: (p) =>
      `**Experimente enquanto lê:** [faça a primeira aula grátis](${p}) (em inglês) e veja como o ChatGPT e outras ferramentas de busca com IA escolhem suas fontes.`,
    ctaTitle: "Quer que as respostas de IA",
    ctaTitleAccent: "citem as suas páginas?",
    ctaBody:
      "A aula 1 acompanha uma pergunta do prompt até a resposta final, para você ver como o ChatGPT e outras ferramentas de busca com IA escolhem suas fontes. O curso é em inglês.",
    ctaButton: "Comece a aula 1 grátis",
    ctaFootnote:
      "A aula 1 é grátis com sua conta Google ou seu e-mail. No Brasil, o preço do curso completo já é ajustado automaticamente ao poder de compra local.",
    allPosts: "Todos os guias em português",
    months: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
  },
};

/** "2026-10-28" or "2026-10" → "28 de octubre de 2026" / "outubro de 2026". */
export function formatLocalDate(locale: Locale, iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = UI[locale].months[m - 1];
  return d ? `${d} de ${month} de ${y}` : `${month} de ${y}`;
}
