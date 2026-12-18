// Catálogo único das skills vendidas pela Kodaros.
// O id é o contrato com o repositório privado de skills e com o caminho no Vercel Blob.
// O nome exibido é direto, sem prefixo de marca.

export const SKILL_PRICE = "R$ 9,99";
export const SKILLS_COMING_SOON = false;
export const SKILL_PRICE_CENTS = 999;
export const SKILL_CURRENCY = "brl";

export const SKILL_CATEGORIES = [
  "Conteúdo e redação",
  "Pesquisa e estratégia",
  "Design e interface",
  "Engenharia e plataforma",
  "Segurança e confiabilidade",
  "Trabalho e decisão",
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export type Skill = {
  id: string;
  name: string;
  description: string;
  category: SkillCategory;
  outcome: string;
};

export const SKILL_CATALOG = [
  {
    id: "anti-slop",
    name: "Revisão anti-slop",
    description: "Encontra e remove vícios de IA em interface, copy, código e acessibilidade, com a regra violada citada em cada achado.",
    category: "Conteúdo e redação",
    outcome: "Lista priorizada de achados e texto revisado sem promessa vazia.",
  },
  {
    id: "technical-writing",
    name: "Escrita técnica",
    description: "Transforma decisão de engenharia em documento curto, com contexto, alternativa descartada e consequência operacional.",
    category: "Conteúdo e redação",
    outcome: "Documento pronto para revisão, com afirmações separadas por grau de evidência.",
  },
  {
    id: "documentation",
    name: "Documentação de produto",
    description: "Organiza guias, referência e páginas de suporte a partir do código e dos fluxos reais, sem inventar comando ou URL.",
    category: "Conteúdo e redação",
    outcome: "Estrutura de documentação e páginas escritas a partir da fonte.",
  },
  {
    id: "changelog",
    name: "Changelog e release notes",
    description: "Lê o histórico do repositório e escreve a nota de versão pelo sintoma que o usuário via, não pelo nome do commit.",
    category: "Conteúdo e redação",
    outcome: "Nota de release e changelog alinhados ao diff real.",
  },
  {
    id: "copywriting",
    name: "Copy de conversão",
    description: "Escreve hero, oferta e chamada de ação com o que a página realmente entrega, cortando superlativo sem prova.",
    category: "Conteúdo e redação",
    outcome: "Blocos de copy prontos para a página, com a razão de cada escolha.",
  },
  {
    id: "editorial-review",
    name: "Revisão editorial",
    description: "Lê o texto por inteiro e corrige precisão, ritmo, repetição e afirmação sem fonte, preservando a voz de quem escreveu.",
    category: "Conteúdo e redação",
    outcome: "Texto final com lista curta do que mudou e por quê.",
  },
  {
    id: "translation",
    name: "Tradução PT-BR e EN",
    description: "Traduz mantendo termo técnico, registro e intenção, com glossário para o que não deve ser traduzido.",
    category: "Conteúdo e redação",
    outcome: "Versão traduzida e glossário de termos.",
  },
  {
    id: "newsletter",
    name: "Edição de newsletter",
    description: "Seleciona itens da semana, deduplica assunto, confere a fonte e monta a edição com seções, links e critério de seleção declarado.",
    category: "Conteúdo e redação",
    outcome: "Edição completa em Markdown, com fontes por parágrafo.",
  },
  {
    id: "social-posts",
    name: "Posts sociais",
    description: "Deriva posts de uma peça longa sem repetir o texto nem prometer mais do que a fonte sustenta.",
    category: "Conteúdo e redação",
    outcome: "Sequência de posts com gancho, corpo e fecho factual.",
  },
  {
    id: "prompt-library",
    name: "Biblioteca de prompts",
    description: "Organiza prompts por tarefa, com entrada, saída esperada e um caso de teste para saber se ainda funcionam após editar.",
    category: "Conteúdo e redação",
    outcome: "Prompts versionados e testáveis, sem persona decorativa.",
  },
  {
    id: "web-research",
    name: "Pesquisa web com fontes",
    description: "Investiga várias frentes, abre as fontes, separa o que foi verificado do que foi inferido e cita o link de cada afirmação.",
    category: "Pesquisa e estratégia",
    outcome: "Dossiê com afirmação, fonte e lacuna declarada.",
  },
  {
    id: "competitive-analysis",
    name: "Análise competitiva",
    description: "Compara concorrentes pelo que cada um mostra em público, com evidência de página, preço e posicionamento.",
    category: "Pesquisa e estratégia",
    outcome: "Mapa comparativo e as três diferenças que importam.",
  },
  {
    id: "keyword-research",
    name: "Pesquisa de palavras-chave",
    description: "Agrupa termos por intenção, separa cabeça de cauda longa e aponta onde falta página, não onde falta lista.",
    category: "Pesquisa e estratégia",
    outcome: "Clusters com intenção e página-alvo sugerida.",
  },
  {
    id: "seo-audit",
    name: "Auditoria de SEO",
    description: "Audita um site de verdade: rastreamento, títulos, links, dados estruturados e conteúdo, priorizado por impacto.",
    category: "Pesquisa e estratégia",
    outcome: "Relatório curto com os poucos ajustes que tendem a mover tráfego.",
  },
  {
    id: "ux-research",
    name: "Pesquisa de UX",
    description: "Define pergunta, método e amostra, conduz o estudo e transforma observação em decisão de produto justificada.",
    category: "Pesquisa e estratégia",
    outcome: "Plano de pesquisa e achados ligados a cada decisão.",
  },
  {
    id: "market-sizing",
    name: "Dimensionamento de mercado",
    description: "Estima mercado com premissa explícita, conta de baixo para cima e faixa de incerteza, em vez de número redondo.",
    category: "Pesquisa e estratégia",
    outcome: "Modelo com premissas, cálculo e cenário conservador.",
  },
  {
    id: "product-discovery",
    name: "Descoberta de produto",
    description: "Explora o problema antes da solução: quem sofre, o que já faz hoje, que evidência existe e qual aposta vale testar.",
    category: "Pesquisa e estratégia",
    outcome: "Problema delimitado, hipóteses e próximo teste.",
  },
  {
    id: "customer-interviews",
    name: "Entrevistas com clientes",
    description: "Prepara roteiro sem pergunta indutiva, conduz a entrevista e sintetiza falas em padrão, mantendo a citação original.",
    category: "Pesquisa e estratégia",
    outcome: "Roteiro, notas e síntese com citações rastreáveis.",
  },
  {
    id: "pricing-strategy",
    name: "Estratégia de preço",
    description: "Compara valor percebido, custo, alternativa do cliente e concorrência para propor preço com racional e teste.",
    category: "Pesquisa e estratégia",
    outcome: "Faixa de preço justificada e plano de teste.",
  },
  {
    id: "growth-loops",
    name: "Loops de crescimento",
    description: "Desenha mecanismo de aquisição, ativação ou indicação que se alimenta do uso do produto, com métrica de saída.",
    category: "Pesquisa e estratégia",
    outcome: "Loop descrito, requisito de produto e métrica de saúde.",
  },
  {
    id: "design-direction",
    name: "Direção de design",
    description: "Define identidade, personalidade, paleta e tipografia antes de construir, com a razão de cada escolha registrada.",
    category: "Design e interface",
    outcome: "DESIGN.md curto e decisões aplicáveis.",
  },
  {
    id: "ui-review",
    name: "Revisão de interface",
    description: "Audita hierarquia, estados, contraste, teclado e consistência, separando defeito de gosto pessoal.",
    category: "Design e interface",
    outcome: "Achados numerados com prioridade e correção sugerida.",
  },
  {
    id: "landing-page",
    name: "Landing page",
    description: "Do brief à página publicada: estrutura por conteúdo real, copy, responsivo, estados e verificação no navegador.",
    category: "Design e interface",
    outcome: "Página implementada e verificada, com registro do que foi testado.",
  },
  {
    id: "frontend-build",
    name: "Construção de frontend",
    description: "Implementa a tela sobre os tokens do projeto, com componente acessível, responsivo e estados de vazio, carregando e erro.",
    category: "Design e interface",
    outcome: "Componentes integrados ao design system, não uma ilha de estilo.",
  },
  {
    id: "motion-design",
    name: "Movimento de interface",
    description: "Define onde o movimento explica uma mudança de estado e onde ele só atrasa, com duração e curva justificadas.",
    category: "Design e interface",
    outcome: "Especificação de movimento e alternativa para quem pediu reduzir.",
  },
  {
    id: "svg-diagrams",
    name: "Diagramas SVG",
    description: "Desenha fluxo, arquitetura e sequência em SVG legível, com rótulo no lugar e sem ornamento que dispute com o conteúdo.",
    category: "Design e interface",
    outcome: "SVG editável, responsivo e com texto selecionável.",
  },
  {
    id: "data-visualization",
    name: "Visualização de dados",
    description: "Escolhe o gráfico pela pergunta que ele responde, eixo honesto, cor com função e tabela acessível junto.",
    category: "Design e interface",
    outcome: "Gráfico com título-finding e leitura alternativa em tabela.",
  },
  {
    id: "accessibility-audit",
    name: "Auditoria de acessibilidade",
    description: "Testa contraste, teclado, foco, rótulo, ordem de leitura e movimento reduzido, com o critério WCAG citado.",
    category: "Design e interface",
    outcome: "Falhas por gravidade e correção mínima para cada uma.",
  },
  {
    id: "mobile-layout",
    name: "Layout mobile",
    description: "Encontra o ponto em que o conteúdo quebra, define estados reais de reflow e testa alvo de toque e overflow.",
    category: "Design e interface",
    outcome: "Layout verificado da largura mínima à máxima.",
  },
  {
    id: "design-tokens",
    name: "Tokens de design",
    description: "Nomeia cor, espaço, tipo e raio por função, detecta valor avulso e prepara o tema claro e escuro de uma vez.",
    category: "Design e interface",
    outcome: "Camada semântica de tokens e lista de exceções.",
  },
  {
    id: "code-review",
    name: "Revisão de código",
    description: "Lê o diff com o repositório ao redor, procura erro real de lógica, segurança e regressão, e separa bloqueio de sugestão.",
    category: "Engenharia e plataforma",
    outcome: "Revisão priorizada com trecho e cenário de falha.",
  },
  {
    id: "refactoring",
    name: "Refatoração",
    description: "Reestrutura preservando comportamento, com teste que falha antes e passa depois de cada passo pequeno.",
    category: "Engenharia e plataforma",
    outcome: "Série de mudanças verificadas, sem alteração de contrato.",
  },
  {
    id: "debugging",
    name: "Depuração",
    description: "Reproduz o defeito, lê o log e a evidência, formula hipótese, testa uma por vez e registra o que descartou.",
    category: "Engenharia e plataforma",
    outcome: "Causa raiz demonstrada e correção mínima.",
  },
  {
    id: "tdd",
    name: "Testes primeiro",
    description: "Escreve o caso que falha, implementa o mínimo para passar e só então generaliza, mantendo o teste como especificação.",
    category: "Engenharia e plataforma",
    outcome: "Ciclo RED, GREEN, REFACTOR registrado e suíte legível.",
  },
  {
    id: "api-design",
    name: "Desenho de API",
    description: "Define recurso, contrato, erro, paginação, idempotência e versão antes de escrever o endpoint.",
    category: "Engenharia e plataforma",
    outcome: "Especificação OpenAPI e casos de erro acordados.",
  },
  {
    id: "database-schema",
    name: "Schema de banco",
    description: "Modela entidade, relação, índice e restrição com a consulta real em vista, e explica o custo de cada denormalização.",
    category: "Engenharia e plataforma",
    outcome: "DDL revisável e justificativa de índice e chave.",
  },
  {
    id: "sql-optimization",
    name: "Otimização de SQL",
    description: "Lê o plano, mede antes e depois, corta varredura desnecessária e confirma com dado real em vez de intuição.",
    category: "Engenharia e plataforma",
    outcome: "Consulta comparada por plano e tempo, com índice quando necessário.",
  },
  {
    id: "data-migration",
    name: "Migração de dados",
    description: "Planeja transição reversível, com compatibilidade durante a janela, verificação de contagem e plano de rollback.",
    category: "Engenharia e plataforma",
    outcome: "Migração em etapas, com prova de preservação e volta.",
  },
  {
    id: "git-workflow",
    name: "Fluxo Git",
    description: "Organiza branch, commit e revisão com histórico legível, mensagem pelo porquê e PR que diz risco, não inventário.",
    category: "Engenharia e plataforma",
    outcome: "Sequência de commits revisável e descrição de PR curta.",
  },
  {
    id: "ci-cd",
    name: "CI e entrega",
    description: "Monta pipeline que roda o que o projeto precisa, falha cedo, guarda artefato e não esconde erro em retry.",
    category: "Engenharia e plataforma",
    outcome: "Workflow com etapas, cache, segredo e critério de bloqueio.",
  },
  {
    id: "containers",
    name: "Containers",
    description: "Escreve imagem mínima e reprodutível, com usuário sem privilégio, camada justificada e compose para o ambiente local.",
    category: "Engenharia e plataforma",
    outcome: "Dockerfile e compose testados, com tamanho comparado.",
  },
  {
    id: "browser-automation",
    name: "Automação de navegador",
    description: "Dirige o navegador como pessoa: espera o elemento certo, verifica cada passo com captura e fecha o que abriu.",
    category: "Engenharia e plataforma",
    outcome: "Fluxo automatizado com evidência por passo.",
  },
  {
    id: "mobile-apps",
    name: "Aplicativos móveis",
    description: "Implementa tela e navegação em Expo, cuida de gesto, animação e estado offline, e prepara o build de loja.",
    category: "Engenharia e plataforma",
    outcome: "App executável e caminho de publicação documentado.",
  },
  {
    id: "agent-architecture",
    name: "Arquitetura de agentes",
    description: "Decide loop, ferramenta, memória, estado, handoff e ponto de aprovação antes de escolher framework ou modelo.",
    category: "Engenharia e plataforma",
    outcome: "Desenho do agente com limite, critério de parada e responsável.",
  },
  {
    id: "rag-design",
    name: "Desenho de RAG",
    description: "Projeta ingestão, corte, índice, recuperação e resposta com avaliação por pergunta real, não por impressão.",
    category: "Engenharia e plataforma",
    outcome: "Pipeline descrito e conjunto de avaliação inicial.",
  },
  {
    id: "eval-harness",
    name: "Avaliação de modelos",
    description: "Cria casos representativos, rubrica escrita e comparação entre versões, com custo e taxa de falha registrados.",
    category: "Engenharia e plataforma",
    outcome: "Harness executável e leitura honesta do resultado.",
  },
  {
    id: "data-pipeline",
    name: "Pipeline de dados",
    description: "Constrói extração, transformação e carga com contrato de schema, idempotência e alerta de dado ausente.",
    category: "Engenharia e plataforma",
    outcome: "Pipeline retomável e verificável por contagem.",
  },
  {
    id: "spreadsheet-ops",
    name: "Planilhas",
    description: "Estrutura dados em planilha, escreve fórmula que se lê, monta tabela e confere o valor calculado depois.",
    category: "Engenharia e plataforma",
    outcome: "Planilha organizada e conferida célula a célula.",
  },
  {
    id: "pdf-extraction",
    name: "Extração de PDF",
    description: "Tira texto e tabela de PDF com OCR só onde precisa, guarda a página de origem e sinaliza o que não foi lido.",
    category: "Engenharia e plataforma",
    outcome: "Texto estruturado com página de origem e falhas declaradas.",
  },
  {
    id: "file-organization",
    name: "Organização de arquivos",
    description: "Classifica, renomeia e agrupa arquivos por convenção explicável, sem apagar original antes de conferir.",
    category: "Engenharia e plataforma",
    outcome: "Árvore organizada e mapa do que mudou.",
  },
  {
    id: "security-review",
    name: "Revisão de segurança",
    description: "Procura segredo, injeção, autorização ausente, SSRF e dependência vulnerável no código que vai rodar.",
    category: "Segurança e confiabilidade",
    outcome: "Achados com severidade, caminho de exploração e correção.",
  },
  {
    id: "threat-modeling",
    name: "Modelagem de ameaça",
    description: "Desenha ativo, fronteira, ator e abuso possível antes de prometer que o sistema é seguro.",
    category: "Segurança e confiabilidade",
    outcome: "Modelo de ameaça e controles por prioridade.",
  },
  {
    id: "secrets-hygiene",
    name: "Higiene de segredos",
    description: "Varre histórico e configuração, revoga o que vazou, troca por referência de ambiente e impede repetição.",
    category: "Segurança e confiabilidade",
    outcome: "Segredo removido, rotacionado e bloqueado por verificação.",
  },
  {
    id: "performance-profiling",
    name: "Perfil de performance",
    description: "Mede antes de mexer, acha o gargalo dominante, corrige um por vez e compara o antes e o depois com o mesmo instrumento.",
    category: "Segurança e confiabilidade",
    outcome: "Número medido, mudança mínima e ganho comprovado.",
  },
  {
    id: "observability",
    name: "Observabilidade",
    description: "Define o que perguntar em produção e instrumenta log, métrica e trace para responder sem adivinhação.",
    category: "Segurança e confiabilidade",
    outcome: "Sinais mínimos úteis e painel que responde uma pergunta real.",
  },
  {
    id: "incident-response",
    name: "Resposta a incidente",
    description: "Assume o incidente, preserva evidência, mitiga primeiro, comunica o estado real e escreve a postmortem sem culpado.",
    category: "Segurança e confiabilidade",
    outcome: "Linha do tempo e ações permanentes com dono.",
  },
  {
    id: "meeting-decisions",
    name: "Reuniões em decisões",
    description: "Transforma transcrição longa em decisão, dono, prazo e pendência, separando o que foi dito do que foi acordado.",
    category: "Trabalho e decisão",
    outcome: "Ata curta com decisões e ação por pessoa.",
  },
  {
    id: "resume-ats",
    name: "Currículo para ATS",
    description: "Reescreve currículo para vaga real, com resultado mensurável, palavra da descrição e formato que o filtro consegue ler.",
    category: "Trabalho e decisão",
    outcome: "Currículo adaptado e lista do que foi cortado.",
  },
  {
    id: "okr-planning",
    name: "Planejamento de OKR",
    description: "Escreve objetivo que muda comportamento e resultado-chave que dá para medir, com a fonte do número atual.",
    category: "Trabalho e decisão",
    outcome: "Conjunto de OKR com baseline e medida.",
  },
  {
    id: "decision-memo",
    name: "Memorando de decisão",
    description: "Expõe contexto, opção, custo, risco e o que faria a decisão mudar, em uma página que sobrevive sem reunião.",
    category: "Trabalho e decisão",
    outcome: "Memorando de uma página com decisão e reversibilidade.",
  },
  {
    id: "project-brief",
    name: "Brief de projeto",
    description: "Fecha escopo, entrada, saída, prazo, critério de aceite e o que fica de fora antes de qualquer implementação.",
    category: "Trabalho e decisão",
    outcome: "Brief assinável, com exclusões explícitas.",
  },
] as const satisfies readonly Skill[];

export type SkillId = (typeof SKILL_CATALOG)[number]["id"];

export const SKILL_IDS: readonly SkillId[] = SKILL_CATALOG.map((skill) => skill.id);

export const SKILL_BY_ID: ReadonlyMap<string, Skill> = new Map(
  SKILL_CATALOG.map((skill) => [skill.id, skill]),
);

export function isSkillId(value: unknown): value is SkillId {
  return typeof value === "string" && SKILL_BY_ID.has(value);
}

const FEATURED_SKILL_IDS = [
  "anti-slop",
  "web-research",
  "design-direction",
  "code-review",
  "security-review",
  "decision-memo",
];

export const FEATURED_SKILLS: readonly Skill[] = FEATURED_SKILL_IDS.map((id) =>
  SKILL_BY_ID.get(id),
).filter((skill): skill is Skill => skill !== undefined);
