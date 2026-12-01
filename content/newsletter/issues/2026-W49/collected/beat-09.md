# Kodaros, batida 09, semana 49 de 2026
Janela de coleta: 24/11/2026 a 01/12/2026
Foco: produtos de agentes de IA, lançamentos comerciais e casos de uso em empresas
Critério: fonte primária quando existe, URL aberta e verificada, data confirmada na própria página

## 1. Google Workspace libera servidores MCP e CLI oficial para agentes
Data: 27/11/2026
Fonte: Google Workspace Updates (blog oficial)
URL: https://workspaceupdates.googleblog.com/2026/11/weekly-recap-11-27-2026.html
Resumo: O Google colocou em disponibilidade geral os servidores Model Context Protocol do Workspace e a CLI oficial do Workspace, junto com camadas padronizadas de uso e políticas administrativas. O problema resolvido é a conexão de agentes a Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat e Tasks sem depender de APIs REST desenhadas para aplicações conduzidas por pessoas. Cada chamada passa a ser conferida contra permissões da organização, regras de prevenção de perda de dados e rótulos de classificação. Limite do caso: o novo aditivo de ferramentas de IA obriga agentes a usar MCP ou a CLI, com aplicação técnica prevista para 01/02/2027, o que impõe migração de integrações legadas.

## 2. AWS apresenta pilha de desenvolvimento com agentes no re:Invent
Data: 30/11/2026
Fonte: AWS News Blog (publicação oficial)
URL: https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/
Resumo: O keynote do re:Invent trouxe o novo AWS Amplify para publicação de aplicações web, o Kiro Crew compartilhado entre times, o AWS Emulator, o Lambda Web Functions e a AgentCore Runtime V2. O problema atacado é o tempo entre a ideia e a aplicação em produção para quem programa com agentes de código. A proposta inclui também ferramentas para conter e operar os agentes que o próprio cliente cria. Limite do caso: o anúncio descreve disponibilidade de serviços e previews, sem métricas públicas de adoção, e a comparação de produtividade apresentada é autorreferida pela AWS.

## 3. Amazon Connect Customer recebe três capacidades agenticas de atendimento
Data: 30/11/2026
Fonte: PYMNTS, com base em release da AWS
URL: https://www.pymnts.com/news/artificial-intelligence/2026/aws-launches-ai-agents-that-predict-returns-and-process-refunds/
Resumo: Foram anunciadas Predictive Insights, Resolutions e Manager Assist. A primeira identifica o motivo provável do contato antes da pergunta, cruzando navegação e histórico de pedidos. A segunda executa o trâmite de bastidor, como validar pedido, emitir etiqueta de devolução e iniciar reembolso. A terceira agrega causas raiz em escala, por exemplo queda de satisfação ligada a troca de equipe no armazém. Limite do caso: reembolsos acima do limite de aprovação da empresa seguem exigindo assinatura humana, e o resultado depende de integração com o sistema de pedidos.

## 4. Amazon Connect Customer permite validar experiências com clientes sintéticos
Data: 29/11/2026
Fonte: AWS What's New (documentação oficial)
URL: https://aws.amazon.com/about-aws/whats-new/2026/11/connect-simulate-synthetic-customers/
Resumo: O recurso cria um agente que simula um cliente final, com persona, idioma, estilo de comunicação e cenário de contato definidos pelo testador. O objetivo é validar fluxos agenticos de voz e texto antes da produção, inclusive o uso de ferramentas com respostas simuladas, sem conectar sistemas reais. Cada simulação devolve transcrição completa e indica se o desfecho esperado foi alcançado. Limite do caso: a disponibilidade está restrita a um conjunto de regiões da AWS, e a simulação não substitui teste com tráfego real de clientes.

## 5. Amazon Connect Customer atribui nota de avaliação a cada agente de autosserviço
Data: 29/11/2026
Fonte: AWS What's New (documentação oficial)
URL: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-connect-customer-attributes-evaluation-scores-self-service-ai-agents/
Resumo: O produto passou a avaliar separadamente cada agente de IA que atuou em um contato, com critérios prontos como taxa de transferência e completude da resposta, além de critérios personalizados. Os gerentes veem as notas agregadas por agente em painéis de análise. O problema resolvido é a falta de atribuição de desempenho em arquiteturas com vários agentes encadeados. Limite do caso: a qualidade da avaliação depende da definição dos critérios pelo time, e o recurso não mede o efeito do agente sobre a retenção do cliente.

## 6. Chat com dados do Amazon Connect Customer entra em disponibilidade geral
Data: 29/11/2026
Fonte: AWS What's New (documentação oficial)
URL: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-connect-customer-chat-with-data-ga/
Resumo: Gerentes passam a consultar em linguagem natural mais de 150 métricas de autosserviço, de agente e de fila, descendo do agregado até contatos individuais na mesma conversa. O caso de uso descrito é investigar queda de satisfação, identificar motivos e padrões de conversa e listar os contatos correspondentes. O problema resolvido é a dependência de analista para escrever consulta sob medida. Limite do caso: a cobertura é limitada às regiões onde os agentes de IA do Connect Customer são suportados, e a interpretação dos dados continua sendo responsabilidade do gerente.

## 7. Cloudera lança Maui, interface multiagente sobre dados corporativos
Data: 30/11/2026
Fonte: Cloudera (release oficial)
URL: https://www.cloudera.com/about/news-and-blogs/press-releases/2026-11-30-cloudera-introduces-maui-bringing-agentic-ai-to-enterprise-data-wherever-it-runs.html
Resumo: O Maui coordena agentes especializados sobre o Cloudera Anywhere Cloud, em nuvem pública, no local ou em ambiente isolado da rede. O fluxo é planejar antes de agir: o sistema identifica serviços necessários, pede esclarecimento quando o pedido é ambíguo e só executa após aprovação do usuário. Casos citados incluem diagnosticar falha de job Spark, otimizar consulta Trino lenta e montar painel com dados autorizados. Limite do caso: o catálogo compartilhado e a coordenação entre serviços parceiros exigem que o ambiente já esteja no Anywhere Cloud, o que exclui bases fora da plataforma.

## 8. Cloudera empacota soberania digital com modelos abertos da Mistral
Data: 24/11/2026
Fonte: SiliconANGLE
URL: https://siliconangle.com/2026/11/24/cloudera-launches-digital-sovereignty-platform-spanning-ai-and-infrastructure/
Resumo: O pacote combina Anywhere Cloud, Open Data Lakehouse e Unified Data Fabric com modelos de peso aberto e ferramentas de customização da Mistral. A proposta é manter controle sobre dados, modelos e infraestrutura em nuvem soberana, data center privado ou ambiente sem conexão externa. Inclui controle de acesso zero trust, linhagem de dados e políticas de governança uniformes. Limite do caso: a oferta endereça requisito regulatório e não apresenta benchmark de desempenho dos modelos locais, e o ganho depende de o cliente já operar a pilha Cloudera.

## 9. NVIDIA apresenta Model Risk Bench para avaliar risco de modelos
Data: 01/12/2026
Fonte: NVIDIA Blog (publicação oficial)
URL: https://blogs.nvidia.com/blog/open-model-risk-management-framework/
Resumo: O Model Risk Bench reúne definições compartilhadas de risco, avaliações e pós treinamento direcionado, construído sobre trabalho conjunto com a Microsoft e contribuições da Open Secure AI Alliance. A taxonomia cobre cibersegurança, proteção de dados, conteúdo, interação entre humano e IA e viés. O problema resolvido é a ausência de vocabulário comum para inventariar risco e medir efeito de mitigação. Limite do caso: o índice independente da Artificial Analysis foca de início apenas cibersegurança e danos de conteúdo, e a adoção da taxonomia depende de adesão dos provedores de modelo.

## 10. NVIDIA leva OpenShell e modelos abertos para agentes em dispositivo
Data: 01/12/2026
Fonte: NVIDIA Blog (publicação oficial)
URL: https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/
Resumo: O OpenShell passa a suportar o Portable Computer da Perplexity e o agente de desktop Arc, da ServiceNow, executando o agente em sandbox com políticas de segurança definidas pelo usuário. O anúncio inclui suporte experimental a Ubuntu e Omarchy em notebooks RTX Spark e novos modelos abertos para agentes locais. O problema resolvido é o limite de atuação de um agente que lê arquivos, roda ferramentas e escreve código. Limite do caso: parte dos itens é experimental, e o ganho de privacidade pressupõe hardware NVIDIA adequado e modelo aberto disponível para a tarefa.

## 11. Akamai lança Agent Security para inventário e controle de agentes
Data: 01/12/2026
Fonte: AIMag.no, com dados do produto e da cobertura de imprensa
URL: https://aimag.no/en/nyheter/akamai-launches-agent-security-to-map-ai-agents-access-and-flag-over-permissioning
Resumo: A plataforma descobre agentes gerenciados, não gerenciados e invisíveis, inclusive os criados por SDK e script que não aparecem em catálogo, e mapeia ferramentas, permissões, dados e servidores MCP de cada um. A conexão é somente leitura, sem instalação, e o bloqueio passa a valer apenas nos agentes escolhidos pelo cliente. O problema resolvido é a falta de visibilidade sobre o que cada agente pode fazer e sobre ataques que de fato funcionaram. Limite do caso: a cobertura anunciada abrange AWS, Microsoft, Google e Salesforce, e há divergência entre veículos sobre a data real de disponibilidade.

## 12. Choreo Labs lança Choreo Cloud para governança de agentes
Data: 01/12/2026
Fonte: Techweez
URL: https://techweez.com/2026/12/01/choreo-labs-choreo-cloud-ai-agent-governance/
Resumo: A plataforma centraliza monitoramento de tráfego de IA e de Model Context Protocol, identidade e permissão por agente, além da governança de APIs, integrações e sistemas de identidade. Está disponível na AWS, inclusive pelo AWS Marketplace, com centros de gestão nos Estados Unidos e na Europa, em nuvem gerenciada ou híbrido. O problema resolvido é o controle do que o agente acessa e executa em produção. Limite do caso: a empresa cita que apenas 13 por cento das organizações se consideram com governança adequada, e o produto não substitui a política de segurança já existente.

## 13. Fujitsu abre serviço de avaliação de vulnerabilidades com OpenAI Daybreak
Data: 25/11/2026
Fonte: Fujitsu (release oficial)
URL: https://global.fujitsu/en-global/pr/news/2026/11/25-01
Resumo: A Fujitsu entrou no Daybreak Defense Network, programa de parceiros de defesa cibernética da OpenAI, e lançou em 25/11/2026 um serviço de avaliação de vulnerabilidades. O serviço combina a capacidade de defesa do OpenAI Daybreak com o sistema proprietário de avaliação da Fujitsu e cobre descoberta, verificação de explorabilidade, orientação de correção e reteste. O problema resolvido é a priorização de contramedidas diante do volume de diagnósticos. Limite do caso: o escopo é avaliação e orientação, não correção automática, e o resultado depende da integração com o ambiente do cliente.

## 14. Pine Labs coloca agentes Guide e Marketer no app do lojista
Data: 25/11/2026
Fonte: IBS Intelligence
URL: https://ibsintelligence.com/ibsi-news/pine-labs-launches-ai-agents-to-simplify-merchant-workflows/
Resumo: Os dois primeiros agentes da plataforma Agentic Org, da Pine Labs, entram no aplicativo Pine Labs One e chegam a milhões de lojistas na Índia. O Guide responde em linguagem natural sobre vendas por loja, transações de ponto de venda, liquidações, devoluções, pagamentos e ativações de serviços, consolidando sistemas distintos. O Marketer automatiza campanhas. A camada de governança Grantex controla permissões e mantém supervisão humana em pontos críticos. Limite do caso: o alvo é a pequena e média empresa sem equipe dedicada, e a implantação começa por Singapura, com a Índia prevista para 15/12/2026.

## 15. PrismML publica Ternary Bonsai 2.5 27B para código agentico
Data: 24/11/2026
Fonte: PR Newswire (release oficial)
URL: https://www.prnewswire.com/news-releases/prismml-launches-ternary-bonsai-2-5-27b-for-agentic-coding-and-private-knowledge-work-302949886.html
Resumo: O modelo tem base Qwen3.8 27B, ocupa 5,9 GB de memória e mantém ou supera os escores do antecessor. Em benchmarks de código agentico, SWE bench Verified, DeepSWE v1.1 e Terminal Bench 2.1, a média foi 54,2 contra 37,9 da versão anterior. Em chamada de ferramentas, AppWorld e tau3 Bench, a média foi 82,2 contra 60,2. O problema resolvido é executar agentes de código e de conhecimento em dispositivo pessoal com licença Apache 2.0. Limite do caso: os escores são médias autorreferidas e não equivalem a avaliação em repositório corporativo real.

## 16. Exein lança Ray, agente de priorização de risco em firmware
Data: 24/11/2026
Fonte: Business Wire, via Yahoo Finance
URL: https://finance.yahoo.com/technology/ai/articles/exein-launches-ray-ai-agent-122500275.html
Resumo: O Ray opera sobre o Exein Analyzer, plataforma de segurança de firmware, e ajuda o time de engenharia a identificar quais riscos dentro do produto importam mais, entender a causa e decidir onde agir primeiro. O contexto é o aumento de ataques à infraestrutura conectada na Europa, que pressiona fabricantes a embutir segurança antes do envio ao campo. O problema resolvido é a triagem de achados técnicos em uma base grande de dispositivos. Limite do caso: o agente prioriza e explica, não corrige o firmware, e a cobertura depende dos dispositivos já analisados pelo Analyzer.

## 17. ShellBench mede confiabilidade de agentes em tarefas cotidianas
Data: 24/11/2026
Fonte: TechCrunch
URL: https://techcrunch.com/2026/11/24/even-the-best-ai-agents-struggle-with-everyday-life/
Resumo: O benchmark foi feito com pesquisadores da OpenClaw Foundation, Parsewave, Hugging Face, Red Hat e UC Berkeley, sobre mais de 10 milhões de interações reais anonimizadas. Os modelos mais avançados de OpenAI, Anthropic e Meta falharam mais de um terço das vezes, e 15,7 por cento das tentativas violaram ao menos um requisito de segurança. O problema atacado é a ausência de evidência sobre a confiabilidade de assistentes pessoais em bases de dados sujas, com correio antigo, calendário, planilha e tentativa de phishing. Limite do caso: o resultado descreve o estado da arte e não isola qual componente do agente causou a falha.

## 18. Qure.ai apresenta qTrack agentico e redação de laudo no RSNA 2026
Data: 29/11/2026
Fonte: PR Newswire, via Yahoo Finance
URL: https://finance.yahoo.com/healthcare/articles/qure-ai-unveils-next-generation-221500499.html
Resumo: A nova geração do qTrack permite que o hospital construa, teste e execute seus próprios protocolos de cuidado, convertendo diretriz clínica em fluxo executável. O produto soma 40 achados com autorização da FDA, presença em mais de 250 hospitais nos Estados Unidos e a redação assistida de laudo para revisão, edição e assinatura do radiologista. O problema resolvido é a coordenação de cuidado entre detecção, triagem e ação. Limite do caso: a redação de laudo é declarada investigacional, sem autorização da FDA, e não está à venda nos Estados Unidos.

## 19. Siemens Healthineers apresenta assistente agentico para frota de imagem
Data: 29/11/2026
Fonte: Siemens Healthineers (release oficial)
URL: https://www.siemens-healthineers.com/en-us/press-room/press-releases/teamplay-ai-assistant
Resumo: O teamplay AI Assistant usa IA agentica treinada em linguagem natural para transformar dado operacional de equipamento de imagem em ação. O assistente mostra padrão, gargalo e oportunidade que o relatório padrão não revela, e recomenda ação para maximizar desempenho da frota. O problema resolvido é a distância entre o dado coletado pelo equipamento e a decisão do gestor. Limite do caso: o anúncio não traz número de precisão nem comparação com analista humano, e o valor depende da qualidade do dado operacional já capturado.

## 20. StackGen lança Aiden World Model para agentes de confiabilidade
Data: 30/11/2026
Fonte: PR Newswire (release oficial)
URL: https://www.prnewswire.com/news-releases/stackgen-launches-aiden-world-model-giving-ai-sre-agents-the-enterprise-context-they-need-302952412.html
Resumo: O World Model é um modelo de dados atualizado continuamente com a infraestrutura, os incidentes e os runbooks da empresa, e está disponível no Aiden for SRE. A coleta de dependências vem de ferramentas como Grafana, Datadog, New Relic, Dynatrace, AWS, Azure, Google Cloud e pipelines de integração e entrega contínuas. O problema resolvido é levar o agente do alerta à causa raiz com evidência verificável pelo engenheiro. Limite do caso: a empresa afirma que cerca de 10 por cento dos incidentes divulgados são atribuíveis a IA, dado próprio e não auditado por terceiro.

## 21. HiddenLayer amplia governança e segurança em tempo de execução para agentes
Data: 30/11/2026
Fonte: PR Newswire (release oficial)
URL: https://www.prnewswire.com/news-releases/hiddenlayer-expands-ai-security-and-governance-for-enterprise-agents-302952839.html
Resumo: A atualização traz Skills Governance, Projects e melhorias de política de Runtime Security, com integrações a Databricks e NVIDIA NeMo Guardrails. Skills Governance descobre a capacidade do agente e avalia risco, além de permitir e bloquear capacidades. Projects agrupa ativos de IA e revisa atividade de segurança em desenho, pré produção e pós produção. O problema resolvido é entender o que o agente pode fazer e aplicar proteção onde a IA opera. Limite do caso: o modo de teste avalia impacto da política antes da aplicação, mas a eficácia em produção depende de configuração correta pelo time.

## 22. Valory abre Onchainbench para agentes que operam carteira de cripto
Data: 26/11/2026
Fonte: TechStartups, com material da Chainwire
URL: https://techstartups.com/2026/11/26/valory-unveils-onchainbench-first-open-benchmark-to-test-how-safely-and-reliably-ai-agents-use-crypto-wallets
Resumo: O benchmark aberto mede como agentes lidam com carteira de cripto, separando desempenho de segurança e de confiabilidade. A proposta é dar base comparável para um domínio em que o erro do agente tem efeito financeiro direto e irreversível. O problema resolvido é a falta de teste padronizado antes de dar a um agente autoridade sobre saldo. Limite do caso: o escopo é o uso de carteira em cadeia e não cobre outros atos de alto impacto, e a versão aberta não inclui auditoria de conformidade regulatória.

## 23. AWS anuncia Quick Docs, Quick Sheets e Quick Slides com agentes
Data: 01/12/2026
Fonte: TechWire Asia, com apuração no re:Invent 2026
URL: https://techwireasia.com/2026/12/aws-ai-agent-productivity-tools/
Resumo: Os três aplicativos permitem edição colaborativa entre pessoa e agente, delegação de tarefa e conexão a fontes de dado corporativo. O caso de uso descrito é o fluxo em que o conteúdo gerado era exportado para Word ou Excel, revisado e reimportado, agora mantido no mesmo ambiente. O problema resolvido é a quebra de contexto no ciclo de revisão de documento, planilha e apresentação. Limite do caso: os três entram em preview de cliente ao longo dos próximos dois meses, sem data fixa de disponibilidade geral, e a conexão a dado corporativo exige configuração de fonte.

## Notas de verificação
Todos os itens acima tiveram a URL aberta e o conteúdo lido na data da coleta. Foram descartados por não abrir ou por bloqueio de acesso: release da KnowBe4 no Business Wire, página de imprensa da ServiceNow em 2026/11, blog do Google Cloud com o post de proteção de agentes, anúncio do Model Risk Bench em URL alternativa e o post de lançamento do Claude Ship no site da Anthropic. Datas de itens fora da janela foram excluídas, entre elas Shirudo da OpenAI com Cisco em 23/11/2026, Claude Ship em 23/11/2026, Imagine Enterprise da IBM com Microsoft em 10/11/2026, Poppy 1.0 da Sierra em 13/11/2026 e o Databricks AI Index em 16/11/2026.
