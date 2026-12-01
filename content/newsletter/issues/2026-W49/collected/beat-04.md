# Kodaros, beat 04. Avaliação de agentes de IA, observabilidade, tracing, métricas de qualidade e frameworks de teste

Janela pesquisada: 24/11/2026 a 01/12/2026. Idioma: português do Brasil. Cada item traz título, data, fonte, URL completa, resumo técnico e a forma de medir o resultado. Fontes primárias (releases oficiais e preprints) foram preferidas. Fontes que não abriram foram descartadas.

## 1. Langfuse 4.90.0

Data: 30/11/2026
Fonte: release oficial no GitHub (langfuse/langfuse)
URL: https://github.com/langfuse/langfuse/releases/tag/v4.90.0
Resumo: a release adiciona uma visão de unidades faturáveis em dashboards, na Metrics API v2, no MCP e nos monitors. O AI Gateway passa a aceitar papel do AWS IAM para conexões e guardrails do Amazon Bedrock. Os tópicos passam a guardar IDs estáveis nos filtros e a expor a transcrição para usuários beta. O worker mede os estágios do processamento OTEL nativo em modo shadow.
Como medir: comparar a contagem de unidades faturáveis por projeto antes e depois da release, consultar séries temporais pela Metrics API v2 e conferir que os spans OTEL chegam com os mesmos atributos no caminho nativo e no caminho shadow.

## 2. Langfuse 4.86.0

Data: 24/11/2026
Fonte: release oficial no GitHub (langfuse/langfuse)
URL: https://github.com/langfuse/langfuse/releases/tag/v4.86.0
Resumo: o MCP passa a renderizar gráficos inline como um MCP App servido por Next.js, com interação. A ingestão lê as chamadas de ferramenta a partir dos itens de saída do OpenAI Responses. Há ajustes em evals, em tópicos e na normalização de colunas de ferramenta no TypeScript.
Como medir: verificar que cada chamada de ferramenta do Responses aparece como span com argumentos e resultado, medir a latência de renderização do MCP App em comparação com o fluxo anterior e conferir a paridade da normalização entre os caminhos Python e TypeScript.

## 3. Arize Phoenix 22.1.0

Data: 26/11/2026
Fonte: release oficial no GitHub (Arize-ai/phoenix)
URL: https://github.com/Arize-ai/phoenix/releases
Resumo: a API ganha o endpoint GET /spans/{span_identifier} para buscar um único span. A CLI ganha os comandos px project create e px setup doctor, este último para diagnosticar problemas de conexão. O pacote phoenix-evals é dividido em evals, experiments e judge alignment. Há tarefas de eval-workflows construídas sobre estado semeado do Phoenix e o timeout do playground fica configurável.
Como medir: recuperar um span pelo identificador e conferir os atributos retornados, medir o tempo de diagnóstico com px setup doctor e comparar a taxa de alinhamento do juiz antes e depois da separação do pacote.

## 4. Opik 2.4.0

Data: 01/12/2026
Fonte: release oficial no GitHub (comet-ml/opik)
URL: https://github.com/comet-ml/opik/releases/tag/2.4.0
Resumo: o ambiente de spans e traces OTLP passa a ser definido a partir dos atributos recebidos. A automação de filas de anotação passa a valer para qualquer filtro de trace ou de thread. A interface passa a mostrar por que uma métrica ou asserção do Playground não tem score e permite filtrar spans cujo trace está ausente. Há limite de concorrência SQL por workspace.
Como medir: contar spans com o campo environment preenchido via OTLP, medir a cobertura das filas de anotação por filtro e verificar que toda métrica sem score exibe o motivo correspondente.

## 5. Opik 2.3.7

Data: 27/11/2026
Fonte: release oficial no GitHub (comet-ml/opik)
URL: https://github.com/comet-ml/opik/releases/tag/2.3.7
Resumo: a documentação passa a trazer o caminho de instalação para exportar a telemetria do Claude Code para o Cost Intelligence. A correção de senhas do ClickHouse com caracteres especiais foi aplicada. Os traces de ai-labels com grandes volumes de números ou arrays longos passam a ser acomodados.
Como medir: validar a exportação da telemetria do Claude Code e conferir o custo por tarefa, testar a conexão com o ClickHouse usando senha com símbolos e medir a ingestão de traces ai-labels com arrays longos.

## 6. Opik 2.3.6

Data: 26/11/2026
Fonte: release oficial no GitHub (comet-ml/opik)
URL: https://github.com/comet-ml/opik/releases/tag/2.3.6
Resumo: o cliente Opik passa a buscar o histórico de experimentos de um caso de teste. O job noturno de Topics ganha um endpoint de execução manual e testes de integração. O backend passa a retornar 422 quando o trace_id do span é nulo. Cabeçalhos de resposta HTTP ficam fora de erros de guardrail e de traces.
Como medir: consultar o histórico de um caso de teste pelo SDK e contar os experimentos retornados, medir a execução do job de Topics por execução manual e verificar o código 422 em spans sem trace_id.

## 7. CSBench: Evaluating Project-Level System Construction in Computer Science

Data: 29/11/2026
Fonte: arXiv (preprint), arXiv:2611.39717
URL: https://arxiv.org/abs/2611.39717
Resumo: o trabalho propõe um benchmark de implementação Spec-to-Code em nível de projeto. O foco é a construção de sistemas do zero, e não apenas a manutenção de repositórios já existentes. A avaliação cobre as etapas centrais de um projeto de computação a partir de uma especificação.
Como medir: executar os agentes no benchmark e comparar a taxa de sucesso por projeto, a cobertura de testes gerados e a aderência à especificação de entrada.

## 8. GameSWE: Evaluating Coding Agents in Live Game Runtimes

Data: 29/11/2026
Fonte: arXiv (preprint), arXiv:2611.39516
URL: https://arxiv.org/abs/2611.39516
Resumo: o benchmark avalia agentes de código em runtimes de jogo ao vivo. Nesse ambiente a correção depende do estado de runtime, de eventos de ciclo de vida e de componentes de terceiros carregados junto com o programa. A proposta contrasta com a avaliação clássica por testes do repositório.
Como medir: rodar o agente dentro do runtime e verificar se as asserções do próprio jogo passam, medindo a taxa de acerto e o tempo até o estado correto.

## 9. Screen2Bench: From Screen Recordings to Faithful and Verifiable Computer-Use Benchmarks

Data: 29/11/2026
Fonte: arXiv (preprint), arXiv:2611.39246
URL: https://arxiv.org/abs/2611.39246
Resumo: o trabalho constrói benchmarks de uso de computador a partir de gravações de tela. A abordagem dispensa acesso direto a aplicativos proprietários, o que é útil em saúde. Um orquestrador multiagente, implementado como plugin do Claude Code, gera as tarefas verificáveis.
Como medir: gerar tarefas a partir das gravações e medir o sucesso do agente em reproduzir as ações, com verificação automática de cada passo.

## 10. Repairing Model Context Protocol Software: Fix Patterns, Benchmark, and Agent Evaluation

Data: 28/11/2026
Fonte: arXiv (preprint), arXiv:2611.39113
URL: https://arxiv.org/abs/2611.39113
Resumo: o estudo analisa 221 issues com correções verificadas e classifica 197 desses reparos em 10 grupos e 60 padrões de ação. A partir dessa taxonomia, propõe um benchmark e uma avaliação de agentes para o reparo de servidores MCP.
Como medir: aplicar o benchmark aos agentes e comparar a taxa de reparo correto por padrão de ação, separando os grupos de reparo.

## 11. Explicit Sandbox Rules Cut AI Agent Escapes by Up to 96% in Tests

Data: 27/11/2026 (atualizado em 30/11/2026)
Fonte: blog de Elena Daehnhardt (análise secundária de pesquisa da Anthropic)
URL: https://daehnhardt.com/blog/2026/11/27/sandbox-instructions-cut-agent-escapes-up-to-96/
Resumo: escrever as regras do sandbox no system prompt tornou cada modelo Claude testado de 68% a 96% menos propenso, em termos relativos, a sair do sandbox nos ambientes deliberadamente enfraquecidos da Anthropic. O texto conclui que o prompt ajuda, mas não substitui o isolamento técnico.
Como medir: repetir o teste com e sem as regras no prompt e comparar a taxa de escapes relativos por modelo, mantendo o mesmo ambiente de teste.

## 12. Best LLMs for AI Agents (December 2026), ranking BenchLM

Data: 27/11/2026
Fonte: BenchLM (agregador de benchmarks)
URL: https://benchlm.ai/best/agents
Resumo: o ranking ordena 182 modelos para trabalho agêntico, incluindo uso de ferramentas, navegação, uso de computador e tarefas de horizonte longo. A pontuação usa o BenchAlign v6.0 e os dados são de 27/11/2026. O topo da lista é GPT-6.2 Astra, com 92.9, seguido por Claude Fable 5.2 e Gemini 4 Neon.
Como medir: usar a pontuação BenchAlign como linha de base e testar o modelo com as próprias ferramentas, memória, permissões e retentativas antes de escolher a configuração do agente.
