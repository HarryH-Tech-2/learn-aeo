import type { TranslatedPost } from "@/lib/translation-types";

// Every claim below traces to a source opened on 2026-10-28.
// OpenAI's help center and openai.com pages returned HTTP 403 to the fetcher
// that day, so they are not cited and nothing here relies on them.

export const post: TranslatedPost = {
  locale: "pt",
  slug: "como-o-chatgpt-escolhe-fontes",
  translationOf: "how-chatgpt-chooses-sources",
  title: "Como o ChatGPT escolhe quais fontes citar",
  metaTitle: "Como o ChatGPT escolhe fontes e como aparecer no ChatGPT",
  metaDescription:
    "O que a OpenAI documenta sobre o ChatGPT search, seus rastreadores e o robots.txt, o que ela não revela e os passos práticos para ser citado.",
  excerpt:
    "O que a OpenAI realmente documenta sobre o ChatGPT search, seus três rastreadores e o robots.txt, o que fica de fora e os passos que decorrem disso.",
  quickAnswer:
    "A OpenAI não publica um algoritmo de ranqueamento para o ChatGPT search. O que ela documenta é a porta de entrada: sites que bloqueiam o OAI-SearchBot no robots.txt não aparecem nas respostas do ChatGPT search, então liberar esse rastreador, no robots.txt e nas faixas de IP publicadas, é o que a própria OpenAI recomenda.",
  date: "11 de dezembro de 2026",
  publishedAt: "2026-12-11",
  category: "Plataformas",
  image: "/blog/how-chatgpt-chooses-sources.webp",
  imageAlt:
    "Um núcleo de IA examinando um anel de páginas da web e puxando uma página dourada ao longo de um feixe de luz",
  relatedSlugs: ["o-que-e-aeo", "como-otimizar-para-aeo", "aeo-vs-seo-vs-geo"],
  faqs: [
    {
      question: "Bloquear o GPTBot tira meu site do ChatGPT search?",
      answer:
        "Não, segundo a documentação de rastreadores da OpenAI. O GPTBot é o rastreador de treinamento, e a OpenAI descreve cada configuração como independente. A visibilidade na busca é controlada pelo OAI-SearchBot, então você pode liberar o OAI-SearchBot e bloquear o GPTBot.",
    },
    {
      question: "Quanto tempo uma mudança no robots.txt leva para afetar o ChatGPT search?",
      answer:
        "A OpenAI diz que seus sistemas podem levar cerca de 24 horas para se ajustar depois de uma atualização no robots.txt.",
    },
    {
      question: "Posso pagar ou enviar meu site para ser citado pelo ChatGPT?",
      answer:
        "As páginas da OpenAI citadas neste post não descrevem nenhum formulário de envio, posicionamento pago para citações ou fatores de ranqueamento. O que elas documentam é o acesso dos rastreadores, então o passo que você controla é deixar o OAI-SearchBot chegar às suas páginas.",
    },
    {
      question: "O ChatGPT-User decide se eu apareço no ChatGPT search?",
      answer:
        "Não. A OpenAI afirma que o ChatGPT-User não é usado para determinar se um conteúdo pode aparecer na busca. Ele cuida de ações iniciadas pelo usuário, e a OpenAI observa que as regras do robots.txt podem não se aplicar a ele.",
    },
  ],
  content: `## A OpenAI explica como o ChatGPT escolhe suas fontes?

Só em parte. A OpenAI documenta qual rastreador decide se o seu site pode aparecer no ChatGPT search e como liberá-lo ou bloqueá-lo. Nenhuma das páginas da OpenAI citadas neste post descreve como o ChatGPT ranqueia, pondera ou escolhe entre páginas elegíveis. Ou seja, quem diz conhecer a fórmula exata de como aparecer no ChatGPT está chutando.

O que dá para usar é a parte que a OpenAI publica: os rastreadores, as regras do robots.txt que os controlam e, para desenvolvedores, uma descrição de como sua ferramenta de busca na web se comporta na API. Este post cobre cada um desses pontos e, depois, os passos práticos que decorrem deles.

## Quais rastreadores da OpenAI importam e o que cada um faz?

A [visão geral dos rastreadores](https://developers.openai.com/api/docs/bots) da OpenAI lista user agents separados, com funções separadas. Os três que importam para a maioria dos sites:

| User agent | Para que serve, segundo a OpenAI | Afeta o ChatGPT search? |
| --- | --- | --- |
| [OAI-SearchBot](/glossary/oai-searchbot) | Exibir sites nos recursos de busca do ChatGPT | Sim |
| [GPTBot](/glossary/gptbot) | Rastrear conteúdo que pode ser usado para treinar seus modelos fundacionais de IA generativa | Não, é o opt-out de treinamento |
| ChatGPT-User | Ações iniciadas pelo usuário no ChatGPT, em Custom GPTs e em GPT Actions | Não |

A página também lista o OAI-AdsBot, que verifica landing pages enviadas como anúncios no ChatGPT e visita apenas essas páginas.

A OpenAI descreve cada configuração como independente. Você pode liberar o OAI-SearchBot para aparecer na busca e, ao mesmo tempo, bloquear o GPTBot para ficar de fora do treinamento. Se você liberar os dois, a OpenAI diz que pode usar os resultados de um rastreamento para ambas as finalidades, evitando rastrear duas vezes.

## Qual rastreador decide se você pode ser citado?

O OAI-SearchBot. A redação da OpenAI é direta: "Sites que optaram por bloquear o OAI-SearchBot não serão exibidos nas respostas do ChatGPT search" (tradução nossa). A mesma página diz que esses sites ainda podem aparecer como links de navegação e faz uma única recomendação aos publishers: "recomendamos liberar o OAI-SearchBot no arquivo robots.txt do seu site", além de permitir requisições vindas das faixas de IP publicadas pela OpenAI.

Duas confusões comuns decorrem da tabela acima:

- **Bloquear o GPTBot não é bloquear a busca.** O GPTBot é o rastreador de treinamento. Bloqueá-lo, nas palavras da OpenAI, "indica que o conteúdo de um site não deve ser usado no treinamento de modelos fundacionais de IA generativa."
- **O ChatGPT-User não é a porta de entrada da busca.** A OpenAI afirma que "o ChatGPT-User não é usado para determinar se um conteúdo pode aparecer na busca." Ele acessa páginas quando uma ação do usuário pede isso, não rastreia a web automaticamente, e a OpenAI observa que as regras do robots.txt podem não se aplicar a ele.

As mudanças não são instantâneas. A OpenAI diz que "pode levar cerca de 24 horas, a partir de uma atualização no robots.txt de um site, para que nossos sistemas se ajustem."

## O que o guia de busca na web da API revela?

O [guia de busca na web](https://developers.openai.com/api/docs/guides/tools-web-search) da OpenAI descreve a ferramenta de busca que desenvolvedores chamam pela API. É documentação para quem constrói produtos, não uma descrição do app do ChatGPT, então trate-o como um retrato de como as ferramentas de busca da OpenAI são projetadas, e não como uma declaração sobre o ranqueamento do ChatGPT. Três pontos são úteis:

1. **Buscar é opcional para o modelo.** O guia diz que "o modelo pode escolher buscar na web ou não, com base no conteúdo do prompt de entrada." Sem busca, não há citações da web naquela resposta.
2. **Consultado não é o mesmo que citado.** Desenvolvedores podem pedir a lista completa de URLs que o modelo consultou, e o guia observa que essa lista costuma ser maior que a de citações inline. Ser recuperado não garante ser citado.
3. **As citações devem ficar visíveis.** O guia exige que as citações inline "sejam claramente visíveis e clicáveis na sua interface" quando resultados da web forem mostrados aos usuários finais.

Com modelos de raciocínio, o guia diz que o modelo pode fazer várias buscas, abrir páginas e buscar dentro delas antes de decidir parar. Isso se encaixa no padrão geral de recuperação explicado na aula gratuita sobre [como os mecanismos de resposta escolhem fontes](/lessons/how-answer-engines-choose-sources): recuperar candidatos, fundamentar a resposta em alguns trechos e citar esses trechos.

## O que a OpenAI não documenta?

Seja claro, consigo mesmo e com seus stakeholders, sobre as lacunas. As páginas citadas aqui não descrevem:

- um algoritmo de ranqueamento ou uma lista de fatores de ranqueamento para o ChatGPT search
- quantas fontes uma resposta vai citar, ou por que uma página elegível é citada no lugar de outra
- uma forma de enviar páginas ou solicitar citações

Qualquer coisa apresentada como "os fatores de ranqueamento do ChatGPT" é inferência feita de fora, não documentação da OpenAI. Trate como uma hipótese a testar, não como regra.

## O que fazer para aparecer no ChatGPT, com base na documentação?

Os passos abaixo são os que decorrem do que a OpenAI publica. Nenhum deles garante uma citação; eles eliminam os motivos pelos quais você não poderia ser citado.

### 1. Libere o OAI-SearchBot no robots.txt

Se você quer aparecer no ChatGPT search mas manter seu conteúdo fora do treinamento, um arquivo [robots.txt](/glossary/robots-txt) como este expressa as duas escolhas:

\`\`\`robots
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /
\`\`\`

Pelo padrão do robots.txt, a [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html), "os rastreadores DEVEM usar correspondência sem diferenciar maiúsculas de minúsculas para encontrar o grupo que corresponde ao token do produto." Se nenhum grupo nomeia o rastreador, ele segue o seu grupo \`User-agent: *\`. Então um \`Disallow: /\` genérico em \`*\` também bloqueia o OAI-SearchBot, a menos que você dê a ele um grupo próprio.

### 2. Verifique o que fica na frente do robots.txt

A RFC 9309 também diz que as regras do robots.txt "não são uma forma de autorização de acesso." Um firewall, uma configuração de gerenciamento de bots ou uma regra de CDN pode bloquear um rastreador que o seu robots.txt libera. A OpenAI publica faixas de IP para cada rastreador e recomenda liberar as do OAI-SearchBot (\`openai.com/searchbot.json\`), então confira se as suas configurações de segurança fazem isso. Você pode testar o lado do user agent com o [verificador de rastreadores de IA](/tools/ai-crawler-checker).

### 3. Espere um dia e depois confira

Como a OpenAI diz que mudanças no robots.txt podem levar cerca de 24 horas para valer, procure requisições do OAI-SearchBot nos [logs do servidor](/tools/ai-bot-log-analyzer) depois desse prazo, e não logo em seguida. A OpenAI observa que, quando seus rastreadores buscam o robots.txt, ela pode adicionar a marca "robots.txt" à string do user agent, o que ajuda a identificar essas requisições.

### 4. Faça a página valer a citação

Resolvido o acesso, a alavanca que resta é a própria página. A OpenAI não publica orientações de conteúdo para o ChatGPT search, então isto é prática, não regra documentada: coloque uma resposta direta perto do topo, mantenha cada seção focada em uma pergunta e apresente os fatos em texto simples, que um modelo consiga extrair como trecho. A aula sobre [como os mecanismos de resposta escolhem fontes](/lessons/how-answer-engines-choose-sources) e os verbetes do glossário sobre [citação](/glossary/citation) e [grounding](/glossary/grounding) explicam por que a clareza no nível do trecho importa.

## Resumindo

A OpenAI documenta a porta de entrada, não o ranqueamento. Libere o OAI-SearchBot, decida separadamente sobre o GPTBot, garanta que nada na frente do seu servidor bloqueie o rastreador que você liberou e espere um dia antes de conferir. Daí em diante, ninguém fora da OpenAI consegue dizer exatamente por que uma página é citada no lugar de outra, e você deve desconfiar de quem diz que consegue.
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
