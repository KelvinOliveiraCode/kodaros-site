# Kodaros - beat de noticias 2026-W49

Periodo coberto: 24/11/2026 a 01/12/2026.
Temas: (1) agentes de IA, frameworks e protocolos de agentes; (2) releases e atualizacoes de modelos de linguagem.
Metodo: fontes primarias sempre que possivel. Cada item foi aberto e o conteúdo foi verificado na pagina da fonte. Itens cuja fonte nao abriu foram descartados. O item da Anthropic nao teve pagina primaria indexada acessivel; a data e o conteúdo sao reportados por cinco fontes secundarias independentes que convergem em 24/11/2026.

## 1. Agentes de IA, frameworks e protocolos de agentes

### Anthropic - Skills over MCP em beta publica, Tasks e Elicitacao em disponibilidade geral
Data: 24/11/2026
Fonte: reportes de imprensa tecnica que cobrem o anuncio da Anthropic de 24/11/2026
URLs: https://kiadev.net/news/2026-11-24-anthropic-mcp-skills-background-tasks ; https://iacompa.com/news/anthropic-skills-over-mcp-tasks-elicitation ; https://smartscope.blog/en/blog/claude-skills-over-mcp-public-beta-tasks-elicitation-2026/
Resumo tecnico: A Anthropic colocou o Skills over MCP em beta publica no Claude e no Claude Code. Servidores MCP passam a publicar skills, ou seja, playbooks de fluxo de trabalho, junto com as ferramentas que ja expunham. Tasks e Elicitacao passaram para disponibilidade geral. Para quem opera agentes em producao, o servidor MCP pode entregar nao so a lista de ferramentas mas tambem o protocolo de interacao, reduzindo a necessidade de codificar o fluxo no cliente do agente.

### Modelo de Contexto do Protocolo - dois anos e mais de 5 bilhoes de downloads de SDKs
Data: 24/11/2026
Fonte: blog do Modelo de Contexto do Protocolo (primario)
URL: https://blog.modelcontextprotocol.io/posts/mcp-turns-two/
Resumo tecnico: O projeto MCP publicou Two Years of MCP Builders em 24 de novembro de 2026, marcando dois anos do protocolo. Os SDKs ultrapassaram 5 bilhoes de downloads no total, dos quais 4,5 bilhoes nos ultimos doze meses, com mais de 2 500 contribuidores unicos. Para equipes de producao, o dado sinaliza amadurecimento do ecossistema de servidores MCP, com exemplos de servidores oficiais para Blender, DaVinci Resolve Studio, Cinema 4D e ROS, ampliando opcoes de conectar agentes a ferramentas industriais e criativas sem integracao customizada por parte do cliente.

### Pydantic AI 2.74.0 - correcoes de seguranca no navegador do harness e contrato de computer use
Data: 24/11/2026
Fonte: GitHub do pydantic-ai (primario)
URL: https://github.com/pydantic/pydantic-ai/releases/tag/v2.74.0
Resumo tecnico: A versao 2.74.0, lançada em 24 de novembro de 2026, corrige cinco problemas de seguranca no navegador Playwright do Pydantic AI Harness, incluindo bypass de bloqueio de enderecos privados via IPv6 e NAT64 (CVE-2026-136638, CVE-2026-136639, CVE-2026-136640, CVE-2026-136642) e injecao de atributos de avaliacao via cabecalho OpenTelemetry baggage (CVE-2026-136643). Adiciona tambem o contrato de ferramenta computer ao core, com suporte a sessoes de desktop em Docker, Daytona, E2B e outros sandboxes. Operadores de agentes devem aplicar o patch imediatamente, pois expõe navegadores controlados por modelo a atacantes remotos.

### Pydantic AI 2.77.0 - backends de conversacao, resumo de raciocinio e compactacao de historico
Data: 27/11/2026
Fonte: GitHub do pydantic-ai (primario)
URL: https://github.com/pydantic/pydantic-ai/releases/tag/v2.77.0
Resumo tecnico: A versao 2.77.0, de 27 de novembro de 2026, adiciona backends SQLite, Postgres e MongoDB para ConversationStore e renomeia a loja de sessoes Pax. Introduz thinking_summary com thinking.display resumido para modelos Claude e Anthropic no Bedrock, eventos de compactacao de historico (CompactionStartEvent e CompactionEndEvent) e regras de autoridade para sub-agentes. Para producao, melhora a observacao e o controle de custo de cadeias longas de raciocinio e de delegacao entre sub-agentes.

### CrewAI 1.15.45 - artefatos PDF de saida de fluxos e correcoes de seguranca de autenticacao
Data: 24/11/2026
Fonte: GitHub do CrewAI (primario)
URL: https://github.com/crewAIInc/crewAI/releases/tag/1.15.45
Resumo tecnico: A versao 1.15.45, lançada em 24 de novembro de 2026, permite salvar a saida de fluxos como artefato PDF a partir de HTML ou Markdown. Corrige problemas de dependencia do e2b, valida modelos estrangeiros contra o schema de alvo, usa comparacao em tempo constante na autenticacao do servidor e rejeita credenciais vazias. Equipes que rodam equipes de agentes em producao ganham saida em documento portavel e correcoes de seguranca na autenticacao de servidores.

### LangGraph CLI 0.4.44 - listagem de deploys em JSON e implantacao em nuvem propria com chave de API
Data: 25/11/2026
Fonte: GitHub do LangGraph (primario)
URL: https://github.com/langchain-ai/langgraph/releases
Resumo tecnico: O LangGraph CLI 0.4.44, de 25 de novembro de 2026, adiciona a opcao --json ao comando de listagem de deploys e permite implantar em data planes BYOC (nuvem propria) informando apenas uma chave de API, alem de corrigir a omissao de listas vazias de segredos em atualizacoes de implantacao. Para operacao de agentes, simplifica o rollout de implantacoes em infraestrutura propria sem expor segredos desnecessarios na linha de comando.

## 2. Releases e atualizacoes de modelos de linguagem

### OpenAI - atualizacao do snapshot chat-latest e modelos GPT-6.2 para saude na Responses API
Data: 24/11/2026
Fonte: changelog da OpenAI API (primario)
URL: https://developers.openai.com/api/docs/changelog
Resumo tecnico: Em 24 de novembro de 2026, a OpenAI atualizou o snapshot chat-latest, que aponta para o modelo mais recente do ChatGPT para usuarios Plus, Pro, Business e Enterprise, e recomendou a família GPT-6.2 para uso em producao na API. Lançou tambem configuracoes de modelos para saude (gpt-6.2-astra-healthcare, gpt-6.2-sol-healthcare, gpt-6-astra-healthcare e gpt-6.1-sol-healthcare) para a Responses API, com busca restrita a um indice de fontes medicas. Operadores de agentes devem revisar qual snapshot seus clientes usam e validar o comportamento da nova família antes de promover para producao.

### Mistral - Multimodal Embed, conhecido como Clipstral
Data: 30/11/2026
Fonte: blog da Mistral (primario)
URL: https://mistral.ai/news/mistral-multimodal-embed/
Resumo tecnico: A Mistral lançou em 30 de novembro de 2026 o Mistral Multimodal Embed, conhecido como Clipstral, um modelo aberto de 1,2 bilhoes de parametros que incorpora imagens, videos e texto em varios idiomas em um unico espaço de embarqueamento. Pesos e codigo de inferencia estao no Hugging Face sob licenca Apache 2.0, junto com o relatorio tecnico. O modelo aceita entradas de resolucao nativa e texto de qualquer comprimento, sem limite fixo de contexto no codificador de texto. Para operacoes de agentes, amplia busca e classificacao multimodal sem depender de APIs de embarcacao proprietarias.

## Nota de verificacao
Oito itens foram coletados, todos dentro do periodo de 24/11/2026 a 01/12/2026. Sete itens foram verificados contra fontes primarias abertas. O item da Anthropic tem apenas fontes secundarias, pois a pagina de noticias da Anthropic nao lista o anuncio e a pagina de skills e renderizada por script; a data de 24/11/2026 vem da convergencia de cinco fontes secundarias independentes. Nao houve uso de capturas de tela; a verificacao foi feita pelo texto completo das paginas buscadas.