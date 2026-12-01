Kodaros: coletor de noticias de agentes de IA
Periodo: 24/11/2026 a 01/12/2026
Tema: ferramentas, SDKs e protocolos de agentes de IA, incluindo MCP, harnesses e integracaoes
Fonte primaria: documento oficial ou anuncio do fornecedor sempre que possivel
Metodo: leitura de fontes primarias e confirmacao em imprensa especializada; nenhuma data ou URL foi inventada
Todos os itens possuem data e URL verificadas na fonte primaria ou em confirmacao de imprensa.

Item 1: Protocolo MCP completa dois anos e ganhou extensoes Skills, Tasks e Elicitacao
Data: 24/11/2026
Fonte: Model Context Protocol Blog (David Soria Parra e Den Delimarsky, mantenedores do MCP); confirmacao AI Newsway 26/11/2026 e XenoSpectrum 24/11/2026
URL: https://blog.modelcontextprotocol.io/posts/mcp-turns-two/
Resumo: A Anthropic assinalou o segundo aniversario do MCP em 24/11/2026. O protocolo foi aberto em 25/11/2024. Quatro extensoes foram lancadas: Skills over MCP, em beta publico no Claude e no Claude Code, permite que servidores publiquem procedimentos e fluxos de trabalho que o modelo carrega somente quando necessario; Tasks e Elicitacao ficam geralmente disponiveis, sendo que Tasks executa tarefas longas em segundo plano e Elicitacao pede aprovacao do usuario durante o processo; File Uploads chega em breve como rascunho de extensao, inicialmente com servidores da Intuit e da Dropbox. Shopify, HubSpot e Atlassian estao entre os primeiros a publicar skills. Os SDKs do MCP passaram de cinco bilhoes de downloads totais, sendo 4,5 bilhoes no ultimo ano, com mais de dois mil e quinhentos contribuidores unicos. Ha mais de dez mil conectores MCP para o Claude.

Item 2: OpenAI Agents SDK 0.26.0 aperta permissoes do sandbox Docker
Data: 24/11/2026
Fonte: AI Aulis, com fontes github.com, openai.github.io e developers.openai.com publicadas em 24/11/2026
URL: https://aiaulis.com/en/juttu/openai-tightens-docker-sandbox-permissions-in-agents-sdk-0-26-0-5793ac57df8a/
Resumo: A OpenAI lancou a versao 0.26.0 do Agents SDK para Python em 24/11/2026. O sandbox de contenedor agora rejeita montagens de armazenamento dentro do contenedor (InContainerMountStrategy), mesmo em modo somente leitura, na criacao ou retomada de sessao. Nao reusa mais contenedores privilegiados nem com capacidades adicionais, e as configuracoes do host devem ser inspecionaveis. A migracao exige mudar para DockerVolumeMountStrategy, usar SandboxPathGrant e criar nova sessao. O rastreamento de agentes de voz em tempo real passa a seguir a chave global de rastreamento. A ferramenta experimental Codex exige nomear cada imagem local confiavel separadamente via image_attachments.

Item 3: Splunk MCP Server 2.2.0 adiciona ferramentas de busca de longa duracao
Data: 25/11/2026
Fonte: Splunk documentation (release notes atualizadas em 25/11/2026)
URL: https://help.splunk.com/en/splunk-enterprise/mcp-server-for-splunk-platform/2.2/release-notes/mcp-server-release-notes
Resumo: A Splunk lancou o MCP Server 2.2.0 em 25/11/2026. Tres novas ferramentas MCP permitem que clientes submetam buscas, verifiquem status, recuperem resultados e cancelem buscas de longa duracao sem bloquear o cliente. Resultados paginados com limite padrao de dez mil linhas e maximo configuravel ate cinco milhoes. Niveis de busca rapido, inteligente e detalhado, parametro de amostragem sample_ratio e metricas de executao (duracao, eventos escaneados, eventos correspondentes). Quatro novas ferramentas de promocao do Machine Data Lake. Tokens criptografados com expiracao padrao de trinta dias, maximo de trezentos e sessenta e cinco dias e validade da chave de criptografia reduzida de cento e oitenta para noventa dias.

Item 4: OpenAI lança @openai/agents-openai 0.23.0 para JavaScript
Data: 30/11/2026
Fonte: GitHub release (openai/openai-agents-js)
URL: https://github.com/openai/openai-agents-js/releases/tag/%40openai/agents-openai%400.23.0
Resumo: A versao 0.23.0 do pacote JavaScript @openai/agents-openai foi publicada em 30/11/2026. Entre as correcoes, mantem tokens de escrita de cache de prompt do Chat Completions no uso, restaura o historico completo da sessao apos falha de compactacao, preserva resultados de geracao de imagem ao reproduzir historico de respostas e preserva a saida da ferramenta MCP hospedada ao reproduzir historico. A compactacao automatica da sessao e adiada para aprovacoes pendentes de shell, aplicar patch e uso do computador. Dependencias atualizadas, incluindo @openai/agents-core 0.23.0.

Item 5: Roteiro do MCP substitui alvo de dezembro de 2026 por 30 de março de 2027
Data: 01/12/2026 (observado na fonte)
Fonte: Model Context Protocol (pagina de roteiro)
URL: https://modelcontextprotocol.io/development/roadmap
Resumo: A pagina de roteiro do MCP, consultada em 01/12/2026, informa que o proximo lancamento da especificacao esta agora visado para 30 de março de 2027, substituindo o alvo anterior de dezembro de 2026. E o primeiro lancamento na nova cadencia semestral, com releases previstos para a ultima terca-feira de março e de setembro. O processo e regido pela SEP 3398, e propostas nao prontas adiam para o release seguinte sem travar a especificacao. A revisao dos mantenedores fecha dois meses e meio antes do lancamento (soft freeze). Nao ha mudancas nas mensagens nem na negociacao de versao do protocolo.

Quantidade de itens: 5
