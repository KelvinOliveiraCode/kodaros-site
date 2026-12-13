# Kodaros semanal 2026-W50

Período: 7 a 13 de dezembro de 2026, fuso America/Sao_Paulo. Semana ISO 2026-W50.

Critério de seleção. A pasta de coletas diárias não existia quando esta consolidação começou. A busca de fallback cobriu integralmente o intervalo de 7 a 13 de dezembro nas frentes de agentes, modelos, segurança, ferramentas, avaliação, infraestrutura, pesquisa, regulação, código aberto, produtos, dados e engenharia, e multimodalidade. Foram reunidos 61 candidatos. A deduplicação por assunto removeu 12 itens repetidos entre dias e entre agregadores. A checagem removeu 13 itens, entre links bloqueados por paywall ou bot wall, páginas que não responderam e afirmações sem publicação identificável do autor. Permaneceram 36 fontes, todas com data e autoria verificáveis. Números atribuídos a fabricantes e a grupos de pesquisa aparecem como declaração de quem os publicou. Resultados de preprints são apresentados como relato dos autores, sem reprodução independente. Nenhuma inferência foi promovida a fato nesta edição.

## Agentes e governança

A Google anunciou em 9 de dezembro a expansão global do agente Gemini para empresas. O mesmo agente pode ser invocado na web, no celular, na linha de comando e dentro do Workspace, inclusive na caixa de entrada com IA do Gmail, com memória, contexto e habilidades sincronizadas entre superfícies ([Google, expansão do agente](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/), [Google Cloud, novidades do agente](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)). A execução continua em nuvem depois que o usuário fecha o aparelho, e um catálogo governado permite publicar um processo já validado como habilidade reutilizável, executada sob as permissões de cada usuário. A empresa colocou em preview os minis, agentes especializados com escopo de uma pessoa ou de uma equipe, e descreve integrações com Jira, Microsoft 365, Salesforce, ServiceNow e Slack por conectores e pelo protocolo MCP. A Google afirma que quase 90% da Fortune 100 usa Gemini e que vendeu mais de 100 milhões de assentos para trabalho de conhecimento, cifras que são declaração da própria empresa. A distribuição é faseada, e os controles de residência e conformidade para setores regulados ficaram previstos para o começo de 2027, então o anúncio não implica disponibilidade imediata em todos os planos.

A Anthropic retirou o Claude Duet do preview fechado em 10 de dezembro e abriu o agente proativo, sem lista de espera, para os planos Pro, Max, Ultra e Team em mais de 150 países ([Anthropic, Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted)). O agente roda em iOS, Android, macOS e web, usa uma máquina virtual e um navegador em nuvem para continuar tarefas com o aparelho do usuário desligado, e passou a exibir um navegador que a pessoa pode assumir junto com uma aba de tarefas. A empresa diz ter reduzido pedidos de aprovação desnecessários e mantido verificações para ações de maior risco. A Europa Econômica, o Reino Unido e a Suíça seguem fora da liberação, e o plano Enterprise depende de beta privado. O agente compartilha os limites de uso do Claude e do Claude Code, o que impede ler a abertura da lista de espera como trabalho ilimitado em segundo plano.

A LangChain lançou em 9 de dezembro o LangSmith Managed Agents, pacote que junta o harness Deep Agents ao LangSmith Agent Server, com memória, agendamentos, autenticação, execução durável, recuperação após falha, interrupção humana e canais como Slack e correio eletrônico ([LangChain, Managed Agents](https://www.langchain.com/blog/langsmith-managed-agents)). A plataforma roda na nuvem da LangChain, em nuvem do cliente ou em instalação própria, e expõe registro de agentes, listas de permissão de rede, trilhas de auditoria, controles de ferramentas e botões de desligamento. Times prototipam em linguagem natural no Studio e exportam o resultado em Python ou TypeScript. A oferta de acesso gratuito ao LangSmith Plus vale até o fim do ano e não deve ser lida como promessa de operação sem custo, porque o preço das chamadas aos modelos e serviços subjacentes segue separado.

## Modelos e pesos abertos

A documentação vigente da OpenAI descreve o GPT-6.3 Astra para codificação complexa, desenho visual e pesquisa, com compreensão direta de áudio, ferramenta de compreensão de vídeo e raciocínio persistente entre chamadas de ferramentas ([OpenAI, modelo GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra), [OpenAI, guia do GPT-6.3](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra)). A janela é de 1,05 milhão de tokens, e o modo persistente permite trabalhar em uma tarefa por até 24 horas, o que é um limite de capacidade e não uma garantia de conclusão. Os níveis de esforço de raciocínio vão de baixo a máximo e são configurados separadamente do modo persistente. Há suporte ao modo rápido e não ao modo ultrarrápido. A documentação aplica tarifas diferentes a contexto longo e a níveis de processamento, então o preço nominal por milhão de tokens não representa o custo de uma carga real.

A Thinking Machines Lab liberou em 11 de dezembro o Inkling 2 Mini Base, o checkpoint do treinamento inicial que originou o assistente Inkling 2 Mini, com pesos abertos sob licença Apache 2.0 ([Thinking Machines, Inkling 2 Mini Base](https://thinkingmachines.ai/news/inkling-2-mini-base/)). O modelo aceita texto e imagens e produz texto, com 26,4 bilhões de parâmetros no total, 5,4 bilhões ativos quando as camadas repetidas são contadas e 3,4 bilhões ativos em uma passada simples. A distinção importa ao comparar arquiteturas. O cartão do modelo descreve uso em pesquisa e ajuste fino, alerta contra aplicação direta como chat de produção e informa que não houve treinamento de segurança posterior ao treinamento inicial, além de não publicar uma banca isolada para o modelo base ([cartão do Inkling 2 Mini Base](https://thinkingmachines.ai/model-card/inkling-2-mini-base/)). A liberação permite comparar o comportamento antes e depois do ajuste, sem reduzir o custo de hardware e avaliação.

## Segurança

A RSA publicou em 7 de dezembro o relatório 2027 RSA ID IQ sobre riscos de segurança em agentes de IA, com 2.551 líderes de tecnologia, segurança, identidade e conformidade em nove países ([RSA, relatório ID IQ](https://www.rsa.com/news/press-releases/nearly-80-of-organizations-need-more-than-an-hour-to-stop-a-compromised-agent/)). Segundo a pesquisa, 78,6% das organizações levam uma hora ou mais para revogar o acesso de um agente comprometido, ou não conseguem fazer isso. A taxa de incidentes reportados sobe de 19% entre quem opera menos de cem agentes para 64% entre quem opera mais de dez mil. Entre as organizações que demoram mais de uma semana para revogar o acesso, 70% relatam incidente, contra 22% das que revogam em menos de uma hora. A amostra também indica que 40,7% já tiveram um incidente causado por agente, 53,3% implantam agentes mais rápido do que conseguem protegê-los e apenas 33% mantêm mais da metade dos agentes ligados a uma pessoa identificável. Os números são autorrelato dos respondentes e não uma medição de incidentes reais, mas o desenho permite comparar contenção lenta e rápida dentro da mesma amostra.

A Cognition abriu em 7 de dezembro o Devin Red Teaming, serviço que testa sistemas em produção com enxame de agentes, exige verificação de propriedade do alvo, entrega vídeo e passos de reprodução para cada achado e abre pull requests com correções, retestando o alvo depois do patch ([Cognition, Devin Red Teaming](https://devin.ai/blog/red-teaming), [documentação](https://docs.devin.ai/security/red-teaming)). A empresa afirma ter divulgado centenas de vulnerabilidades de alta severidade e oferece uma varredura gratuita por organização até janeiro de 2027. Um depoimento de cliente relatou zero falsos positivos, afirmação específica daquele ambiente e não uma propriedade geral do produto. A avaliação independente continua necessária: uma vulnerabilidade confirmada não torna correto o código proposto para corrigi-la.

A Zscaler anunciou em 9 de dezembro um conjunto de recursos de segurança para agentes, com descoberta de agentes em endpoints, servidores e contêineres, detecção de ameaças e bloqueio de ações maliciosas ([Zscaler, segurança para a empresa agêntica](https://www.zscaler.com/press/zscaler-unveils-new-innovations-secure-agentic-enterprise)). O pacote inclui Agent Time Machine, que reconstrói e reproduz a atividade de um agente para investigação, integração com modelos cibernéticos de terceiros para busca de caminhos de ataque e proteção contra ataques em fluxos de áudio com o modelo Nemotron 3.5 ASR da NVIDIA. A empresa enquadra as capacidades como resposta a uma superfície de ataque que cresce com agentes e cita a OpenAI como parceira por meio da rede Daybreak Defense. O comunicado traz linguagem prospectiva sobre adoção e desempenho, sem resultados medidos em-cliente na data da publicação.

## Ferramentas e engenharia

A Thinking Machines Lab iniciou em 9 de dezembro o beta público do Tinker Serving, que leva um checkpoint customizado da etapa de treinamento para uma API de inferência sem exportar pesos nem gerenciar uma implantação separada ([Thinking Machines, Tinker Serving](https://thinkingmachines.ai/news/tinker-serving/)). A lista inicial inclui Inkling 2 Small e Mini, variantes do GLM-5.3, DeepSeek-V4.1-Flash, Qwen3.8-27B e Qwen4-35B-A3B. As APIs seguem os formatos da OpenAI e da Anthropic, e o SDK de inferência em streaming expõe tokens e logaritmos por token. A empresa afirma que a inferência do beta tem o mesmo preço da amostragem comum do Tinker e que prompts e saídas não são usados no treinamento. O objetivo de disponibilidade mensal de 99,9% aparece na documentação como meta, e não como acordo de nível de serviço, com exclusão de imagens e paradas programadas ([documentação de confiabilidade](https://tinker-docs.thinkingmachines.ai/tinker/serving/reliability/)).

A FLORA lançou em 10 de dezembro a Ivy, assistente criativo que atua dentro de Figma, Photoshop, Illustrator, InDesign, After Effects, Premiere, DaVinci Resolve e Blender e devolve o trabalho em arquivos editáveis por camadas ([FLORA, Ivy](https://flora.ai/blog/introducing-ivy)). Os exemplos publicados incluem reconstruir uma captura de tela como arquivo de design, gerar versões de uma campanha com texto ainda editável e montar uma composição no After Effects a partir de um layout estático. A empresa diz que a ferramenta é gratuita e está disponível em Mac com Apple Silicon, com Windows, web e celular anunciados para depois. A afirmação não especifica quais modelos ou operações ficam isentos de cobrança. O ponto verificável é o formato de entrega, que preserva camadas e texto editáveis no aplicativo de origem, e não uma medição de qualidade do resultado.

## Avaliação

Três preprints de 7 de dezembro deslocam a avaliação do modelo isolado para a decisão do agente. Action Decision Models treina um seletor de ações com comparações de continuações curtas e reporta 60,1% de sucesso no OSWorld Verified ao combinar o seletor a um ator Qwen3.5-9B, com uma cabeça de quatro milhões de parâmetros equivalendo a um decodificador de quatro bilhões em tarefas web com cerca de 40% menos operações de ponto flutuante ([ADM](https://arxiv.org/abs/2612.11711)). When Knowledge Goes Stale apresenta o WebArena Drift, que altera elementos e transições de interface sem mudar a tarefa, e encontra cerca de um quarto das entradas de memória anteriores classificadas como obsoletas depois das mudanças, com o método MemoryRepair distinguindo revisão seletiva de acúmulo cego ([WebArena Drift](https://arxiv.org/abs/2612.11614)). Beyond Error Detection separa detectar erro na escolha de ferramenta de saber se acionar um modelo maior ajuda, contabilizando reparos, repetições de falha e decisões corretas que a intervenção estraga ([Beyond Error Detection](https://arxiv.org/abs/2612.11599)). São resultados dos autores em bancas específicas, não garantia de comportamento em outro sistema.

A banca AI4Sci Bench reúne 100 tarefas de análise contribuídas por pesquisadores de mais de dez universidades, institutos e laboratórios nacionais, nas quais o agente recebe dados, software de domínio e um limite de tempo, e um verificador reexecuta o código e compara saídas com referências lacradas ([AI4Sci Bench](https://arxiv.org/abs/2612.13502)). Entre sete modelos de fronteira, o melhor passou em 24,3% das tentativas isoladas, e 31 tarefas não foram resolvidas por nenhum modelo. OfficeRL cria um ambiente de reforço para edição de Word, Excel e PowerPoint com 675 regras executáveis sobre arquivos Office Open XML e um avaliador determinístico que verifica resultados e integridade do arquivo, com ganhos de 20,0 pontos no PPT Eval e 18,8 no SpreadsheetBench Verified sobre o modelo base Qwen3.5-9B ([OfficeRL](https://arxiv.org/abs/2612.13448)). OSCP extrai mudanças de estado de trajetórias bem sucedidas e as usa como sinal auxiliar, com 84,6% no ALFWorld e 73,9% no WebShop para um Qwen2.5-7B, além de 40,6% menos rollouts coletados para atingir um limite definido no ScienceWorld ([OSCP](https://arxiv.org/abs/2612.13675)).

A segunda metade da semana trouxe avaliações de contexto longo, custo e recuperação. CATCH compara rotas de contexto em trajetórias de 32 mil a 128 mil tokens e mostra que rotas de contexto ativo que comprometem informação antes da pergunta alcançam de 0% a 26,3% de sucesso composto em pares de exemplos, contra 81,3% a 98,8% da recuperação de histórico bruto após a pergunta, com condições de acesso diferentes entre as rotas ([CATCH](https://arxiv.org/abs/2612.15367)). CLEER-Text propõe estimar energia de inferência em modelos fechados por podas de modelos abertos e proxies arquiteturais, reportando média e desvio padrão em vez de um número único, o que deixa explícita a incerteza da estimativa ([CLEER-Text](https://arxiv.org/abs/2612.15475)). Typed Plans, Lightweight Judges usa um planejador pequeno com plano estruturado e verificação probabilística, acionando um editor maior apenas quando o verificador sinaliza problema, com relevância de 91,2 contra 91,8 do sistema comparado e 9,5 vezes menos chamadas de revisão no BFCL Non Live ([Typed Plans](https://arxiv.org/abs/2612.17231)). Intervened Partial Replay reprojeta uma trajetória longa e propõe correções localizadas perto do ponto de falha, com outra agente e amostragem das melhores entre N ([Intervened Partial Replay](https://arxiv.org/abs/2612.17271)). Mini Frontier Lab avalia 29 tarefas abertas de pesquisa com pilhas reais de treinamento e um nó de oito GPUs, ligando treinamento inicial, treinamento intermediário, ajuste supervisionado, reforço e reforço com feedback humano, e o melhor de oito modelos atingiu os limiares definidos por especialistas em apenas 3,4% das tarefas em uma tentativa ([Mini Frontier Lab](https://arxiv.org/abs/2612.17333)). Nenhum desses números foi reproduzido de forma independente nesta consolidação.

## Infraestrutura e dados

A Soluna e a Applied Digital fecharam em 11 de dezembro a joint venture Dorothy 3, com participação de 49% e 51%, e uma subsidiária assinou contrato de locação de dez anos com a ChronoScale para um centro de dados de mais de 52 MW de capacidade crítica perto de Silverton, no Texas ([Soluna, Dorothy 3](https://solunacomputing.com/news/soluna-and-applied-digital-dorothy-3-joint-venture)). O valor total de aluguel base no prazo inicial é de aproximadamente 1,053 bilhão de dólares, e a instalação será alimentada em parte pelo parque eólico Briscoe Wind, de 150 MW, comprado pela Soluna em abril. A ChronoScale informou que o espaço atenderá um hyperscaler americano que usa sistemas NVIDIA. O comunicado prevê até mil trabalhadores no pico da construção e 21 empregos permanentes, números que são projeção da própria empresa.

A Giga Energy captou 465 milhões de dólares para centros de dados de IA, segundo relato da Quartz de 9 de dezembro com base em informações da Bloomberg ([Quartz, Giga Energy](https://qz.com/giga-energy-465-million-ai-data-centers-120926)). O pacote combina 155 milhões em ações, rodada liderada pela CIV, e 310 milhões em dívida. A empresa é ex mineradora de bitcoin e destina o financiamento à construção e à ampliação da capacidade de seus centros. A reportagem depende de fonte secundária, e os termos não foram confrontados com um anúncio primário da companhia.

## Pesquisa

O Google DeepMind apresentou em 10 de dezembro o AlphaFold Kinome, modelo de biologia molecular construído sobre o AlphaFold 3 que prevê quais quinases modificam sítios específicos de proteínas, com o objetivo de mapear redes de sinalização celular ([DeepMind, AlphaFold Kinome](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)). Em parceria com o EMBL EBI, o grupo disponibilizou mais de 150 milhões de previsões para humanos e cinco organismos modelo no banco AlphaFold, com pontuações de confiança por interação e por sítio. Em sítios humanos não vistos, a quinase conhecida aparece em média entre as doze primeiras de 372 candidatas, contra as 33 primeiras em triagens úmidas de peptídeos. O DeepMind afirma que mais de 95% dos sítios de fosforilação conhecidos ainda não têm quinase identificada, e que as quatro camadas de maior confiança cobrem cerca de 80% dos sítios humanos catalogados. Uma interação molecular plausível não prova que as proteínas se encontram no lugar e no momento certos, então a previsão serve para priorizar experimentos e não substitui validação em laboratório.

O mesmo conjunto de preprints que alimentou a seção de avaliação mostra um padrão comum em pesquisa agêntica: a tarefa passou a incluir software de domínio, arquivos persistidos e verificação de saída, e é nesse limite que as taxas de sucesso caem. AI4Sci Bench e Mini Frontier Lab medem ciclos completos em vez de respostas isoladas, e ambos reportam taxas baixas mesmo para modelos de fronteira. Esse contraste com demonstrações de ferramentas é o dado mais útil da semana para quem decide onde aplicar agentes em fluxos científicos.

## Regulação

O presidente dos Estados Unidos assinou em 11 de dezembro um memorando para ampliar o uso de inteligência artificial na defesa cibernética federal e aumentar a quantidade de informações sobre incidentes que as empresas compartilham, segundo reportagem da Bloomberg Law baseada em autoridades da administração ([Bloomberg Law, memorando presidencial](https://news.bloomberglaw.com/ip-law/trump-signs-memo-to-boost-use-of-ai-to-protect-federal-networks)). O texto exige que agências governamentais usem IA para varrer sistemas baseados em software. A medida aparece depois de uma sequência de ataques, muitos deles assistidos por IA, e de falhas técnicas que reduziram a confiança em sistemas digitais. A reportagem não publica o texto integral do memorando, então detalhes de prazos e de obrigatoriedade para o setor privado não podem ser afirmados a partir desta fonte.

O governador da Califórnia, Gavin Newsom, dirigiu em 11 de dezembro que agências estaduais se preparem para implementar um conjunto de regras propostas de segurança de IA, incluindo limites a modelos autoaprimoráveis e autorização do estado para desligar sistemas considerados perigosos ([Bloomberg Government, ordem de Newsom](https://news.bgov.com/bloomberg-government-news/newsom-orders-agencies-to-prepare-for-proposed-ai-safety-rules)). A ordem executiva foi emitida nas últimas semanas do mandato e segue uma estrutura de segurança apresentada pelo governador em Washington no mês anterior. A cobertura acessível traz o cabeçalho e o lede, sem o texto da ordem, portanto os mecanismos de aplicação e os prazos permanecem fora do que pode ser verificado aqui.

## Open source

O post da Hugging Face de 7 de dezembro descreve adaptadores LoRA treinados dentro de seis harnesses de codificação com o Inkling 2 Mini, deixando os pesos base congelados ([Hugging Face, adaptadores de harness](https://huggingface.co/blog/harness-adapters-for-all)). No Terminal-Bench 2.1 com limite de uma hora por tentativa, o adaptador treinado no Pi resolveu 70,8% das 89 tarefas em ao menos uma de três tentativas, contra 56,2% do modelo base. Com quatro horas, o modelo base alcançou taxa semelhante, enquanto o adaptador continuou usando menos tokens de saída e menos chamadas de ferramenta. O resultado depende do harness, do esforço de raciocínio, do prazo e da medida de sucesso. O inventário UltraTerminal e as receitas de treinamento foram publicados, e a empresa relata cerca de 200 execuções sob a tag de adaptadores de harness no Hub.

O Grafana liberou em 10 de dezembro o O11y-1 Flash, modelo de 27 bilhões de parâmetros com pesos abertos ajustado para observabilidade, e colocou o Gavel-1 em preview privado para julgar se um agente concluiu uma tarefa ([Grafana, novidades](https://grafana.com/whats-new/)). O O11y-1 Flash foi ajustado a partir do Qwen3.8-27B com 11.976 turnos de assistente retirados de sessões reais do próprio Grafana, em versões BF16 e FP8 sob licença Apache 2.0. A empresa informa 52 acertos de 64 tarefas em todas as três tentativas no o11y-bench, contra 41 do melhor Qwen3.8-27B no ranking oficial. O Gavel-1 Flash e o Gavel-1 Nano têm pesos abertos, e a empresa reporta 88 contra 66 do modelo anterior em uma banca interna de 94 tarefas, com custo estimado de um quarto por sessão. Os números vêm da própria Grafana e não de repetição independente.

## Produtos

O Nano Banana 3 foi anunciado em 8 de dezembro com foco em edição de imagens existentes ([Google, Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)). O modelo isola objetos a partir de um toque ou descrição, divide uma imagem plana em fundo, objetos e texto, recolora com código hexadecimal e produz fundos transparentes. Saídas em SVG pela API ou pelo Google Flow podem conter texto editável e efeitos de cena, e as imagens carregam marcação SynthID e C2PA. A disponibilidade muda conforme o produto e o plano: o acesso ao consumidor aparece no aplicativo Gemini e em outros produtos Google, enquanto a API é paga. A empresa afirma consistência de personagens entre turnos, descrição que não foi testada de forma independente nesta edição.

O Gemini Transcribe Live 1 e o Gemini Transcribe 1 chegaram em 10 de dezembro ([Google, Gemini Transcribe](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)). O modelo ao vivo mira agentes de voz em streaming e áudio telefônico comprimido a 8 kHz, e o modelo em lote processa gravações de até oito horas com marcação de tempo por palavra. Ambos aceitam até mil termos personalizados. A separação de até oito falantes vale para gravações com menos de 15 minutos, e não para as fitas longas. O Google informa 2,6% de taxa de erro de palavras em streaming e 2,2% em transcrição não ao vivo na Artificial Analysis, além de 88 e 93 idiomas respectivamente, números divulgados pela empresa e específicos das bancas citadas.

## IA multimodal

O Magenta RealTime 3 foi publicado em 8 de dezembro como modelo de música ao vivo com pesos abertos, treinado para acompanhar um instrumento ou uma voz em tempo real ([Magenta, RealTime 3](https://magenta.withgoogle.com/magenta-realtime-3)). O sistema é audio para audio em modo full duplex, processa o fluxo de entrada continuamente e prevê 320 milissegundos à frente para compensar coleta de quadros, codificação, inferência, decodificação e saída de áudio. Roda localmente em Apple Silicon pelo motor em C++ e MLX, com quadros de 40 milissegundos e quantização de 8 bits. O modelo de 2,3 bilhões de parâmetros usa codificador causal com atenção cruzada para o áudio de entrada e um descritor de papel para gerar parte complementar em vez de copiar o instrumento. A equipe aponta planejamento de estruturas musicais longas como trabalho futuro, o que define o limite da ferramenta.

A semana também aproximou texto, imagem, vídeo e áudio em um mesmo modelo. O GPT-6.3 Astra passou a documentar compreensão de áudio e ferramenta de vídeo junto com raciocínio persistente, o Nano Banana 3 passou a editar camadas de imagem e texto vetorial, e o Gemini Transcribe separou chamadas ao vivo de fitas longas. Nenhuma dessas três frentes foi submetida a teste independente de multimodalidade nesta consolidação. O que os anúncios permitem afirmar são capacidades documentadas e condições de uso, não qualidade comparativa entre produtos.

## Conclusões

O tema que atravessa a semana é o deslocamento da avaliação do modelo para o fluxo de trabalho. Os agentes da Google e da Anthropic ganharam superfícies persistentes, a LangChain empacotou o runtime que sustenta essa persistência, e a RSA mediu o custo de não conseguir desligar um agente comprometido. Do lado da pesquisa, as bancas AI4Sci Bench e Mini Frontier Lab medem ciclos completos e encontram taxas baixas mesmo entre modelos de fronteira, enquanto os adaptadores da Hugging Face e os modelos do Grafana mostram que especializar uma parte do fluxo pode ser mais produtivo do que trocar o modelo inteiro.

Três limites permanecem. Primeiro, os números de desempenho de fabricantes e de autores de preprints não foram reproduzidos de modo independente. Segundo, comunicados com linguagem prospectiva, como os da Zscaler e da Soluna, não estabelecem adoção ou resultado medido. Terceiro, itens relevantes sem fonte primária verificável, entre eles a suposta campanha com o framework Cairn, a divulgação da Letta sobre chaves BYOK e a avaliação do Kimi K3.1 Pro pelo AISI britânico, ficaram de fora por falta de publicação consultável do autor dentro da janela. A próxima consolidação deve reexaminar esses três assuntos se as páginas originais aparecerem.

## Fontes por tema

### Agentes e governança

- https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/
- https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent
- https://claude.com/resources/articles/claude-duet-waitlist-lifted
- https://www.langchain.com/blog/langsmith-managed-agents

### Modelos e pesos abertos

- https://developers.openai.com/api/docs/models/gpt-6.3-astra
- https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra

### Segurança

- https://www.rsa.com/news/press-releases/nearly-80-of-organizations-need-more-than-an-hour-to-stop-a-compromised-agent/
- https://devin.ai/blog/red-teaming
- https://docs.devin.ai/security/red-teaming
- https://www.zscaler.com/press/zscaler-unveils-new-innovations-secure-agentic-enterprise

### Ferramentas e engenharia

- https://thinkingmachines.ai/news/tinker-serving/
- https://tinker-docs.thinkingmachines.ai/tinker/serving/reliability/
- https://flora.ai/blog/introducing-ivy

### Avaliação

- https://arxiv.org/abs/2612.11711
- https://arxiv.org/abs/2612.11614
- https://arxiv.org/abs/2612.11599
- https://arxiv.org/abs/2612.13502
- https://arxiv.org/abs/2612.13448
- https://arxiv.org/abs/2612.13675
- https://arxiv.org/abs/2612.15367
- https://arxiv.org/abs/2612.15475
- https://arxiv.org/abs/2612.17231
- https://arxiv.org/abs/2612.17271
- https://arxiv.org/abs/2612.17333

### Infraestrutura e dados

- https://solunacomputing.com/news/soluna-and-applied-digital-dorothy-3-joint-venture
- https://qz.com/giga-energy-465-million-ai-data-centers-120926

### Pesquisa

- https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/

### Regulação

- https://news.bloomberglaw.com/ip-law/trump-signs-memo-to-boost-use-of-ai-to-protect-federal-networks
- https://news.bgov.com/bloomberg-government-news/newsom-orders-agencies-to-prepare-for-proposed-ai-safety-rules

### Open source

- https://huggingface.co/blog/harness-adapters-for-all
- https://grafana.com/whats-new/
- https://thinkingmachines.ai/news/inkling-2-mini-base/
- https://thinkingmachines.ai/model-card/inkling-2-mini-base/

### Produtos

- https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
- https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/

### IA multimodal

- https://magenta.withgoogle.com/magenta-realtime-3