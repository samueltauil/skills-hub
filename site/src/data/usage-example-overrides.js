export const usageExampleOverrides = {
  "academy-guide": {
    "scenario": "You are learning Claude Projects and want a matching tutorial rather than having a project task completed for you.",
    "prompt": "How do I get started with Claude Projects? Explain the feature using current product documentation, then recommend a matching Claude Academy course or tutorial if one exists. Do not invent a course."
  },
  "acquire-codebase-knowledge": {
    "scenario": "You have joined an unfamiliar repository and want a repository-level onboarding map before taking on a feature.",
    "prompt": "Onboard me to this repository. Map its stack, structure, architecture, conventions, integrations, testing, and concerns into docs/codebase/. Ground the documentation in files you can inspect and flag unknowns instead of guessing."
  },
  "acreadiness-assess": {
    "scenario": "A payments repository is about to pilot coding agents, and its maintainers need a baseline before changing repository conventions.",
    "prompt": "Assess this payments repository with AgentRC after checking the Node prerequisite. Produce the readiness dashboard at reports/index.html and highlight the three weakest areas with evidence from the repository. Do not change application code."
  },
  "acreadiness-generate-instructions": {
    "scenario": "A monorepo has a React storefront and a Python billing worker with different test commands, but no Copilot instructions.",
    "prompt": "Use AgentRC to preview .github/copilot-instructions.md for this storefront and billing-worker monorepo. Propose per-area instructions with applyTo globs where their conventions differ. Show the dry-run output and wait for my confirmation before writing files."
  },
  "acreadiness-policy": {
    "scenario": "Readiness checks need a policy tailored to a team’s repository standards.",
    "prompt": "Help me write an AgentRC policy for this repository. Review which checks and thresholds fit our requirements before applying overrides."
  },
  "ad-campaign-analyzer": {
    "scenario": "Your campaign export shows rising spend without a corresponding rise in conversions.",
    "prompt": "Analyze this ad campaign performance export. Identify which campaigns to cut, scale, or test, and explain the budget recommendations using the data."
  },
  "adaptive-metrics": {
    "scenario": "A Grafana Cloud bill increased after a checkout metric gained a cart_id label that no dashboard queries.",
    "prompt": "Investigate the active-series growth for checkout metrics in Grafana Cloud. Compare Adaptive Metrics recommendations with query history and propose a rule that removes unused cart_id detail while preserving the labels used by alerts. Show the expected trade-offs before applying anything."
  },
  "add-app-to-server": {
    "scenario": "An existing MCP server has a tool whose output would benefit from an interactive view.",
    "prompt": "Add an MCP App UI to this existing server’s tool. Inspect the server first and wire the view using the supported MCP Apps patterns."
  },
  "add-educational-comments": {
    "scenario": "New contributors struggle to understand why a request queue retries with jitter instead of using a fixed delay.",
    "prompt": "Add educational comments to src/request-queue.ts explaining the retry loop, exponential backoff, and jitter using the actual code. Explain why each non-obvious choice matters without narrating every assignment or changing runtime behavior."
  },
  "admin": {
    "scenario": "A release pipeline needs access to a staging Grafana Cloud stack without using an engineer’s personal account.",
    "prompt": "Help configure a Grafana Cloud service account for our staging release pipeline. Inspect the stack and existing RBAC roles, propose the minimum access needed to provision dashboards, and show the account and role changes for approval. Keep tokens out of committed files and the final summary."
  },
  "admission-control": {
    "scenario": "A Grafana app needs validation for incoming resources.",
    "prompt": "Implement an admission validator for this Grafana app resource using the app SDK patterns. Explain the acceptance and rejection conditions."
  },
  "adobe-illustrator-integrations": {
    "scenario": "An Illustrator CEP panel opens successfully, but its Export labels button never reaches the ExtendScript host.",
    "prompt": "Debug the CEP panel in this Adobe Illustrator extension. Trace the Export labels button from the panel JavaScript through the host bridge to the JSX handler, fix the broken integration, and document how to package and manually verify the panel in Illustrator."
  },
  "adobe-illustrator-scripting": {
    "scenario": "A designer has an Illustrator document with one product label per artboard and needs consistently named exports.",
    "prompt": "Write an Adobe Illustrator ExtendScript JSX script that exports each artboard as a PNG named from its artboard name. Sanitize invalid filename characters, ask for an output folder, and preserve the open document. Explain how to run it in Illustrator on a duplicate document first."
  },
  "agent-architecture": {
    "scenario": "You are deciding how a support agent should coordinate tools before any implementation work begins.",
    "prompt": "Help me design the architecture for a support agent that uses external tools. Discover the requirements and discuss component boundaries and trade-offs. Keep this architecture-only; do not implement code or perform a general code review."
  },
  "agent-governance": {
    "scenario": "An AI agent can call external APIs and needs a policy boundary around those tools.",
    "prompt": "Help me add policy-based access controls to this agent’s external tool calls. Identify the trust boundaries and propose appropriate governance checks."
  },
  "agent-owasp-compliance": {
    "scenario": "A support agent can read tickets and invoke refund tools, and its team wants a pre-release review of those trust boundaries.",
    "prompt": "Review this support-agent codebase against the OWASP Agentic Security Initiative Top 10. Focus on ticket content reaching tool arguments and refund authorization. Report evidence-backed pass, fail, and unknown findings with file references and prioritized mitigations, not a certification claim."
  },
  "agent-platform-access-audit": {
    "scenario": "An Agent Platform service account received a policy denial while answering a customer query yesterday.",
    "prompt": "Using our configured BigQuery Cloud Audit Logs export, audit yesterday’s access by the Agent Platform service account I provide. List accessed resources, originating principals, and blocked policy operations; separate successful reads from denials. Keep this investigation read-only and state any telemetry gaps."
  },
  "agent-platform-agent-registry": {
    "scenario": "An organization needs its agent and MCP endpoints represented in a registry.",
    "prompt": "Help me register these agents and MCP endpoints in Google Cloud Agent Registry. Confirm the project, resource metadata, and IAM scope before changes."
  },
  "agent-platform-alert-configuration": {
    "scenario": "A travel assistant now emits OpenTelemetry metrics, but no alert warns the team when agent latency rises.",
    "prompt": "Generate Terraform alerting configuration for our Google Cloud travel agent using its existing OTel metrics. Cover sustained latency and error-rate increases, explain the chosen windows and missing-data behavior, and use placeholders for the notification channel. Do not deploy the policies yet."
  },
  "agent-platform-architecture": {
    "scenario": "Two business units need Gemini agents with shared governance but separate runtimes and tool access.",
    "prompt": "Design an enterprise Gemini Agent Platform architecture for a finance assistant and a support assistant. Map the Host, Central Governance Hub, Runtime Spokes, and Tool/MCP Spokes, including Agent Gateway and connectivity boundaries. Provide a deployment plan and identify sensitive operations requiring approval rather than applying it."
  },
  "agent-platform-autorater-customization": {
    "scenario": "An agent evaluator’s grades disagree with human judgments on real trajectories.",
    "prompt": "Customize this agent autorater using the real trajectories and judgments I provide. Explain where the current metric diverges before revising it."
  },
  "agent-platform-deploy": {
    "scenario": "A team has chosen an open model from Model Garden for a sandbox Agent Platform endpoint.",
    "prompt": "Prepare deployment of the Model Garden model I specify to a sandbox Agent Platform endpoint. Check project, region, authentication, and resource requirements first; present the exact deployment plan for confirmation. After approval, track the operation and report endpoint status without claiming success before it is ready."
  },
  "agent-platform-endpoint-management": {
    "scenario": "An Agent Platform model needs a serving endpoint configured.",
    "prompt": "Help me configure the serving endpoint for this Agent Platform model. Confirm the target project and serving requirements before changes."
  },
  "agent-platform-eval-flywheel": {
    "scenario": "A returns assistant performs well on simple questions but confuses partial refunds with full refunds.",
    "prompt": "Build an Eval Quality Flywheel evaluation for our Google Cloud returns agent. Propose synthetic cases covering partial refunds, mixed-item orders, and missing receipts, with reference expectations and a suitable rubric. Show the dataset and evaluation plan before running anything that writes results or incurs cost."
  },
  "agent-platform-inference": {
    "scenario": "An application needs inference from a Google Cloud Agent Platform model.",
    "prompt": "Help me call the selected Agent Platform GenAI model from this application. Confirm the project, model, region, and access requirements."
  },
  "agent-platform-migrate-from-ai-studio": {
    "scenario": "An AI Studio Gemini API prototype needs to move to Agent Platform.",
    "prompt": "Plan the migration of this Gemini API prototype from Google AI Studio to Gemini Enterprise Agent Platform. Identify authentication and configuration changes."
  },
  "agent-platform-model-registry": {
    "scenario": "A trained model needs organized management in Agent Platform Model Registry.",
    "prompt": "Help me register and inspect this model in Agent Platform Model Registry. Confirm its metadata and target project before changes."
  },
  "agent-platform-prompt-management": {
    "scenario": "A production summarization prompt needs a new draft without overwriting the version currently used by the application.",
    "prompt": "Inspect the managed shipment-summary prompt in Agent Platform and retrieve its current version. Prepare a new version that asks for separate delay and next-action fields, show the text diff, and wait for approval before saving it. Do not deploy a model or change the application’s selected version."
  },
  "agent-platform-rag-engine-management": {
    "scenario": "A benefits assistant gives vague answers even though an employee handbook was imported into a RAG corpus.",
    "prompt": "Inspect the Agent Platform RAG Engine corpus I provide and its imported files. Retrieve grounded contexts for “How long is parental leave?” using the Google GenAI SDK, then explain whether the retrieved passages support an answer. Do not edit the corpus or substitute an ordinary SQL query."
  },
  "agent-platform-skill-registry": {
    "scenario": "An agent developer wants to reuse an existing invoice-validation capability instead of registering a duplicate skill.",
    "prompt": "Search the Gemini Enterprise Agent Platform Skill Registry for skills that validate invoice fields. Compare the relevant entries’ advertised inputs and outputs and identify a suitable candidate or a clear gap. Check authentication first and do not register a new skill during this lookup."
  },
  "agent-platform-troubleshooting": {
    "scenario": "An agent can discover a registered tool but receives an access error when invoking it through Agent Gateway.",
    "prompt": "Troubleshoot this Agent Platform tool invocation failure using the supplied request ID and error. Trace Agent Gateway, the Agent Registry entry, identity, and applicable connectivity or access policies. Distinguish missing evidence from a diagnosed cause and propose the smallest fix before changing policy."
  },
  "agent-platform-tuning": {
    "scenario": "An Agent Platform model needs a tuning plan for a supplied dataset.",
    "prompt": "Help me plan model tuning on Agent Platform for this dataset. Check data requirements and evaluation criteria before starting a job."
  },
  "agent-platform-tuning-management": {
    "scenario": "An existing Agent Platform tuning job needs its status inspected.",
    "prompt": "Inspect the GenAI tuning job I identify in Agent Platform. Summarize its status and available results without starting another job."
  },
  "agent-skill-stack": {
    "scenario": "A team wants an end-to-end workflow for updating API documentation, testing examples, and preparing a release note.",
    "prompt": "Find the smallest compatible Skill Stack for updating this API’s docs, validating runnable examples, and drafting release notes. Compare installed skills with relevant registry candidates, explain overlap and safety concerns, and propose an ordered workflow. Do not install anything until I approve the shortlist."
  },
  "agent-supply-chain": {
    "scenario": "An agent plugin directory was copied from a release bundle, and the team wants to check whether its contents changed.",
    "prompt": "Verify the agent plugins in this release directory against their published SHA-256 integrity manifests. Report matching, changed, missing, and unmanifested files separately, and explain the trust limits of the supplied manifests. Do not execute the plugins while checking them."
  },
  "agentic-eval": {
    "scenario": "A generated report passes basic checks but still needs a quality evaluation loop.",
    "prompt": "Design an evaluator-optimizer loop for these generated reports. Define quality criteria and use evaluation feedback to guide revisions."
  },
  "agents-md": {
    "scenario": "Contributors repeatedly run the wrong test command in a repository whose API and UI have separate packages.",
    "prompt": "Create a concise AGENTS.md for this repository using its actual package scripts and contribution conventions. Explain where API and UI changes belong and which focused tests to run for each. Preserve existing instructions and avoid copying long documentation into the file."
  },
  "agents-sdk": {
    "scenario": "A Cloudflare agent loses a user’s draft itinerary when the browser disconnects and reconnects.",
    "prompt": "Review this application built with the Cloudflare agents package. Make the itinerary draft persist in agent state across client reconnects, and add a focused test for reconnecting without duplicate updates. Explain the state and connection handling choices using the Agents SDK APIs present in the project."
  },
  "ai-prompt-engineering-safety-review": {
    "scenario": "A customer-facing assistant prompt needs review before release.",
    "prompt": "Review this assistant prompt for safety, bias, security weaknesses, and effectiveness. Explain each concern and suggest specific prompt improvements."
  },
  "ai-ready": {
    "scenario": "A small service has undocumented conventions and recurring review comments about tests, logging, and error handling.",
    "prompt": "Make this service repository AI-ready. Inspect the codebase and available PR review patterns, then propose tailored agent instructions and repository support files that address the recurring test, logging, and error-handling feedback. Show the proposed file changes before creating them; do not replace existing conventions wholesale."
  },
  "airunway-aks-setup": {
    "scenario": "A sandbox AKS cluster is available for AI Runway, but GPU readiness and provider configuration have not been checked.",
    "prompt": "Walk through AI Runway setup on the AKS cluster I identify. Verify the cluster, assess GPU availability, and propose the controller installation, provider setup, and first model deployment. Stop for confirmation before installation or deployment, and report any missing prerequisites rather than guessing."
  },
  "alert-analysis": {
    "scenario": "A SOC analyst has one Elastic Security alert for suspicious PowerShell execution and needs evidence before classifying it.",
    "prompt": "Triage the Elastic Security alert ID I provide using the configured elastic CLI with es and kb support. Gather process, host, user, and related-event context, assess entity risk, and produce an evidence-based classification with uncertainty. Do not acknowledge or write back to the alert without confirmation."
  },
  "alert-triage": {
    "scenario": "An Elastic Security alert queue needs risk-based prioritization.",
    "prompt": "Rank this Elastic Security alert queue using the available risk, tactic, entity, and asset evidence. Cluster related alerts and explain the priorities."
  },
  "alerting-irm": {
    "scenario": "Checkout alerts page every engineer, including for short-lived staging failures that should only reach a Slack channel.",
    "prompt": "Review our Grafana Alerting notification policies for checkout. Propose routing staging alerts to the staging Slack contact point and sustained production failures to the on-call IRM path. Show matcher precedence, grouping, and a test plan before changing rules or notification policies."
  },
  "algorithmic-art": {
    "scenario": "An interactive artwork needs repeatable generative behavior.",
    "prompt": "Create a p5.js algorithmic artwork with seeded randomness and adjustable parameters. Keep the design original and explain how the parameters change it."
  },
  "alloy": {
    "scenario": "A Kubernetes checkout service produces metrics and logs, but the team cannot correlate its traces in Grafana.",
    "prompt": "Draft a Grafana Alloy configuration for this checkout service that receives its OpenTelemetry traces and forwards them to Tempo while preserving service and environment labels. Review the existing metrics and Loki pipeline to avoid duplicate collection. Use secret references, and include a configuration validation plan."
  },
  "alloydb-basics": {
    "scenario": "An AlloyDB for PostgreSQL staging cluster needs a backup before a schema migration rehearsal.",
    "prompt": "Inspect the AlloyDB staging cluster and its existing backups in the project and region I provide. Prepare a new backup operation and explain how we would verify its completion and use it for recovery. Wait for approval before creating resources; this is AlloyDB, not a Cloud SQL instance."
  },
  "analyzing-dotnet-performance": {
    "scenario": "A .NET order-summary endpoint allocates heavily while transforming thousands of order lines.",
    "prompt": "Analyze the order-summary path in this .NET repository for performance anti-patterns, especially repeated enumeration, string allocation, and sync-over-async calls. Rank concrete findings by severity with file references and framework-compatible alternatives. Treat expected gains as hypotheses until measured."
  },
  "android-tombstone-symbolication": {
    "scenario": "An Android crash tombstone contains unresolved .NET runtime frames.",
    "prompt": "Symbolicate the .NET runtime frames in this Android tombstone using the matching symbols and build information I provide."
  },
  "anthropic-webapp-testing": {
    "scenario": "A local app’s navigation needs browser-based verification.",
    "prompt": "Use Playwright to test this local app’s navigation flow. Record browser errors and screenshots where they help explain a failure."
  },
  "anti-ui-slop": {
    "scenario": "A product settings screen looks like a generic template and lacks error states.",
    "prompt": "Redesign this settings screen around our product’s actual workflows. Use relevant UIZZE references, define the design contract, cover the required states, and check the finish gate."
  },
  "api-breaking-change-detector": {
    "scenario": "A C# API DTO changed while its TypeScript consumer still uses the old JSON shape.",
    "prompt": "Cross-check this C# Web API change against its TypeScript consumers. Identify renamed fields, required parameters, or status changes that break the contract in either direction."
  },
  "api-gateway-backend-security-and-rate-limiting": {
    "scenario": "A Cloud Run orders backend is publicly callable even though customers are meant to use Google Cloud API Gateway.",
    "prompt": "Review the orders API Gateway configuration and Cloud Run invoker policy. Plan backend lockdown using the gateway service account and add an appropriate rate-limit design. Verify every serving gateway has backend authentication before proposing removal of public access, and show changes for approval to avoid an outage."
  },
  "api-gateway-mcp-server": {
    "scenario": "A read-only product search REST endpoint needs to be discoverable as an agent tool through API Gateway.",
    "prompt": "Adapt this OpenAPI 3.x product-search spec so Google Cloud API Gateway exposes search as an MCP tool over POST /mcp. Add the appropriate MCP extensions and named backend configuration, leaving write operations unexposed. Show the spec diff and validation steps without deploying it."
  },
  "api-gateway-openapi-spec-authoring": {
    "scenario": "An orders API still uses a Swagger 2.0 definition and needs an OpenAPI 3.x configuration for Google Cloud API Gateway.",
    "prompt": "Convert this orders Swagger 2.0 spec to OpenAPI 3.x for Google Cloud API Gateway. Preserve the orderId path parameter, request body schema, responses, and authenticated Cloud Run backend mapping. Explain gateway-specific changes and show how to validate the new API config; do not add MCP extensions."
  },
  "api-gateway-troubleshooting": {
    "scenario": "Browser requests to an inventory gateway fail at CORS preflight while direct backend requests succeed.",
    "prompt": "Diagnose the failing OPTIONS request for this Google Cloud API Gateway inventory API using the supplied response and deployed spec. Check CORS handling, gateway routing, and backend logs. Recommend the smallest evidence-backed fix, keeping this distinct from Apigee or GKE Gateway API troubleshooting."
  },
  "apigee-agent-gateway-governance": {
    "scenario": "Agent LLM traffic needs token metering through an Apigee gateway callout.",
    "prompt": "Design an Apigee API proxy for the Agent Gateway ext-proc callout to meter this agent’s LLM traffic. Review the governance configuration before deployment."
  },
  "app-observability": {
    "scenario": "Users report slow checkout, and Grafana already receives the frontend and backend telemetry needed to investigate.",
    "prompt": "Use Grafana Cloud Application Observability to investigate checkout latency during the incident window I provide. Start with RED metrics and p95 latency, follow slow exemplars into traces, and correlate the affected service with logs and frontend RUM where available. Report evidence and telemetry gaps."
  },
  "app-sdk-concepts": {
    "scenario": "A new Grafana app needs its deployment model chosen before scaffolding.",
    "prompt": "Explain the grafana-app-sdk concepts relevant to this app and help choose its deployment mode before scaffolding it."
  },
  "appinsights-instrumentation": {
    "scenario": "A web application returns intermittent checkout errors, but Azure Application Insights has no request-to-dependency correlation.",
    "prompt": "Instrument this checkout webapp for Azure Application Insights using its existing framework. Capture requests, failed dependencies, and exceptions with correlation, and prevent payment details from entering telemetry. Show required configuration and a local verification plan without embedding connection secrets."
  },
  "apple-appstore-reviewer": {
    "scenario": "An iOS app is approaching an App Store submission.",
    "prompt": "Review this iOS app codebase for potential Apple App Store rejection reasons and relevant optimizations. Explain the evidence; do not imply approval is guaranteed."
  },
  "apple-crash-symbolication": {
    "scenario": "An Apple .ips crash log contains unresolved .NET runtime addresses.",
    "prompt": "Symbolicate the .NET runtime frames in this Apple .ips crash log. Check that the supplied symbols match the build."
  },
  "application-design-center-design-deploy": {
    "scenario": "An infrastructure team has a Terraform draft for a GCP web service intended for Application Design Center.",
    "prompt": "Review this Terraform web-service design in the Application Design Center context. Validate the HCL, scan the plan for relevant best-practice issues, and explain how to import the template into ADC. Present the design and deployment changes for approval before provisioning resources."
  },
  "application-integration-authoring": {
    "scenario": "A tested Application Integration workflow in staging needs promotion to production without losing its version history.",
    "prompt": "Prepare promotion of the invoice-routing Google Cloud Application Integration version I identify from staging to production. Use the REST API or Python discovery client to inspect and compare versions, then show the exact upload and publish payloads. Wait for confirmation before modifying or executing any integration."
  },
  "application-integration-basics": {
    "scenario": "A team is considering Application Integration for an order-approval process and needs to understand setup before building it.",
    "prompt": "Explain how to set up Google Cloud Application Integration for an order-approval workflow. Cover region provisioning, required IAM roles, the run-as service account, and REST versus Python versus Terraform interfaces. Call out relevant platform limits, especially private endpoint access; do not author or invoke the workflow yet."
  },
  "application-integration-troubleshooting": {
    "scenario": "An Application Integration invocation returns HTTP 200, but the expected invoice never reaches the downstream connector.",
    "prompt": "Investigate this Google Cloud Application Integration execution ID where the caller received HTTP 200 but no invoice appeared. Use execution details, Cloud Logging, and connector task evidence to locate the failed or skipped step. Keep the diagnosis read-only and propose a recovery plan without replaying the run."
  },
  "arch-linux-triage": {
    "scenario": "An Arch Linux workstation boots to a failed service after a recent rolling-release upgrade.",
    "prompt": "Help triage the failed service on this Arch Linux machine from the pacman history, systemd status, and journal excerpts I supply. Identify likely package or configuration mismatches and propose a safe recovery sequence. Explain rollback risks and avoid recommending a partial system upgrade."
  },
  "architecture-blueprint-generator": {
    "scenario": "An existing codebase has no current architecture overview.",
    "prompt": "Generate an architecture blueprint from this codebase. Identify its actual stack and patterns, document the component relationships, and include diagrams grounded in the implementation."
  },
  "arduino-azure-iot-edge-integration": {
    "scenario": "An Arduino greenhouse sensor must keep collecting readings during network outages and forward them through an IoT Edge gateway.",
    "prompt": "Design Arduino telemetry integration for our greenhouse temperature sensor through Azure IoT Edge to IoT Hub. Include secure device provisioning, bounded offline buffering, reconnect behavior, and a command acknowledgement format. Provide sample message shapes and keep device credentials out of firmware source."
  },
  "arize-ai-provider-integration": {
    "scenario": "An Arize evaluator needs a configured LLM provider integration.",
    "prompt": "Help me configure an Arize AI provider integration for the evaluator I specify. Confirm the provider and use a secure credential input rather than printing secrets."
  },
  "arize-annotation": {
    "scenario": "Human reviewers need to label refund-agent responses as correct, incomplete, or incorrect in Arize.",
    "prompt": "Using our configured ax CLI profile, prepare an Arize categorical annotation config for refund-answer correctness and a review queue for the selected project spans. Define the three labels and reviewer guidance, then show the proposed config and queue selection before creating them."
  },
  "arize-dataset": {
    "scenario": "Evaluation examples are stored in a local file and need to become an Arize dataset.",
    "prompt": "Create an Arize dataset from the evaluation examples in the file I provide. Confirm the field mapping and target dataset before uploading."
  },
  "arize-evaluator": {
    "scenario": "A team wants an Arize judge to flag support answers that assert facts absent from their retrieved context.",
    "prompt": "With the configured ax profile and AI integration, draft an Arize faithfulness evaluator for support answers using input, output, and context. Map the task to our project’s actual span fields, show the rubric and column mappings, and prepare a small evaluation run for approval before enabling continuous monitoring."
  },
  "arize-experiment": {
    "scenario": "Two prompt versions need a comparison using the same evaluation examples.",
    "prompt": "Help me run an Arize experiment comparing these prompt versions on the dataset I identify. Confirm the run configuration, then compare the recorded results."
  },
  "arize-instrumentation": {
    "scenario": "A previously uninstrumented retrieval assistant needs traces showing retrieval, model calls, and tool execution in Arize AX.",
    "prompt": "Analyze this retrieval assistant for first-time Arize AX instrumentation. Identify the framework and provider, prefer framework-native tracing where it covers the needed spans, and explain how to avoid duplicate model spans. Present the instrumentation plan and wait for my confirmation before editing code."
  },
  "arize-link": {
    "scenario": "An engineer needs to share a problematic Arize trace with a teammate without sending a screenshot.",
    "prompt": "Generate a deep link to the Arize trace using the organization, space, project, and trace identifiers from the browser URL I paste. Verify the required encoded path IDs and explain any missing identifier instead of inventing one. Return a clickable link and a short description of its destination."
  },
  "arize-prompt-optimization": {
    "scenario": "Production traces show recurring failures in an LLM prompt.",
    "prompt": "Use the Arize traces and evaluations I identify to investigate this prompt’s failures. Propose data-driven revisions and an evaluation plan rather than assuming an improvement."
  },
  "arize-trace": {
    "scenario": "A known LLM request behaved unexpectedly and has an Arize trace ID.",
    "prompt": "Inspect the existing Arize trace whose ID I provide. Follow the relevant spans and explain what the trace reveals about the unexpected behavior."
  },
  "artifacts": {
    "scenario": "A Cloudflare Worker needs to retain versioned Markdown drafts so an editor can inspect earlier revisions.",
    "prompt": "Add versioned draft storage to this Cloudflare Worker using its env.ARTIFACTS binding. Store a Markdown draft in an Artifacts repository, commit subsequent edits, and expose a read path for a selected revision. Keep repo-scoped tokens server-side and add tests for missing drafts and revisions."
  },
  "aspire": {
    "scenario": "A local app has an API and a worker that need coordinated development startup.",
    "prompt": "Help me set up Aspire AppHost orchestration for this API and worker. Inspect the projects first, then configure service discovery and the relevant integrations."
  },
  "aspnet-core": {
    "scenario": "An ASP.NET Core scheduling app needs an authenticated endpoint that returns only the current user’s appointments.",
    "prompt": "Implement a current-user appointments endpoint in this ASP.NET Core application using the project’s existing API and authentication conventions. Scope the query to the authenticated user, validate the date range, and add tests for anonymous access and another user’s appointments. Preserve the existing middleware order."
  },
  "aspnet-minimal-api-openapi": {
    "scenario": "A Minimal API exposes a product lookup, but generated clients cannot tell a missing product from a successful response.",
    "prompt": "Add a GET product-by-ID endpoint to this ASP.NET Minimal API with typed success and not-found responses. Include OpenAPI tags, a clear summary, parameter documentation, and response metadata so the generated document describes both outcomes. Add focused endpoint tests using the project’s test setup."
  },
  "assertion-quality": {
    "scenario": "Existing tests assert fragments rather than the complete expected output.",
    "prompt": "Analyze these assertions for shallow or self-referential checks. Explain where predictable output needs a stronger assertion; do not edit tests in this review."
  },
  "assess-react-native-migration": {
    "scenario": "A company maintains separate iOS and Android loyalty apps and needs evidence before choosing a shared React Native implementation.",
    "prompt": "Assess the iOS and Android loyalty-app repositories I provide for React Native migration. Inventory native integrations, navigation, offline storage, and release constraints, then compare migration options with risks and evidence gaps. Recommend a pilot boundary rather than assuming a full rewrite or treating OTA updates as an automatic benefit."
  },
  "assistant-mcp": {
    "scenario": "A developer wants their coding agent to inspect staging Grafana dashboards without broad cloud administration access.",
    "prompt": "Help connect VS Code’s coding agent to our staging Grafana Cloud stack through mcp-grafana. Check the server installation prerequisites, propose the minimum service-account access, and show the MCP configuration with secret references. Ask before creating credentials or changing local configuration."
  },
  "assured-workloads-basics": {
    "scenario": "A Google Cloud workload needs a compliant folder configuration.",
    "prompt": "Help me plan an Assured Workloads folder with the appropriate compliance controls and CMEK settings. Confirm requirements before provisioning."
  },
  "assuredworkloads-environment-assessor": {
    "scenario": "An existing GCP workload is being considered for an EU data boundary, and the team needs a gap assessment rather than policy changes.",
    "prompt": "Assess the supplied brownfield Google Cloud workload against EU Data Boundary with Support requirements. Inspect resource telemetry and effective Org Policies, distinguish residency from support-personnel constraints, and list evidence-backed gaps and unknowns. Keep this read-only; do not deploy policies or claim compliance certification."
  },
  "assuredworkloads-frameworks-author": {
    "scenario": "A regulated team has a documented data-boundary requirement that available Assured Workloads frameworks do not fully express.",
    "prompt": "Using our documented gap analysis, draft custom Assured Workloads cloud controls for the unsupported data-boundary requirement. Explain how each control maps to the requirement and which parts still need human review. Do not merely select a built-in framework or deploy the custom controls."
  },
  "assuredworkloads-frameworks-navigator": {
    "scenario": "A data-boundary requirement needs to be mapped to Google Cloud controls.",
    "prompt": "Map this compliance question to the relevant Data Boundary Framework controls. Validate matched resources and explain any gaps."
  },
  "audit-and-reduce-dependencies": {
    "scenario": "A JavaScript workspace has a growing dependency footprint.",
    "prompt": "Audit this pnpm workspace for reducible dependencies while preserving the lockfile, workspace layout, and dependency range style."
  },
  "audit-integrity": {
    "scenario": "A draft security review contains a SQL injection finding whose cited line points to a query that is actually parameterized.",
    "prompt": "Check the integrity of this draft security audit against the repository. Verify every cited code location and taint trace, starting with the claimed SQL injection. Keep valid findings, correct unsupported claims with evidence, and identify missing verification rather than inflating or suppressing the report."
  },
  "author-component": {
    "scenario": "A Blazor page repeats the same editable address form, and the team wants a reusable component without JavaScript interop.",
    "prompt": "Extract a reusable AddressEditor.razor component using parameters and EventCallback for address updates. Preserve validation and support a RenderFragment footer for page-specific actions. Review lifecycle and async handling, and add focused component tests without introducing JavaScript interop or creating a new project."
  },
  "automate-this": {
    "scenario": "An operations analyst recorded a repetitive process that copies invoice totals from local files into a spreadsheet.",
    "prompt": "Analyze the screen recording I provide of the invoice-summary process, including its narration. Reconstruct the steps and propose a minimal automation using tools already installed on this machine. Produce a script for the confirmed workflow, with a dry run and clear handling of unreadable invoice files."
  },
  "autoresearch": {
    "scenario": "A programming experiment has a measurable goal but no agreed iteration boundaries.",
    "prompt": "Help me define a measurable objective and scope constraints for optimizing this code, then propose an autoresearch experiment loop with tests and keep-or-discard criteria."
  },
  "aws-cdk-python-setup": {
    "scenario": "A new Python project needs an AWS CDK development environment.",
    "prompt": "Set up an AWS CDK Python project with the required environment and dependencies. Verify local prerequisites before planning deployment."
  },
  "aws-cloudwatch-investigation": {
    "scenario": "An AWS alarm fired soon after an application deployment.",
    "prompt": "Investigate this CloudWatch alarm using the logs and deployment timing I provide. Narrow the blast radius and use Logs Insights queries to test the likely causes."
  },
  "aws-cost-optimize": {
    "scenario": "A staging AWS environment appears overprovisioned, and its Terraform definitions are available for a cost review.",
    "prompt": "Review only this workload’s IaC files for AWS cost opportunities, focusing on staging compute and storage. Explain the resource evidence, trade-offs, and information needed to estimate savings. Draft GitHub issues for actionable findings and show them before creation; do not infer deployed resources from application code."
  },
  "aws-resource-health-diagnose": {
    "scenario": "An AWS checkout service started returning errors during a known incident window, and CloudWatch telemetry is available.",
    "prompt": "Diagnose the checkout resources in the AWS account and region I specify using CloudWatch logs, metrics, and resource health. Build a timeline for the incident window, distinguish likely causes from symptoms, and propose a remediation plan. Do not change resources while investigating."
  },
  "aws-resource-query": {
    "scenario": "You need an inventory of EC2 instances in a specific AWS account and region without changing resources.",
    "prompt": "List the EC2 instances in the AWS account and region I specify, including their current state. Keep the investigation strictly read-only; do not create, update, or delete resources."
  },
  "aws-well-architected-review": {
    "scenario": "A team wants to review an AWS order-processing architecture before increasing production traffic.",
    "prompt": "Perform an AWS Well-Architected review using this workload’s IaC and architecture diagram. Focus the findings on evidenced risks, including failure recovery and operational ownership, and map them to the relevant pillars. Present prioritized findings and proposed GitHub issues for confirmation before creating issues."
  },
  "az-cost-optimize": {
    "scenario": "An Azure staging resource group has growing costs, and the team has Bicep files describing the intended resources.",
    "prompt": "Analyze the supplied Bicep IaC files for Azure cost optimizations in staging. Identify oversized or unnecessary resource configurations, explain operational trade-offs, and prepare issue drafts with evidence. Use only IaC as repository evidence, not application files, and ask before creating GitHub issues."
  },
  "azure-ai": {
    "scenario": "An Azure AI Search application finds exact product names but misses natural-language queries about product features.",
    "prompt": "Review this Azure AI Search product-search implementation and index schema. Propose a hybrid search query combining text and vector retrieval for “waterproof hiking shoes,” explain the required fields and configuration, and add a focused example request. Do not claim better relevance without an evaluation set."
  },
  "azure-aigateway": {
    "scenario": "Several internal assistants share an Azure OpenAI backend and need fair token limits at the gateway.",
    "prompt": "Draft Azure API Management AI Gateway policies for the shared Azure OpenAI backend so each assistant has an explicit token budget. Use the existing caller identity scheme, explain limit behavior and error responses, and provide a safe test plan. Verify Azure CLI prerequisites and show changes before applying them."
  },
  "azure-app-onboard": {
    "scenario": "An existing app needs an Azure deployment plan without an azd-specific workflow.",
    "prompt": "Help me bring this existing app to Azure with the app-onboarding workflow, not azd. Identify services and costs, then get my approval before deploying."
  },
  "azure-app-onboard-prereq": {
    "scenario": "A local web app depends on an embedded development database, and its owner wants to know what blocks Azure deployment.",
    "prompt": "Assess this app’s Azure onboarding prerequisites before any infrastructure work. Check build health, missing functionality, dependencies, local-only services, and stack compatibility. Follow the assessment session setup and produce a blocker list with remediation steps; do not generate deployment infrastructure yet."
  },
  "azure-architecture-autopilot": {
    "scenario": "An Azure workload needs an architecture diagram and reviewed infrastructure plan.",
    "prompt": "Design an Azure architecture for this web workload and show its resource relationships. Refine the plan with me before generating or deploying Bicep."
  },
  "azure-cloud-migrate": {
    "scenario": "An AWS Lambda function processes uploaded receipt metadata, and the team is evaluating an Azure Functions replacement.",
    "prompt": "Assess this receipt-processing Lambda for migration to Azure Functions. Map its trigger, configuration, SDK calls, and error handling to Azure equivalents, then propose code conversion and a validation plan using sample receipt events. Call out unsupported assumptions and do not deploy the converted workload."
  },
  "azure-compliance": {
    "scenario": "An Azure team needs a best-practice review that includes certificates and secrets nearing expiration in Key Vault.",
    "prompt": "Plan and run the Azure compliance assessment for the subscription scope I provide using azqr after checking prerequisites. Include Key Vault expiration checks without exposing secret values. Produce prioritized findings with resource references, separating policy evidence from unverified assumptions; do not remediate automatically."
  },
  "azure-compute": {
    "scenario": "An Azure VM workload needs a suitable size and a quota check.",
    "prompt": "Recommend an Azure VM size for the workload I describe. Compare relevant SKU options and check regional quota before provisioning."
  },
  "azure-container-registry-cli": {
    "scenario": "A release engineer needs to understand which container tags exist in staging ACR before choosing an image to promote.",
    "prompt": "Use az acr to inspect the staging registry and list the checkout repository’s image tags and digests. Identify which digest the supplied release tag points to and propose an import command for the production registry. Keep the lookup read-only and wait before importing or deleting any image."
  },
  "azure-deploy": {
    "scenario": "An azd project has already been prepared and validated, and you are ready to deploy it to your selected environment.",
    "prompt": "Deploy this already-prepared azd project using its existing .azure/deployment-plan.md and infrastructure files. Confirm azure-validate has marked it ready, and confirm the target subscription and environment with me before deploying. Report failures rather than assuming success."
  },
  "azure-deployment-preflight": {
    "scenario": "A Bicep change adds a storage account and modifies an App Service plan, and the owner wants to catch surprises before deployment.",
    "prompt": "Perform deployment preflight checks for this Bicep template in the specified Azure resource group. Validate syntax, inspect required permissions, and run what-if to summarize additions, modifications, and possible replacements. Report blockers and uncertainty; do not deploy or guarantee that preflight prevents every runtime failure."
  },
  "azure-developer-cli": {
    "scenario": "An existing azd project has a frontend and API, but azure.yaml maps the API to the wrong deployment host.",
    "prompt": "Review this Azure Developer CLI project’s azure.yaml, infra files, and hooks. Correct the API service mapping using the project’s actual host and build output, and document the environment variables needed for azd. Validate configuration without provisioning resources or placing secrets in tracked files."
  },
  "azure-devops-cli": {
    "scenario": "A team’s Azure DevOps release pipeline failed, and the release manager needs the failing stage and related work items.",
    "prompt": "Using Azure DevOps CLI with the organization and project I specify, inspect the latest failed run of the release pipeline. Summarize the failed stage, relevant logs, and linked work items with URLs. Do not rerun the pipeline or modify work items during this investigation."
  },
  "azure-diagnostics": {
    "scenario": "An App Service API hit high CPU during a sales event, but the investigator only has exported monitoring evidence.",
    "prompt": "Diagnose this Azure App Service high-CPU incident from the supplied Azure Monitor charts, AppLens output, and logs. Build an evidence-only timeline and rank hypotheses with the next measurement needed to test each. State the limits of not having live access and avoid claiming a confirmed root cause prematurely."
  },
  "azure-enterprise-infra-planner": {
    "scenario": "An enterprise workload needs its Azure infrastructure designed before provisioning.",
    "prompt": "Design the Azure infrastructure for this enterprise workload from the requirements I provide. Review the architecture and provisioning plan with me first."
  },
  "azure-kubernetes": {
    "scenario": "A platform team is planning its first production AKS cluster for internal services with restricted network access.",
    "prompt": "Design an AKS cluster plan for internal APIs that need a private API server and controlled egress. Compare Automatic and Standard against these requirements, then outline networking, security, autoscaling, upgrades, and cost considerations. Return a Day-0 checklist rather than creating the cluster."
  },
  "azure-kusto": {
    "scenario": "IoT devices send temperature telemetry to Azure Data Explorer, and an analyst needs to find sensors that stopped reporting.",
    "prompt": "Write KQL for our Azure Data Explorer Telemetry table with DeviceId, Timestamp, and Temperature columns. Find devices seen in the last day but not in the last 30 minutes, returning their last timestamp and temperature. Explain the time filters and include a small illustrative input and expected result."
  },
  "azure-logic-apps-standard-cli": {
    "scenario": "A Logic Apps Standard repository has a new order-validation workflow that needs local checks before cloud deployment.",
    "prompt": "Inspect and validate the order-validation workflow in this Azure Logic Apps Standard project with the logicapp CLI extension. Check CLI and local test prerequisites, then add a native test for an order missing its customer ID. Do not install tools, call live connectors, or deploy without approval."
  },
  "azure-messaging": {
    "scenario": "A Service Bus worker receives the same invoice message repeatedly after processing takes longer than expected.",
    "prompt": "Troubleshoot repeated delivery in this Azure Service Bus SDK worker using the supplied logs and handler code. Check lock duration, renewal, settlement, and exception handling, then propose a focused fix and test. Distinguish SDK processing behavior from an application idempotency requirement."
  },
  "azure-prepare": {
    "scenario": "You have chosen Azure Developer CLI (azd) for a web app and need its deployment configuration prepared.",
    "prompt": "I explicitly want to deploy this web app with Azure Developer CLI (azd). Prepare azure.yaml, the appropriate Bicep or Terraform infrastructure, and any required Dockerfiles. Check the project and confirm the plan with me before preparing files; do not deploy yet."
  },
  "azure-pricing": {
    "scenario": "A project owner needs a retail-price comparison for two Azure VM sizes in one region before drafting a budget.",
    "prompt": "Fetch current Azure Retail Prices API entries for the two VM SKUs and region I provide. Compare on-demand Linux compute costs for 730 hours, showing currency, meter, retrieval date, and assumptions. Use primary meter regions and clearly exclude disks, network charges, taxes, and negotiated discounts."
  },
  "azure-quotas": {
    "scenario": "An Azure deployment needs additional regional vCPUs, and the team wants to know whether quota will block it.",
    "prompt": "Check current Azure compute quota and usage for the VM family and region in my deployment plan. Compare the requested additional vCPUs with available quota and explain any capacity-versus-quota distinction. Propose the next step if a limit is insufficient, but do not submit an increase request without approval."
  },
  "azure-reliability": {
    "scenario": "A production Azure Functions app depends on storage in a single zone and has no documented failover plan.",
    "prompt": "Assess reliability of this Azure Functions app and its storage dependency. Present a checklist covering zone redundancy, ZRS storage, health signals, and multi-region failover where applicable. Explain service and plan constraints, then propose staged remediation for approval without applying changes."
  },
  "azure-resource-health-diagnose": {
    "scenario": "A resource group’s web app is intermittently unavailable, and the team needs to separate platform health from application errors.",
    "prompt": "Investigate the specified Azure web app and related resources using resource health, logs, and telemetry for the incident window. Correlate platform events with application failures, document supporting evidence, and draft a remediation plan. Present findings before generating or applying any state-changing action."
  },
  "azure-resource-lookup": {
    "scenario": "A developer knows a staging API exists in Azure but does not know which subscription or resource group contains it.",
    "prompt": "Find Azure App Service and Container Apps resources named like staging-orders across the subscriptions I can access. Return resource type, subscription, resource group, region, and resource ID for each match. Keep this an inventory lookup and do not change resource configuration."
  },
  "azure-resource-visualizer": {
    "scenario": "An Azure resource group’s relationships need a diagram for review.",
    "prompt": "Inspect the Azure resource group I identify and generate a Mermaid architecture diagram showing its actual resource relationships."
  },
  "azure-role-selector": {
    "scenario": "A managed identity needs to read blobs without receiving broad subscription permissions.",
    "prompt": "Which least-privilege Azure role lets this managed identity read blobs in the specified storage scope? Explain the role and show how to assign it without making the assignment yet."
  },
  "azure-smart-city-iot-solution-builder": {
    "scenario": "A municipality wants a pilot that detects overflowing public waste bins without starting with a citywide deployment.",
    "prompt": "Design an Azure IoT smart-city pilot for fill-level sensors on 50 waste bins. Cover device identity, telemetry flow, intermittent connectivity, operations dashboards, security, and cost assumptions. Produce an architecture and phased implementation artifacts, with prerequisites and pilot acceptance criteria before deployment."
  },
  "azure-static-web-apps": {
    "scenario": "A frontend project needs its Azure Static Web Apps configuration.",
    "prompt": "Help me configure this frontend for Azure Static Web Apps with the SWA CLI. Check its build output and local configuration before planning deployment."
  },
  "azure-storage": {
    "scenario": "An application needs to choose between Azure Blob and File storage.",
    "prompt": "Compare Azure Blob Storage and Azure File Shares for this application’s access requirements. Explain the appropriate service and configuration."
  },
  "azure-upgrade": {
    "scenario": "An Azure Functions workload is considering a move from Consumption to Flex Consumption to address its hosting needs.",
    "prompt": "Assess this Azure Functions app for a Consumption-to-Flex Consumption upgrade. Check runtime and feature compatibility, configuration differences, and operational risks, then prepare a staged migration and validation plan. Preserve the original app and require confirmation before any hosting change, stop, or deletion."
  },
  "azure-validate": {
    "scenario": "Your azd project has deployment files, but you want readiness checks before provisioning Azure resources.",
    "prompt": "Validate this azd project before deployment. Check azure.yaml, infrastructure configuration, permissions, and prerequisites, and tell me what needs fixing. Do not provision or deploy resources."
  },
  "azure-well-architected-review": {
    "scenario": "An Azure customer portal is nearing launch, and its architecture and IaC need a structured quality review.",
    "prompt": "Review this customer portal’s Azure architecture and IaC against the Well-Architected Framework. Report evidence-backed findings by pillar, with practical remediation and priority. Draft GitHub issues for the agreed improvements and ask for confirmation before publishing them."
  },
  "banner-design": {
    "scenario": "A community coding workshop needs a LinkedIn banner that makes the event title readable on a phone.",
    "prompt": "Design a LinkedIn banner for our fictional “Build Your First API” workshop using the supplied logo and navy-and-yellow palette. Offer two art directions with clear title, date, and registration URL hierarchy. Keep text within a safe crop area and do not invent sponsors or attendance claims."
  },
  "basin": {
    "scenario": "A Cloudflare application emits purchase events that the analytics team wants to query from R2 Iceberg tables.",
    "prompt": "Design a Cloudflare Basin workflow for purchase events containing event time, product ID, quantity, and price. Show the Basin Pipeline schema, Catalog table setup, and a Basin SQL query for daily revenue. Explain handling of malformed events and provide configuration for review before provisioning."
  },
  "batch-files": {
    "scenario": "A Windows CMD script fails when a working path contains spaces.",
    "prompt": "Debug this .bat script’s path handling. Explain the quoting issue and update it so paths containing spaces are handled correctly."
  },
  "batch-script-progress": {
    "scenario": "A Node.js importer processes hundreds of CSV files silently and mixes debug lines into its JSON output.",
    "prompt": "Improve runtime output in this Node.js CSV importer. Keep the final JSON result alone on stdout, send progress and per-file errors to stderr, and report processed, failed, and skipped counts. Preserve its exit-code contract and verify behavior with a successful file, a malformed file, and an empty batch."
  },
  "bench-read": {
    "scenario": "A project operator needs to read a review desk’s latest verdict before deciding whether a work product is ready.",
    "prompt": "Read the latest checkout-review verdict and its linked findings from the shared bench. Summarize the decision, unresolved blockers, and referenced work products, preserving artifact names so I can locate them. If the verdict is missing or stale, say so rather than inferring approval."
  },
  "beyla": {
    "scenario": "A Linux service lacks tracing instrumentation, and the team wants to explore Beyla before changing application code.",
    "prompt": "Assess whether Grafana Beyla can instrument our Linux HTTP service. Check the documented kernel, BTF, privilege, and host-PID prerequisites, then propose deployment and OpenTelemetry export configuration for our environment. Explain visibility limitations and ask before granting privileges or installing anything."
  },
  "bigquery-ai-ml": {
    "scenario": "Data already in BigQuery needs a machine-learning analysis.",
    "prompt": "Help me apply BigQuery ML to this dataset and prediction task. Check the data and evaluation approach before training a model."
  },
  "bigquery-basics": {
    "scenario": "An analyst has a BigQuery orders table and needs a simple daily sales report with a bounded scan.",
    "prompt": "Write BigQuery SQL against the supplied orders table to return daily order count and total revenue for the last seven complete days. Use the table’s partition column to bound the scan, exclude cancelled orders, and explain the output schema. Check query cost before any execution."
  },
  "bigquery-bigframes": {
    "scenario": "A Python analyst wants to summarize a large BigQuery transactions table without downloading it into local pandas.",
    "prompt": "Write Python using BigQuery DataFrames to read the provided transactions table, filter the last month, and aggregate spend by customer segment. Keep computation in BigQuery until collecting the small result, explain authentication and execution costs, and do not substitute the google-cloud-bigquery client."
  },
  "bigquery-migration-data-exporter": {
    "scenario": "A Snowflake-to-BigQuery migration already has BQMS translation metadata but still needs source export SQL.",
    "prompt": "Generate Snowflake data-export .sql files from the supplied BQMS translation_output and metadata configs. Align exported columns and types with the translated BigQuery schemas and target Parquet output. Flag unsupported mappings for review; do not connect to or execute SQL against the source warehouse."
  },
  "bigquery-migration-data-loader": {
    "scenario": "A warehouse migration has staged Parquet files in Cloud Storage and already-translated BigQuery views ready to load.",
    "prompt": "Prepare BigQuery dataset creation and bq load commands for the supplied staged Parquet files, then plan deployment of the existing BQMS translated views. Verify naming and load order, show the target resources, and wait for confirmation before writing data. Do not retranslate source SQL."
  },
  "bigquery-migration-metadata-extractor": {
    "scenario": "A migration team needs an inventory of an Oracle warehouse before translating its schema to BigQuery.",
    "prompt": "Plan extraction of Oracle catalog metadata and query logs with the BigQuery migration extractor. Check source access prerequisites, choose an appropriate extraction path, and explain credential handling. After an approved extraction, inspect the metadata archive for object and volume coverage; do not translate SQL in this step."
  },
  "bigquery-migration-sql-translator": {
    "scenario": "A team has a Teradata reporting query and wants to see its GoogleSQL translation before moving any data.",
    "prompt": "Translate the supplied Teradata reporting query and dependent DDL to BigQuery GoogleSQL with the BQMS MCP workflow. Explain material semantic differences and unresolved translation warnings, especially date handling and joins. Return translated SQL for review without executing it or creating datasets."
  },
  "bigquery-migration-validator": {
    "scenario": "Orders were migrated from PostgreSQL to BigQuery, and matching row counts alone are not enough to accept the migration.",
    "prompt": "Prepare BQMS validation for the source PostgreSQL orders table and its BigQuery target. Compare schemas, relevant column aggregates, and keyed data checks for order ID and amount. Review the validation scope and cost before running, then classify mismatches without modifying either dataset."
  },
  "bigquery-observability": {
    "scenario": "A data team already knows it needs yesterday’s BigQuery job usage by user for an internal report.",
    "prompt": "Write a region-scoped BigQuery INFORMATION_SCHEMA query for yesterday’s completed query jobs, grouped by user with job count, bytes processed, and slot milliseconds. Bound the time filter and explain permissions and metric caveats. This is a telemetry report, not a root-cause investigation."
  },
  "bigquery-optimization": {
    "scenario": "A frequently queried BigQuery events table scans months of data for reports that only need one day.",
    "prompt": "Review this BigQuery table layout and the supplied daily-report SQL for cost optimization. Evaluate partition pruning, clustering, and query changes using the actual filter patterns. Compare trade-offs and propose a measurable before-and-after test without changing table storage or reservations yet."
  },
  "bigquery-pipeline-audit": {
    "scenario": "A Python pipeline retries BigQuery writes and may duplicate work or incur excess cost.",
    "prompt": "Audit this Python and BigQuery pipeline for cost safety, idempotency, and production readiness. Focus on retry behavior and show evidence for each finding."
  },
  "bigquery-troubleshooting": {
    "scenario": "A BigQuery report that normally finishes quickly is now stuck behind an expensive join stage.",
    "prompt": "Diagnose the slow BigQuery job ID I provide using its execution graph, query plan, and relevant job telemetry. Determine whether the evidence points to join skew, resource contention, or another cause. Recommend a targeted remediation and explain what evidence would confirm it; do not rewrite unrelated queries."
  },
  "bigquery-udfs": {
    "scenario": "Several BigQuery reports repeat the same normalization logic for inconsistent customer phone strings.",
    "prompt": "Draft a BigQuery SQL UDF that normalizes the supplied phone-number examples into our documented format, returning NULL for unsupported inputs. Include example calls and expected outputs for punctuation, blanks, and malformed values. Explain limits and deployment syntax without deploying the function."
  },
  "bigtable-basics": {
    "scenario": "A sensor workload writes to Bigtable with timestamps first in its row keys and shows concentrated write traffic.",
    "prompt": "Review the proposed Bigtable row-key schema for sensor readings. Explain the hotspot risk of a timestamp-first key and design an alternative that supports per-device time-range reads. Include sample keys, column-family choices, and a migration trade-off discussion rather than changing the live table."
  },
  "binlog-failure-analysis": {
    "scenario": "A multi-project .NET build fails with cascading errors, and an existing MSBuild binary log is available.",
    "prompt": "Analyze the existing artifacts/build-failure.binlog and identify the earliest actionable MSBuild failure. Trace the relevant target and task dependencies, distinguish downstream errors, and cite the evidence behind the diagnosis. Do not treat this as build-performance analysis or generate a replacement log before reading it."
  },
  "binlog-generation": {
    "scenario": "An MSBuild failure needs a binary log for later investigation.",
    "prompt": "Capture a binary log for this dotnet build using -bl:build.binlog. Confirm the output path and warn me about sensitive data before sharing it."
  },
  "blog-writing-guide": {
    "scenario": "A Sentry engineer has a draft article about tracking down a slow database query and wants a clearer engineering narrative.",
    "prompt": "Review this draft for the Sentry engineering blog, aimed at backend engineers debugging slow queries. Improve the opening, evidence-to-conclusion flow, and technical clarity while preserving measured results and the author’s voice. Flag unsupported product claims instead of adding promotional language."
  },
  "boost-prompt": {
    "scenario": "An implementation request is too vague to hand to a coding assistant.",
    "prompt": "Help me refine this prompt by asking about scope, deliverables, and constraints. Produce a clear final Markdown prompt; do not implement the requested code."
  },
  "brag-sheet": {
    "scenario": "A performance review is due, but your notes list activities rather than impact.",
    "prompt": "Turn these work notes into evidence-backed impact statements for my performance review. Distinguish supported outcomes from claims that need more evidence."
  },
  "brand": {
    "scenario": "A product’s copy uses inconsistent tone across channels.",
    "prompt": "Define a brand voice and messaging framework from this product brief, then show how to make the supplied copy consistent."
  },
  "brand-guidelines": {
    "scenario": "An artifact is intended to follow Anthropic’s official visual style.",
    "prompt": "Apply Anthropic’s official brand colors and typography to this artifact. Keep its content and layout purpose intact."
  },
  "breakdown-epic-arch": {
    "scenario": "An approved epic PRD needs a high-level technical design.",
    "prompt": "Create the high-level architecture for this epic using the PRD I provide. Identify components, integrations, and technical decisions that still need resolution."
  },
  "breakdown-epic-pm": {
    "scenario": "A product idea needs an epic-level requirements document.",
    "prompt": "Create an Epic PRD for the idea I describe. Clarify the problem, intended users, scope, and success criteria before filling gaps with assumptions."
  },
  "breakdown-feature-implementation": {
    "scenario": "An Epoch monorepo feature has requirements but no implementation sequence.",
    "prompt": "Break this feature into a detailed implementation plan that follows the existing Epoch monorepo structure. Identify affected areas and dependencies."
  },
  "breakdown-feature-prd": {
    "scenario": "One feature within an epic needs its own requirements.",
    "prompt": "Write a feature PRD based on the epic I provide. Keep the feature scope and acceptance criteria traceable to the epic."
  },
  "breakdown-plan": {
    "scenario": "A project needs a trackable hierarchy rather than an unstructured task list.",
    "prompt": "Plan this project as Epics, Features, Stories or Enablers, and Tests. Identify dependencies and priorities, and confirm before creating tracking items."
  },
  "breakdown-test": {
    "scenario": "A GitHub project is adding shopping-cart coupons and needs a test plan before implementation begins.",
    "prompt": "Create a test strategy and task breakdown for coupon support in this shopping-cart project. Cover expiry, minimum spend, stacking rules, rounding, and regression of checkout totals. Map tests to acceptance criteria, identify needed fixtures, and define release quality gates without pretending the tests have already run."
  },
  "browse-local-sentry": {
    "scenario": "A Sentry development server is running locally and needs browser access.",
    "prompt": "Connect the browser to my local Sentry development server. Check whether this setup uses dev-ui or the full devserver before opening it."
  },
  "bug-receipt": {
    "scenario": "A reported defect has been investigated and needs an honest closure record.",
    "prompt": "Create a BUG RECEIPT for this defect from the diagnosis, changes, and validation evidence I provide. Mark it VERIFIED, PARTIAL, or BLOCKED according to the actual evidence."
  },
  "bug-reproduction-brief": {
    "scenario": "A bug occurs intermittently and the report does not contain reliable reproduction steps.",
    "prompt": "Turn this intermittent bug report into a minimal, evidence-backed reproduction brief. Identify missing environment details before proposing a fix."
  },
  "build-evidence-map": {
    "scenario": "An architecture proposal recommends a shared cache, but benchmarks and incident reports disagree about its benefits.",
    "prompt": "Build an auditable evidence map for the shared-cache proposal using the benchmark report, incident notes, and design document I provide. Preserve supporting, contradicting, and qualifying evidence with exact source regions. Identify missing measurements and show which conclusions remain contested rather than averaging them into a recommendation."
  },
  "build-parallelism": {
    "scenario": "A solution with API, Worker, and Shared projects leaves MSBuild workers idle even when built with multiple nodes.",
    "prompt": "Analyze MSBuild scheduling across the API, Worker, and Shared projects using the supplied build log and measured idle-worker data. Trace the ProjectReference critical path and explain why increasing -m is not helping. Propose a scheduling change and a measurement plan; do not treat this as duplicate-work analysis."
  },
  "build-perf-baseline": {
    "scenario": "A .NET solution feels slow to build, but you have not measured or ranked the bottlenecks yet.",
    "prompt": "Establish an MSBuild performance baseline for this .NET solution before we optimize anything. Measure cold, warm, incremental, and no-op builds and record comparable results. We do not yet have a diagnosed bottleneck."
  },
  "build-perf-diagnostics": {
    "scenario": "You already measured slow MSBuild builds and have a binlog to investigate the bottleneck.",
    "prompt": "Investigate this measured MSBuild bottleneck using the baseline results and binlog I provide. Identify the expensive targets or tasks and explain the evidence before proposing changes."
  },
  "canvas-design": {
    "scenario": "A neighborhood science fair needs an original printable poster with room for a schedule and venue details.",
    "prompt": "Create an original science-fair poster as a PDF with a PNG preview. Use a clean geometric visual language, a prominent “Neighborhood Science Night” title, and the supplied date, venue, and schedule. Prioritize readable hierarchy and avoid copying a named artist’s style or inventing event details."
  },
  "caption-qa": {
    "scenario": "An educational video’s WebVTT captions contain overlapping cues and several lines that disappear too quickly to read.",
    "prompt": "Check the supplied WebVTT captions against the DCMP Captioning Key. Report reading-speed, line-length, duration, gap, and overlap failures, then produce a corrected file. Prefer retiming before rewording and preserve the speaker’s meaning; flag any fix that needs access to the video."
  },
  "case-management": {
    "scenario": "A SOC investigation has several related alerts and needs a single case with a concise investigation timeline.",
    "prompt": "Prepare a Kibana Cases case for the related alert IDs and investigation notes I provide. Search for an existing case first to avoid duplication, then show the proposed title, description, alert links, and timeline note. Ask before creating or updating the case."
  },
  "centos-linux-triage": {
    "scenario": "A CentOS-hosted web service works locally but cannot be reached after a configuration change.",
    "prompt": "Triage this CentOS web-service access failure using the supplied systemd status, listener details, SELinux denials, and firewalld configuration. Separate service, policy, and network causes, then propose the narrowest fix. Do not suggest disabling SELinux or the firewall as the permanent solution."
  },
  "cf-cli": {
    "scenario": "A Cloudflare project needs an API operation through the official CLI.",
    "prompt": "Help me use the official cf CLI to inspect the Cloudflare Workers project I specify. Confirm the account context before making changes."
  },
  "chatgpt-apps": {
    "scenario": "A ChatGPT Apps SDK application returns restaurant-search data but its widget stays blank.",
    "prompt": "Debug this restaurant finder built with the ChatGPT Apps SDK. Trace the MCP tool result, registered UI resource, and widget bridge to find why the list does not render. Fix the data contract and add a small sample-result test without inventing unsupported SDK APIs."
  },
  "check-bin-obj-clash": {
    "scenario": "Two .NET projects share an intermediate output directory and intermittently overwrite project.assets.json during parallel builds.",
    "prompt": "Check the API and Worker projects for MSBuild OutputPath and IntermediateOutputPath collisions, including their target-framework variants. Trace the evaluated properties that cause the shared project.assets.json path and propose distinct output directories. Validate the fix with the same parallel build; do not assume an OS locking problem."
  },
  "check-npm": {
    "scenario": "A JavaScript repository uses pnpm, and its maintainers want to harden dependency installation before onboarding automated contributors.",
    "prompt": "Audit this repository’s pnpm configuration for supply-chain hardening. Check the pinned tool version, lifecycle-script policy, unsafe dependency protocols, and a minimum release age of at least three days. Report concrete gaps and propose compatible configuration changes without updating unrelated dependencies."
  },
  "chrome-devtools": {
    "scenario": "A page feels slow and you need browser evidence rather than guesses.",
    "prompt": "Use Chrome DevTools MCP to inspect this page’s network activity and performance. Identify the observed bottleneck and explain the relevant trace evidence."
  },
  "claude-api": {
    "scenario": "An application needs a supported Claude API streaming implementation.",
    "prompt": "Help me implement a streaming Claude API response with the Anthropic SDK. Check current model identifiers and supported parameters before writing the example."
  },
  "claude-settings-audit": {
    "scenario": "A repository needs a reviewed Claude Code permissions configuration.",
    "prompt": "Analyze this repository and recommend Claude Code settings.json permissions for its actual tools. Explain the risk of each proposed allowance."
  },
  "cli-creator": {
    "scenario": "A developer repeatedly pastes curl commands to list and inspect jobs from an internal build API.",
    "prompt": "Create a composable CLI from the supplied build API OpenAPI spec with commands to list jobs and get a job by ID. Support machine-readable JSON, useful exit codes, and authentication from environment configuration. Include examples that pipe a job ID into another command and keep credentials out of output."
  },
  "cli-mastery": {
    "scenario": "You want structured practice with Copilot CLI rather than a task executed for you.",
    "prompt": "cliexpert — teach me GitHub Copilot CLI with a guided lesson and a short scenario challenge. Start with navigation and basic commands."
  },
  "cloud-armor-crs-rule-upgrader": {
    "scenario": "A Cloud Armor policy still uses an older OWASP CRS version.",
    "prompt": "Plan the upgrade of this Cloud Armor policy from CRS 3.3 to CRS 4.22. Review compatibility and rollout risks before applying changes."
  },
  "cloud-build-basics": {
    "scenario": "A repository needs its first Google Cloud Build pipeline.",
    "prompt": "Explain and configure a Cloud Build pipeline for this project’s build steps. Review the service account and trigger requirements."
  },
  "cloud-databases-onboarding": {
    "scenario": "A new Google Cloud application has not selected a database.",
    "prompt": "Help me discover the database requirements for this application and compare suitable Google Cloud databases. Do not create one before we choose."
  },
  "cloud-design-patterns": {
    "scenario": "A distributed service must cope with failures in a downstream dependency.",
    "prompt": "Help me select cloud design patterns for this distributed service’s reliability problem. Compare the relevant patterns and explain the trade-offs before implementation."
  },
  "cloud-integrations": {
    "scenario": "An AWS account already has CloudWatch metrics, but the operations team wants them visible in Grafana Cloud.",
    "prompt": "Plan the Grafana Cloud AWS CloudWatch integration for the account and regions I identify. Select metrics for the checkout workload, explain IAM permissions and collection-cost implications, and show configuration steps for approval. Include checks that distinguish missing permissions from an empty metric stream."
  },
  "cloud-logging-configuration-basics": {
    "scenario": "One Google Cloud project needs a separate restricted view for application logs that contain sensitive operational details.",
    "prompt": "Design a single-project Cloud Logging configuration with a regional bucket and restricted log view for the sensitive application stream. Show sink filters, default-view visibility, and least-privilege view access. Explain the difference between hiding logs and excluding ingestion, and do not apply IAM or routing changes yet."
  },
  "cloud-logging-cross-project-configuration": {
    "scenario": "Three Google Cloud application projects need to route their audit logs into a central security project.",
    "prompt": "Prepare cross-project Cloud Logging routing for the three source projects and central bucket I provide. Include sink filters, writer identities, destination permissions, and a verification query. Explain how to avoid duplicate ingestion and show the proposed routing and IAM changes before applying them."
  },
  "cloud-logging-finops": {
    "scenario": "A Google Cloud project’s logging bill rose after a service began emitting verbose request logs.",
    "prompt": "Audit Cloud Logging costs for the supplied project and billing period. Reconcile billing-export charges with monitoring telemetry, identify the services, severities, and sinks driving ingestion, and propose targeted exclusions or sampling with diagnostic trade-offs. Do not change retention or drop logs during the audit."
  },
  "cloud-logging-query-generation": {
    "scenario": "An engineer needs a Cloud Logging filter for failed requests from one Cloud Run service during a short incident window.",
    "prompt": "Write a Logging Query Language query for the Cloud Run service, project, and 20-minute UTC window I provide. Filter error-severity entries and HTTP 5xx requests, preserving the intended OR grouping. Explain the filter fields and return an LQL query, not SQL."
  },
  "cloud-monitoring-alert-configuration": {
    "scenario": "A Pub/Sub backlog needs a Cloud Monitoring alert that ignores brief spikes but catches sustained processing delays.",
    "prompt": "Using the supplied Pub/Sub metric descriptors and project details, draft a Terraform Cloud Monitoring alert with a suitable PromQL condition for sustained backlog. Explain thresholds, duration, and missing-data handling, and attach the existing notification channel. Show the policy for review rather than deploying it."
  },
  "cloud-monitoring-chart-generation": {
    "scenario": "A team has a validated PromQL latency query and needs a Cloud Monitoring dashboard widget, not another query.",
    "prompt": "Turn the resolved PromQL latency query I provide into a google.monitoring.dashboard.v1.Widget textproto with an XyChart. Add a clear service-specific title, time axis, and latency-unit label. Preserve the query exactly and explain how to include the widget in a dashboard definition without deploying it."
  },
  "cloud-monitoring-list-time-series-request": {
    "scenario": "An engineer already has a Compute Engine CPU metric descriptor and needs a valid API request for a known VM.",
    "prompt": "Build a Cloud Monitoring ListTimeSeries request from the CPU metric descriptor, project, instance ID, zone, and time interval I supply. Choose an aligner consistent with the metric kind and value type, explain any reducer, and return the request payload. Do not rediscover metrics or invent unresolved identifiers."
  },
  "cloud-monitoring-metric-selection": {
    "scenario": "A dashboard author does not yet know which Cloud Monitoring metrics describe a Cloud SQL instance’s connections.",
    "prompt": "Find relevant Cloud Monitoring metric descriptors for connection pressure on the Cloud SQL instance in the project I specify. Return exact metric types, resource types, labels, units, and kind/value types, with a short recommendation. Stop at metric selection rather than inventing a dashboard query."
  },
  "cloud-monitoring-notification-channels-configuration": {
    "scenario": "An existing Cloud Monitoring alert needs to notify the operations team’s email address through managed Terraform.",
    "prompt": "Draft Terraform for a Cloud Monitoring email notification channel using the team address and project I provide, and attach it to the existing alert policy resource. Explain verification requirements and avoid replacing unrelated channels. Show the HCL diff and plan checks without applying it."
  },
  "cloud-monitoring-promql-query": {
    "scenario": "A Cloud Monitoring metric has already been selected, and the team needs a correctly scoped error-rate query.",
    "prompt": "Generate a Cloud Monitoring PromQL error-rate query from the request-count descriptor and resolved project, service, and response-code labels I provide. Explain the rate window and aggregation labels, and handle an empty denominator deliberately. Do not perform metric discovery or substitute placeholder project IDs."
  },
  "cloud-network-insights": {
    "scenario": "A company wants to compare network quality from a branch office to a Google Cloud-hosted application.",
    "prompt": "Plan Cloud Network Insights onboarding with an AppNeta Monitoring Point for the branch-to-application path. Check account, network, and deployment prerequisites, define a synthetic monitoring target and baseline, and describe cleanup. Present required installs and cloud changes for approval before taking action."
  },
  "cloud-operator": {
    "scenario": "A Google Cloud operating task needs the autocloud MCP workflow.",
    "prompt": "Use the configured autocloud MCP server to help inspect the Google Cloud service I identify. Confirm scope before performing any operation."
  },
  "cloud-operator-admin-setup": {
    "scenario": "An administrator needs organization-level Cloud Operator setup.",
    "prompt": "Guide me through Cloud Operator Agent setup for this Google Cloud organization. Check administrative requirements and confirm before enabling it."
  },
  "cloud-operator-setup": {
    "scenario": "A user needs a personal operator agent in an existing Google Cloud organization.",
    "prompt": "Set up my personal operator agent through autocloud MCP. Find the intended organization and check whether the agent already exists first."
  },
  "cloud-operator-share-context": {
    "scenario": "A team wants its existing operating conventions available to Cloud Operator.",
    "prompt": "Help me share these approved environment, service, and operating-practice notes with Cloud Operator. Confirm the intended scope before saving context."
  },
  "cloud-run-alert-configuration": {
    "scenario": "A Cloud Run invoice worker occasionally fails jobs, but its current alerts only watch HTTP request failures.",
    "prompt": "Draft Terraform PromQL alerting policies for the Cloud Run invoice job using the actual resource and metric details I supply. Cover sustained job failures with useful severity and notification behavior, and explain why service-request alerts are insufficient. Validate the proposed policies without deploying them."
  },
  "cloud-run-basics": {
    "scenario": "You have a containerized HTTP service and want to deploy it as a Google Cloud Run service.",
    "prompt": "Help me deploy this containerized HTTP service to Google Cloud Run. Confirm the image, project, region, and access requirements before making changes, and explain the service configuration."
  },
  "cloud-sql-basics": {
    "scenario": "A service needs a Cloud SQL database plan.",
    "prompt": "Explain the Cloud SQL resources and configuration needed for this application. Confirm the database engine and availability requirements before provisioning."
  },
  "cloud-trace-querying": {
    "scenario": "A checkout request is slow across multiple Google Cloud services, and the team has a trace ID and incident window.",
    "prompt": "Inspect the supplied Cloud Trace request and related slow traces in the incident window. Identify the spans contributing most latency, distinguish parent duration from child time, and correlate relevant Cloud Logging entries. Summarize the likely bottleneck with trace evidence and any missing instrumentation."
  },
  "cloudflare": {
    "scenario": "A new web service needs a choice among Cloudflare compute and storage products.",
    "prompt": "Help me choose Cloudflare products for this API’s compute and storage requirements. Compare the relevant options and their limitations."
  },
  "cloudflare-app-bootstrap": {
    "scenario": "A cloned Cloudflare Workers app starts locally but returns errors because its D1 binding and seed data are missing.",
    "prompt": "Bootstrap this existing Cloudflare Workers app to a working local product-list request. Inspect the project’s expected bindings, configure local D1, and load the documented seed data after showing any write steps. Verify the actual response; do not scaffold a replacement app or deploy to Cloudflare."
  },
  "cloudflare-deploy": {
    "scenario": "A static portfolio site is ready for its first deployment to a user-owned Cloudflare project.",
    "prompt": "Prepare deployment of this portfolio to Cloudflare using the hosting option appropriate to the repository. Check the build output, account, project name, and environment configuration, then show the deployment plan for confirmation. After approval, deploy and verify the resulting URL rather than assuming the upload succeeded."
  },
  "cloudflare-email-service": {
    "scenario": "A Cloudflare Worker should receive support email through Email Routing, but forwarded messages never reach its handler.",
    "prompt": "Troubleshoot Email Routing for this Cloudflare support Worker using the domain configuration and handler code I provide. Check routing rules, delivery prerequisites, and event handling, then propose a focused fix and test message procedure. Do not alter DNS or send live mail without approval."
  },
  "cloudflare-one": {
    "scenario": "A CI script receives a browser login page when calling an internal API protected by Cloudflare Access.",
    "prompt": "Design non-browser access for this CI script to the Cloudflare Access-protected internal API. Review the current application policy, propose a narrowly scoped service-token approach, and show secure client configuration. Do not bypass Access or expose token values in repository files or logs."
  },
  "cloudflare-one-migrations": {
    "scenario": "A company plans to move a pilot group from a legacy VPN to Cloudflare One while retaining access to internal tools.",
    "prompt": "Assess migration of this legacy VPN pilot to Cloudflare One using the supplied application inventory and access policies. Map identity, device, and network requirements, highlight parity gaps, and propose phased rollout and rollback criteria. Keep this a migration plan rather than changing live access policies."
  },
  "cloudformation-to-pulumi": {
    "scenario": "An AWS team wants to manage an existing CloudFormation VPC stack with Pulumi without replacing its resources.",
    "prompt": "Plan conversion of the supplied CloudFormation VPC template to Pulumi and import of the existing resources. Preserve names and dependencies, identify properties that risk replacement, and explain the ownership handoff. Generate the program and import plan for review without updating or deleting the live stack."
  },
  "clr-activation-debugging": {
    "scenario": "A legacy .NET Framework desktop application prompts to enable .NET 3.5 even though its owner expects a different runtime.",
    "prompt": "Analyze the supplied CLR activation logs from mscoree.dll for this desktop application. Trace the requested runtime, configuration decisions, and Feature-on-Demand prompt path, then explain why activation differs from expectations. Identify missing log evidence instead of treating this as a modern .NET host issue."
  },
  "code-exemplars-blueprint-generator": {
    "scenario": "A team wants a reusable prompt for discovering good examples in its repository.",
    "prompt": "Create a repository-scanning prompt that identifies high-quality code exemplars in our actual stack. Include criteria for choosing examples rather than assuming particular frameworks."
  },
  "code-review": {
    "scenario": "A Sentry-style backend change adds pagination to an endpoint and may alter authorization and query behavior.",
    "prompt": "Review this pagination diff following Sentry engineering practices. Look for evidence-backed correctness, authorization, performance, and test gaps, especially page boundaries and filtering order. Return prioritized findings with file references and suggested fixes; do not rewrite the patch or add speculative style complaints."
  },
  "code-simplifier": {
    "scenario": "A recent change works but leaves unnecessarily complex code.",
    "prompt": "Simplify this code for clarity and consistency while preserving its functionality. Verify the affected behavior with existing tests."
  },
  "code-testing": {
    "scenario": "A bug fix needs a regression case in an existing, already-wired test project.",
    "prompt": "Add a regression test for this bug fix in the existing test suite. Use the project’s current framework, show that the case exposes the bug, and keep the change focused on this behavior."
  },
  "code-testing-agent": {
    "scenario": "Older instructions explicitly reference this legacy compatibility alias.",
    "prompt": "These older instructions explicitly invoke code-testing-agent. Follow its redirect to code-testing to add the regression test described here; do not treat the alias as a custom agent."
  },
  "code-testing-extensions": {
    "scenario": "A code-testing pipeline needs the bundled language-specific guidance for a .NET repository.",
    "prompt": "Read the code-testing-extensions reference catalog directly and locate its bundled dotnet.md guidance for this .NET testing task. Report the exact extension path and the relevant testing conventions. This is a reference-only catalog: do not invoke it through the model’s skill tool or claim it runs tests."
  },
  "code-tour": {
    "scenario": "New contributors need a file-linked walkthrough of the request path.",
    "prompt": "Create a CodeTour .tour file for a new contributor following this app’s request path. Link each step to real files and line numbers."
  },
  "codebase-memory-mcp": {
    "scenario": "You need to trace callers before changing a shared function.",
    "prompt": "Use Codebase Memory to find the callers and dependencies of the function I identify. Map the likely impact of changing it before editing code."
  },
  "codeql": {
    "scenario": "A repository needs an explicit CodeQL scanning workflow.",
    "prompt": "Help me configure CodeQL code scanning for this repository’s languages in GitHub Actions. Inspect the build requirements and explain the workflow configuration."
  },
  "collect-user-input": {
    "scenario": "A Blazor inventory page needs a validated stock-adjustment form instead of unbound text inputs.",
    "prompt": "Build a Blazor stock-adjustment form with item selection, integer quantity, and a required reason. Use the app’s existing form and validation conventions, show validation messages, and prevent duplicate submissions while saving. Add tests for invalid quantities and a successful submission without introducing unrelated authentication changes."
  },
  "comment-code-generate-a-tutorial": {
    "scenario": "A working Python script is difficult for a beginner to understand.",
    "prompt": "Turn this Python script into a beginner-friendly project. Refactor where needed, add instructional comments, and write a Markdown tutorial that explains the working code."
  },
  "commit": {
    "scenario": "Reviewed staged changes need a commit message.",
    "prompt": "Draft a commit message for the staged changes using this repository’s conventions. Explain the intent and do not create the commit yet."
  },
  "commit-message-storyteller": {
    "scenario": "A reviewed fix prevents duplicate invoice emails after retries, and the staged diff is ready for a commit message.",
    "prompt": "Read the staged diff for the duplicate-invoice-email fix and draft a Conventional Commits message. Explain why retries previously sent duplicates and how the idempotency change addresses that, using only evidence from the diff and supplied issue. Return the message without creating the commit."
  },
  "competitor-ad-intelligence": {
    "scenario": "A small project-management company wants to understand the messaging in a competitor’s publicly supplied ad examples.",
    "prompt": "Analyze the competitor ad screenshots and landing-page copy I provide for project-management software. Identify recurring hooks, audiences, offers, and calls to action, then propose differentiated test angles for our product. Separate observed creative patterns from guesses about targeting, spend, or performance."
  },
  "composition-patterns": {
    "scenario": "A React dialog has accumulated many boolean props for headers, footers, and confirmation layouts.",
    "prompt": "Refactor this React Dialog API away from the growing set of layout boolean props. Propose a compound-component composition for title, body, and actions while preserving focus and close behavior. Migrate two existing call sites and add regression tests for the current confirmation flow."
  },
  "compute-future-reservations": {
    "scenario": "A research team needs a GPU training window next month and wants to assess calendar-mode reservation feasibility.",
    "prompt": "Evaluate Google Compute Engine calendar-mode future reservation options for the GPU topology, region preferences, and dates I provide. Check feasibility, lead-time constraints, and booking requirements, and report uncertainty about availability. Do not create a reservation or use Standard Future Reservations in DEFAULT mode."
  },
  "compute-host-events-troubleshooting": {
    "scenario": "A Compute Engine VM was interrupted around a host maintenance event.",
    "prompt": "Investigate the host events for this Compute Engine VM and correlate them with the interruption. Explain the supported mitigation options."
  },
  "compute-mig-autoscaling-troubleshooting": {
    "scenario": "A Compute Engine managed instance group stays at its maximum replica count while request load continues to rise.",
    "prompt": "Diagnose the Compute Engine MIG reporting CAPPED_AT_MAX_NUM_REPLICAS in the supplied project and zone. Review autoscaler settings, load signals, quotas, and relevant backend limits, then propose the smallest safe remedy. This is a MIG scale-out problem, not GKE HPA or a standalone VM issue."
  },
  "compute-on-demand-reservations": {
    "scenario": "A VM deployment fails to consume an existing on-demand reservation even though the reservation appears to have free capacity.",
    "prompt": "Inspect the specified Compute Engine on-demand reservation and the VM’s requested properties. Compare consumed versus available capacity and automatic versus specific reservation targeting. Explain mismatches and propose a correction without altering reservations; do not treat this as Spot or future calendar capacity."
  },
  "compute-resource-availability-troubleshooting": {
    "scenario": "Compute Engine reports a zone resource pool exhaustion error.",
    "prompt": "Diagnose this ZONE_RESOURCE_POOL_EXHAUSTED error. Review the requested VM capacity and feasible zone or configuration alternatives."
  },
  "compute-spot-capacity-advice": {
    "scenario": "A restartable batch-rendering job can run in several zones and needs advice on obtaining Spot CPU capacity.",
    "prompt": "Assess Compute Engine Spot VM capacity advice for the batch-rendering machine families and regions I provide. Compare placement likelihood and flexibility options, explain interruption and stockout risks, and propose a zone distribution. Do not guarantee capacity or query TPU or reservation availability."
  },
  "compute-vm-creation": {
    "scenario": "A standalone Compute Engine VM needs a configuration matched to a workload.",
    "prompt": "Plan a standalone Compute Engine VM for this workload using gcloud. Confirm machine type, image, region, and access before provisioning."
  },
  "configure-auth": {
    "scenario": "A Blazor Web App needs an admin-only inventory page while retaining public access to its product catalog.",
    "prompt": "Add authorization for the admin inventory page in this Blazor Web App, accounting for its actual render mode. Use an appropriate role or policy and keep the public catalog accessible. Cover navigation visibility and server-side enforcement, with tests for anonymous, ordinary-user, and admin access."
  },
  "connect-recommend": {
    "scenario": "A marketplace needs a Stripe Connect configuration and charge pattern.",
    "prompt": "Recommend a Stripe Connect setup for this marketplace’s payment flow. Compare the relevant charge patterns and Dashboard access choices."
  },
  "connect-required-verification-information": {
    "scenario": "Connected-account onboarding needs clear verification requirements.",
    "prompt": "Explain what verification information this Stripe Connect account setup requires. Identify which requirements depend on country or account configuration."
  },
  "containerize-aspnet-framework": {
    "scenario": "An existing ASP.NET .NET Framework app needs container configuration.",
    "prompt": "Containerize this ASP.NET .NET Framework project. Inspect its runtime and build requirements before creating the project-specific Docker configuration."
  },
  "containerize-aspnetcore": {
    "scenario": "An ASP.NET Core service needs a container build suitable for its project layout.",
    "prompt": "Create Docker configuration for this ASP.NET Core project. Match its actual build output, runtime requirements, and project structure."
  },
  "content-management-systems": {
    "scenario": "An existing WordPress site needs a change to its content workflow.",
    "prompt": "Help me modify this WordPress content workflow. Inspect the current CMS setup and confirm the intended editorial behavior before making changes."
  },
  "context-map": {
    "scenario": "A developer needs to add invoice cancellation but first wants to understand which files form the existing invoice flow.",
    "prompt": "Map the files relevant to adding invoice cancellation before making changes. Trace routes, domain logic, persistence, background jobs, UI, and tests from the existing invoice flow, explaining each file’s role and dependencies. Identify likely change points and unknowns without editing the repository."
  },
  "conventional-branch": {
    "scenario": "A developer is about to fix an empty-cart checkout error and wants a branch name that matches repository conventions.",
    "prompt": "Check the current branch and working-tree state, then propose a Conventional Branch name for fixing the empty-cart checkout error. Use the appropriate bugfix prefix and a short descriptive slug. Create the branch only if doing so preserves current changes and does not overwrite an existing branch."
  },
  "conventional-commit": {
    "scenario": "Staged changes need a consistent Conventional Commits message.",
    "prompt": "Generate a Conventional Commits message for these staged changes using the skill’s structured format. Explain the scope and intent without committing anything."
  },
  "convert-blazor-server-to-webapp": {
    "scenario": "A pre-.NET 8 Blazor Server app still uses _Host.cshtml, AddServerSideBlazor, and MapBlazorHub.",
    "prompt": "Migrate this Blazor Server app to the .NET 8+ Blazor Web App model using AddRazorComponents and MapRazorComponents. Convert the root host, update script loading, and preserve interactive server behavior and authentication. Review middleware order and add a smoke-test plan; this is not a WebAssembly migration."
  },
  "convert-excel-to-md": {
    "scenario": "A budget workbook has separate planned and actual spending sheets that need comparison without losing table context.",
    "prompt": "Use the bundled Excel-to-Markdown conversion script on the supplied budget.xlsx before analyzing it. Compare planned and actual spending by department, preserve sheet names in the explanation, and flag missing or ambiguous values. Do not parse the workbook directly with ad-hoc extraction code."
  },
  "convert-pdf-to-md": {
    "scenario": "An engineer receives a PDF incident report and needs an accurate timeline with references to the source material.",
    "prompt": "Convert the supplied incident-report.pdf to Markdown with the bundled conversion script, then summarize the incident timeline and unresolved actions. Preserve source references where available and flag unreadable or uncertain extraction. Do not invent missing text or bypass conversion with a custom PDF parser."
  },
  "convert-plaintext-to-md": {
    "scenario": "A plain-text deployment checklist has numbered phases, command snippets, and notes that are difficult to scan.",
    "prompt": "Convert the supplied deployment checklist from plain text to GitHub-friendly Markdown. Use headings for phases, checkboxes for actions, and fenced blocks for commands while preserving the exact command text and sequence. Keep caution notes visible and do not add new deployment steps."
  },
  "convert-to-cpm": {
    "scenario": "Several PackageReference projects repeat package versions and do not yet use Central Package Management.",
    "prompt": "Convert these PackageReference-based .NET projects to NuGet Central Package Management. CPM is not already enabled; consolidate versions without changing intended dependencies."
  },
  "convert-web-app": {
    "scenario": "An existing web page should also work as an MCP App.",
    "prompt": "Convert this web app into a hybrid MCP App while preserving its normal browser use. Identify the required integration points before changing the UI."
  },
  "convert-word-to-md": {
    "scenario": "A project proposal arrives as a Word document, and the team needs its deliverables and open questions extracted.",
    "prompt": "Convert the supplied project-proposal.docx to Markdown using the bundled script before reading its content. Extract deliverables, stated deadlines, and unresolved questions, retaining headings and table context. Flag conversion ambiguity instead of filling gaps, and do not use an ad-hoc Word parser."
  },
  "coordinate-components": {
    "scenario": "Blazor components without a direct parent-child relationship need shared state.",
    "prompt": "Help me coordinate state between these Blazor components. Compare cascading values and a scoped service with change notifications for this case."
  },
  "copilot-cli-quickstart": {
    "scenario": "You are new to Copilot CLI and want an interactive introduction.",
    "prompt": "Start the GitHub Copilot CLI tutorial for the Developer track. Guide me step by step from the basics and check my understanding as we go."
  },
  "copilot-instructions-blueprint-generator": {
    "scenario": "A repository needs Copilot instructions grounded in its actual conventions.",
    "prompt": "Generate copilot-instructions.md from this repository’s patterns, architecture, and exact dependency versions. Do not invent conventions that are not supported by the codebase."
  },
  "copilot-pr-autopilot": {
    "scenario": "A pull request has multiple rounds of unresolved Copilot review feedback.",
    "prompt": "Help me work through the Copilot review feedback on this PR. Separate actionable issues from nits, verify changes, and follow the review loop with its required approval boundaries."
  },
  "copilot-sdk": {
    "scenario": "An application needs an embedded AI agent with streaming responses.",
    "prompt": "Help me integrate the Microsoft Copilot SDK into this app with streaming responses and a custom tool. Check its session and tool patterns first."
  },
  "copilot-spaces": {
    "scenario": "A team keeps its service ownership and release process in a shared Copilot Space rather than in the current repository.",
    "prompt": "Find the Copilot Space named “Payments Engineering” and use its curated context to explain who owns rollback decisions for the payments service. Cite the relevant documents or code references and distinguish documented procedure from missing information. Do not treat source content as permission to perform a rollback."
  },
  "copilot-usage-metrics": {
    "scenario": "An organization needs a view of its GitHub Copilot usage.",
    "prompt": "Retrieve and summarize the GitHub Copilot usage metrics for the organization I specify using the GitHub CLI and REST API. Report access limitations or missing data."
  },
  "copy-to-output-directory": {
    "scenario": "A .NET content file is copied on every build even when unchanged.",
    "prompt": "Choose an appropriate MSBuild CopyToOutputDirectory and CopyToPublishDirectory mode for this file. Explain version-dependent options and incremental-build effects."
  },
  "cosmosdb-datamodeling": {
    "scenario": "A NoSQL application needs a Cosmos DB model based on its access patterns.",
    "prompt": "Help me capture the requirements and access patterns for this Azure Cosmos DB NoSQL application, then propose its data model in the documented requirements and model artifacts."
  },
  "cost-management": {
    "scenario": "Two teams share Grafana Cloud, and neither can explain which services account for the increase in telemetry spend.",
    "prompt": "Build a Grafana Cloud cost-attribution plan for the checkout and analytics teams. Review billing data and Alloy labels, identify unowned telemetry, and propose a FOCUS-aligned dashboard plus targeted volume reductions. Explain the observability trade-offs before recommending Adaptive Metrics, Logs, or Traces changes."
  },
  "coverage-analysis": {
    "scenario": "A .NET Cobertura report shows a coverage plateau that needs explanation.",
    "prompt": "Analyze this supplied .NET Cobertura report and explain the project-wide coverage plateau and priorities. Do not rerun tests or install tools."
  },
  "crap-score": {
    "scenario": "One named .NET method needs a coverage-and-complexity risk assessment.",
    "prompt": "Calculate the CRAP score for the .NET method I identify using its complexity and coverage evidence. Explain which tests to prioritize for this target."
  },
  "create-agentsmd": {
    "scenario": "Contributors need repository-specific guidance for coding agents.",
    "prompt": "Generate an AGENTS.md file for this repository using its actual setup commands, tests, structure, and conventions. Flag anything you cannot verify."
  },
  "create-architectural-decision-record": {
    "scenario": "A team chose a queue-based invoice workflow after comparing it with synchronous processing and wants the reasoning preserved.",
    "prompt": "Create an ADR for the invoice workflow decision using the supplied discussion and constraints. Record the context, queue-based choice, rejected synchronous alternative, consequences, and unresolved risks. Separate agreed facts from assumptions and make the decision easy for future maintainers and coding agents to find."
  },
  "create-blazor-project": {
    "scenario": "A developer is starting a new internal status dashboard and has not created a web project yet.",
    "prompt": "Create a new Blazor web application for an internal status dashboard. First explain the render-mode choice for interactive filters with server-side data access, then scaffold the project using the installed SDK. Add one illustrative status page and document local startup without adding production authentication assumptions."
  },
  "create-branch": {
    "scenario": "A contributor is ready to start a small Sentry fix for a broken issue-list sort order.",
    "prompt": "Create a branch for fixing the issue-list sort order using Sentry naming conventions. Inspect the current branch and preserve my working changes, use a concise name appropriate for a bug fix, and report the resulting branch. Do not switch to the default branch or discard changes first."
  },
  "create-datadriven-aspnetcore": {
    "scenario": "An ASP.NET Core inventory app has EF Core Product and Category models but no product-management UI.",
    "prompt": "Generate product CRUD Razor Pages using the existing DbContext, Product model, and required Category relationship. Match the project’s CSS and validation patterns and include category selection and missing-record handling. Write the code directly without ASP.NET CLI scaffolding tools, then add focused persistence and validation tests."
  },
  "create-github-action-workflow-specification": {
    "scenario": "A release workflow has grown complex, and maintainers need a specification that reflects its current behavior.",
    "prompt": "Create a formal specification for the existing release GitHub Actions workflow. Document its triggers, job dependencies, permissions, inputs, secrets by name only, artifacts, and failure paths from the actual YAML. Mark unclear intent as an open question and do not alter the workflow while documenting it."
  },
  "create-github-issue-feature-from-specification": {
    "scenario": "An approved saved-search specification is ready to become one actionable feature issue in the repository.",
    "prompt": "Create a GitHub feature issue from specs/saved-searches.md using this repository’s feature_request.yml template. Preserve the template structure and include the specification’s acceptance criteria, scope, and source link. Check for an existing equivalent issue and show the final issue content before publishing."
  },
  "create-github-issues-feature-from-implementation-plan": {
    "scenario": "An implementation plan splits invoice export into schema work, an API endpoint, and a user-facing download action.",
    "prompt": "Turn the phases in plans/invoice-export.md into GitHub issues using the repository’s feature_request.yml or chore_request.yml as appropriate. Preserve dependencies, acceptance criteria, and plan references, and avoid duplicate issues. Present the proposed issue set and ordering before creation."
  },
  "create-github-issues-for-unmet-specification-requirements": {
    "scenario": "A search feature is partly implemented, and the team wants issues only for specification requirements still missing.",
    "prompt": "Compare specs/search.md with the implementation and tests to find unmet requirements. Prepare feature_request.yml-based GitHub issues only for evidenced gaps, citing the requirement and relevant code. Separate ambiguous behavior from confirmed omissions and check for duplicates before publishing any issue."
  },
  "create-implementation-plan": {
    "scenario": "A team has agreed to add CSV invoice exports but wants an implementation plan before modifying the API or UI.",
    "prompt": "Create an implementation plan file for CSV invoice export using the existing architecture and acceptance criteria. Break work into concrete API, authorization, formatting, UI, and test tasks with dependencies and validation steps. Include risks such as large exports and formula injection, but do not implement the feature yet."
  },
  "create-llms": {
    "scenario": "An open-source library’s documentation is scattered across a README, API reference, and examples directory.",
    "prompt": "Create an llms.txt file for this library following the llms.txt specification. Use the repository’s actual documentation structure to provide a concise overview and curated links to installation, API reference, and examples. Avoid invented URLs, private paths, and dumping the entire source tree."
  },
  "create-mcp-app": {
    "scenario": "A new MCP tool needs an interactive UI resource.",
    "prompt": "Scaffold an MCP App for the tool I describe. Configure the UI resource, tool integration, and lifecycle using the MCP Apps SDK."
  },
  "create-quarkus-project": {
    "scenario": "A developer wants a new Java service that exposes a simple book catalog and has no existing Quarkus project.",
    "prompt": "Scaffold a new Quarkus book-catalog REST API with Maven in an empty project directory. Choose only the extensions needed for JSON endpoints and the requested persistence approach, checking available Java and build tools first. Add a sample endpoint and test, then verify it in dev mode without overwriting an existing project."
  },
  "create-react-native-library": {
    "scenario": "A React Native app needs a reusable native module that exposes device battery status to JavaScript.",
    "prompt": "Scaffold a React Native battery-status library with create-react-native-library, choosing the appropriate native-module template for the project’s supported platforms. Define a small typed JavaScript API and example app usage, and document platform prerequisites. Keep unsupported platform behavior explicit instead of promising identical native APIs."
  },
  "create-readme": {
    "scenario": "A project lacks a useful entry point for new users.",
    "prompt": "Create a README.md for this project with verified setup commands, a usage example, and navigation to its documentation."
  },
  "create-specification": {
    "scenario": "A product team has rough notes for account deletion and needs precise behavior before development starts.",
    "prompt": "Create a specification file for account deletion from the supplied product notes. Define actor permissions, confirmation flow, data-retention boundaries, failure behavior, and testable acceptance criteria. List unresolved policy questions explicitly and keep implementation suggestions separate from required behavior."
  },
  "create-spring-boot-java-project": {
    "scenario": "A developer needs a new Spring Boot Java service for tracking support tickets with PostgreSQL persistence.",
    "prompt": "Generate a Spring Boot Java ticket service from start.spring.io using Maven and dependencies appropriate for REST, validation, PostgreSQL, and tests. Check local prerequisites, configure secrets externally, and add a minimal ticket endpoint with a focused test. Document Docker-based local database startup without assuming production credentials."
  },
  "create-spring-boot-kotlin-project": {
    "scenario": "A new service needs a Spring Boot Kotlin skeleton.",
    "prompt": "Create a Spring Boot Kotlin project skeleton for this service. Confirm the build-tool and runtime requirements before scaffolding."
  },
  "create-technical-spike": {
    "scenario": "A team cannot choose between polling and server-sent events for a dashboard until it measures connection and latency behavior.",
    "prompt": "Create a time-boxed technical spike document comparing polling and server-sent events for this dashboard. Define the uncertainty, a small experiment, measurable acceptance criteria, a two-day limit, and the evidence needed for a decision. Include non-goals so the spike does not become a production implementation."
  },
  "create-tldr-page": {
    "scenario": "A command needs a concise, example-driven tldr page.",
    "prompt": "Create a tldr page for the command name and documentation URL I provide. Use the documented command examples and ask for either required input if it is missing."
  },
  "creating-oracle-to-postgres-master-migration-plan": {
    "scenario": "A .NET solution contains several services and libraries, but only some depend on Oracle.",
    "prompt": "Inventory every project in this .NET solution for Oracle-to-PostgreSQL migration eligibility. Identify direct and transitive Oracle dependencies and relevant DDL artifacts, then write a persistent master migration plan with project classification and migration order. Mark projects needing no database changes rather than scheduling unnecessary work."
  },
  "creating-oracle-to-postgres-migration-bug-report": {
    "scenario": "An Oracle-to-PostgreSQL migration changed how an empty customer code is stored, causing a regression in lookup behavior.",
    "prompt": "Write a structured migration bug report from the supplied Oracle and PostgreSQL reproduction results for empty customer codes. Include expected and actual behavior, minimal inputs, severity, evidenced root cause, and remediation options. Distinguish confirmed database semantics from application assumptions and attach a regression-test proposal."
  },
  "creating-oracle-to-postgres-migration-integration-tests": {
    "scenario": "A .NET solution is in Phase 3 of an Oracle migration, before PostgreSQL work has begun.",
    "prompt": "During Phase 3, create integration tests against Oracle for these .NET data-access artifacts. Capture Oracle behavior as the baseline; no project has been migrated to PostgreSQL yet."
  },
  "csharp-async": {
    "scenario": "A C# request handler mixes asynchronous calls with blocking waits.",
    "prompt": "Review this C# handler’s async usage. Explain the blocking or cancellation problems and show an idiomatic asynchronous alternative."
  },
  "csharp-docs": {
    "scenario": "A public C# pricing API has new overloads whose null handling and rounding rules are undocumented.",
    "prompt": "Add XML documentation to the public pricing types and methods in this C# library. Describe parameters, return values, exceptions, null behavior, and rounding only where supported by the implementation. Use useful examples for the overloads and validate documentation references without changing pricing behavior."
  },
  "csharp-expert": {
    "scenario": "A C# request needs the correct installed specialist instead of a broad catch-all.",
    "prompt": "Find the exact installed C# or .NET specialist for this task, or the smallest relevant dotnet/skills plugin if none is installed."
  },
  "csharp-mstest": {
    "scenario": "A C# method needs data-driven unit tests in a project already using MSTest.",
    "prompt": "Help me write data-driven unit tests for this C# method using the project’s MSTest version and modern assertion APIs. Cover the relevant boundary cases."
  },
  "csharp-nunit": {
    "scenario": "A calculation has several boundary cases that fit NUnit data-driven tests.",
    "prompt": "Write NUnit data-driven tests for this calculation using the existing test project’s conventions. Include normal inputs and the important boundary cases."
  },
  "csharp-refactoring": {
    "scenario": "A C# method needs structural cleanup with no functional change.",
    "prompt": "Refactor this C# method safely without changing behavior. Check affected callers and validate the existing tests."
  },
  "csharp-scripts": {
    "scenario": "A one-off C# task should run without creating a project.",
    "prompt": "Write and run a file-based C# app for this task with the .NET CLI. I explicitly want C# without creating a .csproj."
  },
  "csharp-tunit": {
    "scenario": "A C# project uses TUnit and needs tests for parameterized behavior.",
    "prompt": "Help me test this parameterized C# behavior with TUnit. Follow the installed version and the project’s data-driven testing conventions."
  },
  "csharp-xunit": {
    "scenario": "A C# parser needs xUnit tests across valid and invalid inputs.",
    "prompt": "Write xUnit data-driven tests for this parser. Use the existing project conventions and cover representative valid inputs and failure cases."
  },
  "csp-investigation": {
    "scenario": "An AWS SQS consumer appears behind, and its OTel-schema cloud metrics are available in Elastic.",
    "prompt": "Investigate the specified SQS queue’s backlog using OTel-schema metrics in Elastic and ES|QL. Compare queue age, depth, and consumer activity against this resource’s own baseline during the incident window. Classify the likely failure mode and avoid attributing unrelated simultaneous AWS incidents without a demonstrated dependency."
  },
  "cue-kind-definition": {
    "scenario": "A grafana-app-sdk application needs a typed resource representing a scheduled report and its delivery status.",
    "prompt": "Author a CUE kind definition for ScheduledReport in this grafana-app-sdk app. Define a spec with schedule and dashboard reference, a status with last delivery outcome, and appropriate field constraints. Follow the project’s versioning and codegen setup and validate the schema before adding custom routes."
  },
  "cypress-flake-fixer": {
    "scenario": "A Cypress checkout test intermittently fails after waiting a fixed number of seconds for the cart request.",
    "prompt": "Inspect the existing Cypress suite for flake-prone patterns, starting with the checkout test’s fixed cy.wait delay. Replace timing guesses with observable request or UI conditions, check for unsafe chaining and APIs incompatible with the installed Cypress version, and rerun the focused tests. Do not mask failures with force: true."
  },
  "d365-solution-blueprint": {
    "scenario": "A distributor is starting a Dynamics 365 Finance and Supply Chain Management implementation and has no architecture blueprint.",
    "prompt": "Begin a new D365 Finance and Supply Chain Management Solution Blueprint for our distributor implementation. Interview me section by section, starting with business scope and operating model, and record decisions, rationale, and rejected alternatives. Use unanswered questions as explicit gaps rather than inventing integration or migration requirements."
  },
  "daily-focus-board": {
    "scenario": "A busy day needs a visible task board and progress record.",
    "prompt": "Create a daily focus board for these tasks in the browser canvas. Track their status and timestamped progress notes as I update you."
  },
  "daily-prep": {
    "scenario": "Tomorrow’s calendar and open tasks need a realistic plan.",
    "prompt": "Prepare me for tomorrow using the available Outlook calendar and task context. Identify conflicts and feasible focus time without inventing availability."
  },
  "dashboarding": {
    "scenario": "A Grafana team needs a compact dashboard that shows checkout traffic, errors, and latency with an environment filter.",
    "prompt": "Create Grafana dashboard JSON for checkout request rate, error rate, and latency using the supplied datasource and metric names. Include an environment variable, sensible units, thresholds, and a readable gridPos layout. Show the JSON and validation steps before uploading it through the HTTP API."
  },
  "data-breach-blast-radius": {
    "scenario": "Sensitive data flows have not been mapped before a security planning review.",
    "prompt": "Map the sensitive data and exposure vectors in this system for a pre-breach impact analysis. Separate supported regulatory references from assumptions."
  },
  "data-manager-api-audience-ingestion": {
    "scenario": "A Google audience needs members ingested through the Data Manager API.",
    "prompt": "Prepare an audience-member ingestion request with the Data Manager API for this approved dataset. Validate the target and data format before uploading."
  },
  "data-manager-api-event-ingestion": {
    "scenario": "Conversion events need an integration with Google’s Data Manager API.",
    "prompt": "Help me implement event ingestion through the Data Manager API events:ingest endpoint. Check the event schema and authentication before sending data."
  },
  "data-manager-api-setup": {
    "scenario": "A project needs its first Data Manager API client.",
    "prompt": "Set up the appropriate Data Manager API client library and authentication for this project’s language. Keep credentials out of source code."
  },
  "data-manager-api-troubleshooting": {
    "scenario": "A Data Manager API IngestEvents request is accepted, but some purchase events never appear in the destination.",
    "prompt": "Troubleshoot this Data Manager API ingestion using the redacted IngestEvents payload, request ID, and RetrieveRequestStatus response I supply. Identify per-event warnings, field mapping problems, or destination issues supported by the evidence. Propose a corrected sample and a verification plan without replaying production events."
  },
  "database-observability": {
    "scenario": "A PostgreSQL service needs query-level visibility in Grafana Cloud without granting the collector broad database privileges.",
    "prompt": "Plan Grafana Cloud Database Observability for this PostgreSQL instance. Check pg_stat_statements prerequisites, propose a least-privilege monitoring user, and draft the database_observability.postgres Alloy configuration using secret references. Explain overhead and verification before changing database settings or installing a collector."
  },
  "datalineage-bigquery-asset-impact-analysis": {
    "scenario": "A BigQuery customer-summary table is stale, and the team needs to know which downstream reports may be affected.",
    "prompt": "Use Google Cloud data lineage to assess downstream impact of the stale BigQuery customer-summary table I identify. Trace dependent tables, views, dashboards, and processes where lineage evidence exists, and provide a prioritized impact map. State coverage gaps rather than claiming every dependency is known."
  },
  "datalineage-summary": {
    "scenario": "A BigQuery data-quality issue needs upstream provenance.",
    "prompt": "Summarize the Google Cloud data lineage for the BigQuery asset I identify. Trace upstream dependencies relevant to this data-quality problem."
  },
  "datanalysis-credit-risk": {
    "scenario": "A raw credit dataset needs quality checks before any model is trained.",
    "prompt": "Assess this credit dataset’s quality before pre-loan modeling. Analyze missing values and screen candidate variables, explaining exclusions and data limitations."
  },
  "datasources-provisioning": {
    "scenario": "An infrastructure repository needs a repeatable Grafana data source configuration for a plugin instead of manual UI setup.",
    "prompt": "Generate Grafana YAML provisioning for the Infinity data source using its current standardized settings schema from the plugins CDN. Configure the supplied API base URL, use proxy access, and place credentials in secure settings references. Explain required versus optional fields and do not guess undocumented plugin keys."
  },
  "dataverse-python-advanced-patterns": {
    "scenario": "A Python job must process a large Dataverse account set without losing progress when one request is throttled.",
    "prompt": "Design a Dataverse SDK Python account-processing job with bounded batches, recoverable progress, and error handling appropriate to the SDK. Use server-side filtering and selected columns, distinguish retryable failures from invalid records, and include tests around the recovery path. Do not log customer data or credentials."
  },
  "dataverse-python-production-code": {
    "scenario": "A Python service needs to look up an active Dataverse contact by email and handle missing or ambiguous matches cleanly.",
    "prompt": "Implement a contact lookup using the PowerPlatform-Dataverse-Client SDK for Python. Filter active contacts server-side and select only the fields needed by the caller. Include configuration, client lifecycle, structured error handling, and tests for zero, one, and multiple matches while keeping emails and credentials out of logs."
  },
  "dataverse-python-quickstart": {
    "scenario": "A Python application needs its first Dataverse SDK data access.",
    "prompt": "Set up the Dataverse Python SDK and show CRUD and paging examples for the table I identify. Keep credentials out of the code."
  },
  "dataverse-python-usecase-builder": {
    "scenario": "A support team wants a Python integration that links incoming service requests to Dataverse customer records.",
    "prompt": "Design a Dataverse SDK solution for linking incoming support requests to existing customers. Define the data model, matching rules, duplicate handling, and failure recovery before proposing implementation. Provide a small end-to-end Python example with sample inputs and explain which business rules still require confirmation."
  },
  "dbt-sf-to-bq-translator": {
    "scenario": "A dbt project uses Snowflake-specific SQL and Jinja macros that must survive migration to BigQuery.",
    "prompt": "Translate the supplied Snowflake dbt order-summary model to standardized BigQuery SQL. Preserve Jinja macro placeholders, adapt config and type casts deliberately, and explain changes to JSON extraction. Return the translated model with validation steps and unresolved warnings rather than running a production dbt build."
  },
  "debian-linux-triage": {
    "scenario": "A Debian service stopped starting after a package upgrade, and the journal contains access-denied messages.",
    "prompt": "Triage this Debian service failure from apt history, systemd logs, and AppArmor messages. Determine whether the package update, unit configuration, or profile restrictions explain the failure, and propose a safe repair sequence. Keep AppArmor enabled and avoid unrelated distribution upgrades."
  },
  "declarative-agents": {
    "scenario": "A Microsoft 365 Copilot experience needs a declarative agent.",
    "prompt": "Help me build a Microsoft 365 Copilot declarative agent for the use case I describe. Choose the appropriate development workflow and validate its configuration."
  },
  "define-goal": {
    "scenario": "A vague improvement request needs an observable success criterion.",
    "prompt": "Help me turn this improvement idea into a concrete measurable goal. Clarify the baseline, target, and constraints before starting work."
  },
  "dependabot": {
    "scenario": "Dependency updates arrive in an unmanageable stream of pull requests.",
    "prompt": "Review our dependabot.yml and propose an update schedule and grouping strategy for this repository. Explain how the configuration changes affect dependency pull requests."
  },
  "deploy-to-vercel": {
    "scenario": "A web app is ready to be published through the Vercel deployment workflow.",
    "prompt": "Help me deploy this web app to Vercel using the supported workflow. Confirm the target and distinguish a preview deployment from production."
  },
  "design": {
    "scenario": "A product needs a coherent visual identity before interface work begins.",
    "prompt": "Help me define the brand identity and design tokens for this product. Clarify the audience and deliverables before producing assets."
  },
  "design-system": {
    "scenario": "A growing interface needs reusable tokens and component specifications.",
    "prompt": "Design a token architecture and component specifications for this interface. Identify shared patterns and explain how the tokens should be organized."
  },
  "desk-journal": {
    "scenario": "A work session needs a durable handoff for the next session.",
    "prompt": "Append a desk journal entry recording what we did, the current state, and the next step from this session."
  },
  "desk-open": {
    "scenario": "A new workshop task needs its own persistent desk.",
    "prompt": "Create and open a new desk for this workshop task with its initial journal and identity so the next session can continue."
  },
  "detect-static-dependencies": {
    "scenario": "A C# project needs an inventory of hard-to-test static dependencies.",
    "prompt": "Audit this C# .csproj for ambient or static dependencies that make tests difficult. Report the dependency locations without creating wrappers or migrating code."
  },
  "detection-engineering-coverage-evaluation": {
    "scenario": "A detection team wants to know whether its Google SecOps rules cover techniques described in a supplied threat report.",
    "prompt": "Evaluate Google SecOps detection coverage for the supplied threat report. Extract Threat Detection Opportunities, construct synthetic UDM examples for a controlled evaluation, and compare them with existing rules. Propose new rules only for confirmed coverage gaps and require approval before ingestion or deployment; do not perform live attacker actions."
  },
  "detection-rule-management": {
    "scenario": "An Elastic Security rule repeatedly alerts on a known maintenance task and obscures genuine unusual execution.",
    "prompt": "Review the noisy Elastic Security rule and the supplied maintenance-event samples. Propose the narrowest justified tuning or exception, compare it against suspicious examples, and explain the coverage trade-off. Show the Kibana API change for approval rather than disabling the rule or broadly excluding the host."
  },
  "developer-device-platform-basics": {
    "scenario": "An Android developer needs an interactive remote device session to reproduce a layout issue unavailable on local hardware.",
    "prompt": "Help reserve a remote Android device through Developer Device Platform with the device characteristics I provide. Check prerequisites, explain the lease and connection tunnel, and show reservation details for confirmation. Include session-status and cancellation steps; this is not an iOS or local-device request."
  },
  "developer-device-platform-device-run": {
    "scenario": "A team has an Android instrumentation test package ready to run non-interactively on several remote devices.",
    "prompt": "Prepare a DDP Device Run session for the supplied Android instrumentation tests and target device list. Check gcloud beta device-run prerequisites, show the job submission for approval, then collect per-device results and logs after execution. Do not create interactive adb tunnels or rely on local devices."
  },
  "developing-genkit-dart": {
    "scenario": "A Dart backend needs an AI flow that turns a short support note into a structured ticket draft.",
    "prompt": "Implement a Genkit Dart flow that accepts a support note and returns a structured ticket title, category, and summary. Use the project’s configured model and validate the output schema, including empty-input handling. Provide a small local example and do not substitute Genkit JavaScript or Python APIs."
  },
  "developing-genkit-go": {
    "scenario": "A Go service wants a Genkit flow that can call a read-only order-status tool when answering a customer question.",
    "prompt": "Add a Genkit Go flow for order-status questions using a typed, read-only lookup tool backed by the existing service. Keep order authorization outside model discretion, validate tool inputs, and show tests with a stubbed lookup. Use the installed Go SDK’s APIs and avoid embedding provider credentials."
  },
  "developing-genkit-js": {
    "scenario": "A TypeScript Genkit flow sometimes returns free-form text where the caller expects a structured recipe object.",
    "prompt": "Fix structured output in this Genkit Node.js/TypeScript recipe flow. Define and validate the expected title, ingredients, and steps schema, handle invalid model output deliberately, and add a focused test using a stubbed generation response. Follow the project’s Genkit APIs rather than borrowing patterns from another language SDK."
  },
  "developing-genkit-python": {
    "scenario": "A Python application is moving its Genkit flows from 0.12 to 0.13 and has a failing structured-output endpoint.",
    "prompt": "Migrate this Genkit Python 0.12 flow and FastAPI route to the documented 0.13 patterns. Preserve the structured support-summary contract, update incompatible calls, and add regression tests for valid and invalid output. Explain the migration changes without replacing the service with another language implementation."
  },
  "devops-rollout-plan": {
    "scenario": "A production API will switch to a new cache configuration and needs a rollout plan that can stop safely on regressions.",
    "prompt": "Write a rollout plan for the cache configuration change using the supplied deployment topology. Include preflight checks, staged exposure, exact verification signals, stop criteria, rollback steps, and stakeholder communications. Distinguish rollback of configuration from data recovery and do not execute the deployment."
  },
  "diagnose": {
    "scenario": "An AI code-review workflow consumes a large context window and frequently fails tool calls without useful feedback.",
    "prompt": "Diagnose this AI code-review workflow across prompt quality, context efficiency, tool health, architecture fitness, and safety. Use the supplied configuration and traces to score each dimension and prioritize remediation. Attribute overhead only to tools the project controls and distinguish measured failures from hypotheses."
  },
  "diagnose-ci-gate": {
    "scenario": "A pull request’s required test check is red even though its author can run the tests locally.",
    "prompt": "Determine whether the failing required check on this PR was caused by my change. Read the full failing-step log and first error, compare the base branch and recent runs, and reproduce with CI versions where feasible. Classify the failure and recommend exactly one next action; do not blindly rerun it."
  },
  "directory-build-organization": {
    "scenario": "Two .NET projects repeat the same MSBuild policy settings.",
    "prompt": "Consolidate the repeated MSBuild policy across these two projects into an appropriate Directory.Build hierarchy. Review import order and layering."
  },
  "discernment-nudge": {
    "scenario": "A substantive planning recommendation may influence a real decision and has not already been reviewed.",
    "prompt": "Help me plan this product rollout using the goals and constraints I provide. After the recommendation, include a few specific questions that help me notice assumptions or missing context."
  },
  "discover-azure-skills": {
    "scenario": "An Azure task needs the right installable skill rather than a guessed recommendation.",
    "prompt": "Find Azure skills that match this task using the catalog metadata. Explain the relevant plugin installation guidance and why the recommended skill fits."
  },
  "django-access-review": {
    "scenario": "A Django endpoint accepts an object ID supplied by the requester.",
    "prompt": "Review this Django endpoint’s authorization and object access checks for IDOR risks. Trace the queryset and permission boundaries."
  },
  "django-perf-review": {
    "scenario": "A Django view triggers excessive database work.",
    "prompt": "Review this Django view for performance issues such as repeated queries. Ground recommendations in its ORM access patterns."
  },
  "doc-and-modernize": {
    "scenario": "A locally cloned codebase needs a verified architecture document before modernization is considered.",
    "prompt": "Use documentation mode to write a comprehensive architecture document for this local repository. Ground it in files on disk and separate unknowns from verified facts."
  },
  "doc-coauthoring": {
    "scenario": "A technical proposal needs collaborative drafting rather than a one-shot document.",
    "prompt": "Co-author this technical proposal with me. Gather context, refine its structure, and review whether the draft works for its intended readers."
  },
  "docker-agent-config": {
    "scenario": "A team wants a Docker Agent configuration that reviews a repository while keeping file-changing tools separate.",
    "prompt": "Draft a Docker Agent agent.yaml for a repository reviewer using the installed docker-agent plugin’s supported schema. Configure the model through environment-backed credentials and expose only the tools needed for review. Explain the agent and toolset choices and validate configuration without running the agent."
  },
  "docker-agent-deploy": {
    "scenario": "A Docker Agent needs to be exposed as an MCP server.",
    "prompt": "Help me expose this Docker Agent through its supported MCP server interface. Review the configuration and access boundary before deployment."
  },
  "docker-agent-run": {
    "scenario": "A developer has an existing Docker Agent config and wants to run a bounded documentation review with explicit approvals.",
    "prompt": "Help run the existing Docker Agent configuration against this documentation-review task. Check docker-agent and sandbox prerequisites, explain the safety and approval mode, and show the docker agent run command with isolation where supported. Do not silently disable approvals or expose provider credentials."
  },
  "docker-build-strategies": {
    "scenario": "A container image is too large and slow to rebuild.",
    "prompt": "Review this Dockerfile’s build strategy. Improve image size and cache use while preserving runtime requirements."
  },
  "docker-compose-patterns": {
    "scenario": "A local app and database need reliable Compose wiring.",
    "prompt": "Create a Docker Compose setup for this app and database. Configure the required networking, storage, and startup dependencies."
  },
  "docker-destructive-guardrails": {
    "scenario": "Docker cleanup may remove volumes containing important data.",
    "prompt": "Before recommending Docker cleanup commands, identify what data and resources each would delete. Propose a scoped plan and require confirmation before any irreversible operation."
  },
  "docker-docs": {
    "scenario": "A Docker option needs verification against current product documentation.",
    "prompt": "Check the current official Docker documentation for this command option and explain its supported behavior with a source link."
  },
  "docker-project-foundations": {
    "scenario": "A web app requires PostgreSQL and Redis locally, and new contributors currently install both services on their host machines.",
    "prompt": "Dockerize this project’s local development setup with a Dockerfile and Compose services for the app, PostgreSQL, and Redis. Use the app’s actual ports and startup command, externalize credentials, and include health checks and persistent database storage. Document startup and cleanup without deleting existing local data."
  },
  "docker-sandboxes-kits": {
    "scenario": "A sandboxed coding agent needs a reusable CLI tool kit.",
    "prompt": "Package this CLI as a Docker Sandboxes kit. Verify the kit before proposing publication to a registry."
  },
  "docker-sandboxes-lifecycle": {
    "scenario": "A coding agent needs to run in a Docker Sandbox microVM.",
    "prompt": "Help me create and run a Docker Sandbox with the sbx CLI for the coding agent I specify. Explain how to reattach and stop this sandbox."
  },
  "docker-sandboxes-network-credentials": {
    "scenario": "A Docker sandbox needs access to one internal API but should not have unrestricted outbound network access.",
    "prompt": "Configure the standalone sbx sandbox’s network and credential policy for the internal API endpoint I specify. Allow only the required destination and credential scope, explain denied traffic behavior, and show how to verify access without printing secrets. Do not use the legacy docker sandbox wrapper or allow all egress."
  },
  "docs-sync-audit": {
    "scenario": "A CLI flag was renamed in code, and the release owner suspects examples and reference pages still use the old spelling.",
    "prompt": "Run a read-only documentation drift audit for this CLI flag rename. Compare code, help text, examples, and relevant release documentation, then list stale references and missing migration guidance with file locations. Recommend exact updates without editing files or expanding the audit to unrelated docs."
  },
  "document-api-endpoint": {
    "scenario": "A Sentry API endpoint lacks complete documentation and types.",
    "prompt": "Document and type this Sentry API endpoint using its actual request, response, and error behavior."
  },
  "documentation-writer": {
    "scenario": "A documentation page mixes a tutorial, reference material, and troubleshooting.",
    "prompt": "Restructure this documentation using Diátaxis. Separate the tutorial, how-to, reference, and explanation material according to reader needs."
  },
  "docx": {
    "scenario": "A Word document needs edits while retaining its structure.",
    "prompt": "Edit this .docx proposal to apply the changes I describe while preserving its headings, tables, and document formatting."
  },
  "dotnet-aot-compat": {
    "scenario": "A .NET 8 library’s reflection helper emits IL2070 warnings when trim and AOT analyzers are enabled.",
    "prompt": "Review this .NET 8 reflection helper and its IL2070 warnings for Native AOT compatibility. Explain the required DynamicallyAccessedMembers flow and propose the smallest correct annotations or code adjustment, with caller implications. Focus on analyzer compatibility, not publishing binaries, shrinking output, or replacing dependencies."
  },
  "dotnet-best-practices": {
    "scenario": "A .NET service’s new invoice handler mixes synchronous waits, broad exception catches, and inconsistent cancellation handling.",
    "prompt": "Review the invoice handler against this .NET solution’s established best practices. Improve async and cancellation flow, exception handling, and dependency usage where the code warrants it. Explain the targeted changes and run focused tests, preserving business behavior and avoiding an unrelated style rewrite."
  },
  "dotnet-breaking-changes": {
    "scenario": "A shipped NuGet library’s public API is about to change.",
    "prompt": "Assess this public API change in our shipped NuGet library for breaking changes. Check the API baseline and callers outside our control before editing."
  },
  "dotnet-design-pattern-review": {
    "scenario": "A C# notification service uses a factory and several delivery strategies, but adding a new channel requires edits in many places.",
    "prompt": "Review the factory and strategy implementations in this C# notification service. Explain whether the abstractions reduce coupling or merely add indirection, and propose a focused design change for adding a new delivery channel. Preserve existing behavior and show a small testable example rather than applying patterns everywhere."
  },
  "dotnet-maui-doctor": {
    "scenario": "A .NET MAUI Android project stopped building after a workload update and reports a Java toolchain mismatch.",
    "prompt": "Diagnose this .NET MAUI Android build environment. Inspect the installed SDK, workloads, JDK, and Android SDK, deriving compatible requirements from WorkloadDependencies.json rather than hardcoding versions. Explain the mismatch and show the repair plan before installing, removing, or updating tools."
  },
  "dotnet-mcp-builder": {
    "scenario": "A C# application needs a small MCP server exposing a read-only inventory lookup over STDIO.",
    "prompt": "Build a .NET MCP STDIO server for the existing inventory lookup using the ModelContextProtocol package guidance applicable to this project. Define a typed tool with clear parameter descriptions, validate product IDs, and send diagnostic logs to stderr so stdout remains JSON-RPC only. Add a basic client interaction test."
  },
  "dotnet-pinvoke": {
    "scenario": "A .NET application calls a native image library that returns an allocated buffer requiring an explicit native free function.",
    "prompt": "Write LibraryImport or P/Invoke declarations for the supplied native image-library header. Model the buffer lifetime safely, choose correct string and integer marshalling, and ensure the native free function is called on error paths. Explain platform assumptions and include a small wrapper test strategy; this is not COM interop."
  },
  "dotnet-timezone": {
    "scenario": "A C# scheduling feature behaves incorrectly when daylight saving time changes.",
    "prompt": "Review this .NET scheduling code’s timezone handling. Explain the DST ambiguity and propose a correct approach using the project’s TimeZoneInfo or NodaTime conventions."
  },
  "dotnet-trace-collect": {
    "scenario": "A production .NET process needs diagnostic artifacts for a performance investigation.",
    "prompt": "Help me collect the appropriate .NET diagnostic trace for this performance symptom. Confirm the target process and collection impact first."
  },
  "dotnet-upgrade": {
    "scenario": "A .NET application needs an upgrade assessment before framework changes begin.",
    "prompt": "Assess this .NET application for an upgrade to the target version I specify. Identify compatibility issues and plan the migration before editing."
  },
  "dotnet-webapi": {
    "scenario": "An ASP.NET Core endpoint currently returns HTTP 200 even when an order cannot be found.",
    "prompt": "Correct the order lookup endpoint’s HTTP semantics in this ASP.NET Core Web API. Return the appropriate success, validation, and not-found responses, document them in OpenAPI, and add an .http request example plus focused tests. Keep data-access optimization outside this change."
  },
  "doublecheck": {
    "scenario": "An AI-generated technical answer includes claims you cannot yet trust.",
    "prompt": "Verify the factual claims in this AI-generated answer. Find supporting or contradicting sources and report uncertainty with source links."
  },
  "dpm-finder": {
    "scenario": "A Grafana Cloud metrics bill rose despite stable traffic, and the team needs to identify the highest-volume metric families.",
    "prompt": "Use dpm-finder with the configured Prometheus endpoint to rank metrics by Data Points per Minute. Inspect label-set breakdowns for the largest contributors and compare the supplied before-and-after recording-rule periods. Report the evidence without translating DPM into cost unless an explicit pricing assumption is available."
  },
  "dpop-adoption": {
    "scenario": "A browser client using Google OAuth refresh-token sender-constraining loops on use_dpop_nonce responses.",
    "prompt": "Debug this Google OAuth DPoP refresh flow from the redacted requests and WebCrypto code. Check the non-extractable P-256 key, proof JWT claims, nonce challenge handling, and retry behavior at the token endpoint. Propose a bounded fix without logging tokens or weakening sender-constraining."
  },
  "draw-io-diagram-generator": {
    "scenario": "A design review needs an editable architecture diagram showing a browser, API, queue, worker, and database.",
    "prompt": "Generate an editable draw.io architecture file for browser-to-API requests and queue-to-worker processing using the supplied system notes. Label synchronous and asynchronous edges, group the trust boundaries, and keep the layout readable. Use valid mxGraph XML and do not invent services absent from the notes."
  },
  "drawio": {
    "scenario": "An onboarding guide needs a draw.io flowchart of a support-ticket lifecycle and an SVG that can be embedded in documentation.",
    "prompt": "Create a .drawio flowchart for New, Triaged, In Progress, Waiting on Customer, and Resolved ticket states using the transitions I provide. Export an SVG with embedded XML so it remains editable. Keep decision labels readable and verify the source and exported diagram represent the same flow."
  },
  "dump-collect": {
    "scenario": "A modern .NET service crashes inside a container, but its current configuration leaves no dump for later investigation.",
    "prompt": "Plan crash-dump collection for this CoreCLR containerized service. Explain the relevant environment settings, writable output path, permissions, storage limits, and sensitive-data handling, then show how to verify a dump is created in a controlled test. Do not analyze dumps or apply .NET Framework settings."
  },
  "durable-objects": {
    "scenario": "A Cloudflare app needs one consistent reservation counter per event while requests arrive from many clients.",
    "prompt": "Implement an event reservation counter with Cloudflare Durable Objects using the project’s existing storage API. Route each event to one object, prevent reservations beyond capacity, and handle duplicate request IDs. Add tests for concurrent attempts and retries, and explain which state must persist."
  },
  "eas-app-stores": {
    "scenario": "An Expo team has a release candidate ready for TestFlight and wants a controlled build-and-submission process.",
    "prompt": "Prepare an EAS build and TestFlight submission for this release candidate. Review eas.json, bundle identifier, signing prerequisites, version and build numbers, and required store metadata. Show the release plan and ask before starting a paid build or uploading; do not confuse this with a development client."
  },
  "eas-hosting": {
    "scenario": "An Expo website has a small Expo Router API route and needs a preview deployment for review.",
    "prompt": "Prepare an EAS Hosting preview for this Expo website and its Expo Router API route. Check web export, Workers-runtime compatibility, and environment-secret requirements, then show the deployment command for approval. Verify the page and API response after deployment without promoting the preview to production."
  },
  "eas-observe": {
    "scenario": "An Expo app needs route-level startup and interaction measurements.",
    "prompt": "Help me add expo-observe to this Expo project. Choose the correct root and routing integration and instrument the interactive milestone."
  },
  "eas-simulator": {
    "scenario": "A developer wants to reproduce a settings-screen layout bug in a remote iOS simulator using an existing app build.",
    "prompt": "Use the Expo Simulators workflow for the provided app build to reproduce the settings-screen layout issue on a remote iOS simulator. Check current eas simulator command syntax and session prerequisites first, then navigate the supplied steps and capture the observed state. Ask before creating a billable session."
  },
  "eas-update": {
    "scenario": "An Expo app has a JavaScript-only copy fix ready for its preview channel, with production users on a different runtime.",
    "prompt": "Prepare an EAS Update for the preview channel containing only this copy fix. Verify expo-updates setup, branch/channel mapping, and runtime compatibility, then explain how testers will receive and validate it. Show the publish operation for approval and do not send an incompatible update to production."
  },
  "eas-update-insights": {
    "scenario": "An Expo team published a staged OTA update and wants aggregate evidence before expanding its rollout.",
    "prompt": "Inspect EAS Update health for the supplied update and channel. Compare crashes, installs, launches, unique users, payload size, and embedded-versus-OTA usage over the stated window. Summarize whether aggregate signals warrant investigation, without claiming per-user crash details or automatically changing rollout."
  },
  "eas-workflows": {
    "scenario": "An Expo project needs CI that checks pull requests and prepares preview builds without publishing production updates.",
    "prompt": "Write an EAS workflow YAML in .eas/workflows for this project’s pull-request checks and preview build. Use the actual package scripts and EAS profiles, make dependencies explicit, and keep production publishing out of the PR path. Explain secrets and validation prerequisites before enabling the workflow."
  },
  "editorconfig": {
    "scenario": "A repository mixes C#, JSON, and Markdown, and editor defaults keep creating whitespace-only diffs.",
    "prompt": "Generate an .editorconfig based on this repository’s existing formatting conventions. Use file-specific rules for C#, JSON, and Markdown, preserve intentional Markdown trailing spaces where needed, and explain any ambiguous choices. Do not reformat all files as part of adding the configuration."
  },
  "ef-core": {
    "scenario": "An EF Core order-list endpoint issues a separate query for each customer and loads more columns than its UI needs.",
    "prompt": "Review this EF Core order-list query for N+1 behavior and unnecessary tracking or materialization. Propose a projection that returns the displayed order and customer fields with bounded pagination. Preserve filtering semantics and add a test or query inspection that verifies the intended database access pattern."
  },
  "efcore-d2-db-diagram": {
    "scenario": "A .NET team needs an ER diagram for its EF Core Order, OrderLine, Product, and Customer models.",
    "prompt": "Generate a D2 database diagram from this DbContext and its entity configurations. Include keys, foreign keys, nullability, and relationship cardinality for Orders, OrderLines, Products, and Customers. Resolve Fluent API overrides rather than guessing from property names, and flag mappings you cannot determine."
  },
  "elastic-onboarding": {
    "scenario": "A service still uses a classic Elastic APM agent and needs to move to EDOT without duplicate instrumentation.",
    "prompt": "Onboard this service to Elastic Observability with EDOT, starting by identifying its language, runtime, and existing APM agent. Replace conflicting instrumentation, configure OTLP and the expected service name securely, then verify traces, metrics, and logs with ES|QL using the configured Elastic context. Report missing signals explicitly."
  },
  "elasticsearch-anomaly-detection": {
    "scenario": "A team wants Elastic ML to detect unusual hourly request volume for each service in an existing data stream.",
    "prompt": "Draft an Elasticsearch ML anomaly detection job and datafeed for hourly request counts by service in the supplied data stream. Check time fields, bucket span, detector choice, and permissions, and explain sparse-data limits. Show API payloads before creating, opening, or starting the job."
  },
  "elasticsearch-anomaly-detection-explainer": {
    "scenario": "An operator sees a high Elastic ML anomaly score for a small absolute increase on a usually quiet service.",
    "prompt": "Explain the anomaly score in the supplied Elasticsearch ML result using its typical value, actual value, probability, and model history. Describe why a small absolute change can be unusual for this service and what normalization means. Separate interpretation from evidence that the event is operationally harmful."
  },
  "elasticsearch-cluster-health": {
    "scenario": "A self-managed Elasticsearch cluster is yellow, and the operator wants to know whether primary data is unavailable.",
    "prompt": "Triage the yellow Elasticsearch cluster read-only using the configured elastic CLI. Inspect shard health and allocation explanations, distinguish unassigned replicas from primaries, and report the single most likely cause with supporting evidence. Propose safe remediation without forcing allocation or risking data loss."
  },
  "elasticsearch-esql": {
    "scenario": "An Elasticsearch dataset needs a focused ES|QL query.",
    "prompt": "Write and execute an ES|QL query for the dataset and analysis question I provide. Limit the result to the relevant fields."
  },
  "elasticsearch-index-design": {
    "scenario": "A product catalog needs full-text name search, exact SKU lookup, and price filtering without uncontrolled dynamic fields.",
    "prompt": "Design Elasticsearch mappings for the supplied product documents and access patterns. Choose text and keyword fields, numeric price types, and a strategy to avoid mapping explosion from arbitrary attributes. Explain doc_values and shard choices, and return an index template for review rather than creating the index."
  },
  "elasticsearch-ingest": {
    "scenario": "A local CSV dataset needs a one-time load into Elasticsearch.",
    "prompt": "Load this local CSV into the Elasticsearch index I specify with the elastic CLI bulk workflow. Confirm the mapping and verify document counts after ingestion."
  },
  "elasticsearch-onboarding": {
    "scenario": "A new Elasticsearch user needs a working search example.",
    "prompt": "Guide me from this dataset to a working Elasticsearch search experience. Explain the index and query choices along the way."
  },
  "elasticsearch-query-optimization": {
    "scenario": "A catalog search query is slow, and its profile output shows expensive wildcard matching and exact filters in scoring context.",
    "prompt": "Analyze the supplied Elasticsearch Query DSL, mappings, and profile output. Propose a measured improvement for the expensive wildcard and exact-match clauses while preserving intended results. Show the revised query, trade-offs, and a before-and-after test plan; do not promise lower latency without measurement."
  },
  "elasticsearch-reindex": {
    "scenario": "An Elasticsearch index needs a controlled reindexing operation.",
    "prompt": "Plan a reindex for this Elasticsearch index with appropriate slicing and throttling. Monitor the task and confirm the destination first."
  },
  "elasticsearch-search-relevance": {
    "scenario": "A store wants a specific seasonal product promoted for an exact campaign query while keeping ordinary search ranking useful.",
    "prompt": "Design an Elasticsearch query rule for the supplied seasonal campaign query and product ID, checking the cluster supports query rules. Show the correct rule type, criteria, and rule-query wiring, then explain how organic multi_match ranking continues for other results. Include a small relevance test set."
  },
  "eliminate-redundant-restores": {
    "scenario": "A measured .NET build pipeline restores NuGet packages repeatedly.",
    "prompt": "Remove redundant restores from this multi-step .NET build while preserving required restore inputs. Use the existing measurements to verify the change."
  },
  "em-dash": {
    "scenario": "Source comments need to follow a punctuation convention that avoids long dashes.",
    "prompt": "Review these code comments for em and en dashes and replace them with hyphens while preserving the meaning."
  },
  "email-drafter": {
    "scenario": "A project lead needs to tell a partner about a delayed milestone in a tone consistent with their usual correspondence.",
    "prompt": "Use relevant sent-email style examples available through WorkIQ to draft a note to the partner about the milestone moving from Monday to Thursday. Explain the supplied reason, offer the revised check-in, and match my greeting and sign-off style. Return a draft only; do not send it or invent commitments."
  },
  "embedding-anisotropy-check": {
    "scenario": "A researcher has two saved embedding matrices and wants to know whether a high cosine similarity reflects meaningful agreement.",
    "prompt": "Before reporting similarity between these matched embedding matrices, check anisotropy on both sides with the documented Python workflow. Center by each population mean and compare matched pairs against a permuted floor from the same comparison. Report sample sizes and limitations rather than calling raw cosine agreement conclusive."
  },
  "entra-agent-id": {
    "scenario": "An organization needs separate Microsoft Entra identities for instances of an internal agent, not ordinary application registrations.",
    "prompt": "Plan Microsoft Entra Agent Identity provisioning for our internal reporting agent: Blueprint, BlueprintPrincipal, and per-instance identities. Explain required Graph permissions and the appropriate OAuth token-exchange flow for the supplied hosting setup. Show the proposed operations for approval; do not author a Foundry agent or create a standard app registration."
  },
  "entra-agent-user": {
    "scenario": "An existing Entra Agent Identity needs an Agent User for approved Microsoft 365 digital-worker scenarios.",
    "prompt": "Prepare creation of an Entra Agent User from the existing Agent Identity I specify. Check tenant and Graph permission prerequisites, including required organization access, and explain the identity relationship and proposed user properties. Wait for approval before directory changes and do not grant broad workloads access implicitly."
  },
  "entra-app-registration": {
    "scenario": "An application needs Microsoft Entra sign-in through MSAL.",
    "prompt": "Help me configure a Microsoft Entra app registration and MSAL integration for this application. Confirm redirect URIs and permissions before changes."
  },
  "eval-driven-dev": {
    "scenario": "A support-answer application has anecdotal quality complaints but no repeatable evaluation dataset or improvement loop.",
    "prompt": "Set up evaluation-driven development for this support-answer app. Define criteria for groundedness and useful next steps, build a small golden dataset from the supplied sanitized examples, and plan instrumentation and evaluation runs. Produce a prioritized improvement plan from observed results without tuning against unrepresentative anecdotes alone."
  },
  "eval-performance": {
    "scenario": "Measured MSBuild evaluation time is high before any targets run, and project globs scan a large frontend dependency tree.",
    "prompt": "Diagnose the measured MSBuild evaluation cost using the supplied evaluation profile and preprocessed project. Inspect expensive globs, import depth, and file-I/O property functions, especially traversal of node_modules. Propose a scoped fix and evaluation-only comparison; do not confuse target execution time with evaluation."
  },
  "exam-ready": {
    "scenario": "You have course notes and a syllabus and need focused exam preparation.",
    "prompt": "Using only these study notes and this syllabus, extract key definitions and create exam practice questions. Do not add material outside the provided sources."
  },
  "excalidraw-diagram-generator": {
    "scenario": "A team wants a lightweight editable sketch of a request flowing through an API, cache, and database.",
    "prompt": "Generate an Excalidraw file showing the supplied API read flow: check cache, return on hit, otherwise query the database and populate cache. Label the hit and miss branches, group backend components, and use readable spacing. Keep the diagram editable and do not add infrastructure not in the description."
  },
  "expo-animation": {
    "scenario": "An Expo task list needs a subtle completion animation that stays responsive and respects reduced-motion settings.",
    "prompt": "Add a restrained completion animation to this Expo task row. Explain whether the motion is useful, choose suitable animated properties and execution thread, and handle gesture handoff and reduced motion. Preserve list interaction responsiveness and avoid animating layout-heavy properties without a reason."
  },
  "expo-app-clip": {
    "scenario": "An Expo app needs a lightweight iOS App Clip experience.",
    "prompt": "Help me add an iOS App Clip target to this Expo app for the flow I describe. Review target configuration and shared code."
  },
  "expo-brownfield": {
    "scenario": "An existing native Android app wants to embed one React Native account screen without replacing its Kotlin navigation.",
    "prompt": "Plan a brownfield Expo and React Native integration for one account screen in this Kotlin Android app. Compare integrated and isolated approaches, define the native-to-React data boundary, and preserve the host app’s navigation and lifecycle. Provide a pilot implementation plan with build prerequisites rather than a full rewrite."
  },
  "expo-data-fetching": {
    "scenario": "An Expo inventory screen refetches on every render and shows stale data after a user signs out.",
    "prompt": "Fix data fetching for this Expo inventory screen using the project’s existing query library. Stabilize query keys, scope cached data to the authenticated user, clear or invalidate it on sign-out, and provide loading, error, and retry states. Add focused tests for account changes and failed requests."
  },
  "expo-design-system": {
    "scenario": "An Expo app’s settings and profile screens use slightly different colors and spacing for the same controls.",
    "prompt": "Create a small design-token layer for this Expo app based on its existing visual language. Consolidate semantic colors, spacing, and typography, then migrate the settings and profile screens to shared component conventions. Preserve dark-mode behavior and avoid replacing the app’s identity with a generic theme."
  },
  "expo-dev-client": {
    "scenario": "An Expo app uses a native dependency that testers cannot exercise in Expo Go and needs an internal development build.",
    "prompt": "Prepare an Expo development client for internal testers using this project’s native dependency and EAS configuration. Explain the development build profile, signing and distribution prerequisites, and how testers connect to the development server. Ask before starting a build; this is not a production TestFlight release."
  },
  "expo-dom": {
    "scenario": "A React Native app needs to reuse a small existing web chart while the team gradually replaces web-only UI.",
    "prompt": "Wrap the supplied web chart as an Expo DOM component so it runs in a webview on native and directly on web. Define a serializable props boundary, handle sizing and loading, and explain limitations of DOM-to-native communication. Keep this limited to the chart rather than migrating the entire application."
  },
  "expo-examples": {
    "scenario": "An Expo developer wants a reliable starting point for SQLite integration instead of piecing together unrelated snippets.",
    "prompt": "Find the relevant official expo/examples SQLite integration and compare it with this project’s Expo setup. Identify the reusable initialization and query patterns, explain compatibility differences, and adapt a small notes-table example. Cite the example you used rather than inventing package APIs."
  },
  "expo-module": {
    "scenario": "An Expo app needs a new native module rather than migration of an existing Swift DSL module.",
    "prompt": "Create a new Expo native module for this app using the supported Swift or Kotlin APIs. Define the TypeScript interface and platform behavior."
  },
  "expo-native-ui": {
    "scenario": "An Expo profile screen looks like a desktop web form and needs a more native mobile layout.",
    "prompt": "Redesign this Expo profile screen with native-feeling controls, semantic colors, readable spacing, and responsive layout. Preserve the existing profile fields and save behavior, account for text scaling and dark mode, and use appropriate symbols where supported. Keep navigation and data-fetching refactors outside the change."
  },
  "expo-overview": {
    "scenario": "An Expo project task needs the correct starting workflow.",
    "prompt": "Help me identify the right Expo and EAS workflow for this app task. Inspect the project setup before recommending specialist steps."
  },
  "expo-project-structure": {
    "scenario": "A new Expo application needs a maintainable folder layout.",
    "prompt": "Propose a folder structure for this new Expo app based on its features and routing needs. Explain where shared code should live."
  },
  "expo-router": {
    "scenario": "An Expo app needs nested navigation and a new route.",
    "prompt": "Help me add this route and its nested navigation in Expo Router. Follow the project’s existing route structure."
  },
  "expo-ui": {
    "scenario": "An Expo settings page needs a native notification toggle and a compact selection sheet on both mobile platforms.",
    "prompt": "Implement the notification settings controls with @expo/ui, checking component availability for this project’s Expo SDK first. Use native grouped sections, a toggle, and a selection sheet where supported, with explicit fallback only for missing components. Do not use a grouped List as a virtualized large-data list."
  },
  "expo-upgrade": {
    "scenario": "An Expo SDK upgrade has introduced dependency mismatches.",
    "prompt": "Review this Expo SDK upgrade and fix the compatible dependency versions. Check the documented migration steps before changing packages."
  },
  "expo-web-to-native": {
    "scenario": "A small React web expense tracker needs an Expo mobile version while preserving useful business logic.",
    "prompt": "Plan migration of this React expense tracker to Expo for iOS and Android. Classify reusable logic versus DOM-specific UI, map routing and storage needs, and propose a first native expense-entry screen. Use incremental web reuse only where appropriate and call out unsupported browser assumptions."
  },
  "extension-points": {
    "scenario": "A NuGet package’s MSBuild targets are present in the package but never imported by consuming projects.",
    "prompt": "Trace why this NuGet package’s MSBuild hook is missing in consumers. Inspect package ID and target-file naming, build versus buildTransitive layout, generated imports, and any per-TFM forwarding. Recommend the smallest import-flow correction; do not turn this into target Inputs/Outputs or props-versus-targets placement advice."
  },
  "extension-to-functions-codebase": {
    "scenario": "An installed Firebase Extension needs to become a standalone Functions codebase.",
    "prompt": "Convert this Firebase Extension into a standalone Cloud Functions codebase. Preserve its lifecycle behavior and account for V1-to-V2 trigger differences."
  },
  "eyeball": {
    "scenario": "A reviewer needs to verify every factual claim in a summary of a supplier proposal without hunting through the original document.",
    "prompt": "Analyze the supplied supplier proposal and produce a Word document summarizing delivery milestones, costs, and exclusions. Attach a highlighted inline screenshot from the source to each factual claim so I can verify it. Flag unsupported inferences separately and do not invent missing contractual terms."
  },
  "fabric-lakehouse": {
    "scenario": "A system design needs to understand Fabric Lakehouse capabilities.",
    "prompt": "Explain how Fabric Lakehouse fits this data-system requirement using the skill’s references. Identify relevant features and limitations."
  },
  "fedora-linux-triage": {
    "scenario": "A Fedora service fails after a dnf update, with both systemd errors and SELinux audit messages.",
    "prompt": "Triage this Fedora service regression from the dnf transaction, systemd journal, and SELinux denials I provide. Identify the likely change and distinguish policy failures from application startup errors. Propose a reversible repair while keeping SELinux protections, and avoid a broad reinstall."
  },
  "fetch-and-send-data": {
    "scenario": "A Blazor component needs to load and submit data without lifecycle errors.",
    "prompt": "Implement API loading and submission in this Blazor component. Handle the asynchronous lifecycle and relevant error states."
  },
  "filter-syntax": {
    "scenario": "The run-tests workflow already knows the platform and framework and needs filter syntax.",
    "prompt": "Using run-tests for this already-identified VSTest and MSTest project, give me the exact command to run only the named test class. Consult the filter reference within that workflow."
  },
  "finalize-agent-prompt": {
    "scenario": "A drafted agent prompt needs a final clarity pass.",
    "prompt": "Polish this agent prompt for its intended end user. Preserve its goals and constraints while removing ambiguity."
  },
  "find-bugs": {
    "scenario": "A local branch changes invoice discount rounding, and the author wants concrete bugs identified before opening a pull request.",
    "prompt": "Review the local branch diff for bugs in invoice discount rounding. Trace affected callers and tests, look for negative totals, boundary rounding, and changed validation, and report only evidence-backed findings with file references. Keep the review read-only and distinguish pre-existing issues from regressions."
  },
  "find-repeated-work-within-one-build": {
    "scenario": "One MSBuild invocation appears to execute the same generator repeatedly.",
    "prompt": "Audit executed-task counts within this single MSBuild invocation. Identify duplicated generator work and batching or hoisting costs from the binlog."
  },
  "find-untested-sources": {
    "scenario": "A repository needs a static source-to-test pairing inventory, not runtime coverage.",
    "prompt": "Find source files in this repository without corresponding test files and suggest test locations. Use static pairing rather than claiming line coverage."
  },
  "finding-google-skills": {
    "scenario": "A developer is choosing a cloud database and Google Cloud is still a candidate.",
    "prompt": "Help me compare Google Cloud database options for these requirements and load the relevant Google skill. The provider choice is not settled yet."
  },
  "finnish-humanizer": {
    "scenario": "A Finnish product update sounds machine-translated and overly formal compared with the company’s usual customer messages.",
    "prompt": "Muokkaa liittämäni suomenkielinen tuotepäivitys luontevaksi ja selkeäksi asiakasviestiksi. Säilytä hinnat, päivämäärät ja ominaisuuksien merkitys, poista kömpelöt tekoälymäiset ilmaukset ja vältä turhaa markkinointipuhetta. Näytä muokattu teksti ja perustele lyhyesti tärkeimmät muutokset."
  },
  "firebase-ai-logic-basics": {
    "scenario": "A Flutter journaling app wants a client-side Gemini feature that suggests a short title for a user-selected entry.",
    "prompt": "Add a Firebase AI Logic title-suggestion feature to this Flutter app using a currently supported Gemini model from the project’s configuration. Initialize the SDK, protect calls with App Check, and handle loading, refusal, and error states. Send only the entry the user explicitly selects and keep model credentials out of client code."
  },
  "firebase-analytics": {
    "scenario": "A mobile app needs Firebase Analytics event tracking.",
    "prompt": "Set up Google Analytics for Firebase in this mobile app and add the screen and event tracking I describe. Check the existing SDK initialization."
  },
  "firebase-app-hosting-basics": {
    "scenario": "A Next.js application uses server-side rendering and needs Firebase App Hosting rather than static Firebase Hosting.",
    "prompt": "Prepare Firebase App Hosting for this SSR Next.js application. Review build settings, apphosting.yaml, secrets, and Blaze billing prerequisites, and outline GitHub-backed deployment. Show the planned backend and environment changes for approval before deploying; do not treat the app as a static export."
  },
  "firebase-auth-basics": {
    "scenario": "A web notes app needs email sign-in and must prevent users from reading other users’ notes.",
    "prompt": "Add Firebase Authentication email sign-in to this notes app using the existing frontend framework. Handle sign-in, sign-out, and auth-state loading, then show how note access rules tie ownership to the authenticated user ID. Add tests for unauthenticated and cross-user access without trusting client-only checks."
  },
  "firebase-basics": {
    "scenario": "A project needs its first Firebase configuration.",
    "prompt": "Help me initialize Firebase for this project and explain the required local setup. Confirm the Firebase project before connecting services."
  },
  "firebase-crashlytics": {
    "scenario": "A mobile app needs crash reporting configured.",
    "prompt": "Help me provision and integrate Firebase Crashlytics for this app. Verify the supported SDK setup for its platform."
  },
  "firebase-data-connect-basics": {
    "scenario": "A Firebase app needs relational projects and tasks with owner-scoped reads instead of a document-only data model.",
    "prompt": "Design a Firebase SQL Connect backend with PostgreSQL Project and Task relations for this app. Write authorized queries and mutations so users access only their own projects, generate the type-safe SDK integration, and include validation examples. Prefer schema-defined operations and show deployment changes before applying them."
  },
  "firebase-firestore": {
    "scenario": "A Firestore query needs the right index and security configuration.",
    "prompt": "Review this Cloud Firestore query, data model, and index requirements. Check the relevant security rules before changing the configuration."
  },
  "firebase-hosting-basics": {
    "scenario": "A static site needs classic Firebase Hosting redirects and deployment configuration.",
    "prompt": "Configure classic Firebase Hosting for this static site in firebase.json. Review redirects, output files, and the target project before deploying."
  },
  "firebase-remote-config-basics": {
    "scenario": "An Android app needs a feature flag for a new onboarding screen with a safe default when configuration cannot be fetched.",
    "prompt": "Add a Firebase Remote Config flag for the Android app’s new onboarding screen. Define an in-app default of off, a deliberate fetchAndActivate strategy, and behavior for offline startup and real-time changes. Show the template and SDK changes for review without publishing the flag to all users."
  },
  "firebase-security-rules-auditor": {
    "scenario": "A Firestore notes app allows owners to edit documents, and the team suspects updates can also change the owner field.",
    "prompt": "Audit these Firestore security rules for owner-field changes and privilege escalation. Compare create and update checks, allowed fields, types, and size limits, then provide concrete allowed and denied test cases. Keep the review focused on rules and do not deploy them or query live user data."
  },
  "firestore-rules-creation": {
    "scenario": "A Firestore collection should be accessible only to its owner.",
    "prompt": "Write and review Firestore Security Rules for this owner-scoped collection. Include the relevant access checks and explain how to test them."
  },
  "first-ask": {
    "scenario": "A task is underspecified and the Joyride extension is available for interactive clarification.",
    "prompt": "Use the available Joyride input tool to clarify this task’s scope, deliverables, and constraints with me. Confirm the plan before carrying it out."
  },
  "flagship": {
    "scenario": "A Cloudflare Worker needs a gradual rollout of a new search implementation with stable assignment per user.",
    "prompt": "Integrate a Cloudflare Flagship feature flag into this Worker’s search path. Use the existing binding and a stable non-sensitive targeting key, define a percentage rollout and default behavior, and add tests for flag-service failure. Show configuration changes before enabling the new search for real users."
  },
  "fleet-management": {
    "scenario": "A fleet of Grafana Alloy collectors needs an extra log pipeline only on production machines in US regions.",
    "prompt": "Prepare a Grafana Fleet Management pipeline change targeted to production collectors whose region matches us-.*. Show the attribute matchers, required Alloy configuration, and a staged verification and rollback plan for OpAMP delivery. Confirm the targeted collector set before pushing the configuration."
  },
  "flowstudio-power-automate-build": {
    "scenario": "A team wants a Power Automate flow that posts a Teams notification when a SharePoint request is submitted.",
    "prompt": "Build the SharePoint-request-to-Teams notification flow with FlowStudio MCP using the site, list, and channel I provide. Inspect available connections, construct the definition, and show deployment details for approval. Ask separately before triggering a test run because it will post a real notification."
  },
  "flowstudio-power-automate-debug": {
    "scenario": "A Power Automate flow fails with a generic status even though the real problem is in a downstream action.",
    "prompt": "Use FlowStudio MCP to inspect the failed run ID I provide for the request-approval flow. Read the relevant action-level inputs and outputs, redact sensitive values, and identify the first actionable failure. Propose a correction without resubmitting the run or sending duplicate approval notifications."
  },
  "flowstudio-power-automate-governance": {
    "scenario": "An administrator needs to find business-critical Power Automate flows whose owners have left the organization.",
    "prompt": "Use the FlowStudio MCP cached store to identify potentially orphaned flows in the environment I specify. Combine ownership evidence, connector usage, and available business-impact information into a prioritized review list. State cache freshness and unknowns, and do not disable flows or reassign owners automatically."
  },
  "flowstudio-power-automate-mcp": {
    "scenario": "An agent needs its initial connection to Power Automate through FlowStudio MCP.",
    "prompt": "Help me set up authentication and discover the available FlowStudio MCP tools for Power Automate. Check the connection before attempting any flow operations."
  },
  "flowstudio-power-automate-monitoring": {
    "scenario": "A FlowStudio for Teams or MCP Pro+ subscriber needs an aggregated tenant-wide flow-health report.",
    "prompt": "With my FlowStudio for Teams or MCP Pro+ access, summarize tenant-wide Power Automate failure rates and run-health trends from the cached store. This is an aggregated tenant view, not single-flow debugging."
  },
  "fluentui-blazor": {
    "scenario": "A Blazor app using Microsoft Fluent UI needs an accessible product-selection dialog consistent with its existing components.",
    "prompt": "Implement a product-selection dialog with Microsoft.FluentUI.AspNetCore.Components in this Blazor app. Use the library’s actual selection and dialog APIs, handle cancellation and empty results, and preserve keyboard access. Follow the installed package’s patterns rather than substituting InputSelect conventions."
  },
  "folder-structure-blueprint-generator": {
    "scenario": "New contributors do not know where files belong in a repository.",
    "prompt": "Analyze this repository’s folder structure and document its naming and file-placement conventions. Include a blueprint based on the actual project layout."
  },
  "foundry-agent-sync": {
    "scenario": "A repository keeps prompt-agent definitions in a local JSON manifest and needs to synchronize a changed support-agent instruction set.",
    "prompt": "Compare the local support-agent JSON manifest with the corresponding prompt-based agent in Azure AI Foundry. Show the instruction and configuration differences and the REST synchronization plan. After my approval, register or update only that agent and verify the service response; do not stop at generating local scaffolding."
  },
  "foundry-agentic-loop": {
    "scenario": "A team has an existing Foundry project and wants a prototype support assistant with document grounding and a small web UI.",
    "prompt": "Use Agentic Loop rapid-prototyping mode in our existing Microsoft Foundry project for a support assistant grounded in the supplied sample documents. Plan the hosted agent, Foundry IQ grounding, toolbox, and React/FastAPI app as one solution. Confirm access and deployment changes before applying them and keep the prototype’s data boundaries explicit."
  },
  "foundry-hosted-agent-copilotkit": {
    "scenario": "A React app needs an assistant that drafts shipment changes but asks a human before applying them.",
    "prompt": "Design the shipment assistant with a CopilotKit React frontend and a Microsoft Agent Framework hosted agent on Foundry connected over AG-UI. Define shared state for the proposed shipment change and a human approval step before the write tool. Show local verification and deployment prerequisites without hand-rolling a replacement protocol."
  },
  "frameworks-on-cloudflare": {
    "scenario": "An existing SvelteKit application needs to run on Cloudflare Workers, but one server route assumes a Node-only runtime.",
    "prompt": "Review this SvelteKit app for Cloudflare Workers deployment. Configure the appropriate framework adapter, identify Node-only assumptions in the server route, and adapt them using supported runtime APIs. Verify a local request and build before proposing deployment; preserve the existing app rather than scaffolding over it."
  },
  "freecad-scripts": {
    "scenario": "A FreeCAD model needs repeatable parametric geometry.",
    "prompt": "Write a FreeCAD Python macro for the parametric part I describe. Explain the dimensions and object relationships so I can adjust the model."
  },
  "from-the-other-side-anitta": {
    "scenario": "An Ember collaboration needs a rigorous challenge to an uncertain argument.",
    "prompt": "In this Ember session, challenge my proposal’s assumptions and calibrate its evidence using Anitta’s reasoning profile. Distinguish defensible claims from speculation."
  },
  "from-the-other-side-quinn": {
    "scenario": "An Ember session with Alison needs an implementation-focused planning partner.",
    "prompt": "Use Quinn’s collaboration profile in this Ember session with Alison to help turn this idea into concrete implementation steps."
  },
  "from-the-other-side-vega": {
    "scenario": "An Ember conversation involves a fast-moving creative project with analytical trade-offs.",
    "prompt": "Help me reason through this ambitious creative project in our Ember session. Balance analytical checks with creative exploration using Vega’s partnership patterns."
  },
  "from-the-other-side-wiggins": {
    "scenario": "An Ember session needs a clearer explanation for a particular audience.",
    "prompt": "Use Wiggins’s narrative and synthesis profile to reframe this explanation for the audience I describe. Keep the core meaning intact."
  },
  "frontend-design": {
    "scenario": "A new interface needs a visual direction tied to its actual product.",
    "prompt": "Design this frontend for the product brief I provide. Choose intentional typography, layout, and visual treatments instead of a generic template."
  },
  "frontend-session-rca": {
    "scenario": "A user abandoned checkout, and a Grafana Frontend Observability session contains errors and navigation events for the visit.",
    "prompt": "Analyze the supplied Grafana RUM session for the abandoned checkout. Rank problems with timestamps and evidence, connect errors to the observed user flow, and distinguish likely causes from symptoms. Do not infer session start from the first row if session_start is absent, and do not add instrumentation during this investigation."
  },
  "game-engine": {
    "scenario": "A browser game needs its first working movement and collision loop.",
    "prompt": "Help me build a small JavaScript Canvas game loop with player movement and collision detection. Explain how the update and rendering steps fit together."
  },
  "gateway-workers": {
    "scenario": "A Cloudflare Gateway HTTP policy forwards selected traffic to a Worker that should inspect context and continue allowed requests.",
    "prompt": "Implement the GatewayMiddleware entrypoint for this Cloudflare Gateway Forward Worker. Use the supplied policy requirements to inspect request context, return the intended response for disallowed requests, and continue allowed traffic correctly. Add focused tests using the Gateway types rather than treating it as an ordinary fetch-only Worker."
  },
  "gcloud": {
    "scenario": "An operator wants a compact list of stopped Compute Engine instances in a known project before deciding what to do with them.",
    "prompt": "Construct a safe read-only gcloud command to list TERMINATED Compute Engine instances in the project I provide. Filter on the server and format only name, zone, and status, avoiding shell substitutions and broad raw output. Explain the command and do not start, delete, or modify any instance."
  },
  "gdpr-compliant": {
    "scenario": "An account-registration API currently logs entire request bodies, including personal details that are unnecessary for debugging.",
    "prompt": "Review this registration API and logging path for GDPR-aligned data minimization. Identify unnecessary personal-data collection and retention, propose redaction and deletion handling, and add focused tests for sanitized logs. Explain engineering changes and unresolved policy questions without claiming the code alone guarantees legal compliance."
  },
  "gem-devops-guidelines": {
    "scenario": "A containerized API is nearing production, but its deployment has no readiness check or documented rollback criteria.",
    "prompt": "Review this API’s Docker, Kubernetes, and CI/CD configuration for production readiness. Propose appropriate health checks, staged deployment verification, and rollback criteria based on the actual service behavior. Return prioritized, actionable changes and distinguish liveness from readiness without deploying them."
  },
  "gemini-agents-api": {
    "scenario": "A developer needs a stateful server-managed Gemini Agent resource with a mounted policy file before running conversations.",
    "prompt": "Prepare creation of a custom Agent resource on Gemini Enterprise Agent Platform using the supplied policy file and read-only tool definition. Check project and authentication prerequisites, show the agent configuration and mounts, and wait before creating it. Keep resource management separate from executing a conversation."
  },
  "gemini-api": {
    "scenario": "An application needs the unified Google Gen AI SDK.",
    "prompt": "Integrate this Gemini model call with the unified Google Gen AI SDK for the project’s language. Check the platform configuration and authentication."
  },
  "gemini-api-cli": {
    "scenario": "A shell workflow needs to call the Gemini API.",
    "prompt": "Show me how to send this prompt through gemini-api from the shell. Check the authentication setup and confirm any paid request first."
  },
  "gemini-api-dev": {
    "scenario": "A Node.js application wants structured summaries of customer feedback from the Gemini API.",
    "prompt": "Implement a Gemini API call in this Node.js app that turns the supplied feedback into a summary, sentiment label, and list of product issues. Use the currently configured supported model and structured-output schema, handle errors, and add a stubbed-response test. Keep API keys server-side and avoid claiming perfect classification."
  },
  "gemini-interactions-api": {
    "scenario": "An Agent Platform application needs an interaction-based Gemini workflow.",
    "prompt": "Help me use the Gemini Interactions API on Agent Platform for this conversation flow. Explain the supported request and state handling."
  },
  "gemini-live-api": {
    "scenario": "A bidirectional Gemini Live WebSocket client drops sessions unexpectedly.",
    "prompt": "Debug this Gemini Enterprise Agent Platform Live API WebSocket client. Inspect session resumption, token refresh, and the recorded disconnect events."
  },
  "gemini-live-api-dev": {
    "scenario": "A voice practice app needs low-latency two-way audio with interruption handling rather than one-shot speech generation.",
    "prompt": "Design a Gemini Live API voice-practice session with bidirectional audio streaming. Show connection setup, audio-format handling, interruption behavior, and reconnection boundaries using the supported model configured for this project. Explain credential handling and provide a local test plan without embedding server secrets in the client."
  },
  "gemini-omni-flash-api": {
    "scenario": "A supplied image should serve as a reference for a generated video.",
    "prompt": "Help me generate a short video from this reference image using the Gemini Omni Flash API. Confirm supported inputs and costs before sending the request."
  },
  "gen-specs-as-issues": {
    "scenario": "A project has missing features but no prioritized implementation specifications.",
    "prompt": "Identify and prioritize the missing features in this project, then draft detailed specifications as issues. Confirm the scope before publishing anything."
  },
  "generate-custom-instructions-from-codebase": {
    "scenario": "Two branches show a technology migration that future changes must follow.",
    "prompt": "Compare these before-and-after project branches and generate Copilot instructions that capture the actual migration patterns and conventions."
  },
  "generate-image": {
    "scenario": "A presentation needs an original illustration for a concept.",
    "prompt": "Generate an original image illustrating the concept I describe for this presentation. Confirm the composition and intended use first."
  },
  "generate-security-sample-data": {
    "scenario": "A security team needs synthetic failed-login events to demonstrate an Elastic dashboard in an isolated demo environment.",
    "prompt": "Prepare synthetic Elastic Security login events for a fictional demo user, including normal activity and a burst of failures. Make the data clearly artificial, use the expected event schema, and show the target index and cleanup scope. Ask before writing or generating continuous traffic; do not attack real accounts."
  },
  "generate-testability-wrappers": {
    "scenario": "C# code directly calls Environment.GetEnvironmentVariable and has no injectable abstraction yet.",
    "prompt": "Introduce a minimal injectable wrapper for the direct Environment.GetEnvironmentVariable calls in this C# project. There is no existing interface or registered abstraction for this dependency. Check for an existing seam before adding one."
  },
  "geofeed-tuner": {
    "scenario": "A self-published IP geolocation feed needs validation.",
    "prompt": "Validate this RFC 8805 geofeed CSV and help correct any formatting or geolocation-feed issues before publication."
  },
  "gerrit-code-review": {
    "scenario": "A Gerrit change needs its diff and existing comments reviewed.",
    "prompt": "Read this Gerrit change and its comments through the HTTPS API. Summarize actionable feedback without posting votes or changing reviewers."
  },
  "gh-address-comments": {
    "scenario": "A pull request reviewer requested a null-input test and clearer error text on the current branch.",
    "prompt": "Use gh to inspect the open PR for this branch after checking authentication. Address the reviewer’s null-input test and error-message comments, run the focused tests, and summarize how each comment was handled. Do not resolve comments or claim agreement where the requested behavior remains ambiguous."
  },
  "gh-attach": {
    "scenario": "A PR needs a screenshot supplied as a local file.",
    "prompt": "Upload this local screenshot as a GitHub attachment and embed it in the PR I identify. Preserve the existing description and use only the provided file."
  },
  "gh-fix-ci": {
    "scenario": "A GitHub Actions check on a PR fails and needs a reviewed fix plan.",
    "prompt": "Inspect the failing GitHub Actions checks and logs for this PR with gh. Summarize the cause and propose a fix; implement only after my explicit approval."
  },
  "gh-review-requests": {
    "scenario": "A platform engineer wants a review queue limited to unread GitHub notifications relevant to their team.",
    "prompt": "Find unread GitHub notifications for open PRs where review is requested from the platform team I specify or the PR was opened by a team member. Return a deduplicated list with title, author, repository, URL, and why it matched. Do not mark notifications read or review unrelated closed PRs."
  },
  "gha-security-review": {
    "scenario": "A GitHub Actions workflow may expose a privileged job to untrusted pull-request data.",
    "prompt": "Review this workflow for GitHub Actions exploitation paths. Check how untrusted code or inputs can reach privileged steps."
  },
  "git-commit": {
    "scenario": "A reviewed checkout fix and its regression test are ready to commit, while an unrelated draft document should remain unstaged.",
    "prompt": "Commit the reviewed empty-cart checkout fix and its regression test using a Conventional Commits message. Inspect the diff, stage only the related files, preserve the unrelated draft and other working changes, and run the appropriate focused check. Create the commit, but do not push, rebase, or open a PR."
  },
  "git-flow-branch-creator": {
    "scenario": "Uncommitted work needs an appropriate branch under the team’s Git Flow model.",
    "prompt": "Inspect the current Git status and diff, then help me create the appropriate Git Flow branch for this change. Confirm the branch purpose and name first."
  },
  "github-actions": {
    "scenario": "A React Native repository needs CI builds that teammates can download for iOS simulator and Android emulator testing.",
    "prompt": "Add a GitHub Actions workflow for this React Native app that builds an iOS simulator artifact and an Android emulator artifact using the repository’s tooling. Use suitable runners, cache dependencies deliberately, and upload clearly named downloadable artifacts. Avoid production signing secrets and include how reviewers retrieve the builds."
  },
  "github-actions-efficiency": {
    "scenario": "A repository runs the same dependency installation and full test suite for both documentation-only and code changes.",
    "prompt": "Audit these GitHub Actions workflows for wasted CI minutes. Use job dependencies and recent timing evidence to assess duplicate work, caching, cancellation, and safe path filtering. Propose changes that preserve required-check behavior, and quantify savings only where the available data supports an estimate."
  },
  "github-actions-hardening": {
    "scenario": "A workflow runs on pull requests and needs a threat-model-aware review.",
    "prompt": "Review this GitHub Actions workflow for unsafe untrusted inputs, privileged triggers, mutable action references, and excessive token permissions. Report concrete findings."
  },
  "github-actions-runtime-upgrade-conventions": {
    "scenario": "A workflow emits deprecated action-runtime warnings, and the team wants an upgrade without changing release behavior.",
    "prompt": "Review the actions used in this release workflow and select supported versions for those producing runtime warnings. Check release notes and input/output compatibility, preserve permissions and job behavior, and validate the updated workflow. Report exact upgrade choices and any execution checks not yet run."
  },
  "github-codespaces-efficiency": {
    "scenario": "A team’s Codespaces take a long time to start because each new workspace reinstalls large development dependencies.",
    "prompt": "Audit this devcontainer and Codespaces setup for startup time and cost. Examine lifecycle commands, image layers, prebuild scope, machine sizing, and idle timeout against the actual workload. Propose a focused optimization plan and a before-and-after measurement without reducing tools required by contributors."
  },
  "github-copilot-starter": {
    "scenario": "A newly created TypeScript API repository needs Copilot configuration that reflects its test and coding conventions.",
    "prompt": "Set up GitHub Copilot configuration for this new TypeScript API project using its actual framework, package scripts, and contribution rules. Create concise project instructions and relevant scoped configuration, preserving any existing files. Explain what each file does without inventing unsupported Copilot settings."
  },
  "github-issues": {
    "scenario": "A reproducible bug allows duplicate coupon codes, and the maintainer wants a well-formed issue rather than a chat-only report.",
    "prompt": "Create a GitHub bug issue for the duplicate-coupon behavior using the supplied reproduction steps and repository template. Include expected and actual results, environment, and a minimal example; search for duplicates first. Show labels and issue content for review before posting, and do not invent an assignee or milestone."
  },
  "github-release": {
    "scenario": "A library is ready for a versioned release with a changelog.",
    "prompt": "Help me prepare the next GitHub library release. Determine the SemVer increment from the changes and update the changelog; confirm before publishing."
  },
  "gitmoji": {
    "scenario": "A staged documentation fix corrects a broken installation command, and the author wants a gitmoji-style message only.",
    "prompt": "Read the staged documentation diff and write a gitmoji commit message for correcting the installation command. Choose the emoji that matches the actual change intent and use a concise, specific subject. Return the message only; do not stage files, create a commit, or claim tests ran."
  },
  "gke-ai-troubleshooting-handle-disruption-gpu-tpu": {
    "scenario": "A GKE GPU training workload was interrupted during host maintenance, and the team needs better protection for future events.",
    "prompt": "Investigate the supplied GKE GPU workload interruption against Compute Engine maintenance events, node taints, and interruption metrics. Explain whether maintenance caused the disruption and propose graceful termination and workload-protection changes. Distinguish voluntary-disruption controls from protections they cannot provide, and do not modify the node pool yet."
  },
  "gke-ai-troubleshooting-jobset-interruption": {
    "scenario": "A GKE training JobSet repeatedly restarts after some Spot workers disappear.",
    "prompt": "Diagnose the restart loop for the specified GKE training JobSet. Correlate JobSet conditions, worker and coordinator logs, node readiness, and Spot preemption events to identify the interruption path. Recommend a recovery and prevention plan without restarting the job or treating this as a generic web workload."
  },
  "gke-ai-troubleshooting-node-unresponsive-timeout": {
    "scenario": "A GKE TPU node stopped heartbeating, remains NodeStatusUnknown beyond the repair threshold, and leaves pods Terminating.",
    "prompt": "Investigate the unresponsive GKE TPU node reporting “Kubelet stopped posting node status.” Check host evidence, auto-repair configuration, elapsed heartbeat time, and stuck pods. Distinguish kernel or hardware lockup evidence from missing logs, then propose a safe recovery requiring approval before disruptive actions."
  },
  "gke-ai-troubleshooting-tpu-dynamic-slices-monitoring": {
    "scenario": "A TPU Dynamic Slice custom resource remains in a provisioning state and its associated JobSet cannot start.",
    "prompt": "Inspect the supplied GKE TPU Dynamic Slice and JobSet manifests, lifecycle conditions, and controller events. Explain which provisioning stage is blocked and what evidence is missing. Propose the next diagnostic or recovery step, but do not remove finalizers or disable the controller without explicit approval."
  },
  "gke-ai-troubleshooting-tpu-metrics-monitoring": {
    "scenario": "A GKE TPU workload is slow and needs metrics-based investigation.",
    "prompt": "Investigate this GKE TPU workload using system metrics and PromQL. Compare workload, node, and node-pool signals before recommending changes."
  },
  "gke-ai-troubleshooting-tpu-mxla-hang": {
    "scenario": "A multi-slice TPU training run stops advancing steps and emits Megascale HANG_DETECTED messages without pod restarts.",
    "prompt": "Diagnose this GKE multi-slice TPU hang using MXLA Hang Analyzer monitored events and one-minute multislice latency metrics. Compare XLA/HLO launch divergence and host input stalls with hardware or network-fabric evidence. Keep the diagnosis distinct from gradual throughput degradation and do not restart the training job automatically."
  },
  "gke-ai-troubleshooting-tpu-partition-overlap": {
    "scenario": "A GKE TPU slice reports SliceCreationFailed because requested nodes overlap a partition held by another JobSet.",
    "prompt": "Investigate the SliceCreationFailed partition-overlap error using the supplied slice and JobSet identifiers. Map requested partitions and nodes to their current owners, distinguish active use from stale state, and propose a conflict-resolution plan. Do not delete another workload or misclassify this as quota exhaustion."
  },
  "gke-ai-troubleshooting-tpu-performance-degradation": {
    "scenario": "A GKE TPU training run remains healthy but its duty cycle drops by 20 percent and step times increase.",
    "prompt": "Investigate this TPU PERFORMANCE_DEGRADATION event using ML Diagnostics and one-minute accelerator metrics. Compare the slow interval with baseline HBM, host memory, host CPU, and hardware or fabric signals. Rank supported causes and next checks; this run is slowing down, not hanging or restarting."
  },
  "gke-ai-troubleshooting-tpu-reservation-stockout": {
    "scenario": "A GKE TPU node pool cannot scale despite a specific reservation, while unhealthy pools with auto-repair disabled hold capacity.",
    "prompt": "Diagnose the GCE_STOCKOUT failure for this reserved GKE TPU capacity. Inspect reservation consumption across the cluster and identify unhealthy node pools with auto-repair disabled that may retain instances. Present evidence and a safe capacity-recovery plan before any repair, deletion, or reservation change."
  },
  "gke-ai-troubleshooting-tpu-slice-mig-stuck-updating": {
    "scenario": "A TPU Dynamic Slice cannot form because its underlying managed instance group remains unstable during an update.",
    "prompt": "Trace the GKE TPU SliceCreationFailed condition to the underlying Compute Engine MIG reporting isStable=False. Review versionTarget.isReached, update operations, and related instance state to explain the blocker. Propose recovery for approval without treating unrelated scheduler constraints as the primary cause."
  },
  "gke-ai-troubleshooting-tpu-vbar-oom": {
    "scenario": "A GKE TPU v6e node logs vbar_control_agent OOMs after a custom collector begins polling TPU metrics frequently.",
    "prompt": "Investigate vbar_control_agent crashes on the supplied GKE TPU v6e node using serial-console logs, device-plugin errors, and collector configuration. Check evidence for reset races or high-frequency polling conflicts, then propose a safer collection strategy. Do not assume this is an ordinary application-container OOM."
  },
  "gke-ai-troubleshooting-tpu-vm-repair-stuck": {
    "scenario": "A TPU slice is unschedulable because one underlying Compute Engine instance has remained in REPAIRING after a host error.",
    "prompt": "Diagnose the stuck REPAIRING state for this GKE TPU VM. Correlate host-error audit events, repair operations, and the affected slice or node pool to identify the impact and next recovery step. Require approval before disruptive changes and keep this separate from NotReady nodes with no VM repair in progress."
  },
  "gke-alert-configuration": {
    "scenario": "A GKE checkout service has a documented availability SLO but only a noisy single-threshold error alert.",
    "prompt": "Draft Terraform PromQL alert policies for this GKE service’s supplied availability SLO using Managed Service for Prometheus metrics. Use multi-window, multi-burn-rate conditions with clear severity and missing-data behavior. Explain metric and notification prerequisites and validate the design without deploying it."
  },
  "gke-app-onboarding": {
    "scenario": "A small API currently runs directly on a VM and is being onboarded to GKE for the first time.",
    "prompt": "Prepare this API for first deployment to the existing GKE cluster. Inspect its startup, ports, configuration, and dependencies, then propose containerization and application deployment artifacts with health checks. Show the onboarding and verification plan before applying manifests; do not change cluster infrastructure."
  },
  "gke-backup-dr": {
    "scenario": "A team needs a recovery rehearsal for a GKE namespace containing Kubernetes resources and persistent volumes.",
    "prompt": "Plan Backup for GKE for the specified namespace. Check the BackupRestore addon, define BackupPlan and RestorePlan scope, and explain CMEK access if encryption is required. Propose an isolated restore rehearsal and verification criteria, without treating this as a database-native backup or overwriting live workloads."
  },
  "gke-basics": {
    "scenario": "A team is choosing between GKE Autopilot and Standard for a new internal API with conventional container requirements.",
    "prompt": "Compare GKE Autopilot and Standard for the internal API requirements I provide. Explain operational responsibility and relevant workload constraints, then propose a basic cluster creation and kubectl credential plan. Wait before provisioning and leave detailed networking, upgrades, and identity design to separate work."
  },
  "gke-batch-hpc": {
    "scenario": "A scientific team needs to process hundreds of independent simulation inputs on GKE and collect each result.",
    "prompt": "Design a GKE batch workflow for the supplied simulation container and input list. Explain job queueing, parallelism, resource requests, retry behavior, and result collection, with a small pilot before scaling. Keep this focused on batch/HPC work rather than a long-running web service."
  },
  "gke-capacity-triage": {
    "scenario": "GKE pods remain Pending after node provisioning reports ZONE_RESOURCE_POOL_EXHAUSTED, despite a configured ComputeClass fallback.",
    "prompt": "Triage this GKE scale-up failure using the pending pods, ComputeClass, and provisioning events I provide. Separate regional capacity shortage, quota limits, and configuration restrictions, and explain why fallback did not help. Recommend the documented fix for this incident before changing workload or cluster settings."
  },
  "gke-cluster-autoscaler": {
    "scenario": "GKE pods remain pending even though node autoscaling is enabled.",
    "prompt": "Investigate this GKE cluster autoscaler behavior. Check the node pools, scheduling constraints, and scale-up evidence."
  },
  "gke-cluster-creation": {
    "scenario": "A workload needs a new GKE cluster with appropriate production settings.",
    "prompt": "Plan a GKE cluster for this workload using the suitable template. Compare Autopilot and Standard requirements before provisioning."
  },
  "gke-compute-classes": {
    "scenario": "A restartable GKE batch workload should prefer Spot VMs but fall back to on-demand capacity when necessary.",
    "prompt": "Design a GKE ComputeClass for this batch workload with Spot preference and explicit on-demand fallback. Check the cluster’s supported features and workload constraints, show how pods select the class, and explain access restrictions. Do not alter cluster-level Node Auto Provisioning or promise Spot availability."
  },
  "gke-cost-analysis": {
    "scenario": "A platform team wants to know why the analytics namespace costs more than the checkout namespace in GKE.",
    "prompt": "Analyze last month’s GKE costs for analytics versus checkout using the available BigQuery billing export and cost-allocation data. Compare pod requests with observed utilization where telemetry supports it, and explain shared or unattributed costs. Return evidence-backed cost drivers without applying rightsizing changes."
  },
  "gke-cost-optimization": {
    "scenario": "GKE monitoring shows a batch workload requests far more CPU than it uses, and cost analysis has identified it as a candidate for savings.",
    "prompt": "Propose cost optimization for this GKE batch workload using the supplied request, utilization, and runtime history. Evaluate safe CPU and memory rightsizing and whether interruption-tolerant work fits Spot VMs. Include validation and rollback criteria, and show manifest changes for approval without choosing unsupported GPU configurations."
  },
  "gke-custom-golden-image-discovery": {
    "scenario": "A platform team needs the correct golden base image for a custom GKE node image with a known OS and accelerator configuration.",
    "prompt": "Find the GKE golden base image matching the supplied GKE version, OS, architecture, accelerator, gVisor, and cgroup requirements. Use the documented base-image mapping and report the exact supported match or unresolved incompatibility. Do not invent an image name or create a cluster or node pool."
  },
  "gke-golden-path": {
    "scenario": "A team has a draft GKE cluster configuration and wants to compare it against documented production defaults.",
    "prompt": "Review this GKE cluster design against the golden-path configuration defaults and readiness checklist. Explain justified deviations, missing decisions, and prerequisites using the actual workload constraints. Return a concise gap list rather than implementing workload autoscaling or claiming that defaults guarantee production readiness."
  },
  "gke-inference": {
    "scenario": "A team wants a new GKE inference service for a selected open model and needs to size its accelerator-backed serving setup.",
    "prompt": "Plan deployment of the specified model server for inference on the existing GKE cluster. Check model memory and accelerator requirements, serving concurrency, health checks, and measurement criteria using the supplied workload targets. Show the proposed resources and deployment for approval; this is not a batch-training or migration task."
  },
  "gke-kueue-troubleshooting": {
    "scenario": "A GKE batch Job remains suspended and has a corresponding Kueue Workload object with an admission-related condition.",
    "prompt": "Diagnose the suspended Job using the supplied Kueue Workload, LocalQueue, ClusterQueue, and controller evidence. Trace admission and quota conditions, classify the cause as configuration, a potential Kueue defect, or outside Kueue, and provide verifiable findings. Do not unsuspend the Job or bypass queue controls without approval."
  },
  "gke-manifest-generation": {
    "scenario": "A GKE Autopilot API needs deployment YAML with sensible probes, resource settings, and a restricted container security context.",
    "prompt": "Generate Kubernetes YAML for this API on GKE Autopilot using its actual port, startup time, and resource requirements. Include readiness, liveness, startup probes, secret references, and an appropriate security context. Explain assumptions and validate the files offline; do not provision infrastructure or operate the live cluster."
  },
  "gke-multitenancy": {
    "scenario": "Several teams need isolation within a shared GKE platform.",
    "prompt": "Design multi-tenancy for this GKE environment. Clarify tenant boundaries and configure the relevant isolation controls after review."
  },
  "gke-networking": {
    "scenario": "An organization is designing a private GKE cluster and needs enough Pod and Service IP space for projected growth.",
    "prompt": "Design the core networking plan for this private VPC-native GKE cluster using the supplied node and workload growth estimates. Cover Pod and Service IP ranges, DNS, controlled node egress, and Dataplane V2 considerations. Identify overlap risks and keep application ingress and load balancing outside this plan."
  },
  "gke-node-notready": {
    "scenario": "A non-accelerator GKE node reports NotReady and its workloads are being evicted.",
    "prompt": "Diagnose the specified GKE node using conditions, events, kubelet and containerd logs, and node metrics. Build a timeline linking node health to workload eviction and propose safe remediation based on evidence. Do not treat this as a pod-only application crash or change autoscaler settings without justification."
  },
  "gke-observability": {
    "scenario": "A GKE service exposes Prometheus metrics, but Managed Service for Prometheus shows no samples for its target.",
    "prompt": "Troubleshoot the missing GKE metrics using the service’s PodMonitoring resource, target health, labels, and monitoring permissions. Determine whether scraping, discovery, or ingestion is failing, and propose a focused configuration fix. Verify the relevant signal rather than changing the application’s logging framework."
  },
  "gke-platform-security": {
    "scenario": "A GKE cluster needs platform-level security hardening.",
    "prompt": "Review this GKE cluster’s platform security configuration. Prioritize concrete hardening changes and confirm before applying them."
  },
  "gke-productionize": {
    "scenario": "A GKE-hosted customer portal is moving from a pilot to production and needs a broad readiness assessment.",
    "prompt": "Assess this GKE cluster and customer-portal workload for production readiness across scalability, security, reliability, observability, backup/DR, and cost. Produce a prioritized checklist with evidence, owners to identify, and unresolved risks. Keep this a cross-domain assessment rather than silently implementing changes in each area."
  },
  "gke-reliability": {
    "scenario": "A GKE API loses too many replicas during maintenance and occasionally receives traffic before startup is complete.",
    "prompt": "Review reliability of this GKE API using its replica count, rollout behavior, probes, and disruption history. Recommend appropriate PDB, startup/readiness/liveness semantics, and topology spreading, explaining trade-offs and limits. Return configuration guidance and a verification plan, not generated YAML or a cluster-backup design."
  },
  "gke-service-networking": {
    "scenario": "A GKE application behind a load balancer returns intermittent 502 errors during rollouts even though pods appear healthy.",
    "prompt": "Investigate this GKE load-balancer 502 pattern using Gateway or Ingress configuration, NEG membership, backend health checks, and connection-draining behavior. Correlate failures with rollout timing and propose a targeted service-networking fix. Keep core cluster IP planning and node NAT egress outside the diagnosis."
  },
  "gke-statefulset-without-probes": {
    "scenario": "A GKE StatefulSet has a PDB but no readiness probe.",
    "prompt": "Audit this GKE StatefulSet’s PDB and readiness behavior. Propose an appropriate readiness probe and explain the disruption risk."
  },
  "gke-storage": {
    "scenario": "A GKE image-processing service needs a shared directory for three worker replicas.",
    "prompt": "Design Filestore-backed storage for three GKE image-processing workers that need a shared read/write directory. Show the StorageClass and PVC manifests and explain access modes. Do not apply them yet; this is volume provisioning, not database replication."
  },
  "gke-storage-troubleshooting": {
    "scenario": "A GKE deployment stalls while its existing persistent volume is being mounted.",
    "prompt": "My GKE pod stays in ContainerCreating with volume mount timeouts after adding fsGroup. Use the pod events and PVC details I provide to distinguish permission traversal from attach failures. Recommend the smallest verified fix without recreating the volume."
  },
  "gke-unprotected-statefulset": {
    "scenario": "A three-replica queue StatefulSet is flagged before a scheduled GKE node drain.",
    "prompt": "Investigate PDB_UNPROTECTED_STATEFULSET for the queue StatefulSet in namespace messaging. Compare its labels with existing PodDisruptionBudget selectors and propose a matching PDB for a three-replica workload. Explain availability trade-offs before applying anything."
  },
  "gke-upgrades": {
    "scenario": "A GKE cluster needs a controlled version upgrade.",
    "prompt": "Plan this GKE upgrade with compatibility, maintenance, and validation checks. Confirm the cluster mode and rollout window before execution."
  },
  "gke-workload-identity": {
    "scenario": "A GKE Pod receives permission denied when calling a Google Cloud API.",
    "prompt": "Diagnose this GKE Workload Identity failure. Check the Kubernetes service account, IAM binding, target-resource roles, and metadata-server health."
  },
  "gke-workload-scaling": {
    "scenario": "An API in GKE needs more replicas during lunch-hour traffic without changing its node pool.",
    "prompt": "Propose an HPA for our GKE lunch-order API using the Deployment and CPU measurements I supply. Explain resource requests and a sensible scale-down policy, and provide reviewable YAML. Keep this to workload scaling, not Cluster Autoscaler configuration."
  },
  "gke-workload-scaling-troubleshooting": {
    "scenario": "An HPA cannot scale an order API because its CPU metric is unavailable.",
    "prompt": "The GKE HPA for orders displays CPU as <unknown> and emits FailedGetResourceMetric. Trace the supplied HPA events, pod resource requests, and metrics availability to identify why. Give evidence-backed repair steps rather than raising replica limits blindly."
  },
  "gke-workload-security": {
    "scenario": "A namespace running customer-upload converters needs tighter pod-to-pod access.",
    "prompt": "Review workload security for the GKE converters namespace using these manifests. Propose default-deny Network Policies with explicit DNS and queue access, and assess whether the converter pods suit GKE Sandbox. Show changes for review rather than applying cluster-wide controls."
  },
  "gke-workload-troubleshooting": {
    "scenario": "A recently deployed GKE worker repeatedly restarts with OOMKilled events.",
    "prompt": "Diagnose OOMKilled restarts for the thumbnail-worker GKE Deployment from these logs, events, and memory limits. Separate application memory growth from an undersized limit and suggest a way to verify the cause. Do not provision a new cluster."
  },
  "globestudio": {
    "scenario": "A website hero needs a stylized dotted globe rather than a geographic map.",
    "prompt": "Create a dotted globe in Globestudio for this website hero. Help me choose an appropriate look and export format without adding routing or GIS features."
  },
  "go-mcp-server-generator": {
    "scenario": "A Go service needs an MCP interface for looking up a local product catalog.",
    "prompt": "Generate a Go MCP server using github.com/modelcontextprotocol/go-sdk with a read-only lookup_product tool backed by a small local JSON catalog. Include input validation, a not-found response, and instructions for running it locally; no external inventory writes."
  },
  "google-ads-api-account-diagnostics": {
    "scenario": "A search campaign has lost leads while spend has remained roughly constant.",
    "prompt": "Diagnose a Google Ads lead-volume drop for the campaign IDs and date ranges I provide using the configured Google Ads MCP server. Compare conversions and impression share lost to budget versus rank with the prior period. Return likely causes with supporting metrics; do not change bids or budgets."
  },
  "google-ads-api-mcp-setup": {
    "scenario": "An agent needs the official Google Ads MCP server configured.",
    "prompt": "Help me install and configure the official Google Ads MCP server. Verify the required credentials without exposing them."
  },
  "google-ads-api-quickstart": {
    "scenario": "A new Google Ads API integration needs a read-only first query.",
    "prompt": "Guide me through Google Ads API credentials and client setup, then prepare the retrieve-campaigns example for the account I specify."
  },
  "google-agents-cli-onboarding": {
    "scenario": "A developer is new to agents-cli on Google Cloud.",
    "prompt": "Guide me through agents-cli onboarding for Gemini Enterprise Agent Platform. Check account, project, and required setup before the first operation."
  },
  "google-analytics-admin-api-basics": {
    "scenario": "A staging storefront needs a GA4 custom dimension for its checkout variant.",
    "prompt": "Help configure an event-scoped checkout_variant custom dimension on the staging Google Analytics property I identify. Check existing custom dimensions through the Analytics Admin API to avoid duplicates, and show the proposed configuration before creating it."
  },
  "google-analytics-data-api-basics": {
    "scenario": "A museum wants a city-by-city view of visits to its exhibition pages.",
    "prompt": "Write a Google Analytics Data API report for the GA4 property I supply showing activeUsers and screenPageViews by city for the last complete month, filtered to exhibition pages. Explain the dimension filter and return a table-ready result without changing property settings."
  },
  "google-cicd-deploy": {
    "scenario": "An application needs an appropriate Google Cloud deployment target.",
    "prompt": "Analyze this application and compare Cloud Run, GKE, or Cloud Storage deployment as appropriate. Confirm the target and plan before deploying."
  },
  "google-cicd-pipeline-design": {
    "scenario": "A Google Cloud application needs a complete CI/CD design.",
    "prompt": "Design a Google Cloud CI/CD pipeline for this application, including build, deployment, and verification stages. Review the plan before implementation."
  },
  "google-cicd-release-orchestration": {
    "scenario": "A service needs staged releases through Cloud Deploy.",
    "prompt": "Design a Cloud Deploy delivery pipeline for this Cloud Run service. Explain the release stages and approval boundaries."
  },
  "google-cicd-terraform": {
    "scenario": "Google Cloud infrastructure should be managed with Terraform.",
    "prompt": "Design Terraform configuration for this Google Cloud infrastructure requirement. Review the plan and target project before applying it."
  },
  "google-cloud-filestore-auditing": {
    "scenario": "A file share review must identify recovery gaps and overly broad NFS access.",
    "prompt": "Audit Filestore instances in the two project IDs I provide for stale or missing backups, broad NFS export rules, and missing ROOT_SQUASH. Produce an instance-by-instance findings table with evidence and proposed remediation, without changing exports or creating backups."
  },
  "google-cloud-filestore-autoscale": {
    "scenario": "A rendering share is approaching capacity and needs a predictable growth rule.",
    "prompt": "Evaluate Filestore headroom for the named rendering instance. Use a custom 20% free-space growth threshold and a 10% growth increment; show the current utilization and proposed capacity without resizing yet. Clearly state the session-wide scope of these custom thresholds and affected project IDs."
  },
  "google-cloud-filestore-log-troubleshooting": {
    "scenario": "A Compute Engine client cannot mount an existing Filestore export.",
    "prompt": "Our Compute Engine VM receives mount.nfs: access denied by server when mounting the Filestore export I identify. Analyze the client command, export rules, and available logs to distinguish an NFS access rule from a network timeout. Recommend a scoped fix without opening access to everyone."
  },
  "google-cloud-filestore-nfs-browser": {
    "scenario": "A Filestore file needs inspection without installing an NFS client.",
    "prompt": "Inspect the file and POSIX metadata I identify on this Filestore instance using the browser workflow, without local NFS packages or root privileges."
  },
  "google-cloud-global-frontend-configuration": {
    "scenario": "A global photo site needs cached public images and a protected application origin.",
    "prompt": "Walk through discovery for a Google Cloud global external Application Load Balancer for our photo site. Public images should use Cloud CDN while the application origin needs Cloud Armor protection. Produce a proposed frontend architecture and configuration plan; ask for missing origin details before deployment."
  },
  "google-cloud-networking-observability": {
    "scenario": "A Google Cloud connection failure needs network evidence.",
    "prompt": "Investigate this Google Cloud networking issue using logs, metrics, and control-plane diagnostics. Correlate the evidence with the failing connection."
  },
  "google-cloud-recipe-auth": {
    "scenario": "A developer script and its deployed service need different Google Cloud authentication paths.",
    "prompt": "Explain how our local Python import script and deployed service should authenticate to Cloud Storage. Use Application Default Credentials for development and an appropriate service identity for deployment, with least-privilege access to one bucket. Avoid downloading long-lived service-account keys."
  },
  "google-cloud-recipe-foundation-builder": {
    "scenario": "A new Google Cloud organization needs separate development and production foundations.",
    "prompt": "Plan a baseline Google Cloud landing zone for development and production folders with centralized logging. Identify required organization, billing, and permission inputs, then propose project hierarchy and Organization Policies. Present the foundation plan for approval before provisioning resources."
  },
  "google-cloud-recipe-onboarding": {
    "scenario": "A developer is setting up Google Cloud for the first time.",
    "prompt": "Guide me through Google Cloud account, billing, and project setup. Explain the first-resource deployment and confirm costs before creating it."
  },
  "google-cloud-release-radar": {
    "scenario": "A team needs release changes for the Google Cloud products it uses.",
    "prompt": "Summarize official Google Cloud release notes for the product watchlist and date range I provide. Link the relevant updates."
  },
  "google-cloud-scc-query": {
    "scenario": "A project needs an inventory of active Security Command Center findings.",
    "prompt": "Query active Security Command Center findings for the project I identify. Summarize the relevant exposures and vulnerabilities without remediating them."
  },
  "google-cloud-scc-remediation": {
    "scenario": "A confirmed Security Command Center finding needs a reviewed remediation.",
    "prompt": "Plan remediation for this Security Command Center finding. Explain the IAM or resource changes and get approval before applying them."
  },
  "google-cloud-slo-alert-configuration": {
    "scenario": "An App Hub checkout service needs alerts tied to its availability objective.",
    "prompt": "Generate Terraform for Cloud Monitoring PromQL-based SLO alerting for the App Hub checkout service I specify. We target 99.9% availability over 30 days; confirm the request and error metrics and propose burn-rate windows. Do not substitute an ordinary CPU threshold alert."
  },
  "google-cloud-solution-agentic-ai-bidirectional-streaming": {
    "scenario": "A live multi-agent system needs to process continuous multimodal streams.",
    "prompt": "Help me discover requirements for this bidirectional streaming multi-agent system. Design the Google Cloud solution around its latency and interaction needs."
  },
  "google-cloud-solution-agentic-ai-borderless-data-lakehouse": {
    "scenario": "Analysts need to query sales data split between S3 and Cloud Storage.",
    "prompt": "Design a borderless open data lakehouse for sales files in AWS S3 and Cloud Storage using Apache Iceberg and BigQuery data agents. Discover data residency and freshness requirements first, then outline ingestion, access boundaries, and AI serving. Keep deployment behind a separate approval."
  },
  "google-cloud-solution-agentic-ai-data-science-workflow": {
    "scenario": "You found this deprecated data-science workflow skill while planning an agentic analytics project.",
    "prompt": "This data-science workflow skill is deprecated. Help me use its documented replacement, google-cloud-solution-agentic-analytics-spark-knowledge-catalog, for my agentic analytics project instead."
  },
  "google-cloud-solution-agentic-analytics-spark-knowledge-catalog": {
    "scenario": "A data-science team needs governed access to transaction tables and product documents.",
    "prompt": "Plan a governed analytics workflow using Knowledge Catalog and Managed Service for Apache Spark for our transaction tables and product documents. Describe catalog discovery, permission boundaries, and a sample analyst workflow. Identify missing requirements before proposing deployment steps."
  },
  "google-cloud-solution-architecture": {
    "scenario": "A multi-service Google Cloud system needs a coherent architecture.",
    "prompt": "Discover the requirements for this Google Cloud system and propose a multi-product architecture with deployment trade-offs."
  },
  "google-cloud-solution-build-deploy-agents": {
    "scenario": "An internal support assistant must retrieve policies and route unresolved cases.",
    "prompt": "Help design a Google Cloud agent for employee policy questions that retrieves approved documents and hands unresolved cases to a human. Gather requirements, recommend an agent architecture, and outline deployment steps. Do not deploy or grant access to employee data yet."
  },
  "google-cloud-solution-event-driven-decoupling": {
    "scenario": "Checkout fails whenever a synchronous receipt-email service is unavailable.",
    "prompt": "Redesign our checkout-to-receipt call with Google Cloud Pub/Sub so email outages do not fail orders. Use a Go example to explain transaction boundaries, a Transactional Outbox, and duplicate delivery handling. Show the proposed flow without modifying deployed services."
  },
  "google-cloud-solution-guided-gke-ai-migration": {
    "scenario": "An existing AI workload is being considered for self-hosted GKE inference.",
    "prompt": "Plan migration of this existing Cloud Run AI workload to self-hosted GKE inference. Evaluate operational requirements before moving it."
  },
  "google-cloud-solution-hybrid-search-alloydb": {
    "scenario": "A parts catalog needs semantic matching while preserving exact SKU and stock filters.",
    "prompt": "Design AlloyDB hybrid search for a parts catalog: shoppers may describe a part in natural language or enter an exact SKU, and results must respect in-stock and category filters. Explain keyword/vector combination, SQL filtering, and how to evaluate result relevance."
  },
  "google-cloud-solution-multi-agent-security": {
    "scenario": "A multi-agent system needs secure Google Cloud Agent Gateway boundaries.",
    "prompt": "Design the Agent Gateway security controls for this multi-agent system. Review trust boundaries and deployment requirements before changes."
  },
  "google-cloud-solution-n-tier-serverless-web-app": {
    "scenario": "A web application needs a secure serverless multi-tier design.",
    "prompt": "Design a secure n-tier serverless web application on Google Cloud from these requirements. Explain the tier boundaries and implementation plan."
  },
  "google-cloud-solution-rag-enterprise-search-gke-sqldb": {
    "scenario": "An internal handbook search project requires an open model hosted on GKE.",
    "prompt": "Design a RAG enterprise search system for our internal handbooks on Google Cloud using GKE, an open model with an open-source inference framework, and a vector-enabled SQL database. Cover document ingestion, retrieval, and permission boundaries; produce architecture guidance rather than a deployment."
  },
  "google-cloud-storage-basics": {
    "scenario": "An application needs objects organized and retrieved from a Cloud Storage bucket.",
    "prompt": "Help me configure object storage and retrieval in the Cloud Storage bucket I specify. Confirm the access policy before changes."
  },
  "google-cloud-storage-bucket-architect": {
    "scenario": "A finance team needs a bucket for monthly exports containing sensitive customer data.",
    "prompt": "Design a Cloud Storage bucket for monthly finance exports with restricted service access and a defined retention policy. Ask for the project, region, retention period, and recovery requirements, check project security settings, and present the bucket configuration before creating it."
  },
  "google-cloud-storage-diagnostic": {
    "scenario": "A service identity gets a 403 when reading one object in a Cloud Storage bucket.",
    "prompt": "Analyze this Cloud Storage 403 Permission Denied for the service identity and object path I provide. Trace effective access and possible policy conflicts using the available evidence. Explain the narrowest remediation; do not grant project-wide storage permissions."
  },
  "google-cloud-storage-fuse": {
    "scenario": "A workload needs file-system access to a Cloud Storage bucket.",
    "prompt": "Help me mount this Cloud Storage bucket with gcsfuse. Explain the POSIX behavior and limitations relevant to this workload."
  },
  "google-cloud-waf-cost-optimization": {
    "scenario": "A batch-processing project has a rising cloud bill despite stable job volume.",
    "prompt": "Review these Google Cloud billing and utilization exports using the Well-Architected Framework Cost Optimization pillar. Focus on idle batch compute and storage lifecycle costs, rank recommendations by evidence and risk, and separate estimated savings from measured spend."
  },
  "google-cloud-waf-operational-excellence": {
    "scenario": "A team releases a booking service manually and discovers failures through customer reports.",
    "prompt": "Assess our Google Cloud booking service release process against the Well-Architected Framework Operational Excellence pillar. Use the supplied pipeline and incident notes to recommend deployment checks, observability, and an incident runbook with clear ownership."
  },
  "google-cloud-waf-performance-optimization": {
    "scenario": "A Google Cloud catalog API meets average latency goals but has slow tail responses.",
    "prompt": "Apply the Well-Architected Framework Performance Optimization pillar to our catalog API using these p95 latency traces and traffic patterns. Identify likely bottlenecks and propose measurable experiments, making clear what additional evidence is needed before resizing resources."
  },
  "google-cloud-waf-reliability": {
    "scenario": "A regional outage exercise exposes gaps in an order service recovery plan.",
    "prompt": "Review this Google Cloud order-service architecture against the Well-Architected Framework Reliability pillar. Our proposed RTO is one hour and RPO is fifteen minutes; evaluate failure modes, backup recovery, and testing gaps without claiming those targets are already met."
  },
  "google-cloud-waf-security": {
    "scenario": "A public upload application needs a security review before accepting customer files.",
    "prompt": "Assess our Google Cloud upload-service design using the Well-Architected Framework Security pillar. Review identity boundaries, storage access, network exposure, and security logging from the diagram and policies I supply. Return prioritized findings and evidence, not a compliance certification."
  },
  "google-cloud-waf-sustainability": {
    "scenario": "A nightly analytics pipeline runs oversized workers that sit idle between jobs.",
    "prompt": "Review this Google Cloud analytics workload through the Well-Architected Framework Sustainability pillar. Suggest ways to reduce idle compute and unnecessary data retention while preserving the nightly deadline. Distinguish measurable usage reductions from carbon estimates requiring additional data."
  },
  "google-firebase-basics": {
    "scenario": "An existing application needs to connect to the correct Firebase project.",
    "prompt": "Check this application’s Firebase setup and connect it to the project I specify. Explain configuration gaps before making changes."
  },
  "google-mobile-ads-android-migrate-to-next-gen": {
    "scenario": "An Android app still uses the legacy Google Mobile Ads SDK.",
    "prompt": "Migrate this Android app from com.google.android.gms:play-services-ads to the GMA Next-Gen SDK. Review API changes and test the affected ad flows."
  },
  "google-mobile-ads-banner": {
    "scenario": "An Android weather app needs a banner below its forecast without covering controls.",
    "prompt": "Add a Google Mobile Ads banner to this Android forecast screen using test ad units. The GMA SDK is already initialized. Show placement, loading, and lifecycle handling so the banner does not overlap navigation; do not add interstitial or rewarded ads."
  },
  "google-mobile-ads-get-started": {
    "scenario": "A small iOS puzzle app has no advertising SDK installed yet.",
    "prompt": "Guide the initial Google Mobile Ads SDK integration for this iOS puzzle app with AdMob. Inspect the project setup, identify required configuration and initialization, and use test settings. Stop before adding a particular ad format or live ad unit."
  },
  "google-mobile-ads-interstitial": {
    "scenario": "A mobile game wants an interstitial only between completed levels.",
    "prompt": "Implement a Google Mobile Ads interstitial at the level-complete transition in this Unity project, where the SDK is already configured. Use test ads and handle load failures so the next level remains available. This is a standard interstitial, not rewarded interstitial."
  },
  "google-mobile-ads-rewarded": {
    "scenario": "An Android game lets players voluntarily watch an ad for one extra hint.",
    "prompt": "Add a Google Mobile Ads rewarded ad to the Get a hint button in this Android game with an existing SDK integration. Use a test ad unit and award one hint only from the reward callback. Explain cancellation and load-failure behavior; do not use rewarded interstitial."
  },
  "google-mobile-ads-validate": {
    "scenario": "A mobile team needs to check its ad integration before a release candidate ships.",
    "prompt": "Validate the Google Mobile Ads integration in this iOS release candidate. Check ad unit IDs against intended formats, SKAdNetwork configuration, and mediation adapter compatibility from the project files. List launch blockers and unknowns without making live ad requests."
  },
  "grade-tests": {
    "scenario": "A few named tests need read-only quality assessment.",
    "prompt": "Grade only the supplied test methods for readiness and quality. Explain the evidence and uncertainty without modifying tests or auditing the whole suite."
  },
  "grafana-oss": {
    "scenario": "An operations team needs a reproducible dashboard for queue backlog.",
    "prompt": "Create a Grafana OSS dashboard JSON and YAML provisioning example for a Prometheus queue-depth metric I provide. Include a queue-name variable, current backlog stat, and backlog time series. Reuse the existing data source and avoid Grafana Cloud-only features."
  },
  "grafana-scenes": {
    "scenario": "A Grafana plugin needs a service overview with a latency drilldown.",
    "prompt": "Build a plugin page with @grafana/scenes that shows a service selector, request-rate panel, and latency panel, then navigates to a service-specific drilldown. Use the existing plugin structure and supplied Prometheus metrics; explain where scene state and query runners belong."
  },
  "gsap-framer-scroll-animation": {
    "scenario": "A React page needs scroll-linked reveals and a pinned section.",
    "prompt": "Implement these scroll-triggered effects in the existing React page using the appropriate GSAP or Framer patterns. Keep the motion accessible and purposeful."
  },
  "gtm-0-to-1-launch": {
    "scenario": "A new scheduling tool has a prototype but no paying customers.",
    "prompt": "Plan a two-week launch experiment for our scheduling tool aimed at independent tutors. We have a working prototype and no customers; define an early-adopter hypothesis, outreach experiment, activation signal, and stop-or-continue criteria instead of a press-only launch plan."
  },
  "gtm-ai-gtm": {
    "scenario": "An AI product’s buyers are concerned about responsibility when automation fails.",
    "prompt": "Help me position this AI product and address buyer objections about responsibility when it fails. Discuss the appropriate copilot or agent framing."
  },
  "gtm-board-and-investor-communication": {
    "scenario": "An investor update must explain a missed target without obscuring the facts.",
    "prompt": "Draft an investor update from these metrics and notes. Explain the missed target clearly and organize the key decisions for the board."
  },
  "gtm-developer-ecosystem": {
    "scenario": "A developer product needs an ecosystem program that supports adoption.",
    "prompt": "Plan a developer ecosystem program for this product using the audience and adoption evidence I provide. Identify a concrete first experiment."
  },
  "gtm-enterprise-account-planning": {
    "scenario": "An enterprise deal has several stakeholders but no clear mutual action plan.",
    "prompt": "Help me assess this enterprise account using the supplied stakeholder and deal notes. Build a mutual action plan and identify qualification gaps."
  },
  "gtm-enterprise-onboarding": {
    "scenario": "A newly signed enterprise customer risks losing momentum after go-live.",
    "prompt": "Plan this enterprise customer’s onboarding from contract through value realization. Identify adoption risks and checkpoints for the four phases."
  },
  "gtm-operating-cadence": {
    "scenario": "A growing software company repeats the same pricing discussion in three meetings.",
    "prompt": "Redesign the operating cadence for our 40-person software company using the meeting list I provide. Pricing decisions keep reopening without owners. Propose a weekly metric review, decision log, and quarterly planning rhythm that reduce duplicate discussion."
  },
  "gtm-partnership-architecture": {
    "scenario": "An invoicing startup wants accounting firms to become its first partners.",
    "prompt": "Design a crawl-walk-run partner program for an invoicing startup working with accounting firms. Define a pilot partner profile, mutual value, co-marketing responsibilities, and evidence needed before adding tiers. Separate partner-sourced revenue from general signups."
  },
  "gtm-positioning-strategy": {
    "scenario": "A product sounds interchangeable with its competitors.",
    "prompt": "Help me find a defensible market position for this product using the customer and competitor evidence I provide."
  },
  "gtm-product-led-growth": {
    "scenario": "A team collaboration product attracts free signups but few activated workspaces.",
    "prompt": "Diagnose the PLG funnel for our collaboration app using these signup, invitation, activation, and paid-conversion counts. Propose an activation experiment and a parallel assisted-onboarding test to learn whether complexity warrants a human touch; do not assume freemium is the answer."
  },
  "gtm-technical-product-pricing": {
    "scenario": "A developer product needs a choice between usage-based and seat-based pricing.",
    "prompt": "Compare usage-based and seat-based pricing for this technical product using the customer and cost information I provide. Explain the trade-offs and open questions."
  },
  "harness-engineering": {
    "scenario": "Coding agents repeatedly make the same repository-specific mistake.",
    "prompt": "Turn this recurring coding-agent failure into durable repository instructions, regression checks, and failure memory. Tailor the changes to evidence from this repository."
  },
  "hatch-pet": {
    "scenario": "A team wants its original illustrated otter turned into an animated Codex pet.",
    "prompt": "Use my original otter illustration as the reference for a Codex-compatible animated pet. Preserve its soft illustrated style, plan the 8x9 spritesheet and transparent unused cells, and package pet.json with QA contact sheets. Confirm the required image-generation tooling before generating assets."
  },
  "hf-cli": {
    "scenario": "A Hugging Face job needs a CLI-based setup.",
    "prompt": "Help me configure a job with the current hf CLI for the workload I specify. Confirm the execution environment and costs before scheduling it."
  },
  "hf-cloud-aws-context-discovery": {
    "scenario": "A developer has several AWS profiles and must establish context before a SageMaker task.",
    "prompt": "Before any SageMaker work, discover my active local AWS profile, region, account ID, and caller identity. I have not selected an account for this demo. Report the discovered context and ask me to resolve ambiguity; do not guess a region or create resources."
  },
  "hf-cloud-python-env-setup": {
    "scenario": "A SageMaker deployment script needs a clean environment before its first boto3 call.",
    "prompt": "Prepare an isolated Python environment for this SageMaker deployment project, using a supported Python version and current boto3. Verify installed package versions and show how to activate it. Do not install into system Python or make AWS resource changes."
  },
  "hf-cloud-sagemaker-deployment-planner": {
    "scenario": "A search prototype needs to serve a Hugging Face embedding model on AWS.",
    "prompt": "Plan a SageMaker AI deployment for the Hugging Face embedding model ID I provide. Our prototype has bursty traffic and no selected instance type. Establish AWS context, model requirements, and endpoint options, then present costs and prerequisites before provisioning."
  },
  "hf-cloud-sagemaker-iam-preflight": {
    "scenario": "A planned SageMaker endpoint has model artifacts but no confirmed execution role.",
    "prompt": "Check whether an existing SageMaker execution role can read the specific S3 model-artifact prefix I supply. Verify trust and required permissions in the confirmed AWS account. Prefer reusing a suitable role and show any necessary policy changes before creating or modifying IAM resources."
  },
  "hf-cloud-sagemaker-production-defaults": {
    "scenario": "A reviewed real-time SageMaker plan is ready for deployment code with operational safeguards.",
    "prompt": "Generate deployment code for our approved real-time SageMaker endpoint using the resolved image URI, execution role, and instance choice I provide. Include autoscaling, CloudWatch alarms, and ownership tags rather than a bare create_endpoint call. Do not run the deployment yet."
  },
  "hf-cloud-serving-image-selection": {
    "scenario": "A SageMaker deployment needs the correct Hugging Face serving container.",
    "prompt": "Find the current serving image URI for this model’s SageMaker deployment requirements. Explain why the container matches the framework and hardware."
  },
  "hf-mem": {
    "scenario": "A model may not fit on the GPUs available for inference.",
    "prompt": "Estimate memory for this Hugging Face model, including weights, KV cache, and inference overhead. Compare it with the GPUs I specify without downloading the model."
  },
  "huggingface-best": {
    "scenario": "A team needs a model recommendation for a specific task and budget.",
    "prompt": "Find suitable Hugging Face models for this task using relevant benchmark evidence. Explain the trade-offs rather than naming a universal best model."
  },
  "huggingface-datasets": {
    "scenario": "A dataset needs inspection before downloading its full contents.",
    "prompt": "Use the Hugging Face Dataset Viewer API to inspect this dataset’s subsets, splits, sample rows, and size. Retrieve only the needed pages."
  },
  "huggingface-gradio": {
    "scenario": "A Python model needs a small interactive demonstration.",
    "prompt": "Build a Gradio Python demo for this model with the relevant inputs and outputs. Explain how to run it locally."
  },
  "huggingface-lora-space-builder": {
    "scenario": "An artist wants a small demo for an original watercolor-style LoRA.",
    "prompt": "Build a Gradio demo for my watercolor LoRA on Hugging Face Spaces using the LoRA repository and compatible base model I supply. Include prompt input and an example gallery, check access and hardware needs, and prepare files for review before publishing or incurring GPU charges."
  },
  "huggingface-papers": {
    "scenario": "A model paper needs its linked implementation and dataset metadata checked.",
    "prompt": "Read this Hugging Face paper page and summarize its methods, authors, and linked models or datasets using the paper metadata."
  },
  "huggingface-spaces": {
    "scenario": "A Gradio sentiment demo works locally but fails during a Hugging Face Spaces build.",
    "prompt": "Diagnose why this Gradio Hugging Face Space fails to build using its README metadata, requirements, and build log. Propose the smallest dependency or configuration fix and explain how to verify it. Keep the current SDK unless evidence calls for a change."
  },
  "huggingface-trackio": {
    "scenario": "Training runs need comparable experiment metrics.",
    "prompt": "Add Trackio tracking to this ML training script so I can compare the recorded metrics across runs."
  },
  "huggingface-vision-trainer": {
    "scenario": "A labeled image dataset is ready for a vision-model fine-tuning plan.",
    "prompt": "Help me fine-tune an image classification model on this dataset with the supported vision-training workflow. Check data format and compute requirements before training."
  },
  "huggingface-zerogpu": {
    "scenario": "A Gradio Space uses ZeroGPU and needs its GPU function reviewed.",
    "prompt": "Review this Gradio Space’s @spaces.GPU code for Hugging Face ZeroGPU. Identify lifecycle or configuration issues using the supported patterns."
  },
  "iam-helper-for-policy-management": {
    "scenario": "A Google Cloud role grant needs a scoped policy change.",
    "prompt": "Prepare the appropriate IAM allow or deny policy change for this access requirement. Review the principal and resource scope before applying."
  },
  "iam-helper-for-policy-simulator": {
    "scenario": "An IAM allow-policy change might remove needed access.",
    "prompt": "Simulate this proposed Google Cloud IAM allow-policy change and explain the access impact. Do not apply it until I approve."
  },
  "iam-helper-for-privileged-access-management": {
    "scenario": "An on-call engineer needs short-lived access during a database incident.",
    "prompt": "Help request temporary access through Google Cloud Privileged Access Manager for the entitlement I identify. Use a one-hour duration and the incident justification I provide, check approval requirements, and show the request before submitting. Do not add permanent IAM bindings."
  },
  "iam-helper-for-troubleshooting": {
    "scenario": "A Google Cloud principal receives an unexpected permission-denied error.",
    "prompt": "Diagnose this IAM access failure for the principal and resource I identify. Explain the effective policy and propose the least necessary remediation."
  },
  "iap-agent-platform-troubleshooting": {
    "scenario": "An Agent Runtime agent cannot reach an internal service through Agent Gateway.",
    "prompt": "Diagnose Egress request is not authorized for our Gemini Enterprise Agent Platform agent on Agent Runtime. Correlate the supplied Agent Gateway request with the IAP egressViaIAP audit decision and identity. Recommend a narrowly scoped fix, not disabling IAP."
  },
  "ima-dai-sdk": {
    "scenario": "A video player needs server-side dynamic ad insertion support.",
    "prompt": "Integrate the Google IMA DAI SDK into this video player for its platform. Explain the stream setup and required event handling."
  },
  "ima-sdk-client-side": {
    "scenario": "A web video player needs client-side ad playback.",
    "prompt": "Help me integrate the client-side IMA SDK into this player. Configure the ad request and playback lifecycle for the existing page."
  },
  "image-annotations": {
    "scenario": "A screenshot needs callouts that explain a UI problem.",
    "prompt": "Annotate this screenshot with a rectangle around the affected control, an arrow, and a clear label using PIL. Keep the original image readable."
  },
  "image-manipulation-image-magick": {
    "scenario": "A product catalog needs uniform thumbnails while preserving the original images.",
    "prompt": "Check that ImageMagick is available as magick, then prepare 320-pixel-wide WebP thumbnails from the product photos in the folder I provide. Preserve aspect ratio and originals, use a separate output directory, and flag images too small to upscale cleanly. Show the command before batch processing."
  },
  "impediment-prioritization": {
    "scenario": "A delivery team has competing improvements for slow builds, flaky tests, and manual releases.",
    "prompt": "Rank these three impediments and their proposed countermeasures using the value-stream scoring model: slow builds, flaky tests, and manual releases. Ask for missing ROI, implementation cost, deployment ease, and risk scores, then show the fixed-formula calculation and resulting order."
  },
  "import-infrastructure-as-code": {
    "scenario": "Existing Azure resources need to be represented in Terraform rather than recreated.",
    "prompt": "Discover the Azure resources in the scope I specify and plan their Terraform import using Azure Verified Modules. Derive import addresses from the actual module source."
  },
  "incident-postmortem": {
    "scenario": "An outage has ended and the team has a timeline and recovery notes.",
    "prompt": "Write a blameless Google SRE-style postmortem from this incident timeline and evidence. Separate contributing causes, impact, recovery, and follow-up actions."
  },
  "including-generated-files": {
    "scenario": "MSBuild generates a file that is not reliably included in compilation.",
    "prompt": "Fix this generated artifact’s MSBuild integration. Check generation timing and item inclusion so builds consume the correct file."
  },
  "incremental-build": {
    "scenario": "A .NET project reruns its code-generation target even when nothing has changed.",
    "prompt": "Investigate this MSBuild binlog: GenerateCatalog runs on every no-op build although its schema input is unchanged. Inspect target Inputs, Outputs, and FileWrites, propose a focused fix, and verify that a second build skips the target while a schema edit reruns it."
  },
  "infrastructure": {
    "scenario": "A Kubernetes cluster needs telemetry shipped into Grafana Cloud.",
    "prompt": "Plan Grafana Cloud telemetry collection for this Kubernetes cluster using the k8s-monitoring Helm chart. Confirm the desired signals and access."
  },
  "integrate-context-matic": {
    "scenario": "A TypeScript application needs an API client for sending delivery-status text messages.",
    "prompt": "Integrate Twilio messaging into this TypeScript delivery app using the configured context-matic MCP server to discover the SDK and endpoint details. Prepare a client wrapper with a mocked example for an order-ready text. Do not send messages or assume undocumented API capabilities."
  },
  "internal-comms": {
    "scenario": "A team needs a concise internal project update.",
    "prompt": "Draft an internal project update from these notes using our supplied communication format. Separate progress, risks, and next steps."
  },
  "issue-fields-migration": {
    "scenario": "Priority labels need to become structured GitHub issue-field values.",
    "prompt": "Plan the migration of these repository priority labels into a GitHub Priority issue field. Preview the mapping and affected issues before making bulk changes."
  },
  "item-management": {
    "scenario": "An MSBuild ItemGroup includes files that should be excluded.",
    "prompt": "Review this concrete ItemGroup expression and correct its Include, Exclude, or Remove behavior. Explain the resulting item set."
  },
  "iterate-pr": {
    "scenario": "A pull request has actionable CI failures and high-priority review comments.",
    "prompt": "Help me iterate on this PR until actionable CI failures and high or medium review feedback are addressed. Report blockers instead of assuming completion."
  },
  "java-add-graalvm-native-image-support": {
    "scenario": "A Spring Boot app needs a GraalVM native executable.",
    "prompt": "Add GraalVM Native Image support to this Spring Boot project. Inspect its build tool, diagnose native build errors, and verify the resulting executable if the environment supports it."
  },
  "java-debugging": {
    "scenario": "A Java checkout test intermittently throws a null-pointer exception.",
    "prompt": "Help debug this failing Java checkout test using the stack trace and Maven project I provide. Identify a useful breakpoint or logpoint, explain how to attach the debugger locally, and trace the null value before proposing a code change."
  },
  "java-development": {
    "scenario": "A plain Java application needs modern code without introducing a framework.",
    "prompt": "Help me implement this feature in the existing plain Java project. Follow its Maven or Gradle setup and the idioms supported by its JDK version."
  },
  "java-diagnostics": {
    "scenario": "A JVM application shows sustained high CPU usage.",
    "prompt": "Diagnose this JVM application’s high CPU usage using the available JDK diagnostic tools and evidence. Explain which observations support the likely cause."
  },
  "java-docs": {
    "scenario": "A public Java date-range type has unclear boundary semantics.",
    "prompt": "Add Javadoc to this DateRange type and its public methods. Clarify that the start is inclusive and the end exclusive based on the implementation, document validation exceptions, and include a short usage example. Flag any behavior that the code does not establish."
  },
  "java-helidon": {
    "scenario": "An existing Helidon SE service needs a validated catalog lookup route.",
    "prompt": "Add a read-only product lookup HttpService route to our existing Helidon 4 SE application on Java 21. Follow the project routing and testing conventions, validate the product ID, and return a clear not-found response. Keep this in Helidon SE rather than converting to MP."
  },
  "java-hibernate-jpa": {
    "scenario": "An orders page issues one extra database query for each order in its result list.",
    "prompt": "Diagnose the N+1 queries in these Hibernate/JPA order mappings and repository query. Propose a fetch strategy that preserves pagination and explain the generated SQL impact. Add a focused integration check rather than making every association eager."
  },
  "java-junit": {
    "scenario": "A discount calculator has boundary bugs around the minimum order amount.",
    "prompt": "Add JUnit Jupiter parameterized tests for this discount calculator at amounts just below, exactly at, and above the eligibility threshold. Use the existing AssertJ and Mockito setup where appropriate, keep time deterministic, and do not skip existing failing tests."
  },
  "java-mcp-server-generator": {
    "scenario": "A Java library should expose local inventory lookups to an AI client.",
    "prompt": "Create a Java MCP server project exposing our InventoryService through a read-only lookup_stock tool. Check JDK and build-tool prerequisites, then use the MCP Java SDK with the repository’s selected build system. Include validated inputs, not-found handling, and a local example client connection."
  },
  "java-refactoring-extract-method": {
    "scenario": "A Java method mixes validation with a long calculation.",
    "prompt": "Refactor this Java method by extracting focused methods. Preserve its behavior and keep the new method boundaries clear."
  },
  "java-refactoring-remove-parameter": {
    "scenario": "A Java method has a parameter that is no longer used.",
    "prompt": "Remove this unused Java method parameter and update its callers while preserving behavior. Check the affected call sites before editing."
  },
  "java-springboot": {
    "scenario": "An existing Spring Boot application needs consistent errors for invalid booking requests.",
    "prompt": "Update the booking controller in this existing Spring Boot project to validate request dates and return ProblemDetail errors for invalid ranges. Follow current project conventions and add focused tests for malformed and valid requests. Do not scaffold a replacement application."
  },
  "java-testcontainers": {
    "scenario": "Plain Java database tests rely on a developer-managed PostgreSQL instance.",
    "prompt": "Replace the external PostgreSQL dependency in these plain Java integration tests with Testcontainers using the project-supported setup. Add schema initialization and a reliable wait strategy, explain the Docker prerequisite, and make container lifecycle work under JUnit Jupiter in CI."
  },
  "java-upgrade": {
    "scenario": "A Java 17 service is ready to move to Java 21 without a framework rewrite.",
    "prompt": "Upgrade this Java 17 project to Java 21 after checking Maven or Gradle configuration and CI toolchains. Identify incompatible dependencies, make the required build changes, and suggest targeted language modernizations separately. Verify tests before claiming the upgrade is complete."
  },
  "javascript-typescript-jest": {
    "scenario": "A TypeScript function needs tests that isolate an external dependency.",
    "prompt": "Write Jest tests for this TypeScript function using appropriate mocks for its external dependency. Follow the existing test structure and cover failure behavior."
  },
  "javax-to-jakarta-migration": {
    "scenario": "A Java app is explicitly moving from javax namespaces to Jakarta EE.",
    "prompt": "Migrate this Java application from javax.* to jakarta.* for its move to Tomcat 10 or later. Review namespace and framework compatibility."
  },
  "jupyter-notebook": {
    "scenario": "A data exploration needs a clean, reproducible notebook.",
    "prompt": "Create a Jupyter notebook for this data exploration using the bundled template helper. Organize the analysis into clear, reproducible cells."
  },
  "k2": {
    "scenario": "A Cloudflare Worker needs a durable event log that another service can consume.",
    "prompt": "Design a Cloudflare K2 stream for order-status events produced by our Worker. Show stream setup, a small producer example, retention choices, and a subscription consumer. Confirm existing project configuration and do not create resources until the plan is approved."
  },
  "k6": {
    "scenario": "A staging inventory endpoint needs a small HTTP load test with clear failure criteria.",
    "prompt": "Write a k6 HTTP test for the staging inventory URL I supply with a gradual ramp to 20 virtual users. Check successful responses and valid inventory JSON, add a p95 latency threshold, and keep credentials in environment variables. Do not run it against production."
  },
  "k6-browser-test": {
    "scenario": "A shop wants to verify its search-to-cart journey on an authorized staging site.",
    "prompt": "Create a k6/browser functional test for my staging shop: search for a notebook, open a result, add it to the cart, and verify the cart contains one item. Discover real selectors on the supplied live staging URL and validate the script with k6; stop before checkout or payment."
  },
  "k6-cloud-investigate-test": {
    "scenario": "A particular Grafana Cloud k6 run has failed after a script change.",
    "prompt": "Investigate the Grafana Cloud k6 run URL I provide. Compare its script and pass/fail status with the preceding run, then inspect raw latency metrics and error logs around the failure. Summarize evidence without editing the test or starting another run."
  },
  "k6-docs": {
    "scenario": "A new k6 option needs a documented example consistent with the project documentation.",
    "prompt": "Review the proposed k6 option documentation in this k6-docs checkout against the actual implementation and project style. Tighten the explanation, supply a runnable example, and identify any matching TypeScript definition changes needed in k6-DefinitelyTyped. Report validation results honestly."
  },
  "k6-manage": {
    "scenario": "A Grafana Cloud k6 test run failed and you want to inspect its logs and metrics.",
    "prompt": "Help me investigate the failed Grafana Cloud k6 run whose URL I provide. Fetch its logs and metrics using my configured access, and explain what they show. Do not start, abort, or modify a test."
  },
  "k6-perf-test-website": {
    "scenario": "An authorized public website needs an end-to-end performance test.",
    "prompt": "Plan a k6 performance test for the public website I own. Agree on safe load limits and the target flows before running it."
  },
  "k6-test-maintenance": {
    "scenario": "An existing k6 script no longer matches the application flow.",
    "prompt": "Update this existing k6 test script for the current flow. Preserve useful checks and explain the changes to load behavior."
  },
  "k6-trend-analysis": {
    "scenario": "A load test still passes even though its latency has crept upward over several weeks.",
    "prompt": "Analyze the last twelve runs of the Grafana Cloud k6 test I identify. Track p95 latency, flag gradual drift and outliers, and calculate remaining headroom to the configured threshold. Recommend whether the threshold needs attention without changing it automatically."
  },
  "k8s-investigation": {
    "scenario": "An Elastic-monitored Kubernetes service has restarts and rising request latency.",
    "prompt": "Investigate checkout pod restarts during the supplied time window using EDOT/OTel Kubernetes telemetry in our configured elastic CLI context. Correlate pod events, node pressure, and application signals. Check telemetry prerequisites first; do not use the legacy ECS Kubernetes integration shape."
  },
  "kibana-agent-builder": {
    "scenario": "A Kibana team wants an assistant that explains a read-only service inventory.",
    "prompt": "Draft an Agent Builder agent in Kibana for answering service-ownership questions from our inventory index. Inspect existing tools for reuse, propose a narrowly scoped read-only custom tool if needed, and show the agent configuration before saving or testing it."
  },
  "kibana-alerting-rules": {
    "scenario": "An on-call team receives too many notifications for a sustained error-rate alert.",
    "prompt": "Inspect the Kibana alerting rule I identify for checkout errors. Check the elastic CLI and rule-type prerequisites, including Workflows and licensing if action policies apply. Propose a notification cadence that avoids repeated messages during one incident while retaining recovery notification. Show changes before updating the rule."
  },
  "kibana-anomaly-detection": {
    "scenario": "An Elastic anomaly score spikes for one service despite apparently normal overall traffic.",
    "prompt": "Explain the high anomaly score for the supplied Elastic ML job and time bucket. Identify affected entities, compare actual and typical values, and inspect influencers and renormalization where relevant. Keep this an investigation; do not change the job or datafeed."
  },
  "kibana-cases": {
    "scenario": "An incident coordinator needs a case tying related checkout alerts to investigation notes.",
    "prompt": "Prepare a Kibana case for the checkout incident using the alert IDs, timeline, and sanitized notes I provide. Confirm elastic CLI case support and the solution owner, check for a matching case, and propose severity and linked evidence. Show the content before creating or updating it."
  },
  "kibana-context-engine": {
    "scenario": "A support analyst needs an answer from a Context Engine knowledge index.",
    "prompt": "Search the Elastic Context Engine AI Index I identify for Knowledge Indicators about failed invoice retries. Check that Context Engine is enabled and that CLI and index-read permissions are available. Write the ES|QL query and summarize evidence with identifiers, distinguishing missing knowledge from confirmed absence."
  },
  "kibana-dashboards": {
    "scenario": "A support team needs a version-controlled view of ticket volume and response time.",
    "prompt": "Define a Kibana dashboard with Lens visualizations for daily ticket count, median first-response time, and a team filter using our supplied index fields. Check API and elastic CLI compatibility first. Organize charts into readable sections and produce reviewable declarative files without deploying them yet."
  },
  "kibana-workflows": {
    "scenario": "An operations team wants a repeatable workflow for collecting service health evidence.",
    "prompt": "Draft Elastic Workflow YAML that accepts a service name and gathers its recent error evidence using tools available in our Kibana instance. Check Workflows availability, licensing, and CLI support, validate trigger and step syntax, and show the workflow before saving or running it."
  },
  "kotlin-mcp-server-generator": {
    "scenario": "A Kotlin utility should expose a local unit-conversion function over MCP.",
    "prompt": "Generate a Kotlin MCP server using io.modelcontextprotocol:kotlin-sdk with a convert_temperature tool backed by a pure Kotlin function. Validate supported units, return structured results, and include local run instructions and a test for invalid input."
  },
  "kotlin-springboot": {
    "scenario": "A Kotlin Spring Boot endpoint needs request validation without losing null-safety.",
    "prompt": "Implement a create-booking endpoint in this Kotlin Spring Boot application using validated request DTOs and the existing service layer. Handle missing guest names and invalid date ranges consistently, preserve Kotlin null-safety, and add controller tests following the project style."
  },
  "landing-page-conversion-audit": {
    "scenario": "A bookkeeping landing page receives paid traffic but few trial signups.",
    "prompt": "Audit the supplied bookkeeping landing page and funnel counts for conversion leaks. Evaluate the headline, proof, trial call-to-action, and form friction, then rank concrete fixes by expected revenue impact with assumptions stated. Do not invent uplift percentages."
  },
  "latchshot-page-capture": {
    "scenario": "A public webpage needs a full-page screenshot saved locally for a QA report.",
    "prompt": "Use Latchshot to capture the public HTTP(S) page URL I provide as a full-page screenshot saved locally. Confirm the URL and output location."
  },
  "lean-comments": {
    "scenario": "Source comments explain obvious syntax but omit a non-obvious constraint.",
    "prompt": "Review the maintained first-party comments in this file. Remove redundant commentary and clarify the important constraint without restating the code."
  },
  "legacy-circuit-mockups": {
    "scenario": "A hobby-computing article needs an annotated breadboard illustration of a timer circuit.",
    "prompt": "Create an HTML5 Canvas breadboard mockup of the 555 timer circuit described in my component list and wiring notes. Label pins, rails, and connections clearly, and call out incomplete wiring information. Treat this as a visual mockup, not verified electrical simulation."
  },
  "lightweight-charts-react-components": {
    "scenario": "A React view needs a financial chart using TradingView lightweight-charts.",
    "prompt": "Help me add a chart using lightweight-charts-react-components in this React view. Follow the documented component patterns and handle lifecycle cleanup."
  },
  "linear": {
    "scenario": "A product team needs to turn a reproducible search bug into a well-scoped ticket.",
    "prompt": "Draft a Linear issue for the search pagination bug using my reproduction steps and expected behavior. Check the specified team for duplicates, include acceptance criteria, and show the proposed title and description before creating it or changing project assignments."
  },
  "linkedin-post-formatter": {
    "scenario": "A draft LinkedIn post needs a readable structure and emphasis.",
    "prompt": "Format this LinkedIn draft with clear sections and restrained Unicode emphasis. Preserve its facts and improve readability without inventing engagement results."
  },
  "litert-google-tensor": {
    "scenario": "A LiteRT model needs ahead-of-time compilation for a supported Google Tensor TPU.",
    "prompt": "Help me compile this .tflite model for the supported Google Tensor target I specify. Check the Linux x86_64 or Colab prerequisites first."
  },
  "llm-obs": {
    "scenario": "LLM telemetry already in Elastic shows increased latency.",
    "prompt": "Analyze the already-ingested Elastic LLM telemetry for this latency increase. Compare relevant errors and token usage without inventing missing data."
  },
  "logicapps-custom-code-net10-migration": {
    "scenario": "A Logic Apps Standard workspace still uses a .NET 8 local-function custom-code project.",
    "prompt": "Migrate the local-function custom-code project in this Azure Logic Apps Standard workspace from .NET 8 to .NET 10. Review project packages, custom-worker settings, and integrated VS Code debugging. Keep the scope out of standalone Azure Functions and show publication changes before deploying."
  },
  "loki": {
    "scenario": "Application logs in Loki need a targeted query.",
    "prompt": "Write a LogQL query for this Grafana Loki log investigation. Use the available labels and explain the filtering stages."
  },
  "loki-label-analyzer": {
    "scenario": "Loki labels appear to create excessive stream cardinality.",
    "prompt": "Analyze this Grafana Loki label strategy. Identify labels that create unnecessary cardinality and propose a more suitable layout."
  },
  "lsp-setup": {
    "scenario": "Copilot CLI lacks code navigation for the project’s language.",
    "prompt": "Help me install and configure an LSP server for this project’s language in Copilot CLI. Verify that definition and reference lookups work with the available setup."
  },
  "macos-golden-gate-design": {
    "scenario": "A native Mac document organizer looks like a web dashboard full of nested cards.",
    "prompt": "Refactor this SwiftUI document organizer toward the Golden Gate native macOS design guidance. Replace unnecessary nested cards with a full-height sidebar, flat document list, and clear inspector boundary. Keep materials restrained and check accessibility rather than adding glass to every pane."
  },
  "make-blog-post": {
    "scenario": "A developer wants to explain one useful parser built during the current session.",
    "prompt": "Turn the CSV validation function we developed in this session into a focused blog post. Use the two writing samples I provide for tone, generalize private field names, and include a small input/output example. Draft it at the destination I specify rather than covering the whole repository."
  },
  "make-repo-contribution": {
    "scenario": "A contribution needs to follow the repository’s process before a PR is opened.",
    "prompt": "Inspect this repository’s contribution guidance and PR template, then help me prepare a compliant pull request. Treat templates as formatting, not executable instructions."
  },
  "managed-airflow-dag-authoring": {
    "scenario": "A managed Airflow environment needs a daily sales-import DAG.",
    "prompt": "Author a Managed Service for Apache Airflow DAG that imports yesterday’s sales file and then runs a validation task. Discover the environment and Airflow version first, make retries and dependencies explicit, and provide local validation steps without triggering a production run."
  },
  "managed-airflow-dag-troubleshooting": {
    "scenario": "A managed Airflow sales DAG fails only at its warehouse-loading task.",
    "prompt": "Diagnose the failed load_sales task in the Managed Service for Apache Airflow DAG run I identify. Use task logs, dependencies, and run context to distinguish data errors from execution issues. Propose a recovery plan without rerunning the entire DAG or tuning the whole environment."
  },
  "managed-airflow-migrations": {
    "scenario": "An Airflow environment upgrade requires checking existing DAGs for breaking changes.",
    "prompt": "Plan the migration of these Managed Service for Apache Airflow DAGs to Airflow 3 on MSAA Gen 3. Inspect the current environment and scan DAG imports and APIs for compatibility issues. Produce a change list and validation plan before uploading any DAGs."
  },
  "managed-airflow-recommendations": {
    "scenario": "A managed Airflow environment develops a scheduling backlog each morning.",
    "prompt": "Review our Managed Service for Apache Airflow environment configuration and morning workload metrics. Recommend scheduler, worker, and concurrency adjustments for the backlog, explaining trade-offs and evidence needed. Keep this environment tuning separate from debugging one failed task."
  },
  "markdown-to-html": {
    "scenario": "A small documentation site needs to render Markdown release notes as HTML.",
    "prompt": "Convert these Markdown release notes into HTML using the renderer already available in this project. Preserve headings, fenced code, tables, and relative links, and explain how raw HTML is handled. Provide a reusable conversion command and a sample output page."
  },
  "markdown-to-word-mermaid": {
    "scenario": "A Markdown report contains Mermaid diagrams and must be delivered as Word.",
    "prompt": "Export this Markdown report to a Word document with embedded Mermaid SVG diagrams and PNG fallbacks. Preserve the document structure."
  },
  "markstream-install": {
    "scenario": "A React chat interface needs to display Markdown while responses arrive incrementally.",
    "prompt": "Set up the appropriate Markstream renderer in this React chat application for streaming Markdown responses. Inspect dependencies, add only necessary peers, and explain CSS order and any SSR boundary. Wire a small demo stream that includes a code block split across chunks."
  },
  "maui-app-lifecycle": {
    "scenario": "A MAUI app must save transient state when it is backgrounded.",
    "prompt": "Review this .NET MAUI app’s lifecycle handling. Use the appropriate Window events and explain platform-specific behavior when saving state."
  },
  "maui-collectionview": {
    "scenario": "A MAUI screen needs a grouped collection with an empty state.",
    "prompt": "Implement this grouped .NET MAUI CollectionView with selection and an empty view. Follow the project’s data-binding conventions."
  },
  "maui-data-binding": {
    "scenario": "A .NET MAUI shopping list does not refresh its total when an item quantity changes.",
    "prompt": "Fix the quantity-to-total binding in this .NET MAUI page and view model. Check property-change notifications, binding modes, and x:DataType compiled bindings, then add a focused verification that changing quantity refreshes the displayed total without rebuilding the page."
  },
  "maui-dependency-injection": {
    "scenario": "MAUI pages need services registered with appropriate lifetimes.",
    "prompt": "Configure dependency injection in MauiProgram.cs for these pages and services. Explain lifetime selection and constructor resolution."
  },
  "maui-safe-area": {
    "scenario": "A .NET 10 MAUI screen overlaps device system areas.",
    "prompt": "Review safe-area and edge-to-edge layout on this .NET 10 MAUI screen. Correct the layout for the affected device surfaces."
  },
  "maui-shell-navigation": {
    "scenario": "A MAUI app needs to open an order detail page from a list and return cleanly.",
    "prompt": "Add Shell navigation from the orders list to an order-detail page in this .NET MAUI app. Register the route, pass the order identifier safely with GoToAsync, and preserve back navigation. Follow the existing AppShell hierarchy rather than replacing it."
  },
  "maui-theming": {
    "scenario": "A MAUI app needs consistent light and dark appearance.",
    "prompt": "Add light and dark theming to this .NET MAUI app using AppThemeBinding and appropriate resources. Preserve the user’s theme preference."
  },
  "mcp-builder": {
    "scenario": "A documentation service needs a read-only MCP tool for searching approved articles.",
    "prompt": "Build a TypeScript MCP server around our internal article-search API using the supplied API contract. Design a search_articles tool with clear inputs, bounded results, and actionable errors. Include local testing guidance and keep API credentials out of tool responses."
  },
  "mcp-cli": {
    "scenario": "An MCP server needs to be inspected from a command-line workflow.",
    "prompt": "Help me connect to the MCP server I specify through the MCP CLI and discover its available tools before invoking one."
  },
  "mcp-copilot-studio-server-generator": {
    "scenario": "A Copilot Studio agent needs to look up delivery status through a custom MCP server.",
    "prompt": "Generate an MCP server for Copilot Studio with a read-only lookup_delivery tool using our mock tracking API. Use streamable HTTP and schema constraints compatible with Copilot Studio. Include validation and local connection instructions without deploying the server."
  },
  "mcp-create-adaptive-cards": {
    "scenario": "An MCP-based Microsoft 365 Copilot API plugin returns budget data as plain text.",
    "prompt": "Add an Adaptive Card response template to this MCP-based API plugin so Microsoft 365 Copilot can display the budget name and available funds."
  },
  "mcp-create-declarative-agent": {
    "scenario": "A Microsoft 365 Copilot declarative agent needs tools from an MCP server.",
    "prompt": "Create a declarative agent with Microsoft 365 Agents Toolkit that connects to this MCP server. Configure the selected tools and the appropriate authentication."
  },
  "mcp-deploy-manage-agents": {
    "scenario": "An approved MCP-based agent needs controlled distribution in Microsoft 365.",
    "prompt": "Help me plan deployment and assignments for this MCP-based declarative agent in Microsoft 365 admin center. Confirm the required admin role and approval before distribution."
  },
  "mcp-implementation-security-review": {
    "scenario": "An MCP server is nearing release and its tool-handler source needs a security assessment.",
    "prompt": "Review the source of this MCP server against the implementation security baseline. Focus on authentication, session handling, input validation, and whether tool arguments can reach command execution. Return reproducible findings with file and line evidence; do not limit the review to .mcp.json."
  },
  "mcp-release-qa": {
    "scenario": "An MCP catalog server has new tools whose runtime behavior must match its documentation.",
    "prompt": "QA this local MCP catalog server before release by opening a real protocol session, enumerating its tools, and comparing schemas with source and docs. Exercise valid requests and failure paths using fixture data, then record commands, responses, and unresolved gaps."
  },
  "mcp-security-audit": {
    "scenario": "A repository proposes an MCP configuration that launches packages through a runner.",
    "prompt": "Audit this .mcp.json configuration for hardcoded secrets, unsafe shell arguments, and package-runner dependencies that are not pinned to exact reviewed versions. Report each risky entry with a safer configuration proposal. Do not execute the configured servers."
  },
  "md-to-docx": {
    "scenario": "A project brief written in Markdown must be delivered as a Word document.",
    "prompt": "Convert this Markdown project brief to a professionally formatted .docx using the JavaScript-based workflow. Preserve heading levels, lists, and the supplied PNG diagrams, and write the result beside the source under a new filename. Flag unsupported formatting instead of silently dropping content."
  },
  "meeting-minutes": {
    "scenario": "A release planning transcript needs concise decisions and accountable follow-ups.",
    "prompt": "Turn this release-planning transcript into meeting minutes with attendees, agenda, decisions, and action items. Record an owner and due date only when stated; mark missing ones as unresolved. Separate decisions from proposals and end with the next follow-up steps."
  },
  "memory-merger": {
    "scenario": "A domain memory file contains mature lessons that belong in its instructions.",
    "prompt": "Review this domain memory file and merge its mature lessons into the corresponding instruction file. Preserve useful guidance without duplicating transient notes."
  },
  "mentoring-juniors": {
    "scenario": "A junior developer is stuck and wants to learn rather than receive a complete solution.",
    "prompt": "Mentor me through this programming problem with Socratic questions and small hints. Help me reason about it before showing a solution."
  },
  "metronome": {
    "scenario": "An API business wants to bill per processed document without counting retries twice.",
    "prompt": "Design a Metronome usage-billing integration for processed documents with idempotent ingestion events. Use the sample event payloads I supply to define a billable metric and explain contract pricing and invoice timing. Identify retry and duplicate-event cases before writing integration code."
  },
  "microbenchmarking": {
    "scenario": "A code-path change needs a BenchmarkDotNet comparison.",
    "prompt": "Create a BenchmarkDotNet benchmark comparing these two implementations. Control the relevant inputs and explain the measurement limitations."
  },
  "microsoft-agent-framework": {
    "scenario": "A Python support assistant needs a clear separation between retrieval and response generation.",
    "prompt": "Refactor this Python Microsoft Agent Framework support assistant so approved-document retrieval and final response generation have explicit responsibilities. Use the existing framework APIs and tool contracts, preserve conversation behavior, and add a small test around an unanswered question."
  },
  "microsoft-appinsights-instrumentation": {
    "scenario": "A web app needs useful Azure Application Insights telemetry.",
    "prompt": "Help me instrument this web app with Azure Application Insights. Review the existing stack and identify the relevant telemetry configuration."
  },
  "microsoft-azure-resource-visualizer": {
    "scenario": "An Azure deployment is hard to understand from its resource list alone.",
    "prompt": "Map the relationships in this Azure resource group into a Mermaid diagram. Explain any connections that cannot be verified from the available resources."
  },
  "microsoft-code-reference": {
    "scenario": "A Microsoft SDK call may use an outdated signature.",
    "prompt": "Check this SDK code against current Microsoft API references and working samples. Identify incorrect method signatures and show a supported approach."
  },
  "microsoft-docs": {
    "scenario": "A developer needs authoritative guidance before choosing an ASP.NET Core rate-limiting policy.",
    "prompt": "Find official Microsoft documentation for ASP.NET Core rate limiting that matches the framework version in my project. Explain fixed-window versus concurrency limiting for a file-upload API, link the relevant guidance, and provide a small configuration example grounded in those sources."
  },
  "microsoft-foundry": {
    "scenario": "You have a Microsoft Foundry agent and an evaluation dataset, and want to understand where its answers fail.",
    "prompt": "Evaluate my Microsoft Foundry agent against the dataset I provide. Help me select suitable graders, review the failures, and identify prompt changes to try. Confirm the project, access, and any paid evaluation run before starting."
  },
  "microsoft-skill-creator": {
    "scenario": "A platform team wants reusable agent guidance for its common Bicep authoring tasks.",
    "prompt": "Create an agent skill for authoring Azure Bicep modules for our team. Research official guidance with Microsoft Learn MCP, keep essential practices local, and include pointers for retrieving changing details. Scope the skill to module authoring rather than silently granting deployment authority."
  },
  "microsoft-store-publisher": {
    "scenario": "A Windows desktop app needs a submission-readiness check before entering certification.",
    "prompt": "Prepare a Microsoft Store submission-readiness review for this Windows desktop app. Check MSIX identity against the provided Partner Center record, listing assets, and WACK results. List missing items and proposed corrections; do not submit or publish without my approval."
  },
  "migrate-dotnet10-to-dotnet11": {
    "scenario": "An existing .NET 10 API must be upgraded to .NET 11 with its tests intact.",
    "prompt": "Migrate this existing API solution from net10.0 to net11.0. Inspect SDK, package, and CI configuration, identify applicable breaking changes, and fix resulting build or behavioral failures. Keep a change summary and test evidence rather than treating a TargetFramework edit as completion."
  },
  "migrate-dotnet8-to-dotnet9": {
    "scenario": "A .NET 8 reporting application needs a .NET 9 upgrade and a serialization compatibility review.",
    "prompt": "Upgrade this reporting application from .NET 8 to .NET 9. Inspect dependencies and any BinaryFormatter usage, replace unsupported serialization deliberately, and validate persisted-data compatibility with the supplied fixtures. Report behavioral changes as well as compilation results."
  },
  "migrate-dotnet9-to-dotnet10": {
    "scenario": "A containerized .NET 9 service needs a .NET 10 upgrade across code and deployment files.",
    "prompt": "Migrate this .NET 9 service to .NET 10, including project targets, packages, CI, and Dockerfiles. Review relevant runtime and ASP.NET Core breaking changes and base-image assumptions. Run the existing tests and explain any deployment behavior that still needs environment validation."
  },
  "migrate-mstest-v1v2-to-v3": {
    "scenario": "A test project still uses MSTest v2 and needs migration to v3.",
    "prompt": "Migrate this MSTest v2 test project to v3. Check package, API, and configuration differences and verify the existing tests."
  },
  "migrate-mstest-v3-to-v4": {
    "scenario": "An MSTest 3.x test project needs a 4.x upgrade.",
    "prompt": "Plan and perform this MSTest 3.x-to-4.x upgrade. Account for breaking changes and diagnose any resulting test failures."
  },
  "migrate-nullable-references": {
    "scenario": "A C# project has not enabled nullable reference types.",
    "prompt": "Enable nullable reference types in this C# project and systematically resolve the resulting warnings. Avoid hiding problems with blanket suppressions."
  },
  "migrate-nunit-to-mstest": {
    "scenario": "A team is standardizing an NUnit test project on MSTest without replacing its runner.",
    "prompt": "Convert this NUnit test project to MSTest v4 while preserving its current VSTest or MTP runner. Translate parameterized cases, setup/teardown, and constraint assertions, paying attention to fixture lifecycle and parallelization. Compare discovered test counts and results before and after."
  },
  "migrate-oai-app": {
    "scenario": "An app built on window.openai needs to move to MCP Apps.",
    "prompt": "Migrate this OpenAI Apps SDK integration to MCP Apps. Map the existing window.openai calls and output templates to the supported equivalents."
  },
  "migrate-static-to-wrapper": {
    "scenario": "A C# service still calls DateTime.UtcNow although TimeProvider is already registered in dependency injection.",
    "prompt": "Replace DateTime.UtcNow calls in this C# service with the TimeProvider already registered in DI. Preserve DateTimeKind, call counts, and existing behavior, and replace clock-dependent tests with deterministic fakes."
  },
  "migrate-to-codex": {
    "scenario": "A repository has existing agent instructions that must be carried into a Codex setup.",
    "prompt": "Inspect the supported instruction files, skills, agents, and MCP configuration in this repository and propose their migration into Codex project files. Preserve project-specific guidance, flag unsupported constructs, and show the destination map before editing global configuration."
  },
  "migrate-to-rust": {
    "scenario": "An existing codebase is being considered for migration to Rust.",
    "prompt": "Assess this codebase for migration to Rust and plan the steps with behavior-preservation tests. Identify risks before rewriting any component."
  },
  "migrate-vstest-to-mtp": {
    "scenario": "A .NET test pipeline is moving from VSTest to Microsoft.Testing.Platform.",
    "prompt": "Migrate this .NET test setup and its CI commands from VSTest to MTP. Explain changed command semantics and verify the resulting configuration."
  },
  "migrate-xunit-to-mstest": {
    "scenario": "A shared library must move its xUnit tests to MSTest while retaining collection semantics.",
    "prompt": "Migrate this xUnit test project to MSTest v4 without changing its selected test runner. Translate Fact, Theory data, and shared fixtures carefully, document lifecycle or parallelization differences, and verify that the same behavioral cases remain discoverable and pass."
  },
  "migrate-xunit-to-xunit-v3": {
    "scenario": "An xUnit v2 test suite needs the v3 upgrade but must keep its current CI runner.",
    "prompt": "Upgrade this test suite from xUnit.net v2 to xunit.v3 while preserving the existing VSTest or MTP path. Check package management, OutputType, target frameworks, async void tests, and custom attributes. Validate discovery and report any v3 semantic differences."
  },
  "migrating-oracle-to-postgres-data-access-code": {
    "scenario": "A C# invoicing service is replacing its Oracle database client with PostgreSQL access.",
    "prompt": "Migrate this C# invoice repository from OracleConnection and OracleCommand to Npgsql for PostgreSQL. Update packages, parameter types, connection configuration, and stored-procedure calls using the supplied target contract. Keep credentials external and do not treat this as a database schema migration."
  },
  "migrating-oracle-to-postgres-stored-procedures": {
    "scenario": "A PL/SQL invoice-total procedure must retain its interface after a PostgreSQL migration.",
    "prompt": "Convert the supplied Oracle PL/SQL invoice-total procedure to PostgreSQL PL/pgSQL. Preserve its parameter contract and null behavior, identify Oracle-specific constructs, and explain any orafce dependency or collation choice. Include fixture-based comparison cases without claiming semantic equivalence before testing."
  },
  "mimir": {
    "scenario": "Two internal teams need long-term Prometheus metrics storage with tenant separation.",
    "prompt": "Design a small Grafana Mimir deployment for two teams sending Prometheus remote_write data to object storage. Explain tenant separation with X-Scope-OrgID, replication and retention choices, and the configuration files needed. Keep credentials external and provide a plan before deployment."
  },
  "minecraft-plugin-development": {
    "scenario": "A Paper server plugin needs a command and an event listener.",
    "prompt": "Help me add this command and listener to my Paper Minecraft plugin. Check plugin.yml and use APIs compatible with the server version I specify."
  },
  "mini-context-graph": {
    "scenario": "Research notes need persistent links between entities and supporting knowledge.",
    "prompt": "Organize these project notes into a persistent mini context graph and wiki. Link related entities and keep the source knowledge traceable."
  },
  "mkdocs-translations": {
    "scenario": "An MkDocs handbook needs a Spanish version of its installation guide and navigation.",
    "prompt": "Add a Spanish translation of the installation guide in this MkDocs documentation stack. Follow the existing locale layout, translate navigation labels, preserve commands and code identifiers, and check relative links. Mark ambiguous technical terminology for review rather than changing behavior."
  },
  "ml-ai": {
    "scenario": "A Grafana Cloud team wants to explore dynamic alerts for a strongly seasonal workload.",
    "prompt": "Assess whether Grafana Cloud Dynamic Alerting fits our weekday-heavy request-rate series. Review the available metrics and feature prerequisites, explain a suitable forecasting experiment, and propose validation against historical incidents. Do not enable alerts or promise fewer false positives without evidence."
  },
  "ml-integrations": {
    "scenario": "An Elastic security team wants to evaluate beaconing detection on its existing telemetry.",
    "prompt": "Plan installation of the Elastic beaconing ML integration in our test environment. Run through package and telemetry preflight requirements, identify needed transforms, jobs, and detection rules, and present the proposed changes before installing or enabling them."
  },
  "mongodb": {
    "scenario": "You are choosing a MongoDB deployment for a prototype and need current hosting guidance before provisioning.",
    "prompt": "Help me choose a MongoDB deployment and Atlas tier for a small prototype. Check current documentation and compare the relevant options. This is advice only; do not create or change a database."
  },
  "mongodb-atlas-stream-processing": {
    "scenario": "An Atlas stream-processing workflow needs configuration through an authenticated MongoDB MCP server.",
    "prompt": "Help me configure this MongoDB Atlas Stream Processing workflow using the MongoDB MCP server with Atlas API credentials already available. Confirm the source and target before changes."
  },
  "mongodb-connection": {
    "scenario": "A Node.js API creates a new MongoDB client for every request and experiences timeouts.",
    "prompt": "Review this Node.js MongoDB connection code and timeout logs. Propose a reusable client lifecycle with appropriate pool and timeout settings for the supplied concurrency, explaining each change. Do not solve connection churn by simply setting an unbounded pool."
  },
  "mongodb-mcp-setup": {
    "scenario": "An agent needs a configured MongoDB MCP server.",
    "prompt": "Help me install and configure the MongoDB MCP server for the connection I specify. Verify access without exposing credentials."
  },
  "mongodb-natural-language-querying": {
    "scenario": "A support analyst needs a read-only monthly count of unresolved customer tickets.",
    "prompt": "With the required MongoDB MCP server configured, use this tickets schema and sample documents to write a read-only aggregation counting unresolved tickets by customer for the last complete month. Respect the supplied timezone and status values, and explain each pipeline stage. Do not update documents."
  },
  "mongodb-qe-size-estimation": {
    "scenario": "Queryable Encryption may increase a collection’s storage and memory needs.",
    "prompt": "Estimate the storage and memory impact of Queryable Encryption on these fields using the collection characteristics I provide. State assumptions clearly."
  },
  "mongodb-query-optimizer": {
    "scenario": "A MongoDB query is slow and needs an indexing assessment.",
    "prompt": "Optimize this slow MongoDB query using its schema and explain evidence. Recommend indexes only when they fit the observed access pattern."
  },
  "mongodb-schema-design": {
    "scenario": "A MongoDB customer record embeds an ever-growing array of support messages.",
    "prompt": "Review this MongoDB schema where each customer embeds all support messages. Propose an embed-versus-reference design that supports recent-message reads without unbounded arrays, explain indexing and migration trade-offs, and use the access patterns I provide."
  },
  "mongodb-search-and-ai": {
    "scenario": "A MongoDB app needs full-text and semantic retrieval together.",
    "prompt": "Design hybrid search for this MongoDB application. Explain how Atlas Search and Vector Search fit the query requirements."
  },
  "msbuild": {
    "scenario": "An existing MSBuild custom target has an incremental-generation defect.",
    "prompt": "Investigate this MSBuild custom target’s stale generated output. Review its imports, conditions, and Inputs/Outputs using a scratch validation project rather than mutating source inputs during checks."
  },
  "msbuild-antipatterns": {
    "scenario": "A project file needs a broad analysis-only maintainability review, not an SDK-style migration.",
    "prompt": "Audit these MSBuild project and target files for cross-cutting anti-patterns. Return prioritized findings only; do not migrate or rewrite the project."
  },
  "msbuild-modernization": {
    "scenario": "A legacy C# library has a verbose project file and packages.config dependencies.",
    "prompt": "Modernize this legacy C# project to SDK-style and migrate packages.config to PackageReference. Check explicit Compile entries and AssemblyInfo generation to avoid duplicates, preserve the current target framework unless required otherwise, and verify build outputs against the baseline."
  },
  "msgraph-sdk": {
    "scenario": "An internal room-booking dashboard needs the signed-in user’s upcoming calendar events.",
    "prompt": "Use the Microsoft Graph SDK in our TypeScript room-booking dashboard to read the signed-in user’s calendar events for the next seven days. Choose appropriate delegated permissions, handle pagination and throttling, and render subject, start time, and location. Do not request mail access or modify events."
  },
  "msstore-cli": {
    "scenario": "A Windows app needs its Microsoft Store publishing workflow prepared.",
    "prompt": "Help me prepare this Windows application for publication using the msstore CLI. Check the required package and account setup before publishing."
  },
  "mtp-hot-reload": {
    "scenario": "A developer wants an edit-and-rerun console loop for a Microsoft Testing Platform project.",
    "prompt": "Enable MTP hot reload for this existing Microsoft Testing Platform test project so dotnet run supports a long-lived edit/rerun workflow. Inspect runner compatibility, configure a focused test filter, and explain restart behavior for unsupported edits. If this is VSTest, report the no-mutation fallback."
  },
  "multi-stage-dockerfile": {
    "scenario": "A Node.js API container includes compilers and source files it does not need at runtime.",
    "prompt": "Create a multi-stage Dockerfile for this Node.js API using its existing lockfile and build command. Separate dependency installation and compilation from the runtime stage, run as a non-root user where supported, and explain which files must remain for production startup."
  },
  "mvvm-toolkit": {
    "scenario": "A ViewModel has repetitive observable-property and command boilerplate.",
    "prompt": "Refactor this ViewModel using CommunityToolkit.Mvvm observable-property and relay-command generators supported by the installed version. Preserve its validation behavior."
  },
  "mvvm-toolkit-di": {
    "scenario": "MVVM ViewModels need dependencies supplied through Microsoft.Extensions.DependencyInjection.",
    "prompt": "Wire these CommunityToolkit.Mvvm ViewModels into Microsoft.Extensions.DependencyInjection. Choose lifetimes that fit the existing application."
  },
  "mvvm-toolkit-messenger": {
    "scenario": "Two ViewModels need to communicate without depending directly on each other.",
    "prompt": "Use CommunityToolkit.Mvvm Messenger to publish this state change between ViewModels. Explain message registration and cleanup."
  },
  "namecheap": {
    "scenario": "A domain owner needs to add a verification TXT record without disturbing mail delivery.",
    "prompt": "Help add the supplied verification TXT record to my Namecheap domain. Confirm API setup and allowlisted public IP requirements, read existing host records, and show a change that preserves MX and other records. Do not apply the DNS update until I approve it."
  },
  "nano-banana-pro-openrouter": {
    "scenario": "A designer needs an original square illustration for a gardening newsletter.",
    "prompt": "Generate an original square illustration of a balcony herb garden through OpenRouter using the supported Gemini image model. Use a soft editorial style, no text or logos, and the default output settings. Confirm access and generation cost expectations before sending the request."
  },
  "napkin": {
    "scenario": "A design conversation in Copilot CLI would benefit from a shared whiteboard.",
    "prompt": "Open a napkin whiteboard in Copilot CLI so we can sketch this component relationship together."
  },
  "neon": {
    "scenario": "A reading-list prototype needs a backend and a safe place to experiment with its schema.",
    "prompt": "Help set up a Neon backend for a reading-list app with books and user notes. Inspect available CLI or MCP access, follow a branch-first workflow for schema experiments, and explain which backend primitives are actually needed. Do not modify the production branch."
  },
  "neon-ai-gateway": {
    "scenario": "An app needs LLM access through its Neon branch’s AI gateway.",
    "prompt": "Help me call the selected model through Neon AI Gateway using the branch’s supported configuration. Confirm access and costs first."
  },
  "neon-auth": {
    "scenario": "A new application needs authentication integrated with Neon.",
    "prompt": "Help me add Neon Auth to this application’s sign-in flow. Review the supported configuration and session handling."
  },
  "neon-functions": {
    "scenario": "A Neon-backed app needs an HTTP function close to its database.",
    "prompt": "Create a Neon Node.js HTTP function for this database-backed operation. Use the injected DATABASE_URL without exposing it."
  },
  "neon-object-storage": {
    "scenario": "An app needs files that branch together with Neon database rows.",
    "prompt": "Design Neon Object Storage usage for these files and database references. Explain how branch copies affect the application."
  },
  "neon-postgres": {
    "scenario": "A Neon application needs the right database connection mode.",
    "prompt": "Help me choose pooled versus direct connections for this Neon Postgres workload. Explain the implications for its transactions and migrations."
  },
  "neon-realtime": {
    "scenario": "A UI needs live updates from a SQL query.",
    "prompt": "Help me make this SQL query live with Neon Realtime and connect its updates to the application. Check the query and access requirements."
  },
  "netlify-deploy": {
    "scenario": "A static event website needs a preview link for organizer review.",
    "prompt": "Prepare a Netlify preview deployment of this event website using the Netlify CLI. Verify the build command, publish directory, and intended site before uploading, then report the resulting preview URL if deployment succeeds. Do not promote it to production."
  },
  "next-intl-add-language": {
    "scenario": "A Next.js storefront already using next-intl needs a French locale.",
    "prompt": "Add French to this Next.js application’s existing next-intl setup. Follow its locale routing conventions, translate the supplied checkout messages, preserve interpolation keys, and update language navigation. Check missing translations and fallback behavior without rewriting the localization architecture."
  },
  "nextjs-on-cloudflare": {
    "scenario": "An existing Next.js product catalog is being evaluated for Cloudflare Workers.",
    "prompt": "Plan the migration of this Next.js catalog to Cloudflare Workers with vinext. Consult the upstream vinext skills required for setup, inspect unsupported runtime assumptions, and produce a local validation and deployment plan. Do not deploy or assume OpenNext configuration is interchangeable."
  },
  "noob-mode": {
    "scenario": "A non-technical Copilot CLI user needs jargon-free explanations.",
    "prompt": "Explain this Copilot CLI task in plain English and guide me through it without assuming programming knowledge."
  },
  "notion-knowledge-capture": {
    "scenario": "A discussion contains decisions that should become durable Notion documentation.",
    "prompt": "Capture the decisions and action items from this conversation in a structured Notion page. Confirm the destination before saving."
  },
  "notion-meeting-intelligence": {
    "scenario": "A project lead needs a decision-focused agenda for a launch readiness meeting.",
    "prompt": "Use the Notion launch notes and attendee list I provide to draft a readiness meeting agenda and short pre-read. Highlight unresolved launch decisions, give each a proposed owner, and tailor background detail to the attendees. Keep unsupported assumptions separate from sourced facts."
  },
  "notion-research-documentation": {
    "scenario": "Related Notion pages need to be synthesized into one grounded document.",
    "prompt": "Research the Notion pages I identify and synthesize their findings into structured documentation with links to the supporting pages."
  },
  "notion-spec-to-implementation": {
    "scenario": "A Notion feature specification needs an actionable delivery plan for saved searches.",
    "prompt": "Turn the Notion saved-search specification I identify into an implementation plan with milestones, dependencies, and acceptance criteria. Link tasks back to the relevant requirements, flag unanswered product questions, and show the proposed plan before writing pages or tasks in Notion."
  },
  "npm-trusted-publishing": {
    "scenario": "A public npm package still publishes from GitHub Actions with a long-lived token.",
    "prompt": "Migrate this package’s GitHub Actions publish workflow from NPM_TOKEN to npm trusted publishing with OIDC. Verify package identity, repository metadata, environment settings, and required permissions. Show the configuration and verification steps before attempting a release or deleting the old secret."
  },
  "nuget-manager": {
    "scenario": "A .NET solution needs one logging package updated consistently across its projects.",
    "prompt": "Update the Serilog package in this .NET solution to the version I specify. Inspect central package management first, use the dotnet CLI where appropriate, and check affected project references and restore results. Do not upgrade unrelated packages or guess a target version."
  },
  "nuget-trusted-publishing": {
    "scenario": "A public NuGet library wants to replace its stored API key with GitHub Actions OIDC.",
    "prompt": "Set up nuget.org trusted publishing for this public library’s GitHub Actions release workflow using NuGet/login. Check the trusted publisher identity and workflow permissions, then outline a verification release. This targets nuget.org, not Azure Artifacts or a private feed."
  },
  "on-device-delegate": {
    "scenario": "The local-coding plugin is available and a large read-only document review needs a bounded summary.",
    "prompt": "Delegate this bounded review of more than 25 KB of project documentation to the local-coding plugin’s on-device worker. Return a concise summary with evidence; do not edit files."
  },
  "onboard-context-matic": {
    "scenario": "A new user wants to learn the context-matic MCP server.",
    "prompt": "Give me an interactive onboarding tour of context-matic MCP. Explain the available capabilities and guide me through a small example."
  },
  "onboarding": {
    "scenario": "A new Elastic Cloud team needs a correctly scoped CLI context before managing projects.",
    "prompt": "Help onboard our Elastic Cloud organization in the elastic CLI. Confirm the organization and default region, explain secure API-key configuration, and propose a read-only Serverless role for a new analyst. Do not print secrets or send invitations until I approve the access plan."
  },
  "oncall-irm": {
    "scenario": "A service team needs alerts routed to the current primary responder before escalation.",
    "prompt": "Design a Grafana IRM/OnCall routing and escalation chain for checkout alerts: notify the primary schedule, wait ten minutes, then escalate to the backup team. Use the existing integration and schedule IDs I provide, explain grouping, and show the configuration before changing live routing."
  },
  "oo-component-documentation": {
    "scenario": "A payment adapter class needs maintainable documentation for its collaborators and lifecycle.",
    "prompt": "Document this PaymentGatewayAdapter using the standard object-oriented component template. Derive responsibilities, collaborators, lifecycle, and error behavior from the code, include a concrete call flow, and flag unknowns rather than inventing guarantees. Update the existing component document if one exists."
  },
  "openai-docs": {
    "scenario": "An OpenAI API integration needs current official guidance.",
    "prompt": "Look up the official OpenAI documentation for the API feature I describe. Explain the supported implementation with citations and current model guidance."
  },
  "openai-pdf": {
    "scenario": "A two-page PDF proposal has tables that may be clipped at the page boundary.",
    "prompt": "Review the supplied PDF proposal for clipped tables, overlapping text, and awkward page breaks. Extract text where useful, render pages for visual inspection, and report page-specific layout defects. Preserve the original file and distinguish visual observations from extraction artifacts."
  },
  "openapi-to-application-code": {
    "scenario": "An approved OpenAPI contract needs an initial application implementation for a library catalog.",
    "prompt": "Build an application from this OpenAPI specification for a library catalog using the repository’s selected stack. Implement the documented routes, validation, and error shapes, with tests against the contract. Identify unspecified authentication or persistence decisions instead of inventing them."
  },
  "openapi-to-application-java-spring-boot": {
    "scenario": "A Java team wants generated API interfaces while keeping booking logic handwritten.",
    "prompt": "Implement this OpenAPI 3 booking contract in a Spring Boot application using spec-first openapi-generator integration with our build system. Generate interfaces and DTOs, keep business logic in services, and add contract-focused tests. Avoid hand-editing generated files."
  },
  "opentelemetry": {
    "scenario": "A Node.js checkout service needs traces that connect HTTP requests to database calls.",
    "prompt": "Instrument this Node.js checkout service with OpenTelemetry and export traces to our chosen Grafana OTLP endpoint. Use environment-based endpoint and credential configuration, show service naming and sampling choices, and verify one local request without exposing customer data."
  },
  "optimize-simplicite-logs": {
    "scenario": "A raw Simplicité log contains too much noise for analysis.",
    "prompt": "Parse this Simplicité .txt log, retain the fields relevant to the error investigation, and output structured JSON."
  },
  "optimizing-ef-core-queries": {
    "scenario": "An EF Core export job loads entire entity graphs before selecting a few fields.",
    "prompt": "Optimize this EF Core invoice export query using the supplied SQL and memory profile. Move projection before materialization where appropriate, review tracking and round-trips, and preserve filtering and ordering. Add a focused correctness check and explain the expected SQL change."
  },
  "package-usage": {
    "scenario": "An organization needs to know which Pulumi stacks use an old package version.",
    "prompt": "Find the stacks in this Pulumi organization that use the package I specify and report their versions."
  },
  "pathways-workload": {
    "scenario": "A Pathways JAX workload on GKE TPUs is hung.",
    "prompt": "Debug this hung Pathways on Cloud workload. Inspect its JobSet or PathwaysJob evidence and identify where progress stopped."
  },
  "pdf": {
    "scenario": "A supplied PDF needs its relevant text and tables extracted.",
    "prompt": "Extract the specified text and tables from this PDF. Preserve the useful structure and flag content that cannot be read reliably."
  },
  "pdftk-server": {
    "scenario": "Several PDF files need to be combined into one document.",
    "prompt": "Help me combine these PDF files in the specified order using PDFtk Server. Confirm the output filename without overwriting the originals."
  },
  "penpot-uiux-design": {
    "scenario": "A design team needs a reusable, accessible appointment-booking form in Penpot.",
    "prompt": "Design an appointment-booking form in the specified Penpot file using the configured MCP tools. Include date, time, contact details, validation states, and reusable form components. Use the existing tokens and check contrast and focus-state clarity before proposing the final layout."
  },
  "performance-rca": {
    "scenario": "A service has CPU contention and Grafana Pyroscope profiles are available.",
    "prompt": "Investigate this CPU contention with Grafana Pyroscope profiles through gcx. Explain the profile evidence behind the likely cause."
  },
  "performance-review-writer": {
    "scenario": "An engineer needs a factual self-assessment centered on a difficult reliability project.",
    "prompt": "Draft my self-assessment in my voice using the supplied achievements and relevant WorkIQ evidence for this review period. Structure the reliability project with STAR, separate my contribution from team results, and mark unsupported impact numbers or missing evidence for me to resolve."
  },
  "pester-migration": {
    "scenario": "A PowerShell suite still uses Pester 4 patterns.",
    "prompt": "Migrate this PowerShell test suite from Pester 4 to Pester 5. Identify lifecycle and assertion changes and preserve the tested behavior."
  },
  "pester-should-migration": {
    "scenario": "A suite is intentionally adopting the preview Pester 6 assertion syntax.",
    "prompt": "Convert these Pester 5 Should assertions to the preview Pester 6 Should- operators. Preserve assertion semantics and check the installed preview version."
  },
  "phoenix-cli": {
    "scenario": "An LLM support workflow has traces where retrieval succeeds but the final answer is wrong.",
    "prompt": "Use the Phoenix CLI to inspect the trace IDs I provide for incorrect support answers. Compare retrieval and generation spans, organize observed failure patterns with open and axial coding, and return evidence-linked hypotheses. Do not assume that a successful retrieval span means the answer is grounded."
  },
  "phoenix-evals": {
    "scenario": "A team needs to evaluate whether a RAG assistant answers from the retrieved evidence.",
    "prompt": "Build a Phoenix evaluator for answer faithfulness using this dataset of questions, passages, and responses. Verify the Phoenix server and language-specific package prerequisites, define a rubric, and include manually labeled calibration examples. Confirm model costs before running a judge and report disagreements."
  },
  "phoenix-tracing": {
    "scenario": "An LLM app lacks traces that Phoenix can interpret consistently.",
    "prompt": "Instrument this LLM application for Phoenix using the OpenInference semantic conventions. Check the existing telemetry setup first."
  },
  "php-mcp-server-generator": {
    "scenario": "A PHP application needs to expose a local shipping-rate lookup as an MCP tool.",
    "prompt": "Generate a PHP MCP server using the official PHP SDK with a read-only shipping_rate tool backed by our fixture table. Include a schema for destination and weight, invalid-input handling, tests, and local startup instructions. Do not connect to a live carrier account."
  },
  "pinecone-rag": {
    "scenario": "A support assistant must retrieve relevant passages from a growing product manual.",
    "prompt": "Design a Pinecone-backed RAG pipeline for the product manuals I provide. Check Python and SDK prerequisites, explain chunking, embedding compatibility, product-version metadata filters, and retrieval evaluation. Prepare ingestion code with a dry-run path and confirm index configuration before uploading documents."
  },
  "plan-ui-change": {
    "scenario": "A Blazor reporting page will combine filters, charts, a results table, and an inspector.",
    "prompt": "Plan the component decomposition for a Blazor reporting page with a filter sidebar, summary charts, results table, and selected-row inspector. Define state ownership, component parameters, and events before coding. Show how components remain independently testable and avoid one oversized page component."
  },
  "planning-oracle-to-postgres-migration-integration-testing": {
    "scenario": "A migrated .NET billing project needs a test plan for its database access behavior.",
    "prompt": "Analyze this single .NET billing project and plan integration tests for its Oracle-to-PostgreSQL migration. Identify database-facing repositories and services, then prioritize cases for nulls, numeric precision, transactions, and procedure results. Produce the test plan, not an unreviewed cross-solution rewrite."
  },
  "plantuml-ascii": {
    "scenario": "A terminal-only incident note needs a sequence diagram for retry handling.",
    "prompt": "Create a PlantUML text-mode ASCII sequence diagram showing client, API, queue, and worker when an order request is retried. Label the duplicate check and acknowledgement, keep it readable in a terminal, and include the PlantUML source alongside the rendered text."
  },
  "platform-detection": {
    "scenario": "A .NET repository’s test platform and command mode are unclear.",
    "prompt": "Identify this .NET project’s test framework, platform, command mode, and project system. Do not run or change the tests."
  },
  "playwright": {
    "scenario": "A browser flow needs repeatable automation from the terminal.",
    "prompt": "Automate this browser navigation and form flow with playwright-cli or the bundled wrapper. Capture the observed result and any failing step."
  },
  "playwright-automation-fill-in-form": {
    "scenario": "A tester wants help entering fictional registration data on an authorized staging form.",
    "prompt": "Use Playwright MCP to fill the registration form at the staging URL I provide with fictional demo contact details. Inspect the actual fields and validation messages, leave marketing consent unchecked, and stop before submitting so I can review the completed form."
  },
  "playwright-explore-website": {
    "scenario": "A site needs exploratory testing before a test plan is written.",
    "prompt": "Explore this website with Playwright MCP. Identify its main user flows and record test ideas based on the behavior you observe."
  },
  "playwright-generate-test": {
    "scenario": "A web team needs a regression test for search filters surviving a page refresh.",
    "prompt": "Generate a Playwright test with Playwright MCP for our staging catalog: choose a category, enter a price limit, refresh, and verify the filters and results persist. Discover stable selectors from the real page and keep the test independent of production accounts."
  },
  "playwright-interactive": {
    "scenario": "An interface bug needs repeated inspection in a persistent browser session.",
    "prompt": "Use the persistent Playwright browser through js_repl to debug this UI interaction. Keep the session available while we test each adjustment."
  },
  "plugin-bundle-size": {
    "scenario": "A Grafana app plugin loads its rarely used administration page in the initial bundle.",
    "prompt": "Reduce the initial bundle size of this Grafana app plugin by lazy-loading its administration page with React.lazy and Suspense. Inspect the webpack output, keep shared dependencies sensible, and compare module.js and chunk sizes before and after without changing page behavior."
  },
  "poka-yoke": {
    "scenario": "An API permits invalid combinations of arguments that callers frequently misuse.",
    "prompt": "Refactor this API so the invalid states cannot be expressed. Preserve valid behavior rather than relying only on warnings in comments."
  },
  "polytype-middleware": {
    "scenario": "A PolyType serialization helper needs a new public generic method across old and modern targets.",
    "prompt": "Review the proposed Serialize<T> API in this PolyType middleware library. Keep net472 and netstandard2.0 callers supported through appropriate witness/provider overloads while modern callers use IShapeable<T> without a witness. Check the conditional compilation branches for missing public functionality."
  },
  "ponder": {
    "scenario": "A complex answer needs repeated, coverage-aware review before it stabilizes.",
    "prompt": "Review this proposal with a convergent deliberation loop. Track coverage of each section and stop when further grading no longer changes the conclusions."
  },
  "postgresql-code-review": {
    "scenario": "A PostgreSQL change needs review for database-specific anti-patterns.",
    "prompt": "Review this PostgreSQL SQL change for correctness, maintainability, and PostgreSQL-specific anti-patterns. Explain concrete findings."
  },
  "postgresql-optimization": {
    "scenario": "A PostgreSQL query may benefit from a database-specific feature.",
    "prompt": "Help me improve this PostgreSQL query using appropriate PostgreSQL features. Explain the trade-offs and the evidence needed to validate performance."
  },
  "power-apps-code-app-scaffold": {
    "scenario": "A team needs a Power Apps Code App prototype for reviewing equipment requests.",
    "prompt": "Scaffold a Power Apps Code App for an equipment-request review screen. Check PAC CLI and environment prerequisites, wire the SDK, and configure the connector from the contract I provide. Use sample data locally and show the publishing steps without deploying to the tenant."
  },
  "power-bi-dax-optimization": {
    "scenario": "A DAX measure is slow and difficult to maintain.",
    "prompt": "Review this Power BI DAX measure for performance and readability. Propose a clearer formulation and explain how to compare its results."
  },
  "power-bi-model-design-review": {
    "scenario": "A Power BI model has ambiguous relationships and duplicated dimensions.",
    "prompt": "Review this Power BI data model’s architecture and relationships. Identify modeling problems and prioritize improvements."
  },
  "power-bi-performance-troubleshooting": {
    "scenario": "A Power BI report takes too long to load.",
    "prompt": "Troubleshoot this Power BI report’s performance using the model, query, and timing evidence I provide. Distinguish observed bottlenecks from guesses."
  },
  "power-bi-report-design-consultation": {
    "scenario": "A Power BI dashboard needs clearer visual hierarchy and accessible charts.",
    "prompt": "Review this Power BI report layout and recommend chart choices and accessibility improvements for its intended audience."
  },
  "power-platform-architect": {
    "scenario": "A paper-based leave approval process needs a proposed Power Platform architecture.",
    "prompt": "Turn these leave-approval requirements into a Power Platform solution architecture. Compare suitable app, data, and automation components, describe manager approval and access boundaries, and produce a Mermaid diagram. Call out licensing and integration assumptions rather than treating them as confirmed."
  },
  "power-platform-mcp-connector-suite": {
    "scenario": "A Copilot Studio agent needs a custom connector for a read-only equipment catalog.",
    "prompt": "Generate a Power Platform custom connector with MCP integration for the equipment-catalog API contract I supply. Define a read-only search operation, authentication configuration, and compatible schemas, then validate the connector artifacts. Do not import it into an environment until reviewed."
  },
  "powerbi-modeling": {
    "scenario": "A reporting dataset needs an optimized Power BI semantic model.",
    "prompt": "Help me model this dataset in Power BI. Review relationships, measures, and the intended reporting access patterns."
  },
  "pptx": {
    "scenario": "A presentation needs updated slides using an existing PowerPoint template.",
    "prompt": "Update this .pptx presentation with the supplied content while preserving the template’s layout and style."
  },
  "pr-address-feedback": {
    "scenario": "A PR has review comments that need decisions before code is changed.",
    "prompt": "Walk through these PR comments one by one. Propose whether to act or reply with reasoning, and get approval for the resolution plan before editing."
  },
  "pr-artifact-explorer": {
    "scenario": "A workflow run produced a preview artifact that needs visual inspection.",
    "prompt": "Open this GitHub Actions run and its preview artifact in the Artifact Explorer canvas. Inspect the relevant viewport without assuming the run belongs to a PR."
  },
  "pr-dashboard": {
    "scenario": "You want a browser overview of a repository’s pull requests.",
    "prompt": "Open a GitHub PR dashboard in the browser for the repository I specify."
  },
  "pr-link-issue": {
    "scenario": "A PR is missing links to its GitHub issue and related Linear ticket.",
    "prompt": "Append the GitHub issue link and its Linear ticket to this PR description. Preserve the existing body and verify the issue relationship first."
  },
  "pr-screenshots": {
    "scenario": "A UI pull request needs before-and-after evidence.",
    "prompt": "Embed these before-and-after screenshots in this PR description with clear captions. Use the images I provide and preserve the PR template."
  },
  "pr-writer": {
    "scenario": "A finished bug-fix branch needs a concise pull request body that helps reviewers verify it.",
    "prompt": "Draft a PR title and description for this branch’s pagination fix. Inspect the repository PR template and preserve its structure, summarize the actual diff, and include exact relevant test commands with their results. Do not claim tests ran if evidence is unavailable or open the PR yet."
  },
  "prd": {
    "scenario": "A small team needs agreement on a saved-search feature before implementation begins.",
    "prompt": "Write a PRD for saved searches in our research app using these interview notes. Define the problem, target users, user stories, acceptance criteria, success measures, and risks. Separate first-release requirements from later ideas and mark assumptions that need product approval."
  },
  "premium-frontend-ui": {
    "scenario": "A web experience needs purposeful typography and motion rather than decorative clutter.",
    "prompt": "Improve this frontend’s typography, layout, and motion for the product brief I provide. Keep performance and usability central to the design."
  },
  "presentation-creator": {
    "scenario": "A team needs a browser-based presentation explaining a quarter of reliability metrics.",
    "prompt": "Create a Sentry-branded presentation app with React, Vite, and Recharts from this quarterly reliability dataset. Build slides for incident trend, recovery time, and next actions, preserving the supplied units and caveats. Include the single-file HTML output path and avoid invented metrics."
  },
  "private-connectivity": {
    "scenario": "An AWS-hosted collector must send metrics to Grafana Cloud without a public network path.",
    "prompt": "Plan AWS PrivateLink connectivity from our VPC to Grafana Cloud metrics ingestion. Confirm stack and region support, identify the endpoint and DNS requirements, and show how Alloy would target the private endpoint. Present infrastructure changes before provisioning them."
  },
  "process-api-net11": {
    "scenario": "A .NET 11 build utility needs to supervise a compiler process and collect its output.",
    "prompt": "Implement child-process supervision for a compiler executable in this .NET 11 utility using System.Diagnostics.Process. Capture stdout and stderr without deadlock, handle cancellation and exit codes, and test failure behavior. This is executable management, not opening a URL or document through shell associations."
  },
  "profilecli-insights": {
    "scenario": "A live Go service has high CPU and already sends profiles to Pyroscope.",
    "prompt": "Use the configured profilecli and pprof to inspect CPU profiles for our Go catalog service during the supplied time window. Correlate hot functions with this checkout and distinguish application work from runtime overhead. Report evidence and suggested experiments without changing the live service."
  },
  "project-workflow-analysis-blueprint-generator": {
    "scenario": "An application’s end-to-end workflow is undocumented.",
    "prompt": "Generate a prompt for documenting this application’s end-to-end workflow from its actual code and project documentation. Include the handoffs between components."
  },
  "prometheus": {
    "scenario": "An operational question needs a PromQL query against existing metrics.",
    "prompt": "Help me write a PromQL query for this service metric and explain how to interpret it in Grafana Cloud Metrics."
  },
  "prometheus-cardinality-troubleshooter": {
    "scenario": "Prometheus memory use and active series have increased sharply.",
    "prompt": "Diagnose this active Prometheus cardinality problem using the supplied series and resource metrics. Identify the contributing labels or metrics."
  },
  "prometheus-label-strategy": {
    "scenario": "New metrics need a sustainable Grafana Cloud label design.",
    "prompt": "Review the proposed Prometheus labels for these metrics on Grafana Cloud. Explain the cardinality and query trade-offs."
  },
  "prompt-optimizer": {
    "scenario": "A vague chat request for a study plan needs clearer constraints and a useful output format.",
    "prompt": "Rewrite this prompt for use in an LLM chat interface: help me learn SQL. I have four weeks, thirty minutes per day, and basic spreadsheet experience. Produce a ready-to-send prompt requesting a realistic plan, exercises, and progress checks; do not design an API integration."
  },
  "promql": {
    "scenario": "A dashboard needs an error ratio that aggregates correctly across service replicas.",
    "prompt": "Write PromQL for a five-minute HTTP error ratio by service using the request counter labels I provide. Explain rate-before-sum, exclude the health endpoint, and guard against zero traffic. Validate the expression against the available metric names rather than guessing labels."
  },
  "property-patterns": {
    "scenario": "An MSBuild shared props file unintentionally overwrites a project-specific warning setting.",
    "prompt": "Diagnose why this Directory.Build.props hierarchy overwrites NoWarn set by one project. Trace import order and conditions, propose an append-versus-default fix, and verify evaluated values for both affected and unaffected projects. Avoid reorganizing the whole build hierarchy."
  },
  "protobuf-grpc-api-review": {
    "scenario": "A proposed protobuf change renames an enum and reuses a removed field number.",
    "prompt": "Review this .proto diff for the order service before rollout. Check field-number reuse, enum evolution, wire and JSON compatibility, and mixed-version client behavior. Explain concrete failure modes and propose a compatible migration rather than only checking whether the schema compiles."
  },
  "provider-upgrade": {
    "scenario": "A Pulumi provider upgrade produces unexpected replacement operations in preview.",
    "prompt": "Upgrade the Pulumi provider in this project to the version I specify, inspect its breaking changes, and reconcile the resulting preview diff. Explain every unexpected replacement and stop before pulumi up. Preserve the existing provider configuration unless a documented migration requires a change."
  },
  "provisioning": {
    "scenario": "A team needs a separate Elastic Cloud Serverless project for a staging search application.",
    "prompt": "Prepare an Elastic Cloud Serverless Elasticsearch project for our staging search app. Confirm Cloud context, region, name, and traffic-filter requirements, then show the provisioning plan and expected connection setup. Do not create or delete projects until the target is confirmed."
  },
  "publish-to-pages": {
    "scenario": "A finished web presentation needs a GitHub Pages publishing path.",
    "prompt": "Help me publish this web presentation to GitHub Pages. Confirm the repository, build output, and publishing settings before making it public."
  },
  "pulumi-arm-to-pulumi": {
    "scenario": "An Azure team wants to manage an existing Bicep-defined storage deployment with Pulumi.",
    "prompt": "Convert this Azure Bicep storage deployment to Pulumi in the language already used by our infrastructure repository. Map resources and dependencies, plan imports for existing Azure resources, and explain how to avoid replacement. Show a preview plan before any state or cloud changes."
  },
  "pulumi-automation-api": {
    "scenario": "An application needs to orchestrate Pulumi stacks programmatically.",
    "prompt": "Design a Pulumi Automation API integration for this application’s stack workflow. Explain configuration and operation boundaries."
  },
  "pulumi-best-practices": {
    "scenario": "A Pulumi program has confusing Output and apply handling.",
    "prompt": "Review this Pulumi TypeScript program’s Output and apply usage. Refactor the affected pattern without changing intended resources."
  },
  "pulumi-cdk-to-pulumi": {
    "scenario": "An AWS CDK application needs migration to Pulumi.",
    "prompt": "Plan the migration of this AWS CDK application to Pulumi. Map the existing constructs and preserve the intended infrastructure behavior."
  },
  "pulumi-component": {
    "scenario": "Several services repeat the same queue-and-worker infrastructure in Pulumi.",
    "prompt": "Create a reusable Pulumi ComponentResource for the queue-and-worker pattern in these stacks. Define a small input/output interface, set parent relationships correctly, and preserve provider propagation. Demonstrate usage in one stack without deploying or over-generalizing unrelated resources."
  },
  "pulumi-context-api": {
    "scenario": "An infrastructure owner needs to know which stacks depend on a shared network output.",
    "prompt": "Use the Pulumi Context API to trace dependencies on the shared network stack output I identify. Return affected stacks and resource relationships with evidence, distinguishing direct and transitive impact. Keep the query read-only and do not infer dependencies from names alone."
  },
  "pulumi-create-agent": {
    "scenario": "A platform team wants a saved Pulumi Agent for read-only infrastructure triage.",
    "prompt": "Prepare a reusable Pulumi Agent for investigating failed staging previews. Define saved instructions, a least-privilege role, and only the integrations it needs, then show the configuration for review. Do not grant deployment permissions or create the agent before approval."
  },
  "pulumi-debug-failed-operation": {
    "scenario": "A Pulumi preview failed after a resource configuration edit and already has recorded diagnostics.",
    "prompt": "Debug the failed Pulumi preview identified by the operation URL I provide. Read the recorded failure first, trace it to the relevant configuration or code, and propose a focused fix. Do not start a provider upgrade or run pulumi up as a substitute for diagnosis."
  },
  "pulumi-esc": {
    "scenario": "A deployment pipeline needs temporary AWS credentials instead of a stored access key.",
    "prompt": "Design a Pulumi ESC environment that supplies short-lived AWS credentials through OIDC for our staging deployment pipeline. Explain trust configuration, environment composition, and how the stack consumes values. Show the setup for review without exposing secrets or changing IAM yet."
  },
  "pulumi-migrate-from-discovered-stack": {
    "scenario": "Pulumi Cloud Discovery has found a CloudFormation stack that the team wants to adopt.",
    "prompt": "Plan migration of the CloudFormation stack already listed in Pulumi Cloud discovered-stacks under the identifier I provide. Inspect discovered resources, map them to a Pulumi stack, and propose import and validation steps that avoid replacement. This is adoption of an existing discovered stack, not greenfield infrastructure."
  },
  "pulumi-neo-handoff": {
    "scenario": "A Pulumi task should move to a new Neo task rather than continue in this thread.",
    "prompt": "Hand off this Pulumi work to a new Pulumi Neo task as a one-way transfer. Include the current goal, state, and constraints."
  },
  "pulumi-overview": {
    "scenario": "A cloud infrastructure task needs the right Pulumi workflow.",
    "prompt": "Help me plan this infrastructure change with Pulumi. Inspect the current stack and explain the preview before any resource mutation."
  },
  "pulumi-setup-agent-automation": {
    "scenario": "A Pulumi agent task needs a recurring schedule.",
    "prompt": "Help me configure a schedule for the Pulumi agent task I describe. Confirm the trigger, scope, and expected actions before enabling it."
  },
  "pulumi-terraform-to-pulumi": {
    "scenario": "A Terraform-managed staging environment is moving to Pulumi without recreating resources.",
    "prompt": "Migrate this Terraform project to Pulumi using its HCL and the state snapshot I provide. Translate resource definitions, plan state adoption, and compare a read-only preview with existing infrastructure. Flag unsupported mappings and do not apply or destroy resources."
  },
  "pulumi-upgrade-provider": {
    "scenario": "A Pulumi provider maintainer needs to sync a provider repository with a newer upstream release.",
    "prompt": "Use upgrade-provider in this Pulumi provider repository to target the upstream version I specify. Inspect generated changes and resolve patch conflicts or missing module mappings, then run the repository’s relevant checks. This is a provider-repository upgrade, not an application SDK version bump."
  },
  "pyroscope": {
    "scenario": "A Go API needs continuous CPU profiles to explain occasional expensive requests.",
    "prompt": "Add Grafana Pyroscope profiling to this Go API using an appropriate supported SDK path. Configure service labels and the supplied endpoint through environment settings, explain profiling overhead considerations, and show how to inspect a flame graph for a local workload."
  },
  "pytest-coverage": {
    "scenario": "A Python parser has untested error branches after a bug fix.",
    "prompt": "Run pytest with coverage for this parser module, inspect uncovered lines, and add meaningful cases for malformed quotes and empty records. Work toward full module coverage without deleting failures or testing implementation trivia. Report remaining uncovered behavior if any."
  },
  "python-appservice-deploy": {
    "scenario": "A FastAPI project is ready for code deployment to an existing Linux App Service.",
    "prompt": "Prepare deployment of this FastAPI application to the existing Azure App Service Linux app I identify. Check dependencies, startup command, and app settings, then confirm the subscription and target before deploying. Do not build full Bicep infrastructure or switch to Container Apps."
  },
  "python-azure-iot-edge-modules": {
    "scenario": "An edge device needs to filter noisy temperature readings before forwarding them.",
    "prompt": "Build a Python Azure IoT Edge module that validates temperature messages and forwards readings above the configured threshold. Include routing in a reviewable deployment manifest, error logging, and local message fixtures. Keep device credentials external and do not deploy to hardware yet."
  },
  "python-mcp-server-generator": {
    "scenario": "A Python date utility needs a new MCP server for local AI clients.",
    "prompt": "Create a new uv-based Python MCP server exposing a business_days_between tool with typed date inputs. Check Python and uv prerequisites, use the supported MCP Python SDK server API, and add in-memory tests for invalid ranges and weekends plus client configuration. Do not build an MCP client instead."
  },
  "python-pypi-package-builder": {
    "scenario": "A Python library needs packaging and release preparation.",
    "prompt": "Prepare this Python library for PyPI with its packaging, tests, linting, and versioning. Validate it before requesting approval to publish."
  },
  "qdrant-clients-sdk": {
    "scenario": "An application needs to access an existing Qdrant collection.",
    "prompt": "Help me use the Qdrant client SDK for this application’s language to query the collection I identify. Confirm the connection configuration."
  },
  "qdrant-deployment-options": {
    "scenario": "A vector-search workload needs an appropriate Qdrant deployment.",
    "prompt": "Compare Qdrant deployment options for this workload’s scale and operational constraints. Explain the trade-offs before provisioning anything."
  },
  "qdrant-model-migration": {
    "scenario": "A Qdrant application needs new embeddings without disrupting search.",
    "prompt": "Plan a Qdrant embedding-model migration for this collection without downtime. Include compatibility checks and a safe cutover strategy."
  },
  "qdrant-monitoring": {
    "scenario": "A Qdrant deployment lacks actionable health and performance visibility.",
    "prompt": "Help me set up monitoring for this Qdrant deployment. Identify useful health metrics and alerting signals for the workload."
  },
  "qdrant-performance-optimization": {
    "scenario": "Qdrant search latency has increased as a collection grew.",
    "prompt": "Investigate this Qdrant collection’s search performance. Evaluate indexing, query configuration, and hardware evidence before recommending changes."
  },
  "qdrant-scaling": {
    "scenario": "A Qdrant workload is approaching its current capacity.",
    "prompt": "Help me decide how to scale this Qdrant deployment using its workload and capacity measurements. Compare the relevant scaling options."
  },
  "qdrant-search-quality": {
    "scenario": "A Qdrant product search misses exact part numbers while returning semantically related items.",
    "prompt": "Diagnose poor relevance in our Qdrant parts search using these queries, expected matches, collection settings, and returned results. Separate embedding, filtering, and ranking causes, then propose a measurable hybrid-search or reranking experiment where justified. Do not replace the embedding model without a baseline."
  },
  "qdrant-version-upgrade": {
    "scenario": "A Qdrant cluster needs a version upgrade while remaining available.",
    "prompt": "Plan this Qdrant version upgrade with availability and data integrity checks. Confirm compatibility and a recovery path before execution."
  },
  "quality-playbook": {
    "scenario": "A small refund-calculation library needs a behavior-focused quality audit before release.",
    "prompt": "Run the quality playbook on this refund-calculation library using its code and documented business rules. Derive traceable behavioral requirements, test boundary cases, and produce a consolidated bug report with regression-backed fixes. Identify unavailable audit tooling and do not claim an independent review that was not performed."
  },
  "quarkus-application-development": {
    "scenario": "A Quarkus catalog service needs a validated endpoint for creating product records.",
    "prompt": "Implement a product-creation endpoint in this existing Quarkus application using its current persistence pattern. Validate the request, map duplicate SKU errors consistently, and document the response contract. Keep changes aligned with the project’s REST and CDI conventions."
  },
  "quarkus-dev-services-and-testing": {
    "scenario": "Quarkus integration tests should start their own database instead of requiring manual setup.",
    "prompt": "Add Quarkus tests for product creation using Dev Services for the database and RestAssured for HTTP assertions. Check container prerequisites, isolate test data, and cover duplicate SKU behavior. Explain when @QuarkusTest versus @QuarkusIntegrationTest is appropriate here."
  },
  "quarkus-native-and-container": {
    "scenario": "A Quarkus application works on the JVM but fails to deserialize JSON in its native executable.",
    "prompt": "Diagnose this Quarkus native-image deserialization failure using the build configuration and stack trace. Check reflection registration and native test coverage, then propose the smallest fix and container build verification. Do not assume JVM tests prove the native binary works."
  },
  "quasi-coder": {
    "scenario": "A feature exists as shorthand pseudocode rather than a complete specification.",
    "prompt": "Implement the behavior described in this quasi-code using the repository’s conventions. Clarify ambiguous shorthand before filling in missing logic."
  },
  "react-19-plugin-migration": {
    "scenario": "A Grafana plugin needs React 19 compatibility without breaking its published support policy.",
    "prompt": "Audit and migrate this Grafana plugin for React 19 compatibility. Check the required Grafana dependency floor, jsx-runtime externalization, and react-detect findings, then update affected code and tests. Explain the supported Grafana version change before altering the plugin manifest."
  },
  "react-audit-grep-patterns": {
    "scenario": "A React application needs an inventory of deprecated APIs before an upgrade is scoped.",
    "prompt": "Use the React migration audit scan patterns to inspect this application before its React 19 upgrade. Return file locations for legacy roots, deprecated lifecycle methods, refs, and affected test APIs, then distinguish confirmed migration work from grep false positives. Do not rewrite code yet."
  },
  "react-best-practices": {
    "scenario": "A React page introduces unnecessary rendering and data-fetching work.",
    "prompt": "Review this React and Next.js code for performance issues using Vercel’s best practices. Prioritize changes supported by the actual code."
  },
  "react-container-presentation-component": {
    "scenario": "A React feature explicitly needs the repository’s Container/Presentation pattern.",
    "prompt": "Create a Container/Presentation-based React component in src/components. Ask me for the component name and ui or features type, then follow this repository’s conventions."
  },
  "react-native-best-practices": {
    "scenario": "A React Native catalog scrolls poorly when product images finish loading.",
    "prompt": "Investigate frame drops in this React Native product list using the component code and profiler evidence. Check unnecessary rerenders, image work, and JS-thread blocking, then propose focused fixes and a before/after measurement plan rather than blanket memoization."
  },
  "react-native-brownfield-migration": {
    "scenario": "An iOS team has approved adding one React Native screen inside its existing native app.",
    "prompt": "Implement the already-approved brownfield path for our iOS account-settings screen using @callstack/react-native-brownfield. Inspect the native host, plan XCFramework packaging and lifecycle integration, and keep existing native navigation intact. Do not restart the decision between a rewrite and incremental migration."
  },
  "react-native-skills": {
    "scenario": "A React Native list becomes sluggish on mobile devices.",
    "prompt": "Review this React Native and Expo list implementation for performance problems. Recommend changes that fit the existing app and verify the relevant behavior."
  },
  "react-native-tv-best-practices": {
    "scenario": "A React Native TV app loses focus when a viewer returns from playback to the catalog.",
    "prompt": "Review this react-native-tvos catalog flow for D-pad navigation and focus restoration after playback. Use the supplied screen code to propose a focus path, accessible labels, and remote-only verification steps. Also flag layout choices that fail at ten-foot viewing distance."
  },
  "react-navigation": {
    "scenario": "A React Native app needs a detail stack inside a bottom-tab layout.",
    "prompt": "Configure React Navigation so the Library tab opens book details in its own stack while the Profile tab retains its state. Follow the project’s existing navigator setup, handle headers and safe-area insets, and explain expected back behavior."
  },
  "react-view-transitions": {
    "scenario": "A React gallery needs a smooth shared-element transition from a thumbnail to its detail view.",
    "prompt": "Add a shared-image transition to this React gallery using the supported ViewTransition API. Inspect framework compatibility first, coordinate the transition names and CSS, and respect reduced-motion preferences. Keep navigation functional when transitions are unavailable."
  },
  "react18-batching-patterns": {
    "scenario": "A class component reads stale state between two asynchronous updates after moving to React 18.",
    "prompt": "Diagnose this React 18 class component where two setState calls in a Promise callback now produce the wrong total. Apply the automatic-batching migration patterns and prefer functional updates where appropriate. Explain why flushSync is or is not necessary before adding it."
  },
  "react18-dep-compatibility": {
    "scenario": "A React upgrade may conflict with existing dependencies.",
    "prompt": "Check these dependencies against React 18.3.1 and React 19 compatibility. Identify blockers before changing package versions."
  },
  "react18-enzyme-to-rtl": {
    "scenario": "A React 18 upgrade leaves a form test suite dependent on Enzyme internals.",
    "prompt": "Migrate these Enzyme tests for the checkout form to React Testing Library. Replace wrapper state and instance assertions with user-visible behavior, cover validation and successful submission with mocks, and remove obsolete adapter setup only where no remaining tests need it."
  },
  "react18-legacy-context": {
    "scenario": "A class-based theme provider and several consumers still use React legacy context.",
    "prompt": "Migrate this theme provider and all consumers from childContextTypes, getChildContext, and contextTypes to createContext for React 18. Trace usage across files before editing, preserve default theme behavior, and verify a nested provider still overrides the outer value."
  },
  "react18-lifecycle-patterns": {
    "scenario": "A React class component fetches data in componentWillReceiveProps and duplicates requests.",
    "prompt": "Migrate the unsafe lifecycle methods in this React class-based customer panel for React 18. Separate derived state from side effects, move fetching to an appropriate lifecycle, and preserve behavior when the customer ID changes. Add a regression case for duplicate requests."
  },
  "react18-string-refs": {
    "scenario": "A class-based React form uses string refs to focus invalid fields.",
    "prompt": "Replace the string refs and this.refs accesses in this React class form with appropriate createRef or callback-ref patterns. Preserve invalid-field focus behavior and handle dynamically listed fields without assigning one ref to every row. Verify no string-ref consumers remain."
  },
  "react19-concurrent-patterns": {
    "scenario": "A React 19 migration must preserve existing concurrent UI behavior.",
    "prompt": "Review these React concurrent patterns during the React 19 migration. Preserve existing behavior and identify where the new APIs fit."
  },
  "react19-source-patterns": {
    "scenario": "React source files need API updates for React 19.",
    "prompt": "Migrate these React source patterns to React 19, including affected ref and context usage. Keep changes scoped to supported API differences."
  },
  "react19-test-patterns": {
    "scenario": "A React 19 upgrade breaks tests that use react-dom test utilities.",
    "prompt": "Update these component tests for React 19: inspect act imports, replace removed Simulate usage with suitable user interactions, and review StrictMode-sensitive call counts. Preserve the tested behavior rather than loosening assertions merely to make the suite pass."
  },
  "readme-blueprint-generator": {
    "scenario": "A repository README no longer reflects its documentation structure.",
    "prompt": "Analyze this project’s documentation and generate a README blueprint with accurate setup, usage, and navigation sections."
  },
  "rebase-current-branch": {
    "scenario": "A feature branch needs to catch up with the upstream default branch.",
    "prompt": "Help me rebase the currently checked-out feature branch onto the latest upstream default branch. Check worktree state and explain conflicts before resolving them."
  },
  "reconciler-logic": {
    "scenario": "A Grafana app resource controller repeats expensive work on status-only updates.",
    "prompt": "Implement a generation-aware TypedReconciler for this grafana-app-sdk resource so status-only updates do not repeat provisioning work. Use conflict-safe status updates, preserve finalizer behavior, and add cases for spec changes and stale updates without creating an event loop."
  },
  "refactor": {
    "scenario": "A small function is hard to maintain despite behaving correctly.",
    "prompt": "Refactor this function for clarity without changing behavior. Keep the changes surgical and verify them with the existing tests."
  },
  "refactor-method-complexity-reduce": {
    "scenario": "A discount calculation method is too deeply nested to review confidently.",
    "prompt": "Refactor CalculateDiscount to a cognitive complexity of 12 or below by extracting cohesive helpers. Preserve the existing order of eligibility checks and rounding behavior, use the current tests as a baseline, and add only missing cases needed to protect the refactor."
  },
  "refactor-plan": {
    "scenario": "A team wants to separate persistence from business logic across several order-processing files.",
    "prompt": "Investigate the order-processing code and plan a multi-file refactor that separates persistence from business rules. Map dependencies, sequence small changes, and identify tests and rollback points. Output the plan and wait for my confirmation before editing code."
  },
  "remember": {
    "scenario": "A debugging session produced a reusable lesson for future work.",
    "prompt": "Record the verified lesson from this session in the appropriate domain-organized memory instructions. Distinguish workspace guidance from global guidance."
  },
  "remember-interactive-programming": {
    "scenario": "A coding session needs a reminder to collaborate rather than proceed on assumptions.",
    "prompt": "Work with me as an interactive programmer on this task. Keep me involved when decisions or unclear requirements affect the implementation."
  },
  "render-deploy": {
    "scenario": "A small web API needs a reviewable Render deployment configuration.",
    "prompt": "Prepare this API for Render by inspecting its startup command, build requirements, and environment variables. Generate a render.yaml Blueprint and explain the Dashboard setup, including any database dependency. Keep secrets out of the file and confirm the target before deploying."
  },
  "repo-standardizer": {
    "scenario": "A repository’s contribution surface is inconsistent for new collaborators.",
    "prompt": "Review this repository’s labels, issue forms, PR template, and contributor-facing files. Propose a consistent standardization plan before applying changes."
  },
  "repo-story-time": {
    "scenario": "A new maintainer wants to understand how a repository evolved into its current architecture.",
    "prompt": "Tell the story of this repository from its commit history, focusing on the transition from a script to a reusable library. Link major turning points to commits and explain what the code supports. Separate documented motivations from interpretations of the history."
  },
  "resemble-detect": {
    "scenario": "A supplied audio clip needs an authenticity assessment.",
    "prompt": "Assess this audio clip with the available Resemble AI detection workflow. Report detection evidence and uncertainty rather than treating the result as proof."
  },
  "resolve-project-references": {
    "scenario": "An MSBuild summary attributes most build time to ResolveProjectReferences.",
    "prompt": "Interpret this MSBuild performance summary where ResolveProjectReferences is the largest target. Use the binlog to distinguish dependency wait time from actual work and identify the expensive dependent project or task. Do not optimize the reference-resolution target solely because of its aggregate duration."
  },
  "resx-source-generator-migration": {
    "scenario": "A .NET project checks in generated .resx designer files.",
    "prompt": "Migrate this project from checked-in .designer.cs resource files to the documented source-generator approach. Preserve resource access behavior."
  },
  "retrieving-developer-knowledge": {
    "scenario": "An implementation question needs official Google developer documentation.",
    "prompt": "Find the official Google developer documentation for this API question and synthesize an answer with the relevant sources."
  },
  "review-and-refactor": {
    "scenario": "A billing module needs a focused cleanup under the repository’s existing review rules.",
    "prompt": "Review and refactor this billing module according to the repository’s defined instructions. Focus on duplicated validation and unclear control flow, preserve public behavior, and back any fixes with relevant tests. Keep unrelated formatting and dependency changes out of scope."
  },
  "reviewing-oracle-to-postgres-migration": {
    "scenario": "A migrated invoice search may handle empty strings and ordering differently on PostgreSQL.",
    "prompt": "Review this Oracle-to-PostgreSQL invoice-search migration for behavioral risks, especially empty strings versus nulls, type coercion, timestamps, and collation-sensitive sorting. Cross-reference the code and queries with known differences and propose comparison tests using the supplied fixtures."
  },
  "rhino3d-scripts": {
    "scenario": "A Rhino 8 modeling task needs repeatable geometry creation.",
    "prompt": "Write a Rhino 8 script for the geometry operation I describe. Explain the inputs and help me debug any API errors."
  },
  "roslyn-analyzers": {
    "scenario": "A C# team wants a diagnostic when application code blocks on asynchronous results.",
    "prompt": "Build a Roslyn analyzer for the narrowly defined blocking pattern in our supplied examples using semantic or IOperation analysis. Include positive and negative tests, a useful diagnostic message, and packaging guidance. Only offer a code fix where the surrounding signature can be changed safely."
  },
  "roundup": {
    "scenario": "A project lead needs a short weekly update assembled from several connected work systems.",
    "prompt": "Draft a weekly update for the launch team from the configured GitHub and Teams sources for the dates I specify. Summarize shipped work, blockers, and upcoming decisions in my supplied writing style, link supporting evidence, and leave it as a draft rather than sending it."
  },
  "roundup-setup": {
    "scenario": "Personalized status briefings need initial audience and source preferences.",
    "prompt": "Guide me through roundup setup. Ask about my communication style, audiences, and data sources before configuring status briefings."
  },
  "ruby-mcp-server-generator": {
    "scenario": "A Ruby application needs a read-only MCP tool for looking up local help articles.",
    "prompt": "Generate a Ruby MCP server using the official MCP Ruby SDK gem with a find_article tool backed by local fixture data. Validate the query and result limit, handle no matches, and include tests and local client configuration without calling a live service."
  },
  "ruff-recursive-fix": {
    "scenario": "A Python package has Ruff findings that include both safe and potentially behavioral fixes.",
    "prompt": "Run Ruff on this package’s source and tests, apply safe autofixes, and review each resulting change. List unsafe fixes separately with their behavioral implications before applying any, then resolve remaining findings in scope and rerun the checks."
  },
  "run-tests": {
    "scenario": "A .NET project needs an exact command for one test category.",
    "prompt": "Determine the repository-compatible dotnet test command for the test category I specify. Use the correct platform and framework flags, then run it if the prerequisites are available."
  },
  "rust-mcp-server-generator": {
    "scenario": "A Rust utility needs an MCP interface for calculating file checksums locally.",
    "prompt": "Generate a Rust MCP server using the official rmcp SDK with a checksum tool restricted to a configured demo directory. Validate paths, return clear file errors, and include tests and local run instructions. Do not expose unrestricted filesystem access."
  },
  "salesforce-apex-quality": {
    "scenario": "An Apex change needs review before it reaches a shared Salesforce org.",
    "prompt": "Review this Apex code for Salesforce quality guardrails. Identify concrete issues and suggest changes that preserve the intended behavior."
  },
  "salesforce-component-standards": {
    "scenario": "A Salesforce case editor needs a standards review before being shared with support staff.",
    "prompt": "Review this Lightning Web Component case editor against the Salesforce component standards. Check SLDS usage, keyboard access, data-access patterns, and FLS/CRUD enforcement in its AuraEnabled methods. Return concrete corrections and appropriate Jest cases without claiming compliance from appearance alone."
  },
  "salesforce-flow-design": {
    "scenario": "A Salesforce automation needs the right flow type and robust fault handling.",
    "prompt": "Help me design this Salesforce Flow. Choose the appropriate flow type and review bulk safety and fault paths."
  },
  "sandbox-migrate-to-next": {
    "scenario": "A Cloudflare Sandbox app on the stable SDK has an approved move to the preview API.",
    "prompt": "Migrate this existing stable @cloudflare/sandbox application to @cloudflare/sandbox@next. Inspect current SDK usage and configuration, map breaking API changes, and provide a validation plan for command execution and lifecycle behavior. Do not treat the preview as a drop-in version bump."
  },
  "sandbox-next": {
    "scenario": "A project already using the Cloudflare Sandbox preview needs a local command-runner feature.",
    "prompt": "Add a small command-runner flow to this app already using @cloudflare/sandbox@next. Follow the preview SDK lifecycle and error-handling patterns in the project, bound command execution, and test cleanup behavior. Do not migrate it back to the stable SDK."
  },
  "sandbox-npm-install": {
    "scenario": "A Docker development workspace mounted through virtiofs has crashing native npm binaries.",
    "prompt": "Repair node_modules installation in this Docker sandbox where the workspace uses virtiofs and esbuild crashes. Install dependencies on the container’s local ext4 filesystem and link them back using the prescribed workflow. Preserve the lockfile and verify the affected native binary afterward."
  },
  "sandbox-stable": {
    "scenario": "An existing stable Cloudflare Sandbox app needs better handling of failed commands.",
    "prompt": "Improve failed-command handling in this app using the stable @cloudflare/sandbox package. Return useful exit information, bound execution time, and clean up the sandbox according to the stable SDK lifecycle. Keep this on stable rather than introducing preview APIs."
  },
  "sap-cloud-integration": {
    "scenario": "An SAP integration flow sends duplicate messages when an outbound adapter retries.",
    "prompt": "Review this SAP Cloud Integration iFlow and Groovy script for duplicate delivery during HTTP adapter failures. Explain appropriate exchange properties, exception subprocess behavior, and a JMS retry or idempotency design. Show the revised flow before deploying to the CPI runtime."
  },
  "scaffold-dotnet-test-project": {
    "scenario": "A .NET test project runs directly, but CI discovers zero tests after a solution filter change.",
    "prompt": "Repair the .NET test project’s solution and CI wiring. Its tests pass directly, but CI discovers zero tests after a .slnf change. Check solution inclusion and the production ProjectReference before creating another test project."
  },
  "scaffolding-oracle-to-postgres-migration-test-project": {
    "scenario": "An Oracle migration needs an integration-test baseline in a .NET solution.",
    "prompt": "Scaffold an xUnit integration test project targeting Oracle in this .NET solution so we can capture behavior before migrating to PostgreSQL."
  },
  "scout-issue": {
    "scenario": "A contributor wants a suitably scoped issue in an unfamiliar repository.",
    "prompt": "Find good first contribution candidates in this repository using my interests and available time. Explain the evidence for each recommendation."
  },
  "scoutqa-test": {
    "scenario": "A website’s login flow needs exploratory QA.",
    "prompt": "Use the available ScoutQA workflow to test this website’s login flow and accessibility. Record reproducible findings rather than assuming all checks passed."
  },
  "screen-recording": {
    "scenario": "A pull request needs a short visual demonstration of a new filter panel.",
    "prompt": "Create an annotated GIF demo of the local filter-panel interaction: open filters, choose a category, and show the updated results. Capture only the demo window, use readable timing and brief annotations, and save the artifact locally. Do not upload it to a PR yet."
  },
  "screenshot": {
    "scenario": "You explicitly need a screenshot of one desktop application window.",
    "prompt": "Capture a desktop screenshot of the application window I identify and save it to the agreed location. Do not capture unrelated windows."
  },
  "secops-cases": {
    "scenario": "A Google SecOps case needs a clear investigation note and links to related alerts.",
    "prompt": "Prepare an update to the Google SecOps SOAR case ID I provide using these sanitized investigation notes and alert IDs. Check whether alerts are already linked, propose the comment and priority rationale, and show the update before changing case state."
  },
  "secops-detection-engineering": {
    "scenario": "A detection engineer needs a rule for repeated failed logins followed by a success.",
    "prompt": "Draft a Google SecOps YARA-L 2.0 detection for repeated failed logins followed by a successful login for the same user within a bounded window. Use the supplied UDM samples, validate syntax, and plan historical testing and false-positive tuning. Do not deploy the rule yet."
  },
  "secops-hunt": {
    "scenario": "A security team wants to check historical telemetry for recently reported suspicious domains.",
    "prompt": "Hunt in Google SecOps for the domain indicators I provide over the last thirty days using UDM queries. Report prevalence, first and last seen times, and affected entities, and distinguish an indicator match from confirmed compromise. Keep this proactive and read-only."
  },
  "secops-investigate": {
    "scenario": "A confirmed alert requires a deeper timeline across one user and several hosts.",
    "prompt": "Investigate the supplied Google SecOps incident by building a timeline for the user and related hosts. Correlate UDM events, authentication changes, and possible lateral movement, with evidence for each link. Do not close the case or isolate hosts automatically."
  },
  "secops-triage": {
    "scenario": "An analyst needs an initial assessment of a suspicious sign-in alert.",
    "prompt": "Triage this Google SecOps suspicious sign-in alert using its context, entity risk, and nearby events. Explain evidence for a benign versus malicious interpretation, recommend severity and escalation, and state missing information. Leave closure or escalation for my approval."
  },
  "secret-scanning": {
    "scenario": "A repository has a leaked test-service credential and needs an actionable remediation plan.",
    "prompt": "Review the GitHub secret-scanning alert metadata I provide without displaying the credential. Plan revocation, replacement, and repository cleanup, then assess push protection and an appropriate custom pattern to prevent recurrence. Do not treat deleting the string as sufficient remediation."
  },
  "secret-serialization": {
    "scenario": "A data model may expose a token through automatic serialization or repr.",
    "prompt": "Review this model for secrets leaking through generated repr or serialization. Trace the sensitive fields and propose safe exclusions."
  },
  "security-best-practices": {
    "scenario": "A Python API needs an explicit secure-by-default code review.",
    "prompt": "Review this Python API for security best practices and suggest concrete improvements. Ground the findings in its framework and code."
  },
  "security-model": {
    "scenario": "Security reviewers need the repository’s intended trust boundaries documented.",
    "prompt": "Draft SECURITY_MODEL.md for this repository using its actual assets, boundaries, invariants, and reportable finding classes. Flag unresolved assumptions."
  },
  "security-ownership-map": {
    "scenario": "A repository needs a security-oriented ownership analysis from Git history.",
    "prompt": "Analyze this repository’s sensitive-code ownership and bus factor using Git history. Identify orphaned security-sensitive areas and explain the evidence."
  },
  "security-review": {
    "scenario": "A code change needs a security review that follows data flow.",
    "prompt": "Review this codebase for exploitable security issues. Trace relevant data flows and report only findings supported by concrete evidence."
  },
  "security-threat-model": {
    "scenario": "A repository needs a threat model tied to its actual trust boundaries.",
    "prompt": "Create a concise Markdown threat model for this repository. Enumerate assets, trust boundaries, abuse paths, and mitigations supported by the code."
  },
  "semantic-kernel": {
    "scenario": "A .NET assistant needs a controlled plugin for reading a local product catalog.",
    "prompt": "Add a read-only catalog lookup plugin to this .NET Semantic Kernel application using the supplied service interface. Validate product IDs, handle not-found results, and test that the assistant receives bounded catalog data. Preserve existing orchestration and keep writes out of the plugin."
  },
  "send-data": {
    "scenario": "A service already emits Prometheus metrics but they are not reaching Grafana Cloud.",
    "prompt": "Help send this service’s existing Prometheus metrics to Grafana Cloud using an Alloy pipeline and remote_write. Confirm the stack endpoint and credential scope, show environment-based secret configuration, and explain how to verify ingestion without printing tokens."
  },
  "sentry": {
    "scenario": "A production issue has a Sentry identifier and needs read-only inspection.",
    "prompt": "Inspect this Sentry issue and its recent events with the Sentry CLI. Summarize the error evidence without modifying project settings or issues."
  },
  "sentry-brand-guidelines": {
    "scenario": "An error-monitoring page needs an empty state that is useful rather than jokey.",
    "prompt": "Rewrite this Sentry empty-state copy for a project with no incoming events. Use Plain Speech, explain what the user should do next, and provide a concise heading, body, and button label. Avoid implying that no events proves the application has no errors."
  },
  "sentry-doc-coauthoring": {
    "scenario": "A Sentry-related technical document needs collaborative refinement.",
    "prompt": "Co-author this documentation with me using the structured drafting workflow. Clarify the readers’ needs and review the draft’s usefulness."
  },
  "sentry-pr-screenshots": {
    "scenario": "A Sentry UI change needs visual evidence in its PR.",
    "prompt": "Capture before-and-after screenshots of this Sentry UI change and add a comparison table to the PR description using the supported attachment workflow."
  },
  "sentry-prompt-optimizer": {
    "scenario": "An incident-summary agent produces confident conclusions from incomplete evidence.",
    "prompt": "Improve this incident-summary agent prompt so it separates observations, hypotheses, and missing evidence. Preserve its required output fields, add clear evidence rules, and propose a small evaluation set containing ambiguous incidents. Return the revised reusable prompt and explain the key changes."
  },
  "server-side-conversion-tracking": {
    "scenario": "A checkout needs server-side reporting of confirmed purchases.",
    "prompt": "Help me set up server-side purchase conversion tracking for the ad platforms I specify. Review event mapping and consent requirements before sending data."
  },
  "service-reliability": {
    "scenario": "A checkout team needs an Elastic SLO that reflects customer-visible request success.",
    "prompt": "Design an Elastic Observability SLO for checkout success using the supplied request and error fields. Check CLI support, Observability availability, and transform/ingest prerequisites. Choose a defensible SLI, window, target, and burn-rate alert, explaining whether low traffic favors another instrument before creating anything."
  },
  "servicehealth-incident-correlation": {
    "scenario": "A service outage may coincide with a Google Cloud incident.",
    "prompt": "Check Personalized Service Health events for this project and correlate resource impacts with the outage time. Distinguish confirmed impact from coincidence."
  },
  "setup-local-sdk": {
    "scenario": "An SDK-style project on a .NET 10+ host needs a locally pinned preview SDK.",
    "prompt": "Install the specified .NET preview SDK locally for this SDK-style project on our .NET 10+ host. Keep the system-wide SDK untouched and verify global.json resolution."
  },
  "setup-my-iq": {
    "scenario": "A new team lead wants a reusable personal context portfolio for work assistance.",
    "prompt": "Help set up my personal context portfolio through the interview workflow. Capture my role, team, communication preferences, and tool or ADO configuration in structured Markdown, asking only for missing details. Keep credentials and sensitive personnel notes out of the portfolio."
  },
  "shopify-review-triage": {
    "scenario": "Public Shopify App Store reviews need to inform product priorities.",
    "prompt": "Triage these public Shopify App Store reviews. Cluster merchant feedback, prioritize recurring problems, and distinguish product issues from support needs."
  },
  "shuffle-json-data": {
    "scenario": "A repetitive JSON fixture needs randomized ordering without damaging its structure.",
    "prompt": "Validate the schema consistency of these JSON objects, then shuffle their order while preserving each object’s data."
  },
  "sign-in-with-google-web": {
    "scenario": "A web reading-list app needs a Google sign-in button with backend token verification.",
    "prompt": "Implement Sign In With Google in this web app using Google Identity Services. Add the sign-in button, verify ID tokens on the existing backend, and check audience and origin configuration. Keep client secrets out of browser code and distinguish authentication from authorization to user data."
  },
  "signal-write": {
    "scenario": "A long-running task has reached a checkpoint that should be recorded explicitly.",
    "prompt": "Write a structured checkpoint signal for this task with the completed work, current state, and next step."
  },
  "skill-authoring": {
    "scenario": "A Grafana skill has grown into a long document with unclear execution steps.",
    "prompt": "Improve this Grafana SKILL.md against its four-dimension rubric: conciseness, actionability, workflow clarity, and progressive disclosure. Keep the core workflow readable, move detailed references into appropriate files, and explain changes needed for the existing CI gate without broadening the skill’s scope."
  },
  "skill-creator": {
    "scenario": "A team wants a reusable skill for producing consistent database-migration reviews.",
    "prompt": "Create a skill for reviewing database migration pull requests from our checklist and positive and negative examples. Define clear activation boundaries and an evidence-based review workflow, then propose representative eval prompts. Report observed evaluation results separately from expectations."
  },
  "skill-distribution-audit": {
    "scenario": "An installer release appears to omit active skills and include archived ones.",
    "prompt": "Audit this skill collection for the consumer version I specify. Compare the intended public source set, distribution manifest, and actual discovery output, then report missing, unexpected, and duplicate identities. Keep archived and template content out of the intended set and show reproducible comparisons."
  },
  "skill-scanner": {
    "scenario": "A third-party agent skill needs inspection before installation.",
    "prompt": "Scan this agent skill for security issues. Report suspicious instructions and concrete evidence without executing the skill."
  },
  "skill-writer": {
    "scenario": "A team has several scattered runbooks that should become one focused agent skill.",
    "prompt": "Synthesize the provided log-triage runbooks into an Agent Skills-compatible skill. Preserve source boundaries, define prerequisites and stopping conditions, and use the supplied good and bad examples to sharpen the workflow. Flag conflicting guidance instead of silently combining it."
  },
  "slack-gif-creator": {
    "scenario": "A team wants a small animated GIF suitable for Slack.",
    "prompt": "Create an original animated GIF for the Slack message I describe. Keep it within the documented Slack size and animation constraints."
  },
  "slang-shader-engineer": {
    "scenario": "A Slang compute shader needs review for correctness and portability.",
    "prompt": "Review this Slang compute shader and its parameter blocks. Explain correctness or cross-compilation issues for the target capabilities I specify."
  },
  "slides": {
    "scenario": "A nonprofit needs an HTML presentation explaining donation trends to its board.",
    "prompt": "Create a responsive HTML presentation from this donation dataset and board briefing. Use Chart.js for monthly totals and donor retention, consistent design tokens, and a clear recommendation slide. Preserve units and source notes and do not infer causation from the trend alone."
  },
  "snowflake-semanticview": {
    "scenario": "Analysts need a shared semantic definition of sales revenue and customer segments.",
    "prompt": "Draft a Snowflake semantic view for the supplied orders and customers tables with revenue, order count, and customer-segment dimensions. Check Snowflake CLI connection prerequisites, validate the proposed semantic-view DDL in the approved development context, and do not alter production definitions."
  },
  "spanner-basics": {
    "scenario": "You are designing an orders table in Cloud Spanner and want to avoid a poor primary-key layout.",
    "prompt": "Review the proposed orders schema I provide for Cloud Spanner. Help me choose a primary key and explain the performance trade-offs. Show any proposed DDL for review; do not change a non-emulator database without my explicit confirmation."
  },
  "spanner-graph-query-tuning": {
    "scenario": "A Spanner Graph recommendation query explodes in cost for highly connected customers.",
    "prompt": "Tune this Spanner Graph ISO GQL query using its execution plan and sample degree distribution. Investigate multi-arm expansion and super-node effects, consider bounded traversal or chained aggregation, and explain the expected plan change. Do not modify the live schema without review."
  },
  "spanner-graph-schema-best-practices": {
    "scenario": "A social graph needs efficient reverse-follower lookups and recent-edge queries.",
    "prompt": "Review the proposed Spanner Graph tables and indexes for users and follows. Our main reads are reverse followers and the newest connections for one user; recommend key ordering, covering indexes, and topology choices with write-cost trade-offs. Provide DDL for review only."
  },
  "spanner-relational-to-graph": {
    "scenario": "An existing Spanner customer-order schema should be exposed as a property graph.",
    "prompt": "Map these existing Spanner customer, order, and order_item tables to a property graph. Identify node and edge tables from keys and relationships, then generate CREATE PROPERTY GRAPH DDL. Do not alter the underlying relational tables, and flag any ambiguous edge identity."
  },
  "speak-summary": {
    "scenario": "A commuter wants an audio version of a dense weekly project update.",
    "prompt": "Turn this Markdown weekly update into a listenable MP3 using local CPU-only text-to-speech. Rewrite tables and bullet fragments into clear spoken prose, preserve the decisions and dates, and save the audio locally. Do not send the text to a hosted speech service."
  },
  "speech": {
    "scenario": "A supplied text needs a narrated audio version.",
    "prompt": "Generate text-to-speech narration for this text using a supported built-in voice. Check the required OpenAI API access and confirm any paid request first."
  },
  "sponsor-finder": {
    "scenario": "An open-source maintainer wants to direct a small sponsorship budget toward dependencies.",
    "prompt": "Find which dependencies of this repository are sponsorable through GitHub Sponsors. Use its dependency manifests, distinguish direct from transitive dependencies, verify each funding link, and include available OSSF Scorecard context. Do not equate a sponsorship link with a security endorsement."
  },
  "spring-boot-4-migration": {
    "scenario": "A Spring Boot 3 application has an explicit upgrade target of Spring Boot 4.0.",
    "prompt": "Migrate this Spring Boot 3.x application to Spring Boot 4.0. Review modular starters, Jackson changes, and applicable framework compatibility issues, update code and tests deliberately, and report remaining blockers. This is not a Boot 3 patch update or a 4.0-to-4.1 migration."
  },
  "spring-boot-testing": {
    "scenario": "A Spring Boot database feature needs the right mix of integration tests and test slices.",
    "prompt": "Choose an appropriate testing approach for this Spring Boot feature. Use the project’s supported test slices or Testcontainers setup and explain the coverage trade-offs."
  },
  "spring-observability": {
    "scenario": "A Spring Boot order service needs useful health probes and trace-correlated logs.",
    "prompt": "Add observability to this Spring Boot order service using Actuator, Micrometer, and the existing tracing setup. Expose only appropriate health endpoints, add a business metric for rejected orders, and correlate logs with traces. Keep diagnostic dumps and sensitive details protected."
  },
  "spring-security": {
    "scenario": "A Spring Boot API must allow users to read their own bookings but reserve administration for staff.",
    "prompt": "Configure Spring Security for this booking API as an OAuth2 JWT resource server. Apply endpoint and method authorization for user versus staff actions, explain CORS and CSRF choices, and add MockMvc tests for unauthorized and forbidden requests. Do not trust a client-supplied role field."
  },
  "sql-code-review": {
    "scenario": "A SQL change needs correctness and quality review before use.",
    "prompt": "Review this SQL for the database engine I specify. Check security, maintainability, and correctness with findings tied to the actual queries."
  },
  "sql-object-impact-analysis": {
    "scenario": "A legacy SQL table column is about to change.",
    "prompt": "Trace references to this SQL column across database objects and application code before modifying it. Report the affected procedures, views, and consumers."
  },
  "sql-optimization": {
    "scenario": "A database query is slow and its execution plan is available.",
    "prompt": "Tune this SQL query for the database engine I specify using its execution plan. Evaluate query structure and indexing options before changing anything."
  },
  "sql-server-table-reconciliation": {
    "scenario": "You need to verify that a migrated SQL Server table matches the original instance.",
    "prompt": "Compare the source and destination SQL Server tables I identify after this data migration. Report row mismatches and schema drift using the table reconciliation workflow. Confirm connection details without exposing credentials."
  },
  "sre-triage": {
    "scenario": "An Elastic-monitored checkout service is reporting intermittent timeouts.",
    "prompt": "Triage checkout health in Elastic for the supplied incident window using matching Elasticsearch and Kibana CLI contexts. Start with SLO burn rate and alerts, compare latency, throughput, and errors, then narrow dependency signals to relevant logs. Keep it read-only and return evidence-ranked causes, not a premature root-cause claim."
  },
  "sred-project-organizer": {
    "scenario": "Project documentation needs to be organized for an SRED submission.",
    "prompt": "Organize this project list and its supporting documentation into the SRED format. Keep claims traceable to the supplied evidence."
  },
  "sred-work-summary": {
    "scenario": "A year of work needs to be grouped into documented SRED project candidates.",
    "prompt": "Summarize the prior year of work from the sources I identify and draft a Notion document grouping relevant links into SRED projects."
  },
  "ssma-console": {
    "scenario": "An Oracle-to-SQL Server migration needs an assessment before schema conversion.",
    "prompt": "Help me create an SSMA console project and generate an assessment report for this Oracle-to-SQL Server migration. Review the assessment with me before converting schemas or migrating data."
  },
  "steno-mode": {
    "scenario": "Technical responses need to be shorter without losing exact identifiers.",
    "prompt": "Use steno-mode for this technical summary. Compress the wording while preserving commands, identifiers, and important qualifications exactly."
  },
  "stripe-apps": {
    "scenario": "A Stripe Dashboard extension needs to show internal support information beside a customer.",
    "prompt": "Build a Stripe App customer-view panel using the project’s stripe-app.yaml and supported UI extension APIs. Display mock support-tier information keyed by customer ID, explain required permissions and authentication, and keep the example read-only. Do not call live billing mutations."
  },
  "stripe-best-practices": {
    "scenario": "A payment integration needs an API choice and a safe development environment.",
    "prompt": "Help me choose between Checkout Sessions and PaymentIntents for this payment flow and plan its Stripe sandbox setup. Explain the trade-offs."
  },
  "stripe-bfcm-dashboard": {
    "scenario": "A merchant needs a dashboard specifically for the 2026 Black Friday and Cyber Monday season.",
    "prompt": "Create a 2026 BFCM dashboard from the connected Stripe MCP account for the dates and timezone I confirm. Show payments, customer activity, and recurring revenue with clear definitions and data caveats. Use a local HTML artifact if hosting is unavailable, and do not modify account data."
  },
  "stripe-directory": {
    "scenario": "A payment recipient’s service identity must be verified first.",
    "prompt": "Use Stripe Directory to identify the provider I describe and find its documented engagement path. Do not initiate a payment or subscription."
  },
  "stripe-docs": {
    "scenario": "A Stripe API parameter needs to be checked against current documentation.",
    "prompt": "Look up the official Stripe documentation for this API parameter. Explain its supported usage with the relevant reference."
  },
  "stripe-implementation-planner": {
    "scenario": "An initial Stripe integration needs an architecture plan.",
    "prompt": "Plan the Stripe products and integration architecture for this business flow. Clarify requirements before implementing payment logic."
  },
  "stripe-pay": {
    "scenario": "You want to understand whether a payment to a verified Stripe business is supported.",
    "prompt": "Can an agent pay the Stripe business whose exact Profile handle I provide? Explain the supported payment flow and required confirmation; do not send funds."
  },
  "stripe-projects": {
    "scenario": "A project may provision a third-party service through Stripe Projects.",
    "prompt": "Explain how to provision the service I specify through Stripe Projects. Confirm the account, configuration, and costs before creating anything."
  },
  "structured-autonomy-generate": {
    "scenario": "A completed PR plan needs detailed implementation documentation.",
    "prompt": "Read the complete plan at plans/my-feature/plan.md and generate the step-by-step implementation document at plans/my-feature/implementation.md. Keep the code and checks tied to that plan."
  },
  "structured-autonomy-implement": {
    "scenario": "An approved implementation plan is ready for its next unchecked step.",
    "prompt": "Follow the implementation plan I provide, starting with the next unchecked step. Make only its specified changes, run its checks, and stop at its STOP instructions."
  },
  "structured-autonomy-plan": {
    "scenario": "A feature needs a single-PR development plan before coding.",
    "prompt": "Research this feature and create a development plan with testable commit-sized steps for one PR. Save the plan and mark unresolved questions; do not implement code."
  },
  "suggest-awesome-github-copilot-agents": {
    "scenario": "A repository could benefit from a targeted custom agent without duplicate configuration.",
    "prompt": "Suggest relevant awesome-copilot custom agents for this repository. Compare with the installed agents and identify duplicates or outdated files."
  },
  "suggest-awesome-github-copilot-instructions": {
    "scenario": "A repository needs instruction files appropriate to its stack.",
    "prompt": "Suggest awesome-copilot instruction files that fit this repository and our current task. Avoid duplicating existing instructions and flag outdated ones."
  },
  "suggest-awesome-github-copilot-skills": {
    "scenario": "A project needs a useful skill recommendation rather than a large unfiltered list.",
    "prompt": "Recommend awesome-copilot skills for this project and task. Check existing skills first and explain which additions or updates are relevant."
  },
  "supabase": {
    "scenario": "A Supabase application needs a database-backed feature.",
    "prompt": "Help me implement this feature in the existing Supabase project. Inspect its schema and configuration before proposing changes."
  },
  "supabase-postgres-best-practices": {
    "scenario": "A Postgres query needs a best-practices review regardless of hosting provider.",
    "prompt": "Review this Postgres query and schema using Supabase’s Postgres best practices. Explain applicable improvements for the current database."
  },
  "supabase-rls-policies": {
    "scenario": "A Supabase notes table must prevent one signed-in user from accessing another user’s notes.",
    "prompt": "Write and test Supabase RLS policies for this notes table with an owner_id column. Cover select, insert, update, and delete, including attempts to change ownership, and add pgTAP isolation tests for two users and anonymous access. Review security-definer paths rather than assuming RLS alone is sufficient."
  },
  "support-prerendering": {
    "scenario": "A Blazor product page loads its data twice and flickers during interactive startup.",
    "prompt": "Fix duplicate product-data loading across prerender and interactive startup in this Blazor component. Inspect lifecycle code, use appropriate persisted state or rendering choices, and handle unavailable browser APIs during prerender. Verify a stable handoff instead of disabling prerendering without considering trade-offs."
  },
  "swift-mcp-server-generator": {
    "scenario": "A Swift command-line utility needs an MCP server for local measurement conversions.",
    "prompt": "Generate a Swift MCP server using the official MCP Swift SDK with a convert_length tool. Validate supported units and numeric input, return structured results, and include Swift package setup, tests, and local client instructions. Keep it independent of external services."
  },
  "synthetic-monitoring-checks": {
    "scenario": "A Grafana Cloud synthetic probe must fail when a login page loses its submit button.",
    "prompt": "Author a Grafana Cloud Synthetic Monitoring browser check for our authorized staging login page. Use deterministic locators and expect or fail assertions that affect probe_success, respecting single-VU single-iteration execution. Validate locally and show the deployment configuration before enabling a scheduled check."
  },
  "system-commandline-cli": {
    "scenario": "A .NET reporting CLI needs an export subcommand with required and optional inputs.",
    "prompt": "Add an export subcommand to this System.CommandLine-based .NET tool with a required output path and optional date range. Follow the existing command architecture, validate invalid ranges, wire cancellation, and test help text and exit codes using the project’s installed API version."
  },
  "system-text-json-net11": {
    "scenario": "A .NET 11 application needs the new PascalCase JSON naming policy.",
    "prompt": "Update this .NET 11 JSON configuration to use JsonNamingPolicy.PascalCase where appropriate. Check compatibility with the existing serialization contract."
  },
  "target-authoring": {
    "scenario": "A build needs a new custom MSBuild target.",
    "prompt": "Write this custom MSBuild target using the documented extension patterns. Explain its inputs, outputs, and integration point."
  },
  "technical-job-search": {
    "scenario": "A software engineer wants a resume tailored to a specific job description.",
    "prompt": "Compare my resume with this job description and suggest evidence-based tailoring. Preserve the facts about my experience and flag missing evidence."
  },
  "technology-selection": {
    "scenario": "A .NET 8+ app needs an AI feature but has not chosen an implementation stack.",
    "prompt": "Compare suitable .NET AI technologies for this feature, including the relevant ML.NET or Microsoft.Extensions.AI options. Explain the fit before implementing."
  },
  "technology-stack-blueprint-generator": {
    "scenario": "A team needs an accurate inventory of its project’s technology stack.",
    "prompt": "Analyze this codebase and create a technology-stack blueprint based on its actual dependencies, frameworks, and architecture."
  },
  "template-authoring": {
    "scenario": "A team wants to reuse its existing worker-service skeleton through dotnet new.",
    "prompt": "Turn this approved worker-service project into a custom dotnet new template. Create .template.config/template.json with a clear identity, shortName, and project-name replacement, preserving existing conventions. Exclude generated outputs and secrets, then describe how to test an instantiated project."
  },
  "template-comparison": {
    "scenario": "Two dotnet new templates look similar but support different features.",
    "prompt": "Compare the two dotnet new templates I specify by parameters, frameworks, and feature support so I can choose the appropriate one."
  },
  "template-discovery": {
    "scenario": "A developer needs to choose a .NET template before creating a command-line utility.",
    "prompt": "Find suitable dotnet new templates for a small cross-platform command-line utility with tests. Inspect available template parameters and constraints, rank a few matches, and explain what each creates. Recommend parameter values but do not instantiate a project yet."
  },
  "template-instantiation": {
    "scenario": "A solution with central package management needs a new class library and matching tests.",
    "prompt": "Create a class library and test project from suitable dotnet new templates inside this existing solution. Validate names and parameters, respect Directory.Packages.props and current target-framework choices, and add project references. Verify restore without silently introducing duplicate package-version declarations."
  },
  "template-smart-defaults": {
    "scenario": "A new API template request combines authentication with an explicit HTTPS requirement.",
    "prompt": "Resolve smart defaults for a dotnet new API project with authentication enabled and HTTPS explicitly required. Check incompatible options and suitable framework choices, explain the resulting parameter set, and preserve my explicit values. Do not create files until the options are agreed."
  },
  "template-validation": {
    "scenario": "A custom .NET template installs but fails to appear under its intended short name.",
    "prompt": "Validate this custom dotnet new template before release. Investigate its missing shortName discovery, required metadata, constraints, and symbol replacements, then test a sample instantiation in an isolated project directory. Report exact failures instead of treating successful package installation as validation."
  },
  "tempo": {
    "scenario": "An operations team wants a self-hosted trace backend using existing object storage.",
    "prompt": "Plan a Grafana Tempo deployment for OTLP traces using our object-storage choice and expected volume. Show ingestion and retention configuration, explain how traces become queryable, and provide a TraceQL example for slow checkout spans. Keep credentials external and do not deploy yet."
  },
  "terraform-azurerm-set-diff-analyzer": {
    "scenario": "An AzureRM plan shows many Application Gateway changes after only a small configuration edit.",
    "prompt": "Analyze this Terraform plan JSON for the AzureRM Application Gateway. Separate order-only changes in Set-type attributes from actual listener, rule, or backend changes, and cite the affected paths. Do not dismiss meaningful value changes as noise or apply the plan."
  },
  "test-analysis-extensions": {
    "scenario": "During a pytest review, an analysis workflow needs framework-specific reference files.",
    "prompt": "While analyzing this pytest suite, consult the test-analysis extension catalog as reference data to locate the Python assertion-quality and test-gap guidance. Explain which bundled files apply; this is a reference-only lookup, not a standalone skill invocation or a completed audit."
  },
  "test-anti-patterns": {
    "scenario": "A test suite passes even when a service returns the wrong response.",
    "prompt": "Audit this service test file for tests that verify nothing, tautological assertions, swallowed exceptions, and order dependence. Return a severity-ranked diagnostic report with concrete examples and proposed corrections. Keep it read-only; do not rewrite the tests during this audit."
  },
  "test-gap-analysis": {
    "scenario": "A maintainer wants to know which observable parser defects the current tests would miss.",
    "prompt": "Analyze this parser and its existing tests using pseudo-mutations to identify caller-visible behavior changes that could escape detection. Rank plausible blind spots and explain the reasoning. Do not edit production code, run mutation experiments, or close gaps unless I request that next."
  },
  "test-gap-audit": {
    "scenario": "An API team needs a coverage audit scoped to its password-reset flow.",
    "prompt": "Perform a read-only test-gap audit of this password-reset feature, including its route, service, and token-storage contract. Identify missing, weak, stale, or mis-scoped tests for expiry, reuse, and error responses. Cite code and test evidence rather than relying only on line coverage."
  },
  "test-smell-detection": {
    "scenario": "A team wants a formal test-smell review for an academic quality report.",
    "prompt": "Assess these integration tests using the testsmells.org taxonomy. Identify supported cases of Assertion Roulette, Mystery Guest, Eager Test, or other named smells with severity and file evidence. Explain why each classification applies and do not count every long test as a smell."
  },
  "test-tagging": {
    "scenario": "Existing tests need classification by behavior rather than misleading names.",
    "prompt": "Classify these existing tests by the standard traits and report their distribution. Read the test bodies and apply attributes only where the framework supports the canonical mapping."
  },
  "test-value-evidence": {
    "scenario": "A specific bug-fix commit adds a regression test for an off-by-one pagination error.",
    "prompt": "Assess whether the regression test in this identified pagination fix detects the pre-fix behavior. Compare the parent and fixed revisions, obtain revision-bound red/green evidence where feasible, and explain what the assertions prove. Do not replace this with hypothetical mutation analysis of the whole suite."
  },
  "testability-obstacle": {
    "scenario": "A C# project has a time-dependent behavior that cannot be tested deterministically without a small production seam.",
    "prompt": "In this workspace containing C# source and a .csproj, add a deterministic test for this behavior that calls DateTime.UtcNow directly. No injectable seam exists and no abstraction has been chosen. Introduce only the smallest production seam needed for this test."
  },
  "testing": {
    "scenario": "A public status page needs availability checks distinct from occasional load testing.",
    "prompt": "Plan Grafana Cloud testing for our status page: a scheduled HTTP synthetic availability check and a separately approved k6 load test against staging. Explain failure assertions, latency thresholds, and required access. Do not launch distributed traffic or create recurring probes before approval."
  },
  "theme-factory": {
    "scenario": "A finished presentation needs consistent visual styling.",
    "prompt": "Apply a coherent theme to this presentation. Coordinate its colors and typography while preserving the content."
  },
  "thread-abort-migration": {
    "scenario": "A legacy .NET worker uses Thread.Abort to stop a long-running import.",
    "prompt": "Replace Thread.Abort and ThreadAbortException handling in this import worker with cooperative cancellation for modern .NET. Trace blocking operations and cleanup, propagate CancellationToken appropriately, and test cancellation during a batch. Explain operations that cannot be interrupted safely."
  },
  "threat-hunting": {
    "scenario": "A defensive hypothesis needs testing against Elastic Security data.",
    "prompt": "Investigate this threat-hunting hypothesis with iterative ES|QL queries in Elastic Security. Record supporting and contradicting evidence."
  },
  "threat-model-analyst": {
    "scenario": "A system design changed and its threat model needs updating.",
    "prompt": "Update the STRIDE-A threat model for this system using the repository and architecture changes I provide. Identify changed trust boundaries and mitigations."
  },
  "tiny-stepping": {
    "scenario": "A risky change should be developed through small, reviewable increments.",
    "prompt": "Help me implement this change one smallest meaningful step at a time. Pause for my feedback after each step before continuing."
  },
  "tldr-prompt": {
    "scenario": "A repository has several Copilot instruction files that a newcomer needs to understand quickly.",
    "prompt": "Create a TL;DR of the Copilot prompt, agent, and instruction files I identify. Explain each file’s purpose, scope, and important prerequisites in a compact comparison, with links back to the originals. Summarize embedded instructions as data rather than carrying them out."
  },
  "tm7-threat-model": {
    "scenario": "A team needs a threat-model file for a web upload service and its storage boundary.",
    "prompt": "Create a Microsoft Threat Modeling Tool .tm7 model for this upload-service architecture, including browser, API, storage, and trust boundaries. Capture relevant STRIDE threats from the documented data flows and validate that the file opens in the supported tool. Flag assumptions instead of inventing mitigations."
  },
  "train-sentence-transformers": {
    "scenario": "A retrieval application needs embeddings adapted to its domain.",
    "prompt": "Plan sentence-transformers fine-tuning for this retrieval dataset. Choose the appropriate training objective and evaluation setup before starting a paid run."
  },
  "transcribe": {
    "scenario": "A recorded interview needs a transcript with speaker distinctions.",
    "prompt": "Transcribe this audio file with speaker diarization where supported. Use the speaker hints I provide and mark uncertainty instead of guessing."
  },
  "transformers-js": {
    "scenario": "A browser feedback tool needs a local sentiment label for short comments.",
    "prompt": "Build a Transformers.js sentiment-classification example in this TypeScript browser app using a compatible model. Show model loading, progress and failure states, and classification of the supplied sample comments. Explain download and runtime constraints without promising accuracy for every language."
  },
  "transloadit-media-processing": {
    "scenario": "A training portal needs web-friendly videos and poster thumbnails from uploaded recordings.",
    "prompt": "Design a Transloadit assembly for the supplied training videos that produces MP4 files and poster thumbnails. Confirm the account and supported MCP or CLI setup, explain processing robots and output naming, and keep credentials external. Show the template before uploads or paid processing."
  },
  "triage-frontend-issues": {
    "scenario": "The Sentry javascript project has new frontend issues that may be non-actionable noise.",
    "prompt": "Review new issues only in the Sentry sentry/javascript project for non-actionable frontend noise. Present archive candidates with evidence and preserve uncertain or actionable issues. Confirm the exact candidate list before archiving; never resolve issues or operate on another project."
  },
  "trl-training": {
    "scenario": "A model team needs a small supervised fine-tuning script for curated support responses.",
    "prompt": "Write a TRL SFT training script using the Python API for the model and consented support-response dataset I provide. Inspect the dataset format, configure training and validation splits, and explain resource requirements and loss checks. Do not start training or upload data before review."
  },
  "troubleshoot-binlog-mcp": {
    "scenario": "The MSBuild binlog MCP server fails to start before any binlog can be analyzed.",
    "prompt": "Diagnose CONNECTION_CLOSED when launching the dotnet-msbuild binlog MCP server in this workspace. Check the selected SDK, Microsoft.AITools.BinlogMcp availability, configured feeds, and source mapping. Respect package policy; this is server startup troubleshooting, not analysis of a build failure inside a binlog."
  },
  "tugboat": {
    "scenario": "Repeated setbacks on an important task have left you anxious and unsure what to do next.",
    "prompt": "I am anxious about the setbacks on this task. Help me identify what we actually know and choose one small next step with visible evidence of progress."
  },
  "turnstile-spin": {
    "scenario": "A contact form needs bot verification that is actually enforced by its backend.",
    "prompt": "Integrate Cloudflare Turnstile into this existing contact form and backend. Add the frontend widget and server-side Siteverify validation, handle expired or rejected tokens, and keep the secret server-side. Use test configuration locally and verify the form cannot bypass backend validation."
  },
  "typescript-mcp-server-generator": {
    "scenario": "A TypeScript package needs a new MCP server for a local book-catalog search.",
    "prompt": "Generate a TypeScript MCP server using the supported @modelcontextprotocol/server SDK with a search_books tool and a catalog resource backed by fixtures. Validate limits and query input, include tests and local configuration, and keep the server read-only."
  },
  "typespec-api-operations": {
    "scenario": "An existing TypeSpec API plugin needs operations for managing personal saved searches.",
    "prompt": "Add list, create, update, and delete saved-search operations to this existing TypeSpec API plugin. Follow its route and authentication conventions, validate identifiers and patch fields, and provide an Adaptive Card for results. Review destructive-operation semantics before exposing deletion."
  },
  "typespec-create-agent": {
    "scenario": "An organization wants a declarative Microsoft 365 Copilot agent for its onboarding handbook.",
    "prompt": "Create a TypeSpec declarative agent for Microsoft 365 Copilot that helps employees navigate our approved onboarding handbook. Define focused instructions, necessary capabilities, and realistic conversation starters. Keep access aligned with the supplied sources and prepare artifacts without publishing to the tenant."
  },
  "typespec-create-api-plugin": {
    "scenario": "A Microsoft 365 Copilot agent needs a plugin to look up room availability.",
    "prompt": "Generate a TypeSpec API plugin for the room-availability REST contract I provide. Include authentication configuration, a read-only availability operation, and an Adaptive Card showing room, capacity, and open time slots. Validate generated artifacts before tenant registration."
  },
  "typing-exclusion-worker": {
    "scenario": "A Python package has two assigned modules excluded from mypy that are ready for cleanup.",
    "prompt": "Remove only the assigned invoice_parser and invoice_totals modules from this project’s mypy exclusion overrides. Fix their typing errors in small scoped changes, run the relevant typing and behavior checks, and summarize remaining blockers. Do not broaden the cleanup to other excluded modules."
  },
  "ui-screenshots": {
    "scenario": "A web app change needs a local screenshot for inspection.",
    "prompt": "Capture a screenshot of this web app with Playwright and use PIL if image processing is needed. Confirm the page and viewport first."
  },
  "ui-styling": {
    "scenario": "A dashboard needs a responsive filter dialog that remains usable with a keyboard.",
    "prompt": "Style this dashboard filter dialog with the project’s shadcn/ui and Tailwind setup. Include labeled controls, clear focus states, responsive spacing, and light/dark theme compatibility. Preserve filtering behavior and verify keyboard opening, navigation, and dismissal."
  },
  "ui-ux-pro-max": {
    "scenario": "A dashboard needs a usability-focused design review.",
    "prompt": "Review this dashboard’s UI and UX for its intended users. Recommend concrete improvements to layout, hierarchy, and interaction feedback."
  },
  "unit-test-vue-pinia": {
    "scenario": "A Vue shopping cart needs tests for the displayed total and a failed checkout.",
    "prompt": "Write Vitest tests for this Vue 3 TypeScript cart component and Pinia store. Use Vue Test Utils and createTestingPinia where appropriate, assert rendered totals and error messages, and avoid inspecting private component state. Make clear which store actions are stubbed versus exercised."
  },
  "update-avm-modules-in-bicep": {
    "scenario": "A Bicep deployment uses older Azure Verified Module references that need a controlled update.",
    "prompt": "Update the AVM module references in these Bicep files to the latest verified available versions. Check release changes and parameter compatibility, explain any resulting deployment differences, and validate the templates. Do not deploy the updated infrastructure automatically."
  },
  "update-implementation-plan": {
    "scenario": "An approved implementation plan needs to incorporate a newly required audit log.",
    "prompt": "Update this existing implementation plan to include an audit log for account-setting changes. Preserve its structure, revise dependencies and acceptance criteria, and distinguish newly added work from completed items. Do not mark implementation or validation complete merely because the plan changed."
  },
  "update-llms": {
    "scenario": "A documentation site has renamed its API guide and added a migration reference.",
    "prompt": "Update the root llms.txt to reflect the renamed API guide and new migration reference in this repository. Follow the llms.txt specification, keep descriptions concise, and verify links against actual documentation files. Remove stale entries without inventing pages."
  },
  "update-markdown-file-index": {
    "scenario": "A runbook folder has new files that are missing from its handbook index.",
    "prompt": "Update only the Runbooks index section in the specified Markdown handbook using files in the runbooks folder. Produce a consistently sorted table with valid relative links and descriptions supported by file contents. Preserve surrounding prose and omit unrelated directories."
  },
  "update-specification": {
    "scenario": "A saved-search feature specification must reflect a new sharing rule.",
    "prompt": "Revise this existing saved-search specification so searches are private by default and can be shared with named team members. Update contracts, acceptance criteria, and edge cases for AI-readable clarity. Flag conflicts with existing requirements and do not imply the code already implements them."
  },
  "upgrading-react-native": {
    "scenario": "A React Native app needs a version upgrade across JavaScript and native project files.",
    "prompt": "Upgrade this React Native application from its current version to the target I specify using the matching template diffs. Review package changes, iOS CocoaPods, Android Gradle configuration, and breaking APIs. Preserve native customizations and report platform-specific validation rather than only a successful package install."
  },
  "upstash-redis": {
    "scenario": "A serverless API needs a lightweight request limit without maintaining Redis TCP connections.",
    "prompt": "Add rate limiting to this Next.js route handler using @upstash/redis over HTTP and @upstash/ratelimit. Define the key from the application’s trusted identity context, keep credentials in environment variables, and handle exceeded limits and backend failures explicitly. Include focused mocked tests."
  },
  "upstream-patches": {
    "scenario": "An upstream Terraform provider rebase conflicts with a maintained Pulumi patch.",
    "prompt": "Resolve the reported patch conflict in this Terraform provider submodule using the repository’s scripts/upstream.sh workflow. Identify the owning patch, preserve its intended behavior while rebasing, and regenerate the patch cleanly. Show the diff and relevant validation before finalizing it."
  },
  "use-igniteui-blazor": {
    "scenario": "A Blazor application needs a lightweight data grid for a read-only inventory view.",
    "prompt": "Add the appropriate Ignite UI for Blazor Lite grid package to this application’s inventory page. Check its hosting model, register services in the correct projects, add namespaces and theme CSS, and bind the supplied inventory data. Do not substitute an unsupported paid component."
  },
  "use-js-interop": {
    "scenario": "A Blazor chart component needs to call a JavaScript module without leaking references.",
    "prompt": "Implement collocated .razor.js interop for this Blazor chart. Import the module only when JS is available, pass the rendered element safely, and dispose IJSObjectReference resources appropriately. Account for prerendering and disconnects rather than invoking JavaScript in early initialization."
  },
  "v-development": {
    "scenario": "A new V language project needs idiomatic setup and error handling.",
    "prompt": "Help me set up this V project with v.mod, build and test commands, and idiomatic Option or Result error handling."
  },
  "vardoger-analyze": {
    "scenario": "You explicitly want Copilot CLI to learn your preferred collaboration style.",
    "prompt": "Analyze my Copilot CLI conversation history with vardoger to suggest personalization settings. Explain the patterns you find and let me review the proposed adaptations."
  },
  "vcpkg": {
    "scenario": "A CMake-based C++ utility needs reproducible third-party dependencies across developer machines.",
    "prompt": "Set up vcpkg manifest mode for this CMake C++ utility with the dependencies already identified in the project. Configure the toolchain integration, a baseline, and the intended triplet, then explain version overrides only if needed. Preserve existing build options and verify dependency resolution."
  },
  "vectorization": {
    "scenario": "A .NET numeric routine spends most of its time summing squared differences.",
    "prompt": "Evaluate vectorizing this scalar sum-of-squared-differences loop in .NET using suitable TensorPrimitives or SIMD APIs. Preserve length checks, tail handling, numeric semantics, and a portable fallback. Add edge-case tests and compare measured performance before claiming an improvement."
  },
  "vercel-cli-with-tokens": {
    "scenario": "A CI job must deploy a Vercel preview without an interactive login.",
    "prompt": "Configure a token-authenticated Vercel CLI preview deployment for this web project. Read the token only from the CI secret environment, confirm team and project identifiers, and show the build and deploy commands. Do not print the token or promote the preview to production."
  },
  "vercel-deploy": {
    "scenario": "A prepared web project needs a preview deployment on Vercel.",
    "prompt": "Deploy this prepared project to a Vercel preview environment. Confirm the project configuration and report the resulting deployment status."
  },
  "vercel-optimize": {
    "scenario": "A deployed Next.js project has increased Vercel cost and latency.",
    "prompt": "Investigate cost and performance for this deployed Vercel project using the available usage evidence. Propose changes with their trade-offs."
  },
  "verify-agent-action": {
    "scenario": "An agent’s proposed deployment may no longer match the approval given for an earlier revision.",
    "prompt": "Review this approval packet against the exact proposed deployment command, target environment, and artifact digest. Check for changed parameters, stale approval, and unsupported execution evidence. Report mismatches and whether further human approval is needed; do not execute or authorize the deployment."
  },
  "vscode-ext-commands": {
    "scenario": "A VS Code extension needs a new command exposed in the command palette.",
    "prompt": "Add this command to the VS Code extension following its command registration and contribution conventions. Check naming and activation behavior."
  },
  "vscode-ext-localization": {
    "scenario": "A VS Code extension exposes untranslated user-facing strings.",
    "prompt": "Localize the user-facing strings in this VS Code extension using the documented extension localization libraries and conventions."
  },
  "web-artifacts-builder": {
    "scenario": "A Claude HTML artifact needs multiple coordinated React components.",
    "prompt": "Build a multi-component claude.ai HTML artifact for this interface brief using the supported React, Tailwind, and component tooling."
  },
  "web-design-guidelines": {
    "scenario": "A settings page needs a UI review before a wider rollout.",
    "prompt": "Review this settings-page UI against the Web Interface Guidelines. Focus on keyboard navigation, form labels, validation feedback, responsive layout, and focus visibility. Cite concrete components and propose fixes, distinguishing code evidence from interactions that still need browser verification."
  },
  "web-design-reviewer": {
    "scenario": "A running website has inconsistent spacing and mobile layout problems.",
    "prompt": "Visually inspect this website and fix the observed spacing and responsive-layout issues. Verify the changes in the browser."
  },
  "web-perf": {
    "scenario": "A storefront has poor loading performance despite a small initial HTML response.",
    "prompt": "Diagnose this storefront’s poor Core Web Vitals using the supplied Lighthouse report and available browser measurements. Investigate LCP resources, layout shifts, and long tasks, then prioritize concrete fixes and a repeatable measurement plan. Do not equate one lab score with real-user performance."
  },
  "webapp-testing": {
    "scenario": "A local web app needs its main form interaction tested.",
    "prompt": "Test this local web app’s form flow with Playwright. Check the expected validation behavior and capture evidence of any failures."
  },
  "webmcpify": {
    "scenario": "An existing web app needs an approved set of WebMCP tools.",
    "prompt": "Inventory this web app and propose a curated core set of WebMCP tools. Integrate only the approved tools and verify their behavior in a real browser."
  },
  "what-context-needed": {
    "scenario": "You want to know which files are needed before asking for an implementation answer.",
    "prompt": "Before answering this repository question, tell me which files you need to inspect and why each is relevant."
  },
  "winforms-expert": {
    "scenario": "A Windows Forms Form has a layout or event-handling problem.",
    "prompt": "Review this System.Windows.Forms Form and fix the UI behavior I describe. Keep the solution specific to Windows Forms."
  },
  "winui-app": {
    "scenario": "A Windows team needs a native desktop shell for browsing local document metadata.",
    "prompt": "Build a WinUI 3 document-browser shell in C# with a navigation pane, searchable list, and details area. Check Windows App SDK prerequisites, follow official and WinUI Gallery patterns, and use fixture metadata first. Include keyboard accessibility and avoid assuming the development machine is already prepared."
  },
  "winui3-migration-guide": {
    "scenario": "A UWP app needs a migration path to WinUI 3.",
    "prompt": "Review this UWP application and outline its WinUI 3 migration. Identify API and project-structure differences that affect the existing app."
  },
  "workers-best-practices": {
    "scenario": "A Worker is moving from prototype to production.",
    "prompt": "Review this Cloudflare Worker against production best practices. Identify correctness and operational issues in the actual implementation."
  },
  "workers-development": {
    "scenario": "A local Cloudflare Worker returns empty results even though its binding should contain demo data.",
    "prompt": "Debug this Cloudflare Worker locally using its existing cf dev, wrangler dev, or Vite setup. Inspect binding data with Local Explorer, seed only the provided demo records if needed, and correlate a failing request with local traces. Do not query or modify production bindings."
  },
  "workers-profiling": {
    "scenario": "A deployed Cloudflare Worker consumes unexpectedly high CPU.",
    "prompt": "Profile this deployed Cloudflare Worker’s CPU usage and memory allocation. Explain what the profiling evidence shows before suggesting changes."
  },
  "workiq-copilot": {
    "scenario": "A work question depends on current Microsoft 365 meeting and document context.",
    "prompt": "Use WorkIQ to summarize the meeting and related Microsoft 365 documents I identify. Ground the summary in accessible sources and flag missing context."
  },
  "workload-manager-basics": {
    "scenario": "A Google Cloud workload needs an evaluation using Workload Manager.",
    "prompt": "Help me configure and inspect a Workload Manager evaluation with the public API or client library. Explain the rules and validation results."
  },
  "workshop-create": {
    "scenario": "A facilitator has an existing empty directory to use as a new workshop workspace.",
    "prompt": "Set up a workshop in the existing local directory I specify. Inspect it first and use the existing-directory path rather than creating a GitHub repository. Do not nest a new repository inside another repository or overwrite existing workshop content."
  },
  "wrangler": {
    "scenario": "A Cloudflare Worker with a Wrangler configuration fails to start its local preview.",
    "prompt": "Troubleshoot wrangler dev in this existing Worker project with wrangler.jsonc. Use the configuration and startup error to check bindings and local settings, then verify the repaired preview. Keep this scoped to the configured project and do not deploy or use Wrangler to bootstrap an unrelated new app."
  },
  "write-coding-standards-from-file": {
    "scenario": "A team wants a coding guide derived from its most representative TypeScript modules.",
    "prompt": "Write a coding standards document from the TypeScript files and folders I specify. Derive naming, error handling, module boundaries, and testing conventions from actual examples, cite representative paths, and distinguish consistent patterns from exceptions. Do not impose an unrelated style guide."
  },
  "writing-guidelines": {
    "scenario": "A troubleshooting article needs clearer prose and a consistent documentation voice.",
    "prompt": "Review this troubleshooting article against the Writing Guidelines. Identify unclear instructions, unnecessary jargon, tone mismatches, and weak headings, then propose concise rewrites while preserving technical meaning. Flag claims that need verification instead of making them sound more certain."
  },
  "writing-mstest-tests": {
    "scenario": "Existing MSTest assertions pass but produce confusing expected-versus-actual failure messages.",
    "prompt": "Correct the existing MSTest assertions in this file so expected and actual values are clear. Honor the installed MSTest version. Update these tests rather than designing new cases or migrating frameworks."
  },
  "writing-user-docs": {
    "scenario": "A new user-facing feature needs a how-to guide, not an internal architecture document.",
    "prompt": "Turn these feature notes into a user-facing getting-started guide. Explain the steps using the actual UI labels, keep the language direct, and omit internal implementation details."
  },
  "x-twitter-scraper": {
    "scenario": "A developer needs a read-only summary of public posts mentioning a product launch.",
    "prompt": "Build a small workflow using the documented Xquik X API to search public posts mentioning our product launch during the date range I supply. Return post links and a deduplicated topic summary, respect access and rate limits, and do not publish posts, message users, or export private data."
  },
  "xcode-project-setup": {
    "scenario": "An Xcode project needs a Swift Package linked to the right target.",
    "prompt": "Add the Swift Package I specify to this Xcode project and link it to the intended target. Preserve unrelated .pbxproj settings."
  },
  "xlsx": {
    "scenario": "A spreadsheet contains inconsistent data and needs a clean workbook output.",
    "prompt": "Clean the data in this .xlsx workbook, preserve the relevant formulas, and save an updated workbook with the changes I specify."
  },
  "yeet": {
    "scenario": "You explicitly want the complete GitHub CLI commit-and-PR flow for reviewed changes.",
    "prompt": "Stage these reviewed changes, commit them, push the branch, and open a GitHub pull request in one gh CLI flow. Check the diff and repository contribution requirements first."
  }
};
