import type { TranslatedPost } from "@/lib/translation-types";

// Every claim below traces to a source in the list, reused from the lessons (checked 2026-11-06).
// The Google AI guide quotes were rechecked on 2026-12-10.
const ACCESSED = "2026-11-06";

export const post: TranslatedPost = {
  locale: "pt",
  slug: "como-otimizar-para-aeo",
  translationOf: "how-to-optimize-for-aeo",
  title: "Como otimizar para AEO: um processo passo a passo",
  metaTitle: "Como otimizar para AEO: processo em 7 passos",
  metaDescription:
    "Como otimizar seu site para AEO e aparecer no ChatGPT, nos AI Overviews e no Perplexity: um processo em 7 passos, da escolha das perguntas à medição.",
  excerpt:
    "Um processo prático para otimizar um site para as respostas de IA no Google, ChatGPT, Perplexity, Copilot e Claude, da escolha das perguntas à medição do que mudou.",
  quickAnswer:
    "Para otimizar para AEO, escolha um conjunto fixo de perguntas que seus compradores fazem, registre quais páginas cada mecanismo de IA cita hoje para elas e remova tudo o que impede os mecanismos de acessar ou exibir suas páginas. Depois, reescreva os trechos principais com a resposta primeiro, mantenha os dados estruturados fiéis à página visível, conquiste menções precisas em outros sites e rode as mesmas perguntas de novo para ver o que mudou.",
  date: "11 de dezembro de 2026",
  publishedAt: "2026-12-11",
  category: "Guias",
  image: "/blog/how-to-optimize-for-aeo.webp",
  imageAlt: "Traços em ciano sobre azul-marinho escuro: um caminho de passos numerados que sobe até um cartão de resposta em destaque",
  relatedSlugs: ["o-que-e-aeo", "como-o-chatgpt-escolhe-fontes", "aeo-vs-seo-vs-geo"],
  faqs: [
    {
      question: "Quanto tempo o AEO leva para dar resultado?",
      answer:
        "Ninguém pode prometer um prazo. Algumas correções, como desbloquear um rastreador de busca no robots.txt, são captadas rápido: a OpenAI diz que mudanças no robots.txt podem levar cerca de 24 horas para aparecer nos resultados de busca dela. O trabalho de conteúdo e de autoridade demora mais e é mais difícil de atribuir, então rode o mesmo conjunto de prompts todo mês e espere a mudança se manter em várias datas antes de chamá-la de resultado.",
    },
    {
      question: "Preciso de um arquivo llms.txt para otimizar para AEO?",
      answer:
        "Não. O Google diz que você não precisa de novos arquivos legíveis por máquina nem de arquivos de texto para IA para aparecer nos AI Overviews ou no Modo IA, e o llms.txt é uma proposta, não um padrão. Crie um se for barato e seu site tiver documentação ou páginas de ajuda que um agente possa usar, mas não espere que isso mude se você é rastreado ou citado.",
    },
    {
      question: "Quais ferramentas eu preciso para AEO?",
      answer:
        "Os relatórios próprios das plataformas são gratuitos: Google Search Console, o relatório AI Performance do Bing Webmaster Tools e o canal AI Assistant do Google Analytics. Some a isso uma planilha ou um rastreador de share of voice para o seu conjunto de prompts e um verificador de robots.txt para o acesso dos rastreadores. Se pagar por uma ferramenta de visibilidade em IA, peça para ela mostrar os prompts, as datas e as fórmulas.",
    },
    {
      question: "AEO é diferente de fazer SEO bem-feito?",
      answer:
        "Em grande parte, é SEO feito com outro objetivo: ser a fonte citada numa resposta, e não só um link ranqueado. O Google diz que não é preciso nenhuma otimização especial para os recursos de IA dele além de estar indexado e apto a exibir snippet. As partes novas são os rastreadores de busca de IA, o hábito de escrever respostas autossuficientes e a medição de citações.",
    },
  ],
  content: `## O que envolve otimizar para AEO?

Fazer [otimização para mecanismos de resposta (AEO, do inglês *answer engine optimization*)](/glossary/aeo) significa deixar suas páginas fáceis de acessar, entender e citar pelos mecanismos de resposta. Esses mecanismos são os AI Overviews (as visões gerais criadas por IA do Google) e o Modo IA (AI Mode), o ChatGPT search, o Perplexity, o Microsoft Copilot e o Claude com busca na web. Nosso post sobre [o que é AEO](/pt/blog/o-que-e-aeo) explica o conceito. Este aqui é o processo de trabalho, o lado prático da otimização para IA: sete passos, em ordem, com as ferramentas gratuitas que ajudam em cada um.

A ordem importa. Medir primeiro mostra onde você está. Corrigir o acesso em seguida garante que o trabalho de conteúdo consiga de fato aparecer. Mudar uma coisa de cada vez no final permite saber o que funcionou.

## Passo 1: Escolha as perguntas para as quais você quer ser a resposta

Não dá para otimizar para "visibilidade em IA" de forma genérica, só para perguntas específicas. Então comece anotando um conjunto fixo de prompts: de 20 a 50 perguntas que seus compradores realmente fazem.

Bons lugares para encontrá-las:

- **Google Search Console.** O relatório de Desempenho mostra as consultas que já fazem seu site aparecer. Consultas mais longas, em formato de pergunta, são as melhores candidatas.
- **Bing Webmaster Tools.** O [relatório AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) lista as consultas de embasamento (*grounding queries*), "as frases-chave que a IA usou ao recuperar o conteúdo referenciado em respostas geradas por IA" (tradução nossa).
- **Vendas e suporte.** Perguntas de ligações de vendas, chamados de suporte e avaliações, nas palavras do próprio cliente.

Anote cada prompt exatamente como ele é e dê a ele um ID. Mantenha o arquivo com número de versão e, quando adicionar ou reformular um prompt, registre a data e o motivo. Um conjunto de prompts que muda o tempo todo torna sem sentido qualquer comparação posterior.

## Passo 2: Registre uma linha de base antes de mudar qualquer coisa

Rode cada prompt em cada mecanismo que importa para você e registre o que volta. Para cada resposta, anote:

- A data, o mecanismo e o modo (AI Overviews e Modo IA são coisas separadas).
- Se a sua marca é mencionada.
- Quais URLs são citadas e se alguma é sua. No ChatGPT, "selecione Fontes, quando disponível, para ver as fontes citadas e outros links relevantes".
- Qualquer coisa que a resposta diga de errado sobre você, como um preço antigo.

[Rode cada prompt mais de uma vez](/research/repeat-ai-citations). As respostas variam: a [documentação da Microsoft](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/reproducible-output) sobre os modelos da OpenAI que ela hospeda diz que, "se você fizer a mesma pergunta várias vezes a um modelo de Chat Completion do Azure OpenAI, provavelmente vai receber uma resposta diferente". Uma única captura de tela é uma anedota, não uma linha de base.

Do registro saem três números: taxa de menção, taxa de [citação](/glossary/citation) e [share of voice em IA](/glossary/ai-share-of-voice). Uma planilha resolve. Nosso [Share of Voice Tracker](/tools/share-of-voice-tracker) gratuito também: cole as respostas e ele conta menções e citações de cada marca e salva cada rodada para você comparar depois.

Anote quais páginas ganham quando você não ganha. Essas páginas concorrentes mostram o que o mecanismo considerou útil para aquela pergunta.

## Passo 3: Garanta que os mecanismos consigam acessar e exibir suas páginas

Alguns problemas desligam uma plataforma por completo, e nenhum trabalho de conteúdo resolve isso. Verifique estes pontos antes de qualquer outra coisa.

**Google.** O Google diz: "Não há requisitos adicionais para aparecer nos AI Overviews ou no Modo IA, nem outras otimizações especiais necessárias." O critério é que a página esteja "indexada e apta a ser exibida na Pesquisa Google com um snippet". Então verifique a indexação no Search Console e procure tags \`noindex\` ou \`nosnippet\` esquecidas em páginas que você quer ver citadas. O guia de IA do Google também diz que "um site precisa estar incluído nos recursos de IA generativa da Pesquisa no Search Console para estar apto", então confira essa configuração também.

**Rastreadores de busca de IA.** Cada empresa de IA tem seus próprios bots, e o seu [robots.txt](/glossary/robots-txt) trata cada um separadamente:

- [OAI-SearchBot](/glossary/oai-searchbot): a OpenAI diz que "sites que bloquearam o OAI-SearchBot não serão exibidos nas respostas do ChatGPT search".
- [PerplexityBot](/glossary/perplexitybot): o Perplexity diz que ele exibe e linka sites nos resultados e que "não é usado para rastrear conteúdo para modelos fundacionais de IA".
- Claude-SearchBot: a Anthropic diz que ele analisa conteúdo "para melhorar a relevância e a precisão das respostas de busca".

**Rastreadores de treinamento são uma escolha à parte.** O [GPTBot](/glossary/gptbot) é o rastreador de treinamento da OpenAI: "Bloquear o GPTBot indica que o conteúdo de um site não deve ser usado no treinamento de modelos fundacionais de IA generativa." O [Google-Extended](/glossary/google-extended) controla o treinamento e o embasamento do Gemini, e o Google diz que ele "não afeta a inclusão de um site na Pesquisa Google nem é usado como sinal de ranqueamento na Pesquisa Google". Você pode bloquear o treinamento e continuar permitindo a busca. O erro a evitar é um único grupo de regras que bloqueia os dois.

Verifique o robots.txt com o [AI crawler checker](/tools/ai-crawler-checker). Depois confira o que acontece na prática: uma regra de CDN ou de firewall pode bloquear um bot que o robots.txt permite. O [AI bot log analyzer](/tools/ai-bot-log-analyzer) lê um log de acesso do servidor no seu navegador e mostra quais bots de IA visitam o site, o que eles buscam e os erros que encontram. A lição sobre [como deixar seu site acessível para a IA](/lessons/make-your-site-reachable-by-ai) explica cada rastreador e cada regra.

## Passo 4: Reescreva os trechos principais com a resposta primeiro

Este é o coração da criação de conteúdo para AEO. Os mecanismos de resposta citam trechos, então o trecho que responde à pergunta precisa funcionar sozinho.

Para cada página que importa para o seu conjunto de prompts:

1. **Coloque a resposta na primeira ou nas duas primeiras frases** logo abaixo do título que faz a pergunta. Depois explique.
2. **Nomeie o assunto na resposta.** As orientações da Microsoft para o Copilot e o Bing recomendam "frases que façam sentido mesmo quando tiradas do contexto". "Custa US$ 40 por mês" não passa nesse teste; "O plano Pro custa US$ 40 por mês" passa.
3. **Use títulos que digam o que a seção responde**, e listas ou tabelas para passos e comparações.
4. **Deixe as respostas visíveis.** O conselho da Microsoft: "Não esconda respostas importantes em abas ou menus expansíveis."
5. **Acrescente o que só você sabe**: seus preços, resultados de testes, especificações e experiência em primeira mão.

Você não precisa picotar a página em fragmentos. O Google diz: "Não há nenhuma exigência de dividir seu conteúdo em pedaços minúsculos para que a IA o entenda melhor." Escreva páginas completas para os leitores, com respostas claras dentro delas.

Comece pelas três ou quatro páginas mais importantes, não pelo site inteiro. Passe cada uma pelo [citability checker](/tools/citability-checker), que mostra com que clareza a página responde a perguntas e sustenta o que afirma, com correções específicas. A lição sobre [como escrever conteúdo citável](/lessons/writing-citable-content) vai mais fundo, com exemplos de antes e depois.

## Passo 5: Mantenha os dados estruturados honestos

[Dados estruturados](/glossary/structured-data) são úteis, mas não são um atalho. O guia de IA do Google diz que "dados estruturados não são obrigatórios para a busca com IA generativa, e não há nenhuma marcação especial do schema.org que você precise adicionar". A Microsoft dá mais peso a eles: "O schema pode rotular seu conteúdo como produto, avaliação, FAQ ou evento, transformando texto simples em dados estruturados que as máquinas conseguem interpretar com confiança."

De qualquer forma, uma regra vale para todos. As diretrizes do Google dizem: "Não marque conteúdo que não esteja visível para os leitores da página." Se a sua marcação de Product diz US$ 40 e a página diz US$ 45, corrija uma das duas.

Um mínimo razoável é a marcação Organization na página inicial e a marcação Article ou Product nas páginas correspondentes. O [schema generator](/tools/schema-generator) gera JSON-LD de Organization, Article e Product, com dicas que pegam erros comuns.

## Passo 6: Conquiste menções precisas em outros sites

As respostas de IA não citam só você. O Google diz que os recursos de IA generativa dele "podem mostrar o que está sendo dito sobre produtos e serviços pela web, inclusive em blogs, vídeos e discussões em fóruns". A Microsoft descreve respostas que "muitas vezes se baseiam em várias fontes para criar uma resposta única e coerente".

Ou seja, o site de avaliações, a lista comparativa e a thread de fórum que apareceram na sua linha de base fazem parte do seu trabalho de AEO. As [menções de marca](/glossary/brand-mention) que valem a pena conquistar vêm de dar às pessoas algo concreto para citar: dados originais, um especialista disposto a dizer algo específico ou um detalhe do produto que resolve uma dúvida comum. Mantenha seus próprios perfis consistentes, peça avaliações honestas aos clientes e divulgue qualquer relação paga. A lição sobre [autoridade além do seu site](/lessons/authority-beyond-your-site) cobre cada canal e suas regras.

## Passo 7: Meça e depois mude uma coisa de cada vez

Rode de novo o mesmo conjunto de prompts num dia fixo de cada mês, nos mesmos mecanismos e do mesmo jeito, e compare com a sua linha de base. No mesmo dia, puxe os relatórios próprios das plataformas:

- **Google Search Console.** O relatório de desempenho de IA generativa "mostra dados sobre o desempenho do seu site nos recursos de IA generativa da Pesquisa Google". O Google também conta esse tráfego dentro do relatório de Desempenho normal, no tipo de pesquisa Web.
- **Bing Webmaster Tools.** O relatório AI Performance mostra as citações no "Microsoft Copilot, nos resumos gerados por IA no Bing e em integrações com parceiros selecionados", as páginas citadas e as consultas de embasamento.
- **Google Analytics.** O canal padrão AI Assistant abrange visitas "de fontes como ChatGPT, Gemini, Deepseek, Copilot ou Grok". O Google diz que ele exclui os AI Overviews e o Modo IA, que entram como Pesquisa orgânica.

Sempre que puder, mude uma coisa de cada vez e anote o que foi publicado e quando. Se você reescrever dez páginas, adicionar marcação e lançar uma campanha de avaliações no mesmo mês, não vai saber qual delas mexeu no número. E espere a mudança se manter em várias datas antes de reportá-la. O guia do Google sobre quedas de tráfego avisa que "algumas mudanças podem ter efeito em poucos dias, enquanto outras podem levar vários meses". A lição sobre [como medir a visibilidade em IA](/lessons/measuring-ai-visibility) monta a rotina completa de relatórios.

## O que você pode deixar de lado?

Algumas táticas populares não entram na lista. O Google diz: "Você não precisa criar novos arquivos legíveis por máquina, arquivos de texto para IA ou marcações para aparecer nesses recursos." Um arquivo [llms.txt](/glossary/llms-txt) é uma proposta, e as páginas do Google, da OpenAI e da Anthropic que verificamos em 28 de outubro de 2026 não documentam a leitura desses arquivos em outros sites (veja [llms.txt explained](/blog/llms-txt-explained)). Se mesmo assim você quiser um para documentação ou páginas de ajuda, o [llms.txt generator](/tools/llms-txt-generator) cria o arquivo em poucos minutos. Só faça isso depois dos passos acima, não no lugar deles.

Desconfie também de quem promete citações. Ninguém controla o que um mecanismo de IA escreve. O que você controla é se os mecanismos conseguem acessar suas páginas, se essas páginas respondem com clareza, o que os outros dizem sobre você e se você mede tudo isso com honestidade.

Se quiser percorrer esse processo com exercícios e uma auditoria completa do seu próprio site, é para isso que existe o [curso Learn AEO](/course).`,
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
