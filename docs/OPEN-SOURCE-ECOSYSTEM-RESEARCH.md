# AI Creative OS Open-Source Ecosystem Research

Date checked: 2026-12-08. Research only: nothing installed, deployed, or changed in the MVP.
Licence notes are technical screening, not legal advice; re-read the exact release licence before adoption.

## Summary ranking

| Project | Rank | Role if adopted | Main caution |
|---|---|---|---|
| LiteLLM | A Strong candidate | Provider-independent LLM gateway, virtual keys, budgets, fallbacks | MIT core, commercial enterprise directory; Python service + Postgres for enforcement |
| Activepieces | B Useful later | Visual automation and connector pieces/MCP | MIT community core, commercial enterprise features; another full platform to operate |
| mcp-use | B Useful later | TypeScript/Python MCP server/app framework | Only needed when exposing MCP apps/tools; not a workflow or credential platform by itself |
| Temporal | B Useful later | Durable long-running jobs/workflows | MIT and powerful, but operationally heavy for early stage |
| Kestra | B Useful later | Declarative scheduled/event orchestration | Apache-2.0 core; RBAC/SSO/audit/multi-tenancy in Enterprise |
| Open Agent Connector | C Not suitable now | Small MCP/REST connector layer | Very new/small project found; overlaps Activepieces and mcp-use |
| Goosio | C Not suitable / unidentified | Unknown | No official repository confidently identified from the name alone |

## Project notes

### 1. Goosio — C
No official GitHub repository was confidently identified for "Goosio" in this check. Without an
exact owner/repository URL, licence, activity, self-hosting, security, tenant isolation, and
redistribution rights are unverified. Do not adopt until the owner supplies the exact repository.

### 2. Open Agent Connector — C
The exact-name repository found was Anil-matcha/open-agent-connector, Apache-2.0, described as a
self-hosted alternative for AI agent integrations over MCP or REST. Public signals indicate a very
new/small project, so production maturity, OAuth depth, tenant isolation, credential storage, and
maintenance are not proven enough for AI Creative OS. It overlaps Activepieces connector pieces and
mcp-use MCP tooling. Embedding/redistribution is permitted by Apache-2.0 with notices, but project
risk is the blocker, not licence.

### 3. Activepieces — B
Official repository: activepieces/activepieces. Community Edition is MIT; enterprise features under
packages/ee are commercial. Self-hosting uses Docker/Kubernetes with Postgres and Redis in
production. It is genuinely free for the MIT core without mandatory subscription, but SSO, audit,
embedding/enterprise deployment features may require paid plans. TypeScript pieces and MCP exposure
fit Next.js/React well as a separate service. Multi-user exists, but enterprise-grade tenant controls
must be checked feature by feature. Credentials/OAuth are handled by pieces/connections, yet AI
Creative OS should still keep its own tenant authorization boundary. MIT core may be embedded or
redistributed with notices; enterprise code may not.

### 4. LiteLLM — A
Official repository: BerriAI/litellm. Core outside enterprise/ is MIT; enterprise directory is
commercial. Self-hosted proxy is free without mandatory subscription; model provider usage and
hosting still cost money unless local/free models are used. Minimum small deployment is roughly
1 vCPU/4 GB RAM, Docker, and Postgres when virtual keys/budgets must be enforced. OpenAI-compatible
HTTP API fits Next.js easily; Python SDK is optional. Virtual keys, users, teams, budgets, rate
limits, fallbacks, and spend tracking support multi-user design, while SSO/SCIM/audit/secret-manager
features may be enterprise. Provider credentials stay server-side in the gateway. MIT core may be
embedded/redistributed with notices; avoid enterprise code unless licensed. Pin versions and review
security advisories because the project moves fast.

### 5. mcp-use — B
Official repository: mcp-use/mcp-use. MIT licence, active TypeScript/Python framework for MCP servers
and MCP apps, with SDKs, inspector, React widget support, and optional hosted deployment. It is free
to self-host/use without mandatory subscription; hosting and model/tool costs remain separate.
Node.js/TypeScript fit is strong for Next.js/React. It is a framework, not a complete multi-tenant
SaaS: authentication, tenant isolation, OAuth credential storage, quotas, and audit must be built
around it. MIT permits embedding/redistribution with notices.

### 6. Temporal — B
Official repository: temporalio/temporal. MIT licence, free self-hosting, no mandatory subscription.
Production self-hosting needs Temporal Service plus PostgreSQL/MySQL/Cassandra, workers, monitoring,
backups, and a configured Authorizer; without one, default authorization is permissive. TypeScript
SDK fits Next.js backend/worker architecture, but workflow code must be deterministic and side
effects belong in activities. Namespaces isolate executions, but namespace-per-tenant and custom
authorization design are required for SaaS. Temporal does not manage third-party OAuth credentials.
MIT permits embedding/redistribution with notices. Best later for durable rendering/generation jobs,
not for the current MVP.

### 7. Kestra — B
Official repository: kestra-io/kestra. Apache-2.0 open-source core, free self-hosting, no mandatory
subscription for OSS. Docker/Kubernetes deployment with Postgres/MySQL and storage; small VPS can
run a single node, but production workers, backups, and monitoring add cost. REST API and SDKs
including JavaScript fit Next.js as an external orchestrator. OSS authentication is limited;
RBAC, SSO, audit logs, multi-tenancy, and advanced secrets/governance are Enterprise features.
Apache-2.0 permits embedding/redistribution with notices. It overlaps Temporal and Activepieces as
an orchestration layer, so choose only one primary workflow engine.

## Overlap map

- Connector/integration layer: Activepieces vs Open Agent Connector. Choose Activepieces if a visual
  connector platform is needed; skip Open Agent Connector now.
- MCP app/tool framework: mcp-use. It complements, but does not replace, connector credential vaults.
- LLM provider gateway: LiteLLM only. Do not build a second provider router.
- Durable workflow/orchestration: Temporal vs Kestra vs Activepieces flows. Choose one primary:
  Temporal for code-first durable jobs, Kestra for declarative scheduled/event pipelines, or
  Activepieces for user-facing visual automations.
- Credential/OAuth boundary: none should be trusted blindly as the SaaS tenant boundary. AI Creative
  OS must own user/org authorization, encrypted credential references, audit, and quota enforcement.

## Smallest recommended future stack

1. Keep current Next.js/React app and FFmpeg/Remotion rendering.
2. Add LiteLLM only when multiple AI providers, BYOK, budgets, or fallbacks are needed.
3. Add one workflow engine later: Temporal for durable render/generation jobs, or Activepieces if
   visual automations/connectors become the product surface. Do not add both initially.
4. Add mcp-use only when AI Creative OS must expose MCP tools/apps to external agents.
5. Skip Goosio until identified, skip Open Agent Connector now, and defer Kestra unless declarative
   data/event orchestration becomes a clear requirement.

No paid services or billing activation are recommended at this stage.
