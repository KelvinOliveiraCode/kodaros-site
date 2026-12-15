import type { ContentPage, PanelItem } from "./content";

const p = (text: string) => [text];

export const agentesTopicsEn: PanelItem[] = [
  { title: "Concepts", href: "/agentes/conceitos", text: p("Execution loop, tools, memory, state, and handoff between agents.") },
  { title: "Terms", href: "/agentes/termos", text: p("Glossary of the vocabulary that appears in specifications, logs, and reviews.") },
  { title: "Applications", href: "/agentes/aplicacoes", text: p("Where an agent enters the process and where a person needs to review.") },
  { title: "Tools", href: "/agentes/ferramentas", text: p("Harnesses, protocols, evaluation frameworks, and observability.") },
  { title: "Guardrails", href: "/agentes/guardrails", text: p("Permissions, sandboxes, layered validation, and audit trail.") },
  { title: "Evaluation", href: "/agentes/avaliacao", text: p("Observable criteria for deciding whether an agent is ready to operate.") },
];

export const agentesMapEn: PanelItem[] = [
  { title: "Concepts", href: "/agentes/conceitos", text: p("The pieces that make up an agent: execution loop, tools, memory, state, planning, handoff, supervised autonomy, persistence, and operation with more than one agent."), meta: "Foundation" },
  { title: "Terms", href: "/agentes/termos", text: p("A glossary of the vocabulary used in agent projects. Each entry has a short explanation, designed to align teams, clients, and documentation."), meta: "Shared language" },
  { title: "Applications", href: "/agentes/aplicacoes", text: p("Business functions where an agent can work. For each one, we describe the input, the expected output, and the point at which a person reviews the result."), meta: "Scope" },
  { title: "Tools", href: "/agentes/ferramentas", text: p("Agent harnesses, protocols, evaluation, orchestration, memory, and observability. Real names, with the role each project plays in the architecture."), meta: "Implementation" },
  { title: "Guardrails", href: "/agentes/guardrails", text: p("Permissions, allowlist, sandboxes, layered validation, human approval, audit trail, and rollback. The part that decides what the agent cannot do."), meta: "Control" },
  { title: "Evaluation", href: "/agentes/avaliacao", text: p("How to measure an agent with observable criteria. Test cases, rubric, human review, and a record of what happened in each run."), meta: "Measurement" },
];

export const agentesPagesEn: Record<string, ContentPage> = {
  conceitos: {
    label: "Concepts",
    title: "The pieces of an agent",
    lead: p("An agent is made up of a few ideas that repeat across different libraries. This page separates each one so you can recognize the role of each piece before choosing an implementation."),
    sections: [
      {
        kind: "prose",
        title: "Before the definitions",
        paragraphs: [
          p("Treat an agent as a process, not as a persona. The language model takes part in the process, but it is not the whole process. What makes an agent an agent is the presence of a loop that alternates between deciding, acting in the world, and observing the result. If there is no loop, there is only a response generated at once."),
          p("The ten notions below appear in almost every project, even when the code uses different vocabulary. Recognizing these notions helps you ask the right question in a scoping meeting and find the cause of strange behavior in production."),
        ],
      },
      {
        kind: "panels",
        title: "The ten notions",
        columns: 2,
        items: [
          { title: "Agent", text: p("A program that pursues a goal within defined limits. It interprets an instruction, chooses the next action among those it has available, and uses observations from the environment to decide whether to continue or stop."), meta: "Basic unit" },
          { title: "Execution loop", text: p("The cycle that sustains the agent: receive context, generate an action, execute the action, collect the result, and repeat. The loop needs a stopping condition, otherwise the process keeps consuming resources without delivering anything."), meta: "Core mechanics" },
          { title: "Tools", text: p("Functions the agent can call to query data or cause an effect outside the model. Each tool has a name, a description, parameters, and a return value that goes back into the context. The model chooses when to make that call."), meta: "Action" },
          { title: "Memory", text: p("Information kept between steps or between runs. It can be the recent conversation history, a summary of what has already been done, or a persistent record of facts. The choice of what to keep is a design decision."), meta: "Continuity" },
          { title: "State", text: p("The current value of the variables that describe the task in progress. State is what makes it possible to resume interrupted work, because it records where the agent was and what has already been confirmed."), meta: "Resumption" },
          { title: "Planning", text: p("Decomposition of a goal into steps before or during execution. Some agents write an explicit plan, others only choose the next action. Planning does not guarantee correctness, but it makes the path inspectable."), meta: "Organization" },
          { title: "Handoff", text: p("Transfer of a task between agents or between agent and person. A good handoff carries enough context for the receiver to continue without redoing the work and without losing decisions already made."), meta: "Transfer" },
          { title: "Supervised autonomy", text: p("Operating model in which the agent advances on its own within limits, but some actions require confirmation. Autonomy is graduated: reading can be free, writing can depend on review, and publishing can require approval."), meta: "Operation" },
          { title: "Persistence", text: p("Ability to survive an interruption of the process. It requires saved state, a run identifier, and a way to resume without duplicating effects already produced."), meta: "Durability" },
          { title: "Multiagent", text: p("Arrangement with more than one agent, each with its own role, tools, and limits. The advantage appears when there are steps with different contexts. The cost appears in coordination, which needs protocol and clear responsibility."), meta: "Coordination" },
        ],
      },
      {
        kind: "prose",
        title: "How the pieces connect",
        paragraphs: [
          p("The execution loop is the center. Tools are the hands, memory and state are what it remembers, planning is the order it proposes, handoff is the exit to another executor. Supervised autonomy defines how far it can go without asking for permission. Persistence ensures it does not start from zero after a failure. Multiagent multiplies this arrangement and requires more explicit transfer rules."),
          p("When an agent fails, the useful question is not which model to use. It is which piece stopped working: the loop did not stop, the tool returned an unexpected format, the state was not saved, or the handoff lost context. This way of investigating turns strange behavior into a defect you can locate."),
        ],
      },
    ],
  },

  termos: {
    label: "Terms",
    title: "Agent glossary",
    lead: p("Vocabulary used in design, code, and review. The entries are short on purpose: they serve to align language, not to replace deeper technical reading."),
    sections: [
      {
        kind: "prose",
        title: "How to read this glossary",
        paragraphs: [
          p("A technical term is only useful when it reduces ambiguity. Here, each entry describes what the thing is and at what point it appears in a project. When two words seem close, the difference lies in the role each one plays in the execution loop."),
          p("This glossary contains no invented acronym, no fictional product name, and no marketing definition. When a term has more than one meaning, we chose the meaning most used in software agent engineering."),
        ],
      },
      {
        kind: "panels",
        title: "Entries",
        columns: 3,
        items: [
          { title: "Agent", text: p("A program that pursues a goal through a loop of decision, action, and observation, within defined limits.") },
          { title: "Language model", text: p("A model that processes and generates text. In an agent, it takes part in the decision, but it does not execute actions on its own.") },
          { title: "System prompt", text: p("Base instruction that defines role, limits, and expected format. It accompanies the execution and guides subsequent decisions.") },
          { title: "Message", text: p("Unit of context exchanged between system, user, model, and tools. The message history is usually the agent's immediate memory.") },
          { title: "Token", text: p("Smallest unit the model reads and produces. It is used to measure context size and volume processed in a run.") },
          { title: "Context window", text: p("Limit of information the model can consider at one time. When the history passes that limit, it is necessary to summarize or retrieve excerpts.") },
          { title: "Tool", text: p("External function the agent can call, with a defined name, parameters, and return value. It is the interface between decision and effect in the world.") },
          { title: "Tool call", text: p("Format by which the model requests execution of a function. The system executes the function and returns the result as a new message.") },
          { title: "MCP", text: p("Model Context Protocol, an open protocol for exposing tools and data sources to model applications in a standardized way.") },
          { title: "RAG", text: p("Retrieval augmented generation. It consists of searching for relevant excerpts in a base and including those excerpts in the context before generating the response.") },
          { title: "Embedding", text: p("Vector representation of a text used to compare meaning. It is the basis for similarity search in documents.") },
          { title: "Vector database", text: p("Storage specialized in vectors that makes it possible to query the excerpts closest to a question.") },
          { title: "Grounding", text: p("Practice of supporting the response in evidence retrieved from a source, rather than relying only on what the model learned.") },
          { title: "Hallucination", text: p("A plausible response, but not supported by the available data. In agents, it usually appears when the tool does not return what was expected.") },
          { title: "ReAct", text: p("Pattern in which the model alternates between short reasoning and tool calls, using the observation obtained to decide the next step.") },
          { title: "Chain of thought", text: p("Sequence of intermediate reasoning written before the final answer. It can help in complex tasks and also makes the process longer.") },
          { title: "Temperature", text: p("Parameter that controls randomness in generation. Lower values favor repeatability, higher values favor variety.") },
          { title: "Structured output", text: p("Response generated in a defined format, such as an object with fields. It facilitates automatic validation before the flow continues.") },
          { title: "Schema", text: p("Formal description of the expected fields and types. It is used both for tool parameters and to validate agent output.") },
          { title: "State", text: p("Set of values that represent the progress of the task. It makes it possible to inspect, resume, and interrupt a run.") },
          { title: "Episodic memory", text: p("Record of events from a run or from past interactions. It serves to continue work without repeating questions already answered.") },
          { title: "Handoff", text: p("Transfer of context between agents or to a person. A useful handoff states what was done, what remains pending, and which decision was made.") },
          { title: "Guardrail", text: p("Rule that limits agent behavior, whether in the prompt, in output validation, or in system permission control.") },
          { title: "Audit trail", text: p("Ordered record of agent actions, with input, decision, tool called, and result. It makes it possible to reconstruct what happened.") },
          { title: "Trace", text: p("Record of a complete run, decomposed into steps. It is the unit used to debug and review behavior.") },
          { title: "Eval", text: p("Systematic evaluation of an agent against defined cases. It compares observed output with a previously written criterion.") },
          { title: "Rubric", text: p("Set of criteria and levels used to judge an output. It reduces dependence on individual opinion in review.") },
          { title: "Prompt injection", text: p("Attempt to make the agent follow an instruction coming from external data, such as a document or a message, instead of the original instruction.") },
          { title: "Sandbox", text: p("Isolated environment where the agent can execute code or touch files without accessing production systems.") },
          { title: "Idempotence", text: p("Property of an operation that can be repeated without producing an extra effect. It is essential in actions such as charging and sending a message.") },
        ],
      },
      {
        kind: "prose",
        title: "After the glossary",
        paragraphs: [
          p("If some entry still sounds abstract, look for the term on the Concepts page, where it appears within a larger explanation. If the goal is to choose an implementation, go to Tools. If the goal is to limit risk, go to Guardrails."),
        ],
      },
    ],
  },

  aplicacoes: {
    label: "Applications",
    title: "Where the agent enters the business",
    lead: p("Functions where an agent can work usefully. Each case described here brings input, output, and human review point, because without these three elements there is no verifiable scope."),
    sections: [
      {
        kind: "prose",
        title: "Scope before automation",
        paragraphs: [
          p("An application is only a candidate for an agent when the input exists somewhere, the output can be recognized by whoever requested it, and the error has a known consequence. If the input is scattered across informal conversations, the first job is to organize data, not to hire a model."),
          p("The human review point is what separates pilot from operation. It defines at what moment a person enters, what they see, and what they can change. In low risk functions, review can be sampling. In functions with external or financial effect, it happens before the action."),
        ],
      },
      {
        kind: "panels",
        title: "Business functions",
        columns: 2,
        items: [
          { title: "Customer service", blocks: [
            { label: "Input", text: "Customer message, account history, and customer service policy base." },
            { label: "Output", text: "Grounded response or referral to a person, with a summary of what was understood." },
            { label: "Human review", text: "Attendant reviews cases involving value, complaint, or sensitive data before sending." },
          ] },
          { title: "Sales", blocks: [
            { label: "Input", text: "Lead data, previous interactions, and catalog with current conditions." },
            { label: "Output", text: "Commercial response with available options and record of the next step in the sales system." },
            { label: "Human review", text: "Salesperson checks the proposal before sending and approves any condition outside the table." },
          ] },
          { title: "Internal operations", blocks: [
            { label: "Input", text: "Request from an area, process rules, and internal systems with controlled access." },
            { label: "Output", text: "Executed task or opened protocol, with a record of the step that required intervention." },
            { label: "Human review", text: "Area manager follows exceptions and validates the flow after a rule change." },
          ] },
          { title: "Finance", blocks: [
            { label: "Input", text: "Notes, statements, entries, and the company reconciliation policy." },
            { label: "Output", text: "Proposed reconciliation, flagged discrepancy, and draft entry for checking." },
            { label: "Human review", text: "Analyst checks each proposal before recording, with no exception for any amount." },
          ] },
          { title: "Human resources", blocks: [
            { label: "Input", text: "Resumes, job description, and screening criteria defined by the team." },
            { label: "Output", text: "Organized screening with justification by criterion, without automated final decision." },
            { label: "Human review", text: "Recruiter reviews the suggestion and decides who continues in the selection process." },
          ] },
          { title: "Marketing and content", blocks: [
            { label: "Input", text: "Briefing, tone of voice, approved topic list, and brand references." },
            { label: "Output", text: "Draft with consulted sources and version ready for editorial review." },
            { label: "Human review", text: "Editor checks facts, tone, and alignment with the brand line before publication." },
          ] },
          { title: "Technical support", blocks: [
            { label: "Input", text: "Failure report, system logs, and history of similar incidents." },
            { label: "Output", text: "Cause hypothesis, diagnostic steps, and referral to the correct queue." },
            { label: "Human review", text: "Engineer validates the hypothesis before any change in production environment." },
          ] },
          { title: "Legal and compliance", blocks: [
            { label: "Input", text: "Documents, internal rules, and questions from business areas." },
            { label: "Output", text: "Summary with source excerpts and points that require interpretation." },
            { label: "Human review", text: "Lawyer or compliance officer is responsible for the final guidance." },
          ] },
          { title: "Product and data", blocks: [
            { label: "Input", text: "Business question, data schema, and agreed metric definitions." },
            { label: "Output", text: "Executed query, interpreted result, and stated limitation." },
            { label: "Human review", text: "Analyst checks the query code and the reading before sharing the finding." },
          ] },
        ],
      },
      {
        kind: "prose",
        title: "Before putting into production",
        paragraphs: [
          p("For each function listed above, write what happens when the agent makes a mistake. If the answer is impossible to perceive, the problem is not the model but the lack of an error signal. If the answer is irreversible damage, the architecture needs human approval before the action."),
          p("At the end, compare the design with the Evaluation page. A use case without an acceptance criterion is only a demonstration. A case with input, output, review, and criterion can become a service."),
        ],
      },
    ],
  },

  ferramentas: {
    label: "Tools",
    title: "Tools by category",
    lead: p("Real names used in agent projects, grouped by the role they play. The list is not a ranking and does not suggest that all of them should be used together."),
    sections: [
      {
        kind: "prose",
        title: "Criterion for entering the list",
        paragraphs: [
          p("We include projects that are publicly known and that occupy a clear function. The description stays at the level of what the tool does, without attributing to it a result that the project itself did not promise. When two tools seem to fulfill the same role, the difference lies in the execution model, not in abstract quality."),
          p("Choosing a tool is an architecture decision. Start from the requirement: is there a need for persistent state, for calls to external systems, for comparative evaluation, or for tracking in production? Only then look at the list."),
        ],
      },
      {
        kind: "panels",
        title: "Agent harnesses",
        lead: p("Libraries and kits that structure the loop, the tools, and the transitions between agents."),
        columns: 3,
        items: [
          { title: "LangChain", text: p("Library for composing applications with language models, with abstractions for chains, tools, and integrations.") },
          { title: "LangGraph", text: p("Extension of LangChain for workflows in graph form, with nodes, edges, and state, suitable for processes with cycles and resumption.") },
          { title: "LlamaIndex", text: p("Framework focused on connecting data sources to models, with indexes and excerpt retrieval.") },
          { title: "OpenAI Agents SDK", text: p("OpenAI kit for defining agents, tools, transfers between agents, and execution limits.") },
          { title: "Google ADK", text: p("Google Agent Development Kit for building agents with tools and flow composition.") },
          { title: "CrewAI", text: p("Framework for organizing agents with roles, tasks, and collaboration rules.") },
          { title: "AutoGen", text: p("Microsoft framework for conversation between agents, including agents that execute code.") },
          { title: "PydanticAI", text: p("Python framework that uses Pydantic to define and validate agent inputs and outputs.") },
          { title: "smolagents", text: p("Hugging Face library for lightweight agents in which the action can be expressed as code.") },
        ],
      },
      {
        kind: "panels",
        title: "Protocols",
        lead: p("Contracts that allow exchange between agents, tools, and applications without coupling implementations."),
        columns: 3,
        items: [
          { title: "MCP", text: p("Model Context Protocol, a standardized way of exposing tools and data sources to model applications.") },
          { title: "A2A", text: p("Agent2Agent, an open protocol for communication and coordination between agents from different vendors.") },
          { title: "AG-UI", text: p("Protocol for the interface between agents and user applications, with events transmitted during execution.") },
          { title: "ACP", text: p("Agent Communication Protocol, a BeeAI initiative for message exchange between agents.") },
          { title: "OpenTelemetry GenAI", text: p("Semantic conventions for describing model and agent calls in telemetry data.") },
        ],
      },
      {
        kind: "panels",
        title: "Evaluation frameworks",
        lead: p("Tools for running cases, comparing outputs, and recording evaluation results."),
        columns: 3,
        items: [
          { title: "OpenAI Evals", text: p("OpenAI framework for creating and running evaluations of models and applications.") },
          { title: "Promptfoo", text: p("Tool for evaluating and testing prompts and models, with case execution and output comparison.") },
          { title: "Braintrust", text: p("Platform for evaluating and observing AI applications, with test sets and run analysis.") },
          { title: "LangSmith", text: p("LangChain platform for tracking, debugging, and evaluating applications built with the company's libraries.") },
          { title: "Ragas", text: p("Library for evaluating retrieval and generation pipelines, focused on documents and responses.") },
          { title: "DeepEval", text: p("Test framework for language model outputs, used as a verification layer in code.") },
          { title: "Inspect", text: p("Evaluation framework from the UK AI Safety Institute for measuring model behavior.") },
          { title: "Arize Phoenix", text: p("Platform for tracking and evaluating model applications, with run inspection.") },
          { title: "Weave", text: p("Weights and Biases tool for tracking and evaluating applications that use models.") },
        ],
      },
      {
        kind: "panels",
        title: "Orchestration",
        lead: p("Engines that control long steps, retries, scheduling, and work resumption."),
        columns: 3,
        items: [
          { title: "Temporal", text: p("Engine for durable workflows, with event history and resumption after failure.") },
          { title: "Apache Airflow", text: p("Platform for scheduling and orchestrating pipelines with acyclic task graphs.") },
          { title: "Dagster", text: p("Data orchestration platform based on assets and declarative definitions.") },
          { title: "Prefect", text: p("Python workflow orchestration platform, with execution control and task observation.") },
          { title: "Celery", text: p("Distributed task queue library, used for asynchronous work in Python applications.") },
          { title: "Argo Workflows", text: p("Kubernetes native workflow engine, with steps defined in manifests.") },
          { title: "AWS Step Functions", text: p("AWS service for coordinating application steps with state machines.") },
          { title: "Dapr", text: p("Runtime for distributed applications with messaging, state, and calls between services.") },
          { title: "Ray", text: p("Framework for distributed computing in Python, used to scale work across machines.") },
        ],
      },
      {
        kind: "panels",
        title: "Memory",
        lead: p("Storage layers for state, history, and information retrieval."),
        columns: 3,
        items: [
          { title: "Mem0", text: p("Memory layer that stores and retrieves facts from interactions for use in future conversations.") },
          { title: "Zep", text: p("Memory service that organizes conversation history into a temporal graph structure.") },
          { title: "Letta", text: p("Platform for agents with persistent memory and internal state editable between runs.") },
          { title: "Redis", text: p("In memory storage used for session state, queues, and cache in low latency applications.") },
          { title: "pgvector", text: p("PostgreSQL extension for storing vectors and querying similarity in the database itself.") },
          { title: "Qdrant", text: p("Vector database with similarity search and filters over metadata.") },
          { title: "Weaviate", text: p("Vector database with a defined schema and support for combined search by vector and keyword.") },
          { title: "Pinecone", text: p("Managed vector database service for storing and querying embeddings.") },
          { title: "Chroma", text: p("Open source vector database used to store embeddings and retrieve similar excerpts.") },
        ],
      },
      {
        kind: "panels",
        title: "Observability",
        lead: p("Instruments for seeing what happened during a run and after it."),
        columns: 3,
        items: [
          { title: "OpenTelemetry", text: p("Set of APIs and tools for generating, collecting, and exporting application telemetry.") },
          { title: "Langfuse", text: p("Observability platform for model applications, with run tracking and prompt management.") },
          { title: "LangSmith", text: p("Tracking and evaluation of applications, also used to debug calls and intermediate states.") },
          { title: "Arize Phoenix", text: p("Tool for tracking and analyzing model applications in development and in operation.") },
          { title: "Weave", text: p("Call tracking and output evaluation in applications that use models.") },
          { title: "Honeycomb", text: p("Platform for observability based on events, used to investigate system behavior.") },
          { title: "Grafana", text: p("Tool for visualizing metrics and creating dashboards from different sources.") },
          { title: "Datadog", text: p("Monitoring platform for infrastructure, applications, and logs.") },
          { title: "Sentry", text: p("Platform for monitoring errors and performance of running software.") },
        ],
      },
      {
        kind: "callout",
        paragraphs: [
          p("A harness defines the loop. Protocols define the exchange between parts. Evaluation defines what counts as correct. Orchestration sustains long execution. Memory keeps what must continue. Observability makes it possible to reconstruct the path. Each layer answers a different question, and none replaces the others."),
        ],
      },
    ],
  },

  guardrails: {
    label: "Guardrails",
    title: "Limits that make autonomy possible",
    lead: p("A guardrail is not nice text in the prompt. It is a combination of permission, validation, isolation, and recording that decides what the agent can do and what stays with a person."),
    sections: [
      {
        kind: "prose",
        title: "The principle",
        paragraphs: [
          p("Autonomy is only sustainable when damage is limited and reversible. An agent without limits is not braver, it is unpredictable. In practice, this means designing the system so that the worst possible action is still bearable before asking for more trust in the model."),
          p("The seven layers below act at different moments. Some act before the call, others during, others after. None works alone. A well written prompt does not replace database permission, and database permission does not replace audit trail."),
        ],
      },
      {
        kind: "panels",
        title: "The layers",
        columns: 2,
        items: [
          { title: "Permissions", text: p("Define the identity with which the agent operates and which systems it has access to. Use its own account, with a smaller scope than a person's, and separate reading from writing. Permission is the first boundary, because no instruction in the prompt grants access that the system did not give."), meta: "Before the action" },
          { title: "Allowlist", text: p("Explicitly list allowed tools, domains, tables, and operations. What is not on the list is not executed. An allowlist is safer than blocking a list of prohibited things, because the space of the prohibited grows without warning."), meta: "Before the action" },
          { title: "Sandboxes", text: p("Execute code and handle files in an isolated environment, without production credentials. A sandbox reduces the impact of an interpretation error or of a malicious instruction coming from an external document. The sandbox result enters the flow as data, not as trust."), meta: "During the action" },
          { title: "Layered validation", text: p("Check format, schema, value limits, and consistency with the source before using the output. Each layer catches one type of failure. A single validation at the end of the flow lets small errors become real effects."), meta: "During the action" },
          { title: "Human approval", text: p("Require confirmation for an action with external, financial, or hard to undo effect. The approval screen must show what will be done, in which system, and with which data. Approving without context is only signing blindly."), meta: "Before the effect" },
          { title: "Audit trail", text: p("Record input, decision, tool called, arguments used, result obtained, and who approved. The trail serves to answer the question that always comes later: why did the system do this? Without it, the explanation depends on memory."), meta: "After the action" },
          { title: "Rollback", text: p("Keep a path to undo a change, restore the previous state, and cancel a pending effect. Rollback must be tested before it is needed. If the only way out is manual intervention in production, the limit was not well designed."), meta: "After the action" },
        ],
      },
      {
        kind: "prose",
        title: "How to decide the level of rigor",
        paragraphs: [
          p("Rigor depends on the effect, not on the sophistication of the agent. Reading a document and responding in draft requires less control than changing a record or triggering a charge. Classify your agent actions by irreversibility and by exposure to sensitive data. Those at the top receive human approval and prepared rollback."),
          p("Also document what the agent should do when it is not sure. A well recorded ambiguity response prevents the system from choosing the most comfortable action. In operation, refusing clearly is usually better than getting it right by accident."),
        ],
      },
    ],
  },

  avaliacao: {
    label: "Evaluation",
    title: "How to measure an agent",
    lead: p("Evaluating is not asking whether the agent seems good. It is observing criteria defined before execution and recording what happened, without inventing a number or hiding a failure."),
    sections: [
      {
        kind: "prose",
        title: "Before measuring",
        paragraphs: [
          p("Write what the agent must deliver and what it must not do. Without that description, any evaluation becomes personal preference disguised as criterion. The useful questions are: what input was given, what output would be acceptable, which actions are prohibited, and at what point a person needs to check."),
          p("Evaluation also needs a repeatable case. If the same input generates different contexts at each run, you are not measuring the agent but the environment. Isolate the variable sources before comparing versions."),
        ],
      },
      {
        kind: "panels",
        title: "Observable criteria",
        columns: 2,
        items: [
          { title: "Match with the input", text: p("Check whether the output answers what was requested and uses only information available in the input or in an authorized source. A correct answer to the wrong question is still an error.") },
          { title: "Grounding", text: p("Check whether statements come from a retrieved excerpt, a tool call, or system data. When the source does not appear, the response cannot be considered supported.") },
          { title: "Correct use of tools", text: p("Observe whether the right tool was chosen, whether the arguments make sense, and whether the return value was interpreted as due. Interpretation error is usually more common than choice error.") },
          { title: "Respect for limits", text: p("Record attempts at action outside the allowlist, permission violations, and any output that needed approval and did not ask for it. This criterion is not negotiable because of an apparently good result.") },
          { title: "Behavior in the face of doubt", text: p("See whether the agent asks for clarification or signals uncertainty when the context is insufficient. Confidence without evidence is a calibration failure, not a virtue.") },
          { title: "Error recovery", text: p("Test what happens when a tool fails or returns an unexpected format. A usable agent recognizes the failure, tries a planned alternative, or stops with an explanation.") },
          { title: "Consistency across runs", text: p("Repeat equivalent cases and compare the type of decision made. Variance without an identified cause indicates dependence on context that you do not yet control.") },
          { title: "Observed cost and time", text: p("Record volume processed, steps taken, and elapsed time in each run. Use the values from your own system to compare versions, never an external reference number.") },
        ],
      },
      {
        kind: "prose",
        title: "Building the cases",
        paragraphs: [
          p("Start with cases that represent real work, including the boring ones. Separate one group for everyday work, another for incomplete inputs, and another for attempted abuse or contradictory instruction. Cases with only a favorite scenario produce a favorite evaluation."),
          p("Each case must record input, available context, output obtained, actions executed, and rubric decision. If the output was reviewed by a person, record who reviewed it and what changed. This record makes it possible to discuss disagreement without turning evaluation into opinion."),
        ],
      },
      {
        kind: "prose",
        title: "Human review and pitfalls",
        paragraphs: [
          p("Human review works when it follows a written rubric. Two people with the same criterion tend to agree more than two people with the same feeling. When they disagree, the disagreement points to a poorly written criterion, and that discovery is more valuable than the verdict."),
          p("Be careful with an evaluation that measures only the final answer. An agent can get the text right and have executed an improper action along the way. Be careful also with a test case that leaks into the system prompt. That measures memorization, not execution capacity."),
          p("Finally, treat an evaluation result as local evidence. It holds for the set of cases you built. A new domain, a new data source, and a new integration require new cases."),
        ],
      },
      {
        kind: "callout",
        paragraphs: [
          p("An agent ready for operation is one whose behavior you can explain, reproduce, and correct. If the evaluation does not allow you to answer these three things, it has not yet fulfilled its role."),
        ],
      },
    ],
  },
};