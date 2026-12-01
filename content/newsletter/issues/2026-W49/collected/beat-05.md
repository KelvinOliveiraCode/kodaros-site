# Beat 05: notícias de infraestrutura de IA, inferência e hospedagem de agentes

Período coberto: 24 de novembro de 2026 a 1 de dezembro de 2026
Coletor: Kodaros
Arquivo: beat-05.md

Método: cada item foi lido na página de origem; datas e URLs foram conferidas contra o intervalo. Fontes primárias foram usadas sempre que o conteúdo publicou os dados diretamente (demonstrativos da Baidu, páginas de preço das nuvens, comunicado da SemiAnalysis reproduzido na imprensa). Nenhuma afirmação foi inventada.

## Item 1
Título: The GPU Daily edição 134 resume infraestrutura de IA de 24 de novembro
Data: 25 de novembro de 2026, cobertura de 24 de novembro de 2026
Fonte: The GPU Daily (thegpu.ai), Ben Baldieri
URL: https://thegpu.ai/p/gpu-daily-2026-11-25
Resumo técnico e impacto:
1. A edição cobre a camada física da IA do dia 24 de novembro: a Applied Digital colocou em serviço os primeiros 25 MW de um prédio de 150 MW em Polaris Forge 2, Dakota do Norte, com base-build concluído e contrato de aluguel de 18 anos com um hiperescaler assinado em 23 de novembro.
2. A VAST Data lançou o VAST Takeoff, software gratuito para nuvens de IA qualificadas, até 5 PB por um ano ou 1 PB por cinco anos, condicionado à compra de hardware por parceiros da VAST, reduzindo o custo de entrada de novas nuvens de GPU.
3. A plataforma de agentes remotos do iFood executou mais de 25 mil tarefas de codificação em 15 mil repositórios, consumindo mais de 27 bilhões de tokens a um custo médio de inferência de 0,04 dólar por execução.
4. A Amazon adquiriu a Decart por cerca de 7,5 bilhões de dólares; o Optimisation Stack da Decart roda modelos em chips não NVIDIA, incluindo Trainium da AWS.
5. Impacto operacional: mais capacidade de data center e software de nuvem barato ampliam a oferta de servidores de IA. Impacto financeiro: custo de inferência por execução muito baixo no iFood e maior pressão de preço sobre a NVIDIA com aceleradores Trainium mais otimizados.

## Item 2
Título: Trainium3 da Amazon leva 2,28 vezes mais desempenho por dólar no teste de agentes AgentX
Data: 26 de novembro de 2026; SemiAnalysis divulgou em 25 de novembro de 2026
Fonte: UrduPoint, com base na SemiAnalysis
URL: https://www.urdupoint.com/technology/en/detail/artificial-intelligence/amazon-trainium3-shows-cost-edge-over-nvidia-in-agent-test-7898.html
Resumo técnico e impacto:
1. A SemiAnalysis submeteu os primeiros resultados da Trainium3 UltraServer da Amazon ao benchmark AgentX, que simula sessões reais de agentes com contextos longos, reuso de texto anterior e bursts de subagentes.
2. Em um ponto de operação, a Trainium3 entregou 2,28 vezes mais desempenho por dólar que o GB300 e o B300 da NVIDIA e o MI355X da AMD.
3. O modelo de custo da SemiAnalysis estima 1,05 dólar por hora de chip na Trainium3 contra 2,31 dólares no GB300; valores de aluguel público podem divergir.
4. Os dados são uma prévia oficial e podem mudar após validação completa; os sistemas Vera Rubin da NVIDIA não entraram nesta comparação.
5. Impacto operacional: reduz o argumento de preço da NVIDIA para inferência de agentes. Impacto financeiro: o custo por hora de chip fica cerca de metade do do GB300 no modelo da SemiAnalysis, dando à AWS um dado público para acelerar adoção do Trainium.

## Item 3
Título: GPU Cloud da Baidu cresce 191 por cento no trimestre enquanto publicidade cai 22 por cento
Data: 26 de novembro de 2026
Fonte: The Inference, Vincent Jiang, com base em demonstrativos da Baidu
URL: https://theinference.org/article/baidu-published-ernie-5-5-flash-weights-under-apache-2-0-while-gpu-cloud-rental-revenue-jumped-191
Resumo técnico e impacto:
1. A Baidu publicou os pesos pós-treinados do ERNIE 5.5 Flash Preview em 24 de novembro de 2026 sob licença Apache 2.0, permitindo que qualquer pessoa rode e venda o modelo sem pagar à Baidu.
2. Os pesos gratuitos direcionam desenvolvedores à capacidade paga de GPU da Baidu, incluindo o chip de inferência Kunlunxin M100, com volume esperado para o fim de 2026.
3. No trimestre, a receita do GPU Cloud, aluguel de servidores para trabalho de IA, subiu 191 por cento ano contra ano e 43 por cento no trimestre; a AI Cloud Infra subiu 94 por cento para 8,2 bilhões de yuans.
4. O consumo de tokens de clientes externos na plataforma Qianfan saltou 1.159 por cento ano contra ano; os três maiores clientes do GPU Cloud renovaram em termos multianuais, um deles por seis vezes o período anterior.
5. Impacto operacional: o modelo de negócios da Baidu vira locadora de servidores de IA com peso aberto como isca de consumo de GPU. Impacto financeiro: margem bruta caiu de 51,7 por cento para 35,4 por cento em dois anos.

## Item 4
Título: NVIDIA obriga nuvens de IA no exterior a usar software de rastreamento de chips
Data: 1 de dezembro de 2026
Fonte: Quartz
URL: https://qz.com/nvidia-overseas-cloud-chip-tracking-fleet-intelligence-120126
Resumo técnico e impacto:
1. A NVIDIA exigirá que provedores neocloud não americanos usem a ferramenta Fleet Intelligence para verificar identidade e localização de seus chips de IA em auditorias do Bureau of Industry and Security, do Departamento de Comércio dos EUA.
2. A medida amplia a visibilidade da NVIDIA sobre clientes de nuvem especializada e busca impedir que chips terminem em data centers não autorizados.
3. Para operadoras de nuvem de IA, a mudança adiciona uma camada de conformidade operacional e pode restringir revenda ou realocação de capacidade de GPU.
4. A NVIDIA também criou funções de liderança em compliance e segurança antecipando depoimentos do CEO Jensen Huang ao Congresso.
5. Impacto operacional: mais burocracia de auditoria para nuvens de GPU fora dos EUA. Impacto financeiro: risco de restrição de capacidade para neoclouds que não cumprirem o rastreamento.

## Item 5
Título: AWS lança AgentCore Payments para agentes de compras na re:Invent
Data: 30 de novembro de 2026; lançamento em 29 de novembro de 2026
Fonte: Chip Dispatch
URL: https://chipdispatch.com/articles/aws-opens-shopping-agent-checkout-with-stripe-paypal-and-amazon-pay
Resumo técnico e impacto:
1. A AWS abriu APIs de pagamento do AgentCore para agentes de compras com Stripe, PayPal e Amazon Pay em cinco regiões: Norte da Virgínia, Ohio, Oregon, Irlanda e Paris.
2. Cada cobrança exige aprovação do comprador pelos itens e total exatos, e o AgentCore mantém registro assinado da aprovação; o agente não pode alterá-lo.
3. Os comerciantes permanecem como lojista de registro com seus provedores de pagamento, fraude e disputas; credenciais de provedor ficam dentro da identidade do AgentCore.
4. O anúncio fez parte de mais de 30 atualizações do feed What's New da AWS no fim de semana anterior à re:Invent, incluindo agentes de desktop nos WorkSpaces, OpenSearch 3.9 com coleções de vetores trilionários e otimizador de modelos do SageMaker.
5. Impacto operacional: o AgentCore vira plataforma de execução e pagamento de agentes na nuvem da AWS. Impacto financeiro: o gasto de inferência de agentes passa a ter registro e políticas de limite de gasto, tornando a conta mais previsível para comerciantes.

## Item 6
Título: re:Invent 2026 abre com foco em agentes de IA e chips Trainium
Data: 1 de dezembro de 2026; conferência aberta em 30 de novembro de 2026
Fonte: Industry Events (DIGITIMES)
URL: https://www.industryevents.com/news/aws-re-invent-2026-altman-joins-keynote-as-trainium-chips-take-centre-stage-20261201
Resumo técnico e impacto:
1. A AWS abriu sua 15ª conferência re:Invent em Las Vegas em 30 de novembro de 2026 com o tema IA agente, isto é, como as empresas colocam agentes de IA para trabalhar em escala.
2. Mais de 60 mil participantes são esperados; os chips Trainium da Amazon estiveram no centro do keynote, com participação de Sam Altman, da OpenAI.
3. O evento sinaliza que a AWS aposta em aceleradores próprios e em ferramentas de construção e execução de agentes como vetores de consumo de capacidade de GPU e inferência na nuvem.
4. Impacto operacional: expansão esperada da demanda por instâncias Trainium e serviços de hospedagem de agentes da AWS nas próximas semanas.
5. Impacto financeiro: maior consumo de aceleradores próprios pode reduzir a dependência da AWS de NVIDIA e mudar a estrutura de custo de inferência para clientes da nuvem.

## Item 7
Título: Tabela de preços de aluguel de GPU em 10 nuvens, leitura de 25 de novembro de 2026
Data: 29 de novembro de 2026; preços lidos em 25 de novembro de 2026
Fonte: 100xFounder, Ishaan Vardhan
URL: https://100xfounder.com/gpu-rental-price-per-hour/
Resumo técnico e impacto:
1. A tabela compara preços de aluguel sob demanda de H100, H200 e B200 nas páginas públicas de dez provedores, convertidos para dólar por hora de GPU.
2. O H100 varia de 2,27 dólares (mediana do marketplace Vast.ai) a 12,29 dólares (Azure ND96isr H100 v5, leste dos EUA), um intervalo de 5,4 vezes.
3. O H200 varia de 5,18 a 10,60 dólares; o B200 de 7,50 a 14,24 dólares. Nuvens de escala grande cobram máquinas de oito GPUs; o preço por GPU divide por oito.
4. Reservas de três anos reduzem o preço do Azure de 12,29 para cerca de 5,40 dólares por hora de GPU no H100; taxas, armazenamento, transferência de dados e licenças não estão incluídas.
5. Impacto operacional: ampla dispersão de preço obriga compradores a comparar unidades antes de reservar capacidade de servidor de IA. Impacto financeiro: compromisso de longo prazo corta mais da metade da taxa de entrada do H100 em nuvens de escala grande.

Verificação e notas:
Todas as datas de publicação foram lidas nas páginas das fontes e estão dentro de 24 de novembro a 1 de dezembro de 2026.
Os valores de 1,05 e 2,31 dólares por hora de chip são modelo próprio da SemiAnalysis, não preços públicos de aluguel; os valores AgentX são prévia oficial.
Gráficos e tabelas foram lidos como texto nas páginas onde publicados; não houve análise separada de imagem.
Itens encontrados mas descartados por data fora do intervalo: CoreWeave e Signal65 sobre GB200 NVL72 (18 de novembro de 2026), Qovery sobre auto-hospedagem de inferência (6 de novembro de 2026), Agents API da OpenAI (10 de setembro de 2026), cluster Nebius em Londres (6 de novembro de 2025) e matéria do Notebookcheck sobre preços de servidores NVIDIA (23 de agosto de 2026).

Total de itens coletados: 7