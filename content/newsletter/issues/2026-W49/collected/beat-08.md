# Kodaros, batida 08, semana 49 de 2026
Janela coberta: 24/11/2026 a 01/12/2026. Foco em projetos open source de agentes de IA, GitHub, comunidades, releases e padrões abertos. Fontes primárias verificadas por acesso direto. Datas em UTC.

## Releases e projetos no GitHub

### OpenAI Agents SDK Python v0.26.0
Data: 24/11/2026. Fonte: GitHub Releases (openai/openai-agents-python).
URL: https://github.com/openai/openai-agents-python/releases/tag/v0.26.0
Resumo: A release aplica limite de CPU do Docker também à inspeção de caminhos e limita o trabalho de validação de TAR por componente, reduzindo superfície de ataque em execução de código. Os guardrails de Realtime passam a ser checados ao fim do turno. O demo GPT-Live sobe para 1.1. Para operação de agentes, entrega hardening de sandbox e de fluxo em tempo real sem mudança de API.

### OpenAI Agents SDK Python v0.26.1
Data: 30/11/2026. Fonte: GitHub Releases (openai/openai-agents-python).
URL: https://github.com/openai/openai-agents-python/releases/tag/v0.26.1
Resumo: Patch de dependências que fixa httpx2 em 2.16.2 ou superior nos exemplos de Realtime com Twilio e Twilio SIP. Não traz mudança funcional. É atualização de baixo risco para manter os exemplos de telefonia e tempo real reprodutíveis.

### CrewAI 1.15.45
Data: 24/11/2026. Fonte: GitHub Releases (crewAIInc/crewAI).
URL: https://github.com/crewAIInc/crewAI/releases/tag/1.15.45
Resumo: Adiciona a capacidade de salvar saída em HTML ou markdown como artefato PDF. No bloco de segurança, rejeita credenciais vazias, usa comparação em tempo constante na autenticação do servidor, descarta credenciais em redirects entre origens e valida modelos externos contra o esquema de destino. Também corrige uploads S3 no Bedrock e normalização de arquivos de entrada. Relevância direta para orquestração multiagente com exportação de artefatos e postura de segurança mais firme.

### CrewAI 1.15.47
Data: 30/11/2026. Fonte: GitHub Releases (crewAIInc/crewAI).
URL: https://github.com/crewAIInc/crewAI/releases/tag/1.15.47
Resumo: Atualiza o catálogo de modelos do litellm e o changelog da versão anterior. Efeito prático no roteamento de modelos usado pelos crews. Manter o catálogo em dia evita falhas de seleção quando novos modelos entram no provedor.

### Gemini CLI v0.71.0
Data: 24/11/2026. Fonte: GitHub Releases (google-gemini/gemini-cli).
URL: https://github.com/google-gemini/gemini-cli/releases/tag/v0.71.0
Resumo: A correção principal faz o parse de comandos PowerShell de forma assíncrona, o que elimina o congelamento do spinner da interface. Há ajustes no worker de desenvolvimento no GCP. Para quem opera o agente de terminal no Windows, a mudança melhora responsividade em comandos longos.

### Goose v1.61.0
Data: 25/11/2026. Fonte: GitHub Releases (aaif-goose/goose).
URL: https://github.com/aaif-goose/goose/releases/tag/v1.61.0
Resumo: Importa o formato server.json do MCP para a configuração do Goose e cria a operação de extensão MCP para o goose-agent. Inclui operação de compactação de contexto e passa a tratar todos os headers como segredo em configurações mcpServers sobre ACP. Ganha provider declarativo compatível com Ollama e o modelo Gemini 4 Neon no catálogo. Relevância em interoperabilidade MCP e gestão de segredos.

### Strands Harness SDK Python v1.68.0
Data: 27/11/2026. Fonte: GitHub Releases (strands-agents/harness-sdk).
URL: https://github.com/strands-agents/harness-sdk/releases/tag/python/v1.68.0
Resumo: Coloca pontos de cache para GPT-5.6 e posteriores no Converse, com fallback para cache implícito. Acrescenta o handler de autorização Dogwood e flags de optimize no comando strands dev, incluindo max-rollouts. Relevância em caching de prompt e autorização de intervenções em agentes.

### Strands Harness SDK Rust v0.1.0
Data: 01/12/2026. Fonte: GitHub Releases (strands-agents/harness-sdk).
URL: https://github.com/strands-agents/harness-sdk/releases/tag/rust/v0.1.0
Resumo: Primeira release do SDK em Rust. Sinaliza aposta em desempenho e menor consumo de recursos para o harness de agentes. Equipes que precisam de execução local rápida ganham uma base nova para avaliar.

### AGNTCY Dir v1.9.2
Data: 25/11/2026. Fonte: GitHub Releases (agntcy/dir).
URL: https://github.com/agntcy/dir/releases/tag/v1.9.2
Resumo: Release de segurança e manutenção do diretório de agentes do padrão aberto AGNTCY. O dir-ctl atualiza pacotes Alpine e corrige libcrypto3 e libssl3 para 3.5.9-r1, além de containerd 2.4.2 e mcp-go 1.6.0, cobrindo vários CVEs. O endereço padrão do cliente passa a 127.0.0.1:8888, corrigindo a conexão com daemon local. Sem breaking changes, é apenas bump de imagem e chart.

### OpenHands v1.47.0
Data: 29/11/2026. Fonte: GitHub Releases (OpenHands/OpenHands).
URL: https://github.com/OpenHands/OpenHands/releases/tag/v1.47.0
Resumo: Protege servidores de loopback contra DNS rebinding e CSWSH, endurecendo a superfície web do agente. Torna o custo do painel de uso transparente e atribuível, isola conversas corrompidas no histórico e limita a frequência de auto-refresh de arquivos. Relevância para agentes de engenharia autônomos expostos em rede local.

### Pydantic AI v2.74.0
Data: 24/11/2026. Fonte: GitHub Releases (pydantic/pydantic-ai).
URL: https://github.com/pydantic/pydantic-ai/releases/tag/v2.74.0
Resumo: Correção de segurança no PlaywrightBrowser, que não recusava endereços IPv6 site-local no bloco fec0::/10, permitindo abrir endereço interno e devolver conteúdo ao modelo (CVE-2026-136639). Há um segundo aviso relacionado (CVE-2026-136640). A correção está no pydantic-ai-harness 0.74.0 e evita SSRF pelo navegador do agente.

### LangGraph CLI 0.4.44
Data: 25/11/2026. Fonte: GitHub Releases (langchain-ai/langgraph).
URL: https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.4.44
Resumo: Permite fazer deploy em data planes BYOC usando apenas uma chave de API. Acrescenta a url na saída de deploy list em JSON e omite a lista de secrets quando ela está vazia. Para operação, simplifica o deploy de grafos de agentes em infraestrutura própria.

### LiteLLM v1.111.0
Data: 25/11/2026. Fonte: GitHub Releases (BerriAI/litellm).
URL: https://github.com/BerriAI/litellm/releases/tag/v1.111.0
Resumo: O proxy ganha pass-through de índice OpenSearch com concessões de leitura e escrita por chave. Claims de sessão de plugins passam a ser construídas a partir de serviços provedores em modo FIPS. A release inclui verificação da assinatura da imagem Docker via cosign. Relevância em gateway de modelos com controle de acesso e cadeia de suprimentos verificável.

## Comunidades, pesquisa e padrões abertos

### Strands Factory, como construímos software com agentes autônomos
Data: 30/11/2026. Fonte: blog Strands Agents (autor Arron Bailiss).
URL: https://strandsagents.com/blog/introducing-strands-factory/
Resumo: Apresenta uma fábrica de software open source construída sobre o Strands, que triages e reproduz issues, transforma-as em pull requests testados, revisa mudanças e mantém o repositório saudável em agenda. Trabalha sozinha por horas e é acessível por GitHub, Slack, web no desktop e celular, terminal e editor. A própria equipe usa a ferramenta no dia a dia e ela construiu o Strands Harness e o Harness SDK em Rust. É referência prática de operação autônoma de agentes de engenharia.

### The MCP Servers You Didn't Ship, linha de base de exposição agêntica externa
Data: 25/11/2026. Fonte: Jônadas Techio (estudo empírico).
URL: https://www.jonadas.com/writing/research/state-of-external-agentic-exposure-2026-baseline
Resumo: Auditoria passiva de 100 marcas públicas e 632 pacotes MCP não verificados, a partir de registros públicos, metadados OAuth e confiança de DNS. Para cerca de um terço das marcas, todo servidor MCP que um agente encontra sob o nome pertence a outra pessoa. Dados abertos, ferramenta em Apache 2.0 e DOI arquivado. Relevância em exposição de cadeia de suprimentos de agentes.

### Agentic Attack Detections
Data: 25/11/2026. Fonte: GitHub (ThreatDefence/agentic-attack-detections).
URL: https://github.com/ThreatDefence/agentic-attack-detections
Resumo: Reúne regras de detecção, consultas de caça e indicadores para frameworks de ataque agêntico como ARTEX, Cairn, PentAGI, HexStrike, CyberStrikeAI, Strix, Hermes Agent e Agent Zero. Cobre KQL para Microsoft Sentinel e Defender XDR, Sigma, Suricata, Zeek, YARA, Splunk, Elastic e STIX 2.1. É insumo aberto para operações defensivas que precisam enxergar agentes ofensivos na rede.

### Your agents never took the security training, política da organização como skills sobre MCP
Data: 30/11/2026. Fonte: ZeroQuarry Research (autor Shane Connelly).
URL: https://zeroquarry.com/research/skills-over-mcp/
Resumo: A proposta serve a política de SDLC e de compliance de cada conta a todo agente conectado como skills sobre MCP, geradas por conta e carregadas apenas quando o trabalho exige. O argumento parte de SOC 2 e ISO 27001, que assumem que quem faz a mudança conhece a política interna, hipótese que agentes que nunca a leram quebram. Relevância em governança e treinamento de agentes em ambientes regulados.
