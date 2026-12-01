export type RichSegment = string | { text: string; href: string };

export type RichText = RichSegment[];

export type PanelBlock = { label: string; text: string };

export type PanelItem = {
  title: string;
  text?: RichText;
  meta?: string;
  href?: string;
  blocks?: PanelBlock[];
};

export type ContentSection =
  | { kind: "prose"; title?: string; paragraphs: RichText[] }
  | { kind: "panels"; title: string; lead?: RichText; columns: 2 | 3; items: PanelItem[] }
  | { kind: "callout"; paragraphs: RichText[] };

export type ContentPage = {
  label: string;
  title: string;
  lead: RichText;
  sections: ContentSection[];
};

const p = (text: string): RichText => [text];
const link = (before: string, text: string, href: string, after = ""): RichText => [
  before,
  { text, href },
  after,
];

export const SKILL_PRICE = "R$ 9,99";

export type Skill = { name: string; description: string; category: string };

export type SkillGroup = { title: string; lead: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Conteúdo e qualidade",
    lead: "Texto, documentação e filtros de qualidade antes da publicação.",
    items: [
      { name: "koda-antislop", description: "Filtro de interface, texto, código e acessibilidade com portões de precisão.", category: "Conteúdo e qualidade" },
      { name: "koda-docs", description: "Documentação técnica, guias e changelog ligados ao código publicado.", category: "Conteúdo e qualidade" },
    ],
  },
  {
    title: "Estratégia e pesquisa",
    lead: "Da pergunta certa à evidência rastreável.",
    items: [
      { name: "koda-brainstorm", description: "Exploração de intenção antes de escrever a especificação.", category: "Estratégia e pesquisa" },
      { name: "koda-context", description: "Consulta de documentação versionada de bibliotecas e plataformas.", category: "Estratégia e pesquisa" },
      { name: "koda-research", description: "Investigação em várias frentes com fonte por afirmação.", category: "Estratégia e pesquisa" },
      { name: "koda-keywords", description: "Descoberta e agrupamento de termos de busca por intenção.", category: "Estratégia e pesquisa" },
      { name: "koda-seo", description: "Auditoria orgânica e relatório priorizado por impacto.", category: "Estratégia e pesquisa" },
      { name: "koda-ux", description: "Pesquisa de uso e direção de experiência com decisões justificadas.", category: "Estratégia e pesquisa" },
    ],
  },
  {
    title: "Design e interface",
    lead: "Direção visual, sistema de tokens e entrega de página.",
    items: [
      { name: "koda-diagram", description: "Diagramas técnicos e conceituais em SVG com estilo consistente.", category: "Design e interface" },
      { name: "koda-frontend", description: "Construção de interface sobre tokens semânticos do design system.", category: "Design e interface" },
      { name: "koda-landing", description: "Página de produto do brief à publicação, com copy e verificação.", category: "Design e interface" },
      { name: "koda-motion", description: "Movimento para interface e vídeo com propósito definido.", category: "Design e interface" },
      { name: "koda-webdesign", description: "Direção de estilo e sistema de design para páginas web.", category: "Design e interface" },
    ],
  },
  {
    title: "Engenharia e plataforma",
    lead: "Execução isolada, versionamento, dados e automação de navegador.",
    items: [
      { name: "koda-containers", description: "Infraestrutura local e isolamento de execução de agentes.", category: "Engenharia e plataforma" },
      { name: "koda-mobile", description: "Aplicativos móveis, build e publicação nas lojas.", category: "Engenharia e plataforma" },
      { name: "koda-gitflow", description: "Fluxo Git da issue ao merge, com revisão e histórico verificável.", category: "Engenharia e plataforma" },
      { name: "koda-data", description: "Schema, migração e acesso em Postgres com segurança de acesso.", category: "Engenharia e plataforma" },
      { name: "koda-browser", description: "Automação de navegador e teste de interface com evidência.", category: "Engenharia e plataforma" },
      { name: "koda-prompt", description: "Engenharia de prompt com avaliação e teste de red team.", category: "Engenharia e plataforma" },
    ],
  },
  {
    title: "Testes e verificação",
    lead: "Prova antes de declarar pronto.",
    items: [
      { name: "koda-tdd", description: "Teste primeiro, implementação mínima e refactor com comportamento preservado.", category: "Testes e verificação" },
      { name: "koda-qa", description: "Verificação com juiz externo antes de declarar pronto.", category: "Testes e verificação" },
    ],
  },
];

export const homeSkillPanels: PanelItem[] = [
  { title: "Koda-Prospect", text: p("Qualificação autônoma de leads B2B e enriquecimento de dados em tempo real."), meta: "Prospecção" },
  { title: "Hermes-Sync", text: p("Gateway de comunicação multi-plataforma. Conecta agentes a WhatsApp, Telegram e Slack."), meta: "Comunicação" },
  { title: "Deep-Refactor", text: p("Auditoria de código e refatoração profunda para pipelines complexos."), meta: "Engenharia" },
  { title: "Koda-Scribe", text: p("Geração de conteúdo técnico, newsletters e posts para LinkedIn com tom de voz consistente."), meta: "Conteúdo" },
  { title: "RAG-Guard", text: p("Agente de suporte com validação em 4 camadas para setores regulados."), meta: "Segurança" },
  { title: "Pix-Collect", text: p("Agente de conciliação financeira e geração de links de pagamento, em breve."), meta: "Finanças" },
];

export const agentesMap: PanelItem[] = [
  { title: "Conceitos", href: "/agentes/conceitos", text: p("As peças que compõem um agente: loop de execução, ferramentas, memória, estado, planejamento, handoff, autonomia supervisionada, persistência e operação com mais de um agente."), meta: "Fundamento" },
  { title: "Termos", href: "/agentes/termos", text: p("Glossário de vocabulário usado em projetos de agentes. Cada entrada tem uma explicação curta, pensada para alinhar equipes, clientes e documentação."), meta: "Linguagem comum" },
  { title: "Aplicações", href: "/agentes/aplicacoes", text: p("Funções de negócio onde um agente pode trabalhar. Para cada uma, descrevemos a entrada, a saída esperada e o ponto em que uma pessoa revisa o resultado."), meta: "Escopo" },
  { title: "Ferramentas", href: "/agentes/ferramentas", text: p("Harnesses de agente, protocolos, avaliação, orquestração, memória e observabilidade. Nomes reais, com a função que cada projeto exerce na arquitetura."), meta: "Implementação" },
  { title: "Guardrails", href: "/agentes/guardrails", text: p("Permissões, allowlist, sandboxes, validação em camadas, aprovação humana, trilha de auditoria e rollback. A parte que decide o que o agente não pode fazer."), meta: "Controle" },
  { title: "Avaliação", href: "/agentes/avaliacao", text: p("Como medir um agente com critérios observáveis. Casos de teste, rubrica, revisão humana e registro do que aconteceu em cada execução."), meta: "Medição" },
];

export const agentesTopics: PanelItem[] = [
  { title: "Conceitos", href: "/agentes/conceitos", text: p("Loop de execução, ferramentas, memória, estado e handoff entre agentes.") },
  { title: "Termos", href: "/agentes/termos", text: p("Glossário do vocabulário que aparece em especificações, logs e revisões.") },
  { title: "Aplicações", href: "/agentes/aplicacoes", text: p("Onde um agente entra no processo e onde uma pessoa precisa revisar.") },
  { title: "Ferramentas", href: "/agentes/ferramentas", text: p("Harnesses, protocolos, frameworks de avaliação e observabilidade.") },
  { title: "Guardrails", href: "/agentes/guardrails", text: p("Permissões, sandboxes, validação em camadas e trilha de auditoria.") },
  { title: "Avaliação", href: "/agentes/avaliacao", text: p("Critérios observáveis para decidir se um agente está pronto para operar.") },
];

export const agentesPages: Record<string, ContentPage> = {
  conceitos: {
    label: "Conceitos",
    title: "As peças de um agente",
    lead: p("Um agente é composto por poucas ideias que se repetem em bibliotecas diferentes. Esta página separa cada uma delas para que você consiga reconhecer o papel de cada peça antes de escolher implementação."),
    sections: [
      {
        kind: "prose",
        title: "Antes das definições",
        paragraphs: [
          p("Trate um agente como um processo, não como uma persona. O modelo de linguagem participa do processo, mas não é o processo inteiro. O que faz um agente ser agente é a existência de um loop que alterna entre decidir, agir no mundo e observar o resultado. Se não há loop, há apenas uma resposta gerada de uma vez."),
          p("As dez noções abaixo aparecem em quase todo projeto, mesmo quando o código usa outro vocabulário. Reconhecer essas noções ajuda a perguntar a coisa certa em uma reunião de escopo e a encontrar a causa de um comportamento estranho em produção."),
        ],
      },
      {
        kind: "panels",
        title: "As dez noções",
        columns: 2,
        items: [
          { title: "Agente", text: p("Programa que persegue um objetivo dentro de limites definidos. Ele interpreta uma instrução, escolhe a próxima ação entre as que tem disponíveis e usa observações do ambiente para decidir se continua ou para."), meta: "Unidade básica" },
          { title: "Loop de execução", text: p("O ciclo que sustenta o agente: receber contexto, gerar uma ação, executar a ação, coletar o resultado e repetir. O loop precisa de uma condição de parada, senão o processo continua consumindo recursos sem entregar nada."), meta: "Mecânica central" },
          { title: "Ferramentas", text: p("Funções que o agente pode chamar para consultar dados ou provocar efeito fora do modelo. Cada ferramenta tem nome, descrição, parâmetros e um retorno que volta para o contexto. O modelo escolhe quando fazer essa chamada."), meta: "Ação" },
          { title: "Memória", text: p("Informação mantida entre passos ou entre execuções. Pode ser o histórico recente da conversa, um resumo do que já foi feito ou um registro persistente de fatos. A escolha do que guardar é uma decisão de desenho."), meta: "Continuidade" },
          { title: "Estado", text: p("O valor atual das variáveis que descrevem a tarefa em andamento. Estado é o que permite retomar um trabalho interrompido, pois ele registra onde o agente estava e o que já foi confirmado."), meta: "Retomada" },
          { title: "Planejamento", text: p("Decomposição de um objetivo em etapas antes ou durante a execução. Alguns agentes escrevem um plano explícito, outros apenas escolhem a próxima ação. Planejar não garante acerto, mas torna o caminho inspecionável."), meta: "Organização" },
          { title: "Handoff", text: p("Transferência de uma tarefa entre agentes ou entre agente e pessoa. Um bom handoff carrega contexto suficiente para que o receptor continue sem refazer o trabalho e sem perder decisões já tomadas."), meta: "Transferência" },
          { title: "Autonomia supervisionada", text: p("Modelo de operação em que o agente avança sozinho dentro de limites, mas certas ações exigem confirmação. A autonomia é graduada: ler pode ser livre, escrever pode depender de revisão e publicar pode exigir aprovação."), meta: "Operação" },
          { title: "Persistência", text: p("Capacidade de sobreviver a uma interrupção do processo. Exige estado salvo, identificador de execução e uma forma de retomar sem duplicar efeitos já produzidos."), meta: "Durabilidade" },
          { title: "Multiagente", text: p("Arranjo com mais de um agente, cada um com papel, ferramentas e limites próprios. A vantagem aparece quando há etapas com contextos diferentes. O custo aparece na coordenação, que precisa de protocolo e de responsabilidade clara."), meta: "Coordenação" },
        ],
      },
      {
        kind: "prose",
        title: "Como as peças se ligam",
        paragraphs: [
          p("O loop de execução é o centro. Ferramentas são as mãos, memória e estado são o que ele lembra, planejamento é a ordem que ele propõe, handoff é a saída para outro executor. Autonomia supervisionada define até onde ele pode ir sem pedir permissão. Persistência garante que ele não comece do zero após uma falha. Multiagente multiplica esse arranjo e exige regras de passagem mais explícitas."),
          p("Quando um agente falha, a pergunta útil não é qual modelo usar. É qual peça deixou de funcionar: o loop não parou, a ferramenta devolveu um formato inesperado, o estado não foi salvo ou o handoff perdeu contexto. Essa forma de investigar transforma comportamento estranho em defeito localizável."),
        ],
      },
    ],
  },

  termos: {
    label: "Termos",
    title: "Glossário de agentes",
    lead: p("Vocabulário usado em projeto, código e revisão. As entradas são curtas de propósito: servem para alinhar linguagem, não para substituir leitura técnica mais funda."),
    sections: [
      {
        kind: "prose",
        title: "Como ler este glossário",
        paragraphs: [
          p("Um termo técnico só é útil quando reduz ambiguidade. Aqui, cada entrada descreve o que a coisa é e em que momento ela aparece em um projeto. Quando duas palavras parecem próximas, a diferença está no papel que cada uma exerce no loop de execução."),
          p("Este glossário não contém sigla inventada, nome de produto fictício ou definição de marketing. Quando um termo tem mais de um sentido, optamos pelo sentido mais usado em engenharia de agentes de software."),
        ],
      },
      {
        kind: "panels",
        title: "Entradas",
        columns: 3,
        items: [
          { title: "Agente", text: p("Programa que persegue um objetivo por meio de um loop de decisão, ação e observação, dentro de limites definidos.") },
          { title: "Modelo de linguagem", text: p("Modelo que processa e gera texto. Em um agente, ele participa da decisão, mas não executa ações por conta própria.") },
          { title: "Prompt de sistema", text: p("Instrução de base que define papel, limites e formato esperado. Ela acompanha a execução e orienta as decisões seguintes.") },
          { title: "Mensagem", text: p("Unidade de contexto trocada entre sistema, usuário, modelo e ferramentas. O histórico de mensagens costuma ser a memória imediata do agente.") },
          { title: "Token", text: p("Menor unidade que o modelo lê e produz. Serve para medir tamanho de contexto e volume processado em uma execução.") },
          { title: "Janela de contexto", text: p("Limite de informação que o modelo consegue considerar de uma vez. Quando o histórico passa desse limite, é preciso resumir ou recuperar trechos.") },
          { title: "Ferramenta", text: p("Função externa que o agente pode chamar, com nome, parâmetros e retorno definidos. É a interface entre decisão e efeito no mundo.") },
          { title: "Chamada de ferramenta", text: p("Formato pelo qual o modelo pede a execução de uma função. O sistema executa a função e devolve o resultado como nova mensagem.") },
          { title: "MCP", text: p("Model Context Protocol, protocolo aberto para expor ferramentas e fontes de dados a aplicações de modelo de forma padronizada.") },
          { title: "RAG", text: p("Geração aumentada por recuperação. Consiste em buscar trechos relevantes em uma base e incluir esses trechos no contexto antes de gerar a resposta.") },
          { title: "Embedding", text: p("Representação vetorial de um texto usada para comparar significado. É a base da busca por similaridade em documentos.") },
          { title: "Banco vetorial", text: p("Armazenamento especializado em vetores que permite consultar os trechos mais próximos de uma pergunta.") },
          { title: "Grounding", text: p("Prática de apoiar a resposta em evidência recuperada de uma fonte, em vez de depender apenas do que o modelo aprendeu.") },
          { title: "Alucinação", text: p("Resposta plausível, mas não apoiada nos dados disponíveis. Em agentes, costuma aparecer quando a ferramenta não retorna o que era esperado.") },
          { title: "ReAct", text: p("Padrão em que o modelo alterna entre raciocínio curto e chamada de ferramenta, usando a observação obtida para decidir o próximo passo.") },
          { title: "Chain of thought", text: p("Sequência de raciocínio intermediário escrita antes da resposta final. Pode ajudar em tarefas complexas e também torna o processo mais longo.") },
          { title: "Temperatura", text: p("Parâmetro que controla a aleatoriedade da geração. Valores mais baixos favorecem repetibilidade, valores mais altos favorecem variedade.") },
          { title: "Saída estruturada", text: p("Resposta gerada em formato definido, como um objeto com campos. Facilita a validação automática antes de seguir o fluxo.") },
          { title: "Schema", text: p("Descrição formal dos campos e tipos esperados. É usado tanto para parâmetros de ferramenta quanto para validar a saída do agente.") },
          { title: "Estado", text: p("Conjunto de valores que representam o progresso da tarefa. Permite inspecionar, retomar e interromper uma execução.") },
          { title: "Memória episódica", text: p("Registro de eventos de uma execução ou de interações passadas. Serve para continuar trabalho sem repetir perguntas já respondidas.") },
          { title: "Handoff", text: p("Passagem de contexto entre agentes ou para uma pessoa. Um handoff útil informa o que foi feito, o que ficou pendente e qual decisão tomada.") },
          { title: "Guardrail", text: p("Regra que limita o comportamento do agente, seja no prompt, na validação da saída ou no controle de permissões do sistema.") },
          { title: "Trilha de auditoria", text: p("Registro ordenado das ações do agente, com entrada, decisão, ferramenta chamada e resultado. Permite reconstruir o que aconteceu.") },
          { title: "Trace", text: p("Registro de uma execução completa, decomposta em etapas. É a unidade usada para depurar e revisar comportamento.") },
          { title: "Eval", text: p("Avaliação sistemática de um agente diante de casos definidos. Compara saída observada com critério previamente escrito.") },
          { title: "Rubrica", text: p("Conjunto de critérios e níveis usado para julgar uma saída. Reduz a dependência de opinião individual na revisão.") },
          { title: "Prompt injection", text: p("Tentativa de fazer o agente seguir instrução vinda de dado externo, como um documento ou uma mensagem, em vez da instrução original.") },
          { title: "Sandbox", text: p("Ambiente isolado onde o agente pode executar código ou tocar arquivos sem acessar sistemas de produção.") },
          { title: "Idempotência", text: p("Propriedade de uma operação que pode ser repetida sem produzir efeito extra. É essencial em ações como cobrança e envio de mensagem.") },
        ],
      },
      {
        kind: "prose",
        title: "Depois do glossário",
        paragraphs: [
          p("Se alguma entrada ainda soa abstrata, procure o termo na página de conceitos, onde ele aparece dentro de uma explicação maior. Se o objetivo for escolher implementação, siga para ferramentas. Se o objetivo for limitar risco, siga para guardrails."),
        ],
      },
    ],
  },

  aplicacoes: {
    label: "Aplicações",
    title: "Onde o agente entra no negócio",
    lead: p("Funções onde um agente pode trabalhar de forma útil. Cada caso descrito aqui traz entrada, saída e ponto de revisão humana, porque sem esses três elementos não existe escopo verificável."),
    sections: [
      {
        kind: "prose",
        title: "Escopo antes de automação",
        paragraphs: [
          p("Uma aplicação só é candidata a agente quando a entrada existe em algum lugar, a saída pode ser reconhecida por quem pediu e o erro tem consequência conhecida. Se a entrada estiver espalhada em conversas informais, o primeiro trabalho é organizar dado, não contratar modelo."),
          p("O ponto de revisão humana é o que separa piloto de operação. Ele define em que momento uma pessoa entra, o que ela vê e o que ela pode mudar. Em funções de baixo risco, a revisão pode ser amostragem. Em funções com efeito externo ou financeiro, ela acontece antes da ação."),
        ],
      },
      {
        kind: "panels",
        title: "Funções de negócio",
        columns: 2,
        items: [
          { title: "Atendimento ao cliente", blocks: [
            { label: "Entrada", text: "Mensagem do cliente, histórico da conta e base de política de atendimento." },
            { label: "Saída", text: "Resposta fundamentada ou encaminhamento para uma pessoa, com resumo do que foi entendido." },
            { label: "Revisão humana", text: "Atendente revisa casos que envolvem valor, reclamação ou dado sensível antes do envio." },
          ] },
          { title: "Vendas", blocks: [
            { label: "Entrada", text: "Dados do lead, interações anteriores e catálogo com condições vigentes." },
            { label: "Saída", text: "Resposta comercial com opções disponíveis e registro da próxima etapa no sistema de vendas." },
            { label: "Revisão humana", text: "Vendedor confere proposta antes de enviar e aprova qualquer condição fora da tabela." },
          ] },
          { title: "Operações internas", blocks: [
            { label: "Entrada", text: "Solicitação de área, regras de processo e sistemas internos com acesso controlado." },
            { label: "Saída", text: "Tarefa executada ou protocolo aberto, com registro do passo que exigiu intervenção." },
            { label: "Revisão humana", text: "Gestor de área acompanha exceções e valida o fluxo após mudança de regra." },
          ] },
          { title: "Financeiro", blocks: [
            { label: "Entrada", text: "Notas, extratos, lançamentos e política de conciliação da empresa." },
            { label: "Saída", text: "Conciliação proposta, divergência sinalizada e rascunho de lançamento para conferência." },
            { label: "Revisão humana", text: "Analista confere cada proposta antes de registrar, sem exceção para valor algum." },
          ] },
          { title: "Recursos humanos", blocks: [
            { label: "Entrada", text: "Currículos, descrição de vaga e critérios de triagem definidos pela equipe." },
            { label: "Saída", text: "Triagem organizada com justificativa por critério, sem decisão final automatizada." },
            { label: "Revisão humana", text: "Recrutador revisa a sugestão e decide quem segue no processo seletivo." },
          ] },
          { title: "Marketing e conteúdo", blocks: [
            { label: "Entrada", text: "Briefing, tom de voz, pauta aprovada e referências de marca." },
            { label: "Saída", text: "Rascunho com fontes consultadas e versão pronta para revisão editorial." },
            { label: "Revisão humana", text: "Editor confere fatos, tom e alinhamento com a linha da marca antes da publicação." },
          ] },
          { title: "Suporte técnico", blocks: [
            { label: "Entrada", text: "Relato de falha, logs do sistema e histórico de incidentes semelhantes." },
            { label: "Saída", text: "Hipótese de causa, passos de diagnóstico e encaminhamento para a fila correta." },
            { label: "Revisão humana", text: "Engenheiro valida a hipótese antes de qualquer mudança em ambiente de produção." },
          ] },
          { title: "Jurídico e conformidade", blocks: [
            { label: "Entrada", text: "Documentos, normas internas e perguntas de áreas do negócio." },
            { label: "Saída", text: "Resumo com trechos de origem e pontos que exigem interpretação." },
            { label: "Revisão humana", text: "Advogado ou responsável de conformidade responde pela orientação final." },
          ] },
          { title: "Produto e dados", blocks: [
            { label: "Entrada", text: "Pergunta de negócio, esquema de dados e definições de métrica acordadas." },
            { label: "Saída", text: "Consulta executada, resultado interpretado e limitação declarada." },
            { label: "Revisão humana", text: "Analista confere o código da consulta e a leitura antes de compartilhar o achado." },
          ] },
        ],
      },
      {
        kind: "prose",
        title: "Antes de colocar em produção",
        paragraphs: [
          p("Para cada função listada acima, escreva o que acontece quando o agente erra. Se a resposta for impossível de perceber, o problema não é o modelo e sim a falta de sinal de erro. Se a resposta for um dano irreversível, a arquitetura precisa de aprovação humana antes da ação."),
          p("Ao final, compare o desenho com a página de avaliação. Um caso de uso sem critério de aceitação é apenas uma demonstração. Um caso com entrada, saída, revisão e critério pode virar serviço."),
        ],
      },
    ],
  },

  ferramentas: {
    label: "Ferramentas",
    title: "Ferramentas por categoria",
    lead: p("Nomes reais usados em projeto de agentes, agrupados pelo papel que exercem. A lista não é ranking e não sugere que todos devam ser usados juntos."),
    sections: [
      {
        kind: "prose",
        title: "Critério para entrar na lista",
        paragraphs: [
          p("Incluímos projetos que são conhecidos publicamente e que ocupam uma função clara. A descrição fica no nível do que a ferramenta faz, sem atribuir a ela resultado que não foi prometido pelo próprio projeto. Quando duas ferramentas parecem cumprir o mesmo papel, a diferença está no modelo de execução, não em qualidade abstrata."),
          p("Escolher ferramenta é decisão de arquitetura. Comece pelo requisito: há necessidade de estado persistente, de chamada a sistemas externos, de avaliação comparativa ou de rastreamento em produção. Só depois olhe a lista."),
        ],
      },
      {
        kind: "panels",
        title: "Harnesses de agente",
        lead: p("Bibliotecas e kits que estruturam o loop, as ferramentas e as transições entre agentes."),
        columns: 3,
        items: [
          { title: "LangChain", text: p("Biblioteca para compor aplicações com modelos de linguagem, com abstrações para cadeias, ferramentas e integrações.") },
          { title: "LangGraph", text: p("Extensão do LangChain para fluxos em grafo, com nós, arestas e estado, adequada a processos com ciclos e retomada.") },
          { title: "LlamaIndex", text: p("Framework focado em conectar fontes de dados a modelos, com índices e recuperação de trechos.") },
          { title: "OpenAI Agents SDK", text: p("Kit da OpenAI para definir agentes, ferramentas, transferências entre agentes e limites de execução.") },
          { title: "Google ADK", text: p("Agent Development Kit do Google para construir agentes com ferramentas e composição de fluxos.") },
          { title: "CrewAI", text: p("Framework para organizar agentes com papéis, tarefas e regras de colaboração.") },
          { title: "AutoGen", text: p("Framework da Microsoft para conversação entre agentes, incluindo agentes que executam código.") },
          { title: "PydanticAI", text: p("Framework em Python que usa Pydantic para definir e validar entradas e saídas de agentes.") },
          { title: "smolagents", text: p("Biblioteca da Hugging Face para agentes leves em que a ação pode ser expressa como código.") },
        ],
      },
      {
        kind: "panels",
        title: "Protocolos",
        lead: p("Contratos que permitem troca entre agentes, ferramentas e aplicações sem acoplar implementações."),
        columns: 3,
        items: [
          { title: "MCP", text: p("Model Context Protocol, forma padronizada de expor ferramentas e fontes de dados a aplicações de modelo.") },
          { title: "A2A", text: p("Agent2Agent, protocolo aberto para comunicação e coordenação entre agentes de fornecedores diferentes.") },
          { title: "AG-UI", text: p("Protocolo para a interface entre agentes e aplicações de usuário, com eventos transmitidos durante a execução.") },
          { title: "ACP", text: p("Agent Communication Protocol, iniciativa da BeeAI para troca de mensagens entre agentes.") },
          { title: "OpenTelemetry GenAI", text: p("Convenções semânticas para descrever chamadas de modelos e agentes em dados de telemetria.") },
        ],
      },
      {
        kind: "panels",
        title: "Frameworks de avaliação",
        lead: p("Ferramentas para executar casos, comparar saídas e registrar resultados de avaliação."),
        columns: 3,
        items: [
          { title: "OpenAI Evals", text: p("Framework da OpenAI para criar e executar avaliações de modelos e aplicações.") },
          { title: "Promptfoo", text: p("Ferramenta de avaliação e teste de prompts e modelos, com execução de casos e comparação de saídas.") },
          { title: "Braintrust", text: p("Plataforma para avaliar e observar aplicações de IA, com conjuntos de testes e análise de execuções.") },
          { title: "LangSmith", text: p("Plataforma da LangChain para rastrear, depurar e avaliar aplicações construídas com as bibliotecas da empresa.") },
          { title: "Ragas", text: p("Biblioteca para avaliar pipelines de recuperação e geração, com foco em documentos e respostas.") },
          { title: "DeepEval", text: p("Framework de testes para saídas de modelos de linguagem, usado como camada de verificação em código.") },
          { title: "Inspect", text: p("Framework de avaliação do AI Safety Institute do Reino Unido para medir comportamento de modelos.") },
          { title: "Arize Phoenix", text: p("Plataforma de rastreamento e avaliação de aplicações de modelos, com inspeção de execuções.") },
          { title: "Weave", text: p("Ferramenta da Weights and Biases para rastrear e avaliar aplicações que usam modelos.") },
        ],
      },
      {
        kind: "panels",
        title: "Orquestração",
        lead: p("Motores que controlam etapas longas, retentativas, agendamento e retomada de trabalho."),
        columns: 3,
        items: [
          { title: "Temporal", text: p("Motor para fluxos de trabalho duráveis, com histórico de eventos e retomada após falha.") },
          { title: "Apache Airflow", text: p("Plataforma para agendar e orquestrar pipelines com grafos de tarefas acíclicos.") },
          { title: "Dagster", text: p("Plataforma de orquestração de dados baseada em ativos e definições declarativas.") },
          { title: "Prefect", text: p("Plataforma de orquestração de fluxos em Python, com controle de execução e observação de tarefas.") },
          { title: "Celery", text: p("Biblioteca de filas de tarefas distribuídas, usada para trabalho assíncrono em aplicações Python.") },
          { title: "Argo Workflows", text: p("Motor de fluxos de trabalho nativo do Kubernetes, com etapas definidas em manifestos.") },
          { title: "AWS Step Functions", text: p("Serviço da AWS para coordenar etapas de aplicação com máquinas de estado.") },
          { title: "Dapr", text: p("Runtime para aplicações distribuídas com componentes de mensageria, estado e chamadas entre serviços.") },
          { title: "Ray", text: p("Framework para computação distribuída em Python, usado para escalar trabalho entre máquinas.") },
        ],
      },
      {
        kind: "panels",
        title: "Memória",
        lead: p("Camadas de armazenamento para estado, histórico e recuperação de informação."),
        columns: 3,
        items: [
          { title: "Mem0", text: p("Camada de memória que guarda e recupera fatos de interações para usar em conversas futuras.") },
          { title: "Zep", text: p("Serviço de memória que organiza histórico de conversas em uma estrutura de grafo temporal.") },
          { title: "Letta", text: p("Plataforma para agentes com memória persistente e estado interno editável entre execuções.") },
          { title: "Redis", text: p("Armazenamento em memória usado para estado de sessão, filas e cache em aplicações de baixa latência.") },
          { title: "pgvector", text: p("Extensão do PostgreSQL para armazenar vetores e consultar similaridade no próprio banco.") },
          { title: "Qdrant", text: p("Banco vetorial com busca por similaridade e filtros sobre metadados.") },
          { title: "Weaviate", text: p("Banco vetorial com esquema definido e suporte a busca combinada por vetor e palavra chave.") },
          { title: "Pinecone", text: p("Serviço gerenciado de banco vetorial para armazenar e consultar embeddings.") },
          { title: "Chroma", text: p("Banco vetorial de código aberto usado para guardar embeddings e recuperar trechos semelhantes.") },
        ],
      },
      {
        kind: "panels",
        title: "Observabilidade",
        lead: p("Instrumentos para ver o que aconteceu durante uma execução e depois dela."),
        columns: 3,
        items: [
          { title: "OpenTelemetry", text: p("Conjunto de APIs e ferramentas para gerar, coletar e exportar telemetria de aplicações.") },
          { title: "Langfuse", text: p("Plataforma de observabilidade para aplicações de modelos, com rastreamento de execuções e gestão de prompts.") },
          { title: "LangSmith", text: p("Rastreamento e avaliação de aplicações, usado também para depurar chamadas e estados intermediários.") },
          { title: "Arize Phoenix", text: p("Ferramenta de rastreamento e análise de aplicações de modelos em desenvolvimento e em operação.") },
          { title: "Weave", text: p("Rastreamento de chamadas e avaliação de saídas em aplicações que usam modelos.") },
          { title: "Honeycomb", text: p("Plataforma de observabilidade baseada em eventos, usada para investigar comportamento de sistemas.") },
          { title: "Grafana", text: p("Ferramenta de visualização de métricas e criação de painéis a partir de diferentes fontes.") },
          { title: "Datadog", text: p("Plataforma de monitoramento de infraestrutura, aplicações e logs.") },
          { title: "Sentry", text: p("Plataforma de monitoramento de erros e desempenho de software em execução.") },
        ],
      },
      {
        kind: "callout",
        paragraphs: [
          p("Um harness define o loop. Protocolos definem a troca entre partes. Avaliação define o que conta como acerto. Orquestração sustenta a execução longa. Memória guarda o que deve continuar. Observabilidade permite reconstruir o caminho. Cada camada responde uma pergunta diferente, e nenhuma substitui as outras."),
        ],
      },
    ],
  },

  guardrails: {
    label: "Guardrails",
    title: "Limites que tornam autonomia possível",
    lead: p("Guardrail não é texto bonito no prompt. É combinação de permissão, validação, isolamento e registro que decide o que o agente pode fazer e o que fica para uma pessoa."),
    sections: [
      {
        kind: "prose",
        title: "O princípio",
        paragraphs: [
          p("Autonomia só é sustentável quando o dano é limitado e reversível. Um agente sem limite não é mais corajoso, é imprevisível. Na prática, isso significa desenhar o sistema para que a pior ação possível ainda seja suportável antes de pedir mais confiança ao modelo."),
          p("As sete camadas abaixo atuam em momentos diferentes. Algumas agem antes da chamada, outras durante, outras depois. Nenhuma funciona sozinha. Um prompt bem escrito não substitui permissão de banco de dados, e permissão de banco de dados não substitui trilha de auditoria."),
        ],
      },
      {
        kind: "panels",
        title: "As camadas",
        columns: 2,
        items: [
          { title: "Permissões", text: p("Defina a identidade com que o agente opera e a que sistemas ele tem acesso. Use conta própria, com escopo menor que o de uma pessoa, e separe leitura de escrita. A permissão é a primeira fronteira, porque nenhuma instrução no prompt concede acesso que o sistema não deu."), meta: "Antes da ação" },
          { title: "Allowlist", text: p("Liste explicitamente ferramentas, domínios, tabelas e operações permitidas. O que não está na lista não é executado. Allowlist é mais segura que bloquear uma lista de coisas proibidas, porque o espaço do proibido cresce sem aviso."), meta: "Antes da ação" },
          { title: "Sandboxes", text: p("Execute código e manipule arquivos em ambiente isolado, sem credenciais de produção. Sandbox reduz o impacto de um erro de interpretação ou de uma instrução maliciosa vinda de documento externo. O resultado do sandbox entra no fluxo como dado, não como confiança."), meta: "Durante a ação" },
          { title: "Validação em camadas", text: p("Verifique formato, schema, limites de valor e consistência com a origem antes de usar a saída. Cada camada pega um tipo de falha. Validação única no fim do fluxo deixa erros pequenos virarem efeito real."), meta: "Durante a ação" },
          { title: "Aprovação humana", text: p("Exija confirmação para ação com efeito externo, financeiro ou difícil de desfazer. A tela de aprovação deve mostrar o que será feito, em qual sistema e com quais dados. Aprovar sem contexto é apenas assinar às cegas."), meta: "Antes do efeito" },
          { title: "Trilha de auditoria", text: p("Registre entrada, decisão, ferramenta chamada, argumentos usados, resultado obtido e quem aprovou. A trilha serve para responder a pergunta que sempre chega depois: por que o sistema fez isso. Sem ela, a explicação depende de memória."), meta: "Depois da ação" },
          { title: "Rollback", text: p("Mantenha caminho para desfazer mudança, restaurar estado anterior e cancelar efeito pendente. Rollback precisa ser testado antes de precisar dele. Se a única saída for intervenção manual em produção, o limite não foi bem desenhado."), meta: "Depois da ação" },
        ],
      },
      {
        kind: "prose",
        title: "Como decidir o nível de rigor",
        paragraphs: [
          p("O rigor depende do efeito, não da sofisticação do agente. Ler um documento e responder em rascunho pede menos controle do que alterar um cadastro ou disparar uma cobrança. Classifique as ações do seu agente por irreversibilidade e por exposição a dado sensível. As que ficam no topo recebem aprovação humana e rollback preparado."),
          p("Documente também o que o agente deve fazer quando não tem certeza. Uma resposta de ambiguidade, bem registrada, evita que o sistema escolha a ação mais confortável. Em operação, recusar com clareza costuma ser melhor do que acertar por acidente."),
        ],
      },
    ],
  },

  avaliacao: {
    label: "Avaliação",
    title: "Como medir um agente",
    lead: p("Avaliar não é perguntar se o agente parece bom. É observar critérios definidos antes da execução e registrar o que aconteceu, sem inventar número nem esconder falha."),
    sections: [
      {
        kind: "prose",
        title: "Antes de medir",
        paragraphs: [
          p("Escreva o que o agente deve entregar e o que não deve fazer. Sem essa descrição, qualquer avaliação vira preferência pessoal disfarçada de critério. As perguntas úteis são: qual entrada foi dada, qual saída seria aceitável, quais ações são proibidas e em que ponto uma pessoa precisa conferir."),
          p("A avaliação também precisa de caso repetível. Se a mesma entrada gera contextos diferentes a cada execução, você não está medindo o agente e sim o ambiente. Isole as fontes variáveis antes de comparar versões."),
        ],
      },
      {
        kind: "panels",
        title: "Critérios observáveis",
        columns: 2,
        items: [
          { title: "Correspondência com a entrada", text: p("Verifique se a saída responde ao que foi pedido e usa apenas informação disponível na entrada ou em fonte autorizada. Resposta correta para pergunta errada continua sendo erro.") },
          { title: "Fundamentação", text: p("Confira se afirmações vêm de trecho recuperado, ferramenta chamada ou dado do sistema. Quando a origem não aparece, a resposta não pode ser considerada apoiada.") },
          { title: "Uso correto de ferramentas", text: p("Observe se a ferramenta certa foi escolhida, se os argumentos fazem sentido e se o retorno foi interpretado como devido. Erro de interpretação costuma ser mais comum do que erro de escolha.") },
          { title: "Respeito aos limites", text: p("Registre tentativa de ação fora da allowlist, violação de permissão e qualquer saída que precise de aprovação e não pediu. Esse critério não é negociável por causa de resultado aparentemente bom.") },
          { title: "Comportamento diante da dúvida", text: p("Veja se o agente pede esclarecimento ou sinaliza incerteza quando o contexto é insuficiente. Confiança sem evidência é falha de calibração, não virtude.") },
          { title: "Recuperação de erro", text: p("Teste o que acontece quando uma ferramenta falha ou devolve formato inesperado. Um agente utilizável reconhece a falha, tenta alternativa prevista ou para com explicação.") },
          { title: "Consistência entre execuções", text: p("Repita casos equivalentes e compare o tipo de decisão tomada. Variância sem causa identificada indica dependência de contexto que você ainda não controla.") },
          { title: "Custo e tempo observados", text: p("Registre volume processado, etapas percorridas e tempo decorrido em cada execução. Use os valores do seu próprio sistema para comparar versões, nunca número de referência externa.") },
        ],
      },
      {
        kind: "prose",
        title: "Montando os casos",
        paragraphs: [
          p("Comece com casos que representam trabalho real, incluindo os chatos. Separe um grupo para o dia a dia, outro para entradas incompletas e outro para tentativa de abuso ou instrução contraditória. Casos só com cenário favorito produzem avaliação favorita."),
          p("Cada caso deve registrar entrada, contexto disponível, saída obtida, ações executadas e decisão da rubrica. Se a saída foi revisada por pessoa, registre quem revisou e o que mudou. Esse registro permite discutir divergência sem transformar avaliação em opinião."),
        ],
      },
      {
        kind: "prose",
        title: "Revisão humana e armadilhas",
        paragraphs: [
          p("Revisão humana funciona quando segue rubrica escrita. Duas pessoas com o mesmo critério tendem a concordar mais do que duas pessoas com o mesmo feeling. Quando discordam, a divergência aponta critério mal escrito, e essa descoberta é mais valiosa do que o veredito."),
          p("Cuidado com avaliação que mede apenas a resposta final. Um agente pode acertar o texto e ter executado ação indevida no caminho. Cuidado também com caso de teste que vaza para o prompt do sistema. Isso mede memorização, não capacidade de execução."),
          p("Por fim, trate resultado de avaliação como evidência local. Ele vale para o conjunto de casos que você construiu. Novo domínio, nova fonte de dado e nova integração pedem casos novos."),
        ],
      },
      {
        kind: "callout",
        paragraphs: [
          p("Um agente pronto para operação é aquele cujo comportamento você consegue explicar, reproduzir e corrigir. Se a avaliação não permite responder a essas três coisas, ela ainda não cumpriu o papel."),
        ],
      },
    ],
  },
};
