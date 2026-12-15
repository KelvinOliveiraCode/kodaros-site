# The Weekly Signal 2026-W50

Period: December 7 to 13, 2026, America/Sao_Paulo time zone. ISO week 2026-W50.

Selection criteria. The daily collections folder did not exist when this consolidation began. The fallback search fully covered the December 7 to 13 interval across agents, models, security, tools, evaluation, infrastructure, research, regulation, open source, products, data and engineering, and multimodality. 61 candidates were gathered. Deduplication by subject removed 12 repeated items across days and aggregators. Verification removed 13 items, including links blocked by paywall or bot wall, pages that did not respond, and claims without an identifiable publication by the author. 36 sources remained, all with verifiable date and authorship. Numbers attributed to manufacturers and research groups appear as statements by whoever published them. Preprint results are presented as reported by the authors, without independent reproduction. No inference was promoted to fact in this edition.

## Agents and governance

Google announced on December 9 the global expansion of the Gemini agent for enterprises. The same agent can be invoked on the web, on mobile, on the command line, and inside Workspace, including in the Gmail AI inbox, with memory, context, and skills synchronized across surfaces ([Google, expansion of the agent](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/), [Google Cloud, agent news](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)). Execution continues in the cloud after the user closes the device, and a governed catalog lets users publish an already validated process as a reusable skill, executed under each user's permissions. The company put in preview the minis, specialized agents scoped to one person or one team, and describes integrations with Jira, Microsoft 365, Salesforce, ServiceNow, and Slack through connectors and through the MCP protocol. Google states that almost 90% of the Fortune 100 uses Gemini and that it sold more than 100 million seats for knowledge work, figures that are statements by the company itself. Distribution is phased, and the residency and compliance controls for regulated sectors were scheduled for early 2027, so the announcement does not imply immediate availability on all plans.

Anthropic removed Claude Duet from closed preview on December 10 and opened the proactive agent, without a waitlist, to the Pro, Max, Ultra, and Team plans in more than 150 countries ([Anthropic, Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted)). The agent runs on iOS, Android, macOS, and the web, uses a virtual machine and a cloud browser to continue tasks with the user's device turned off, and now displays a browser the person can take over alongside a tasks tab. The company says it reduced unnecessary approval requests and kept checks for higher risk actions. The European Economic Area, the United Kingdom, and Switzerland remain outside the release, and the Enterprise plan depends on a private beta. The agent shares the usage limits of Claude and Claude Code, which prevents reading the lifting of the waitlist as unlimited background work.

LangChain launched LangSmith Managed Agents on December 9, a package that joins the Deep Agents harness to the LangSmith Agent Server, with memory, scheduling, authentication, durable execution, recovery after failure, human interruption, and channels such as Slack and email ([LangChain, Managed Agents](https://www.langchain.com/blog/langsmith-managed-agents)). The platform runs on LangChain cloud, on client cloud, or in on premises installation, and exposes an agent registry, network allowlists, audit trails, tool controls, and shutdown buttons. Teams prototype in natural language in Studio and export the result in Python or TypeScript. The free access offer to LangSmith Plus runs until year end and should not be read as a promise of cost free operation, because the price of calls to the underlying models and services remains separate.

## Models and open weights

OpenAI current documentation describes GPT-6.3 Astra for complex coding, visual design, and research, with direct audio comprehension, a video comprehension tool, and persistent reasoning across tool calls ([OpenAI, GPT-6.3 Astra model](https://developers.openai.com/api/docs/models/gpt-6.3-astra), [OpenAI, GPT-6.3 guide](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra)). The window is 1.05 million tokens, and persistent mode allows working on a task for up to 24 hours, which is a capacity limit and not a guarantee of completion. Reasoning effort levels range from low to maximum and are configured separately from persistent mode. There is support for fast mode and not for ultrafast mode. The documentation applies different rates to long context and to processing levels, so the nominal price per million tokens does not represent the cost of a real workload.

Thinking Machines Lab released Inkling 2 Mini Base on December 11, the initial training checkpoint that originated the Inkling 2 Mini assistant, with open weights under the Apache 2.0 license ([Thinking Machines, Inkling 2 Mini Base](https://thinkingmachines.ai/news/inkling-2-mini-base/)). The model accepts text and images and produces text, with 26.4 billion parameters in total, 5.4 billion active when repeated layers are counted, and 3.4 billion active in a single pass. The distinction matters when comparing architectures. The model card describes use in research and fine tuning, warns against direct application as a production chat, and states that there was no safety training after initial training, in addition to not publishing an isolated benchmark for the base model ([Inkling 2 Mini Base model card](https://thinkingmachines.ai/model-card/inkling-2-mini-base/)). The release allows comparing behavior before and after fine tuning, without reducing the cost of hardware and evaluation.

## Security

RSA published the 2027 RSA ID IQ report on security risks in AI agents on December 7, with 2,551 technology, security, identity, and compliance leaders in nine countries ([RSA, ID IQ report](https://www.rsa.com/news/press-releases/nearly-80-of-organizations-need-more-than-an-hour-to-stop-a-compromised-agent/)). According to the research, 78.6% of organizations take one hour or more to revoke access of a compromised agent, or cannot do so. The reported incident rate rises from 19% among those operating fewer than one hundred agents to 64% among those operating more than ten thousand. Among organizations that take more than one week to revoke access, 70% report an incident, versus 22% of those that revoke in less than one hour. The sample also indicates that 40.7% have already had an incident caused by an agent, 53.3% deploy agents faster than they can protect them, and only 33% keep more than half of agents linked to an identifiable person. The numbers are self reports by respondents and not a measurement of real incidents, but the design allows comparing slow and fast containment within the same sample.

Cognition opened Devin Red Teaming on December 7, a service that tests systems in production with an agent swarm, requires verification of ownership of the target, delivers video and reproduction steps for each finding, and opens pull requests with fixes, retesting the target after the patch ([Cognition, Devin Red Teaming](https://devin.ai/blog/red-teaming), [documentation](https://docs.devin.ai/security/red-teaming)). The company states it disclosed hundreds of high severity vulnerabilities and offers one free scan per organization until January 2027. A customer testimonial reported zero false positives, a claim specific to that environment and not a general property of the product. Independent evaluation remains necessary: a confirmed vulnerability does not make the proposed fix code correct.

Zscaler announced a set of security features for agents on December 9, with discovery of agents on endpoints, servers, and containers, threat detection, and blocking of malicious actions ([Zscaler, security for the agentic enterprise](https://www.zscaler.com/press/zscaler-unveils-new-innovations-secure-agentic-enterprise)). The package includes Agent Time Machine, which reconstructs and replays an agent activity for investigation, integration with third party cyber models for attack path search, and protection against attacks in audio flows with the NVIDIA Nemotron 3.5 ASR model. The company frames the capabilities as a response to an attack surface that grows with agents and cites OpenAI as a partner through the Daybreak Defense network. The release carries prospective language about adoption and performance, without measured in customer results at the publication date.

## Tools and engineering

Thinking Machines Lab started the public beta of Tinker Serving on December 9, which takes a customized checkpoint from the training stage into an inference API without exporting weights or managing a separate deployment ([Thinking Machines, Tinker Serving](https://thinkingmachines.ai/news/tinker-serving/)). The initial list includes Inkling 2 Small and Mini, variants of GLM-5.3, DeepSeek-V4.1-Flash, Qwen3.8-27B, and Qwen4-35B-A3B. The APIs follow the OpenAI and Anthropic formats, and the streaming inference SDK exposes tokens and per token log probabilities. The company states that beta inference has the same price as common Tinker sampling and that prompts and outputs are not used in training. The 99.9% monthly availability goal appears in the documentation as a goal, not as a service level agreement, with exclusion of images and scheduled downtime ([reliability documentation](https://tinker-docs.thinkingmachines.ai/tinker/serving/reliability/)).

FLORA launched Ivy on December 10, a creative assistant that works inside Figma, Photoshop, Illustrator, InDesign, After Effects, Premiere, DaVinci Resolve, and Blender and returns the work in layered editable files ([FLORA, Ivy](https://flora.ai/blog/introducing-ivy)). The published examples include reconstructing a screenshot as a design file, generating versions of a campaign with still editable text, and assembling a composition in After Effects from a static layout. The company says the tool is free and available on Mac with Apple Silicon, with Windows, web, and mobile announced for later. The claim does not specify which models or operations are exempt from charging. The verifiable point is the delivery format, which preserves layers and editable text in the source application, not a measurement of result quality.

## Evaluation

Three preprints from December 7 shift evaluation from the isolated model to the agent decision. Action Decision Models trains an action selector with comparisons of short continuations and reports 60.1% success on OSWorld Verified when combining the selector with a Qwen3.5-9B actor, with a four million parameter head equivalent to a four billion decoder on web tasks with about 40% fewer floating point operations ([ADM](https://arxiv.org/abs/2612.11711)). When Knowledge Goes Stale presents WebArena Drift, which changes interface elements and transitions without changing the task, and finds about one quarter of prior memory entries classified as stale after the changes, with the MemoryRepair method distinguishing selective revision from blind accumulation ([WebArena Drift](https://arxiv.org/abs/2612.11614)). Beyond Error Detection separates detecting an error in tool choice from knowing whether invoking a larger model helps, counting repairs, repeated failures, and correct decisions that the intervention ruins ([Beyond Error Detection](https://arxiv.org/abs/2612.11599)). These are author results on specific benchmarks, not a guarantee of behavior in another system.

The AI4Sci Bench benchmark gathers 100 analysis tasks contributed by researchers from more than ten universities, institutes, and national laboratories, in which the agent receives data, domain software, and a time limit, and a verifier reruns the code and compares outputs with sealed references ([AI4Sci Bench](https://arxiv.org/abs/2612.13502)). Among seven frontier models, the best passed 24.3% of isolated attempts, and 31 tasks were solved by no model. OfficeRL creates a reinforcement environment for editing Word, Excel, and PowerPoint with 675 executable rules over Office Open XML files and a deterministic evaluator that checks results and file integrity, with gains of 20.0 points on PPT Eval and 18.8 on SpreadsheetBench Verified over the base Qwen3.5-9B model ([OfficeRL](https://arxiv.org/abs/2612.13448)). OSCP extracts state changes from successful trajectories and uses them as an auxiliary signal, with 84.6% on ALFWorld and 73.9% on WebShop for a Qwen2.5-7B, in addition to 40.6% fewer collected rollouts to reach a defined threshold on ScienceWorld ([OSCP](https://arxiv.org/abs/2612.13675)).

The second half of the week brought evaluations of long context, cost, and recovery. CATCH compares context routes in trajectories from 32 thousand to 128 thousand tokens and shows that active context routes that commit information before the question reach from 0% to 26.3% compound success on example pairs, versus 81.3% to 98.8% for raw history retrieval after the question, with different access conditions between routes ([CATCH](https://arxiv.org/abs/2612.15367)). CLEER-Text proposes estimating inference energy in closed models through prunings of open models and architectural proxies, reporting mean and standard deviation instead of a single number, which makes the uncertainty of the estimate explicit ([CLEER-Text](https://arxiv.org/abs/2612.15475)). Typed Plans, Lightweight Judges uses a small planner with a structured plan and probabilistic verification, invoking a larger editor only when the verifier signals a problem, with relevance of 91.2 versus 91.8 for the compared system and 9.5 times fewer revision calls on BFCL Non Live ([Typed Plans](https://arxiv.org/abs/2612.17231)). Intervened Partial Replay redesigns a long trajectory and proposes localized corrections near the failure point, with another agent and sampling of the best of N ([Intervened Partial Replay](https://arxiv.org/abs/2612.17271)). Mini Frontier Lab evaluates 29 open research tasks with real training stacks and an eight GPU node, linking initial training, intermediate training, supervised fine tuning, reinforcement, and reinforcement with human feedback, and the best of eight models reached the thresholds defined by specialists in only 3.4% of tasks in one attempt ([Mini Frontier Lab](https://arxiv.org/abs/2612.17333)). None of these numbers was independently reproduced in this consolidation.

## Infrastructure and data

Soluna and Applied Digital closed the Dorothy 3 joint venture on December 11, with 49% and 51% stakes, and a subsidiary signed a ten year lease contract with ChronoScale for a data center of more than 52 MW of critical capacity near Silverton, Texas ([Soluna, Dorothy 3](https://solunacomputing.com/news/soluna-and-applied-digital-dorothy-3-joint-venture)). The total base rent value over the initial term is approximately 1.053 billion dollars, and the facility will be powered in part by the Briscoe Wind park, of 150 MW, bought by Soluna in April. ChronoScale stated that the space will serve a US hyperscaler that uses NVIDIA systems. The release foresees up to one thousand workers at the construction peak and 21 permanent jobs, numbers that are projections by the company itself.

Giga Energy raised 465 million dollars for AI data centers, according to a Quartz report of December 9 based on Bloomberg information ([Quartz, Giga Energy](https://qz.com/giga-energy-465-million-ai-data-centers-120926)). The package combines 155 million in equity, a round led by CIV, and 310 million in debt. The company is a former bitcoin miner and directs the financing to construction and capacity expansion of its centers. The reporting depends on a secondary source, and the terms were not checked against a primary company announcement.

## Research

Google DeepMind presented AlphaFold Kinome on December 10, a molecular biology model built on AlphaFold 3 that predicts which kinases modify specific protein sites, with the goal of mapping cellular signaling networks ([DeepMind, AlphaFold Kinome](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)). In partnership with EMBL EBI, the group made available more than 150 million predictions for humans and five model organisms in the AlphaFold database, with confidence scores per interaction and per site. On unseen human sites, the known kinase appears on average among the first twelve of 372 candidates, versus the first 33 in wet peptide screens. DeepMind states that more than 95% of known phosphorylation sites still have no identified kinase, and that the four highest confidence tiers cover about 80% of cataloged human sites. A plausible molecular interaction does not prove that the proteins meet at the right place and time, so the prediction serves to prioritize experiments and does not replace laboratory validation.

The same set of preprints that fed the evaluation section shows a common pattern in agentic research: the task came to include domain software, persisted files, and output verification, and it is at that boundary that success rates fall. AI4Sci Bench and Mini Frontier Lab measure complete cycles instead of isolated answers, and both report low rates even for frontier models. That contrast with tool demonstrations is the most useful datum of the week for those deciding where to apply agents in scientific workflows.

## Regulation

The President of the United States signed a memorandum on December 11 to expand the use of artificial intelligence in federal cyber defense and increase the amount of incident information that companies share, according to Bloomberg Law reporting based on administration authorities ([Bloomberg Law, presidential memorandum](https://news.bloomberglaw.com/ip-law/trump-signs-memo-to-boost-use-of-ai-to-protect-federal-networks)). The text requires government agencies to use AI to scan software based systems. The measure appears after a sequence of attacks, many of them AI assisted, and technical failures that reduced trust in digital systems. The reporting does not publish the full text of the memorandum, so deadline and mandate details for the private sector cannot be stated from this source.

The governor of California, Gavin Newsom, directed on December 11 that state agencies prepare to implement a set of proposed AI safety rules, including limits on self improving models and state authorization to shut down systems considered dangerous ([Bloomberg Government, Newsom order](https://news.bgov.com/bloomberg-government-news/newsom-orders-agencies-to-prepare-for-proposed-ai-safety-rules)). The executive order was issued in the last weeks of the term and follows a safety structure presented by the governor in Washington in the previous month. The accessible coverage brings the headline and the lede, without the text of the order, therefore enforcement mechanisms and deadlines remain outside what can be verified here.

## Open source

The Hugging Face post of December 7 describes LoRA adapters trained inside six coding harnesses with Inkling 2 Mini, leaving the base weights frozen ([Hugging Face, harness adapters](https://huggingface.co/blog/harness-adapters-for-all)). On Terminal-Bench 2.1 with a one hour limit per attempt, the adapter trained on Pi solved 70.8% of the 89 tasks in at least one of three attempts, versus 56.2% for the base model. With four hours, the base model reached a similar rate, while the adapter continued using fewer output tokens and fewer tool calls. The result depends on the harness, the reasoning effort, the deadline, and the success measure. The UltraTerminal inventory and the training recipes were published, and the company reports about 200 runs under the harness adapters tag on the Hub.

Grafana released O11y-1 Flash on December 10, a 27 billion parameter model with open weights tuned for observability, and put Gavel-1 in private preview to judge whether an agent completed a task ([Grafana, news](https://grafana.com/whats-new/)). O11y-1 Flash was tuned from Qwen3.8-27B with 11,976 assistant turns taken from real Grafana sessions, in BF16 and FP8 versions under the Apache 2.0 license. The company reports 52 correct answers out of 64 tasks in all three attempts on o11y-bench, versus 41 for the best Qwen3.8-27B in the official ranking. Gavel-1 Flash and Gavel-1 Nano have open weights, and the company reports 88 versus 66 for the previous model on an internal benchmark of 94 tasks, with an estimated cost of one quarter per session. The numbers come from Grafana itself and not from independent repetition.

## Products

Nano Banana 3 was announced on December 8 with focus on editing existing images ([Google, Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)). The model isolates objects from a tap or description, splits a flat image into background, objects, and text, recolors with a hexadecimal code, and produces transparent backgrounds. Outputs in SVG through the API or through Google Flow can contain editable text and scene effects, and the images carry SynthID and C2PA marking. Availability changes by product and plan: consumer access appears in the Gemini app and in other Google products, while the API is paid. The company states character consistency across turns, a claim that was not independently tested in this edition.

Gemini Transcribe Live 1 and Gemini Transcribe 1 arrived on December 10 ([Google, Gemini Transcribe](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)). The live model targets voice agents in streaming and compressed telephone audio at 8 kHz, and the batch model processes recordings of up to eight hours with per word timestamping. Both accept up to one thousand custom terms. Diarization of up to eight speakers applies to recordings shorter than 15 minutes, not to the long tapes. Google reports a 2.6% word error rate in streaming and 2.2% in non live transcription on Artificial Analysis, in addition to 88 and 93 languages respectively, numbers disclosed by the company and specific to the cited benchmarks.

## Multimodal AI

Magenta RealTime 3 was published on December 8 as a live music model with open weights, trained to accompany an instrument or a voice in real time ([Magenta, RealTime 3](https://magenta.withgoogle.com/magenta-realtime-3)). The system is audio to audio in full duplex mode, processes the input stream continuously, and predicts 320 milliseconds ahead to compensate for frame collection, encoding, inference, decoding, and audio output. It runs locally on Apple Silicon through the C++ and MLX engine, with 40 millisecond frames and 8 bit quantization. The 2.3 billion parameter model uses a causal encoder with cross attention for the input audio and a role descriptor to generate a complementary part instead of copying the instrument. The team points to planning of long musical structures as future work, which defines the limit of the tool.

The week also brought text, image, video, and audio together in the same model. GPT-6.3 Astra came to document audio comprehension and a video tool together with persistent reasoning, Nano Banana 3 came to edit image layers and vector text, and Gemini Transcribe separated live calls from long tapes. None of these three fronts was submitted to independent multimodal testing in this consolidation. What the announcements allow stating are documented capabilities and conditions of use, not comparative quality between products.

## Conclusions

The theme that runs through the week is the shift of evaluation from the model to the workflow. The Google and Anthropic agents gained persistent surfaces, LangChain packaged the runtime that sustains this persistence, and RSA measured the cost of being unable to shut down a compromised agent. On the research side, the AI4Sci Bench and Mini Frontier Lab benchmarks measure complete cycles and find low rates even among frontier models, while the Hugging Face adapters and the Grafana models show that specializing part of the workflow can be more productive than replacing the entire model.

Three limits remain. First, the performance numbers of manufacturers and preprint authors were not independently reproduced. Second, releases with prospective language, such as those of Zscaler and Soluna, do not establish adoption or measured outcome. Third, relevant items without a verifiable primary source, among them the alleged campaign with the Cairn framework, the Letta disclosure about BYOK keys, and the evaluation of Kimi K3.1 Pro by the British AISI, were left out for lack of a consultable publication by the author within the window. The next consolidation should reexamine these three subjects if the original pages appear.

## Sources by theme

### Agents and governance

- https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/
- https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent
- https://claude.com/resources/articles/claude-duet-waitlist-lifted
- https://www.langchain.com/blog/langsmith-managed-agents

### Models and open weights

- https://developers.openai.com/api/docs/models/gpt-6.3-astra
- https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra

### Security

- https://www.rsa.com/news/press-releases/nearly-80-of-organizations-need-more-than-an-hour-to-stop-a-compromised-agent/
- https://devin.ai/blog/red-teaming
- https://docs.devin.ai/security/red-teaming
- https://www.zscaler.com/press/zscaler-unveils-new-innovations-secure-agentic-enterprise

### Tools and engineering

- https://thinkingmachines.ai/news/tinker-serving/
- https://tinker-docs.thinkingmachines.ai/tinker/serving/reliability/
- https://flora.ai/blog/introducing-ivy

### Evaluation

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

### Infrastructure and data

- https://solunacomputing.com/news/soluna-and-applied-digital-dorothy-3-joint-venture
- https://qz.com/giga-energy-465-million-ai-data-centers-120926

### Research

- https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/

### Regulation

- https://news.bloomberglaw.com/ip-law/trump-signs-memo-to-boost-use-of-ai-to-protect-federal-networks
- https://news.bgov.com/bloomberg-government-news/newsom-orders-agencies-to-prepare-for-proposed-ai-safety-rules

### Open source

- https://huggingface.co/blog/harness-adapters-for-all
- https://grafana.com/whats-new/
- https://thinkingmachines.ai/news/inkling-2-mini-base/
- https://thinkingmachines.ai/model-card/inkling-2-mini-base/

### Products

- https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
- https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/

### Multimodal AI

- https://magenta.withgoogle.com/magenta-realtime-3
