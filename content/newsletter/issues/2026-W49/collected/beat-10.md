# Beat 10: dados, privacidade, vetores, bancas de conhecimento e RAG em agentes de IA

Período coberto: 24/11/2026 a 01/12/2026.
Itens coletados: 10.
Critério: fontes primárias quando disponíveis, data de publicação dentro da janela, URL aberta e verificada. Fontes secundárias ficam marcadas como tal.

## 1. Character.AI: procuradores estaduais contestam venda de chats privados

Data: 25/11/2026.
Fonte: TechCrunch (Sarah Perez).
URL: https://techcrunch.com/2026/11/25/state-ags-fight-character-ais-plan-to-auction-off-users-private-chats/

Resumo: quarenta e dois procuradores estaduais dos Estados Unidos interviram no processo de falência (Capítulo 11) da Character.AI para bloquear a venda do acervo de conversas privadas. O conjunto inclui mais de 21 milhões de contas, das quais 2,1 milhões pertencem a menores, além de endereços IP. O leilão estava marcado para 01/12/2026, com lance base de uma empresa criada em 13/11/2026. Os procuradores apontam que o comprador não ficaria preso à política de privacidade atual nem teria dever de divulgação.
Implicação prática: ativos de dados de agentes conversacionais podem ser tratados como massa falida e transferidos sem as proteções originais. Times que embutem dados sensíveis em bases de conversa precisam mapear cadeia de custódia e cláusulas de sucessão contratual.

## 2. FCA publica expectativas para IA agêntica em serviços financeiros

Data: 24/11/2026 (atualização da página; página base de 23/11/2026).
Fonte: Financial Conduct Authority (FCA), fonte primária.
URL: https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai

Resumo: a FCA detalhou expectativas para firmas reguladas, provedores de tecnologia e plataformas que desenvolvem e implantam produtos de IA agêntica no setor financeiro do Reino Unido. O texto trata de agentes que passam de recomendação para execução de transações, movimentação de dinheiro e contratação de crédito, e alerta que a fronteira entre atividade regulada e não regulada pode ficar borrada, com impacto sobre a proteção de dados do consumidor. A FCA pede engajamento antecipado e uso de serviços de teste.
Implicação prática: agentes que leem dados de clientes e executam ações precisam de trilha de decisão, consentimento rastreável e classificação regulatória antes do lançamento. arquiteturas de RAG que injetam dados de terceiros devem registrar fonte e base legal.

## 3. Google Workspace torna servidores MCP e CLI gerais com controles administrativos

Data: 24/11/2026.
Fonte: Google Workspace Updates Blog, fonte primária.
URL: https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html

Resumo: o Google anunciou disponibilidade geral dos servidores Workspace Model Context Protocol (MCP) e da CLI oficial, além de camadas de uso padronizadas e um adendo de ferramentas de IA. Os servidores permitem que agentes de nuvem e web chamem ferramentas prontas em Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat e Tasks, sem integração sob medida. O pacote inclui políticas administrativas e controles corporativos sobre como agentes acessam e processam dados da organização.
Implicação prática: o acesso de agentes a dados corporativos passa a ser governado por identidade, política e consentimento no caminho da requisição. equipes de plataforma devem tratar MCP como superfície de controle, não como atalho de integração.

## 4. Microsoft Foundry detalha novidades do Ignite 2026 para agentes

Data: 24/11/2026.
Fonte: Microsoft Foundry Blog, fonte primária.
URL: https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/

Resumo: a Microsoft descreveu as atualizações do Foundry no Ignite 2026, com foco em agentes, contexto corporativo, avaliação e governança. Entre os itens gerais estão avaliação multi-turno, Insights, registro de agentes externos, controles de saída para agentes hospedados e a ferramenta A2A. O post conecta traços de execução a correções testáveis e a otimização de custo mantendo qualidade.
Implicação prática: a operação de agentes em produção exige avaliação contínua, controle de egresso e identidade federada. bases de conhecimento usadas por agentes devem ser versionadas e observáveis para reproduzir falhas.

## 5. Cloudflare lança Search for Agents com indexação automática e API descoberta

Data: 25/11/2026.
Fonte: Cloudflare Blog e Cloudflare Docs (changelog), fontes primárias.
URL: https://blog.cloudflare.com/search-for-agents

Resumo: o Cloudflare criou o Search for Agents, que transforma a busca do site em configuração de rede. Um botão no painel cria uma instância de AI Search, indexa o conteúdo e expõe um endpoint de busca no próprio domínio, com metadados de descoberta em HTML e Markdown. O endpoint aceita GET e HTTP QUERY e devolve conteúdo em Markdown, sem resposta gerada por IA, deixando a síntese para o modelo do agente. O recurso não ignora gerenciamento de bots nem firewall.
Implicação prática: sites podem oferecer retrieval próprio para agentes sem construir infraestrutura de busca. equipes de conteúdo precisam tratar indexação e metadados como contrato público e monitorar limites de uso.

## 6. InfoQ resume Ignite 2026: Copilot como sistema operacional de trabalho e governança de agentes

Data: 26/11/2026.
Fonte: InfoQ (Steef-Jan Wiggers), fonte secundária.
URL: https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/

Resumo: a matéria resume o Ignite 2026, em que a Microsoft posicionou o Copilot como sistema operacional de trabalho e estendeu identidade, governança e controle de custo de agentes por Azure, Foundry, Entra e Defender. O texto cobre identidade dedicada de agentes, aprovação humana para operações sensíveis e restrições de acesso a dados corporativos. A leitura complementa o anúncio primário do Foundry com a camada de identidade e segurança.
Implicação prática: governança de agentes se desloca para identidade, política e auditoria. arquiteturas que delegam acesso a dados precisam de separação entre identidade do usuário e identidade do agente.

## 7. Business Insider revela plano interno do Google para "personal knowledge agent"

Data: 30/11/2026.
Fonte: Business Insider (Hugh Langley), fonte secundária com documento interno.
URL: https://www.businessinsider.com/google-search-ai-personal-knowledge-agent-vision-2026-11

Resumo: um documento interno compartilhado pela líder de Search, Liz Reid, mapeia a evolução do buscador para um agente de conhecimento pessoal em 2027 e além. A visão descreve uma plataforma única que combina busca, chatbot e agente, com conhecimento profundo sobre interesses, contexto, criadores e assinaturas do usuário, capaz de agir em nome dele. O texto indica que o agente precisaria de acesso profundo a apps, dados e preferências.
Implicação prática: a convergência entre busca e agente amplia a superfície de dados pessoais em risco. políticas de consentimento e minimização de dados passam a ser requisito de produto, não detalhe jurídico.

## 8. Apple fecha parcerias com editoras para alimentar respostas da Siri AI

Data: 30/11/2026.
Fonte: Apple Newsroom, fonte primária.
URL: https://www.apple.com/newsroom/2026/11/apple-partnerships-expand-access-to-news-content-in-siri-ai-responses/

Resumo: a Apple anunciou parcerias comerciais com editoras para levar conteúdo jornalístico às respostas da Siri AI. A integração combina reportagem passada e em tempo real de veículos como Associated Press, Atlantic, BBC, CNN, Condé Nast, Guardian, Washington Post e outros, dentro de respostas de conhecimento geral. O programa começa com um conjunto de publicações e deve crescer.
Implicação prática: assistentes que respondem com notícias dependem de licenciamento e de uma base de conhecimento atualizada. arquiteturas de RAG precisam de controle de versão de fonte, data de publicação e respeito a restrições de uso.

## 9. AWS re:Invent 2026 abre com agentes agênticos e raciocínio automatizado

Data: 30/11/2026.
Fonte: Amazon News, fonte primária.
URL: https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates

Resumo: o resumo do primeiro dia do re:Invent 2026 lista AWS Amplify, Kiro Crew compartilhado, Project C2 e novos recursos agênticos do Amazon Connect. O Project C2 combina IA agêntica com raciocínio automatizado para achar bugs raros e teria encontrado mais de 800 falhas em 22 projetos de software aberto. O Amazon Connect ganhou capacidades de prever necessidades do cliente e acompanhar a resolução entre times.
Implicação prática: a oferta de nuvem empurra agentes para dentro do ciclo de desenvolvimento e de atendimento. bases de conhecimento e dados de telemetria precisam de isolamento por locatário e trilha de auditoria desde o desenho.

## 10. InfoQ cobre pg_pinecone, extensão open source de busca vetorial para Postgres

Data: 29/11/2026 (cobertura InfoQ; a extensão em si foi anunciada em 27/10/2026).
Fonte: InfoQ (Renato Losio), fonte secundária; anúncio primário em pinecone.io/blog/introducing-pg-pinecone.
URL: https://www.infoq.com/news/2026/11/pinecone-postgresql-vector/

Resumo: a InfoQ descreve o pg_pinecone, extensão Apache 2.0 para Postgres que adiciona busca vetorial sobre colunas pgvector sem exigir conta Pinecone. O motor nativo usa índice IVF e aplica filtros durante a busca, o que preserva o conjunto de resultados em consultas estreitas por usuário ou locatário. A proposta é reduzir custo de memória e tempo de construção frente a índices de grafo como HNSW.
Implicação prática: busca vetorial com filtro por locatário fica mais previsível dentro do Postgres. equipes que já operam pgvector podem avaliar a extensão sem mover dados para fora do banco.

## Notas de verificação

Todas as URLs acima foram abertas e retornaram conteúdo legível na coleta. As fontes primárias foram preferidas; itens 6, 7 e 10 usam fonte secundária por não haver primária equivalente dentro da janela. O item 10 tem evento original anterior à janela e entra pela data de publicação da cobertura. Nenhum título, data ou afirmação foi inferido sem base na página aberta.
