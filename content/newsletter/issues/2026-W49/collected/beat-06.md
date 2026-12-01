# Beat 06: pesquisa em agentes, planejamento, memória, raciocínio, multiagente e avaliação

Período coberto: 24/11/2026 a 01/12/2026. Fonte principal: arXiv (submissões com data exata no índice). Blogs de laboratório (OpenAI, Anthropic, Google DeepMind) foram consultados; os itens abaixo têm data precisa e abriram em verificação direta. Cada resumo traz contribuição e limitação. Todos os links foram abertos e responderam com o resumo completo.

## Agentes

### EnvOpt: Closed-Loop Environment Optimization for Agent Post-Training
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.41901
Contribuição: framework que organiza a evolução de ambientes de treino em malha fechada, com mapa comportamental rastreável, construção iterativa de ambientes executáveis e refinamento de contexto condicionado ao alvo. Em τ²-Bench, BFCL-v4 e AppWorld o método melhora o modelo alvo, enquanto o agente base não mostra tendência consistente de ganho.
Limitação: avaliação restrita a três benchmarks de uso de ferramentas; o resumo não demonstra ganho fora desses domínios nem detalha o custo de cada iteração.

### The second half of harness design: from agents to Bots
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.41723
Contribuição: artigo de perspectiva que propõe Bots, em vez de agentes orientados a tarefa, capazes de acumular e corrigir experiência, ajustar metas dentro da autorização e manter relações de colaboração. Define quatro condições operacionais e uma quinta condição (consciência) para um Bot maduro, além de três previsões testáveis até 2029.
Limitação: é um texto de perspectiva, sem experimentos; as condições e previsões não foram validadas de forma empírica.

### Local-First RSI: Deterministic-Verifier Self-Improvement Loops for LLM Agents on Apple Silicon
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40944
Contribuição: loop de autoaperfeiçoamento que roda inteiro em Apple Silicon, com proponente local de 8B, executor local de 4B e um verificador determinístico como porta de aceitação (função pura mais teste de permutação pareado). Em nove execuções, portas que aceitaram dois ou mais candidatos melhoraram de 2,5 a 3,1 vezes sobre o prompt base, com custo zero de tokens na porta; a porta determinística rejeitou 11 de 11 decoys de manipulação do avaliador, enquanto um juiz local de 32B manteve 8 de 11.
Limitação: escopo em uma máquina (M5 Max) e em tarefas de compactação; o ruído de reavaliação fica em 0,3 a 0,4 e a memória de evolução não mostrou ganho sobre a evidência verbatim.

### Switchback: A Long-Horizon Agent System for Ultrarunning Training
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.41099
Contribuição: sistema de agente de código aberto que combina constituição estruturada, memória do usuário, habilidades específicas, base de conhecimento de ciência do exercício e acesso a dados de wearables. Foi implantado por 174 dias e originou o UltraBench, com 60 cenários; em 48 cenários retidos, a média entre modelos subiu de 73,4 para 79,6 pontos (ganho pareado de 6,2, intervalo de confiança de 95% entre 4,2 e 8,2).
Limitação: domínio único de corrida de ultratrail e um usuário principal; o benchmark é sintético e derivado da experiência do autor.

## Planejamento

### Curbing Error Propagation in Reasoning Agents via Scoped Arithmetic Feedback
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.41222
Contribuição: interface de feedback aritmético com escopo, que liga cálculos exatos a trechos de origem e avalia o papel discursivo de cada trecho. O roteamento com escopo reduziu os registros de feedback em 76,9% a 80,0% e não produziu corrupções observadas, enquanto o roteamento cru corrompeu de uma a três respostas corretas por coorte.
Limitação: experimentos em GSM8K e MATH-500 com poucos modelos (incluindo Qwen2.5-7B); o limite superior de Clopper-Pearson para corrupção fica entre 2,9% e 10,9% e a diferença de acurácia final é pequena.

## Memória

### OmniMemBench: Towards Scalable Evaluation of Long-Term Omni-Modal Agent Memory
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.41580
Contribuição: benchmark de memória de longo prazo que intercala imagem, áudio e vídeo, com 103 personagens, 6.655 perguntas, oito tipos de tarefa e quatro níveis de contexto. Traz métricas julgadas por LLM (Clue Coverage e Entry Relevance) que pontuam o conteúdo recuperado e escala o contexto de 128K a 1M tokens; avalia 13 configurações de pipeline e sete modelos de contexto completo.
Limitação: o julgador é um LLM (GLM-5.2) validado contra anotação humana, mas ainda dependente de julgamento automático; legendas de mídia perdem detalhes perceptuais e a recuperação simples supera o contexto completo em consultas de um salto.

### CORA: Cognitive Representations for Recurrent Episodic Memory in Reinforcement Learning
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40967
Contribuição: agente com representação neuro-simbólica e unidade de memória episódica recorrente baseada em matrizes circulantes fixas, com recuperação direta e custo de memória limitado, sem treinar camadas recorrentes (LSTM, GRU) ou módulos externos caros. Tem menos parâmetros que os baselines, roda até 1,3 vez mais rápido e supera o Mamba2 em 19,5 pontos de sondagem, com memória interpretável e reconstruível.
Limitação: avaliação em ambientes sintéticos MiniGrid, incluindo MemoryS11; o resumo não cobre tarefas abertas de linguagem.

### When Less Memory Helps: Selective Recall and Compression Pressure in Recurrent Models
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40596
Contribuição: mostra que modelos recorrentes treinados em linguagem recorrem a correspondência exata de token em vez de processar o significado da pista; o fine-tuning adiciona 89 pontos à recuperação do RWKV-7 (de 8% para 97% em 256 biografias). Treinado do zero, o RWKV-7 se comporta de forma racional, e a pressão de compressão no tempo de inferência empurra o modelo para melhores atributos, resultando em um diagrama de fase com carga de tarefa e de memória.
Limitação: a evidência vem de uma tarefa sintética de recuperação por chave e valor com pista; as conclusões de generalização dependem dessa configuração controlada.

## Raciocínio

### Rethinking LLM Reasoning: From Explicit Trajectories to Latent Representations
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40388
Contribuição: framework Latent Reasoning Tuning (LRT) que substitui a geração autorregressiva de passos por uma única passada em uma rede leve, produzindo vetores latentes que condicionam a resposta final. Em benchmarks matemáticos e fora do domínio, supera métodos de raciocínio eficiente e o framework híbrido Qwen3.
Limitação: avaliação centrada em tarefas matemáticas e de domínio externo; o resumo não quantifica o custo por token nem cobre raciocínio aberto com muitos saltos.

### StepJEPA: Step-Level Joint-Embedding Prediction as a Paradigm for Latent Reasoning in Language Models
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40377
Contribuição: codifica passos lógicos em blocos latentes e treina um único transformer autorregressivo com perda de transição JEPA, regularização contra colapso, decodificação conjunta de passos e parada adaptativa. Resolve raciocínio dedutivo (ProntoQA) a partir do zero, onde baselines ficam no nível do acaso, extrapola a profundidade de treino e fica competitivo em GSM8k com GPT-2 de 124M.
Limitação: modelos pequenos, de 19M a 164M parâmetros; avaliação em raciocínio dedutivo, grafos e DAGs; não demonstra desempenho na escala de fronteira.

## Multiagente

### MASA: Multi-Agent Asynchronous Structural Adaptation for Efficient Heterogeneous Agent Systems
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40631
Contribuição: framework sem treino que otimiza de forma online a topologia de agentes e o roteamento de modelo por meio do algoritmo Stream-MCTS, com pipeline assíncrono que mascara o custo de busca e estratégia Max-Backup para equilibrar vazão e agilidade. Em benchmarks de raciocínio complexo, alcança fronteira de Pareto superior e reduz a latência ponta a ponta frente a baselines estáticos e desacoplados.
Limitação: avaliação em benchmarks de raciocínio complexo; o resumo não detalha o custo residual de busca nem compara com todos os métodos de orquestração.

### Retrofitting Multi-Agent Systems for Harsh Communication Environments via Latent Dynamics Prediction
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.41454
Contribuição: módulo neural leve (Herald) instalado em cada agente, que usa o modelo de espaço de estados Mamba-3 para prever a dinâmica latente do estado de cada agente, reconstruir pacotes perdidos e filtrar mensagens manipuladas antes que distorçam o rastreamento. Não adiciona tráfego de comunicação nem altera parâmetros do sistema multiagente; mantém 92,1% do desempenho cooperativo ideal sob 90% de perda de pacotes e resiste a manipulação adversarial.
Limitação: experimentos no StarCraft multi-agent challenge; o resumo não cobre outros ambientes nem tráfego real de rede.

## Avaliação

### AGIBenchmark: Evaluating General-Purpose AI Agents in Dynamic Stateful Environments
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40700
Contribuição: benchmark com 24 famílias de tarefas sintéticas em oito grupos, com configurações que vão de informação final desde o início (C0) a correção explícita (C1) e status ambíguo de operação (C2). Quinze modelos de peso aberto rodam pelo SDK OpenHands com inferência Ollama, gerando 1.080 episódios; o conjunto separa conclusão comum, tratamento de correção e verificação de resultado.
Limitação: tarefas sintéticas e modelos de peso aberto; a análise de C2 é exploratória e houve poucas transições de sucesso para falha (52) e de falha para sucesso (20).

### JARVIS-Bench: Benchmarking Personal Intelligence Agents on Long-Horizon Real-User Daily Traces
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.40844
Contribuição: benchmark de agentes de inteligência pessoal construído a partir de registros reais de usuários (28 a 44 dias de autoacompanhamento multimodal, personas estruturadas e questionário de 100 perguntas de preferência implícita em oito domínios). Cobre quatro superfícies de tarefa (preferência implícita, ajuda proativa, modelagem emocional e transferência entre domínios) e avalia 54 LLMs de 11 famílias em uma escada de cinco condições de memória.
Limitação: a população do dataset é limitada; os modelos de fronteira ainda estão longe de uma inteligência pessoal robusta, e parte das trajetórias é sintética.

### Model or Scaffold? Decomposing the Ability of AI Coding Agents with Explanatory Item Response Theory
Data: 2026-11-30. Fonte: arXiv. URL: https://arxiv.org/abs/2611.41619
Contribuição: modelo de resposta a itens com efeitos cruzados (modelo, scaffold e par modelo-scaffold) ajustado como GLMM, aplicado a 166 execuções de SWE-bench Verified e 143 de Terminal-Bench 2.0. Onde modelo e scaffold se cruzam, o modelo carrega de 81% a 91% da variância de habilidade, o scaffold de 5% a 14% e o par de 4% a 5%; o teste adaptativo recupera a habilidade do benchmark completo com 25 tarefas (correlação de 0,98).
Limitação: na maioria das execuções de SWE-bench modelo e scaffold ficam confundidos, pois cada modelo aparece em um só scaffold; a partida de aditividade é pequena e os dados vêm de leaderboards.
