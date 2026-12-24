# Engineering insights by Savi Saluwadana

Original technical notes on software architecture, Go, PostgreSQL, platform engineering, MCP and durable agentic systems.

Canonical: https://savisaluwadana.github.io/insights/

- [MCP Permission Boundaries: Keep Agent Tools Behind the Application API](https://savisaluwadana.github.io/insights/mcp-permission-boundaries/): A practical architecture for MCP tools: authenticate at the application boundary, keep authorization in domain services, record state in the system of record, and require approval for consequential actions.
- [Durable Agentic Workflows: State, Idempotency and Human Approval](https://savisaluwadana.github.io/insights/durable-agentic-workflows/): How to design agentic workflows that survive retries and failures: persist state, separate proposals from side effects, make mutations idempotent, and model human approval explicitly.
- [Go Modular Monolith Architecture for SaaS: Boundaries Before Microservices](https://savisaluwadana.github.io/insights/go-modular-monolith-saas/): A practical way to structure a Go SaaS backend as a modular monolith: organize by domain, keep transactions local, separate workers and integrations, and extract services only when operational boundaries justify it.
- [Platform Engineering: Build a Paved Road Without Hiding the System](https://savisaluwadana.github.io/insights/platform-engineering-paved-road/): A platform engineering design principle: automate common delivery paths while keeping ownership, state, observability and escape hatches visible enough for engineers to debug and extend the platform.
- [PostgreSQL Multi-Tenancy: Define Authorization Boundaries Before Schema Tricks](https://savisaluwadana.github.io/insights/postgres-multitenancy-boundaries/): A practical approach to PostgreSQL multi-tenancy: resolve tenant context early, scope every domain operation, enforce ownership consistently, and use database isolation as defense in depth rather than the only authorization layer.

- [Offline-First Sync: Queues, Conflicts and Recovery](https://savisaluwadana.github.io/insights/offline-first-sync/): Design offline-first mobile and desktop sync using durable queues, version checks, conflict handling and an authoritative backend.
- [Concurrent Booking: Prevent Overselling with Transactions](https://savisaluwadana.github.io/insights/concurrent-booking/): Prevent overselling in booking systems using atomic capacity checks, database transactions, uniqueness constraints and safe retries.

## Writing and community profiles

- [Medium](https://medium.com/@savisaluwadana): Long-form technical articles.
- [daily.dev](https://daily.dev/savisaluwadana): Developer community and activity.
- [Substack](https://savisaluwadana.substack.com): Newsletter.
- [DEV Community](https://dev.to/savi_saluwadana): Developer articles and discussions.
- [Site feed](https://savisaluwadana.github.io/feed.xml)

## Selected articles on Medium

- [Demystifying Spring Boot: A Practical Guide to Layered Architecture](https://medium.com/@savisaluwadana/demystifying-spring-boot-a-practical-guide-to-layered-architecture-15affdf915d6) (2026-02-01)
- [A Bit of Cloud Native Development](https://medium.com/@savisaluwadana/a-bit-of-cloud-native-development-2150a606114c) (2025-10-21)

## Related references

- [Software architecture reference](https://savisaluwadana.github.io/engineering/)
- [Agentic systems architecture](https://savisaluwadana.github.io/engineering/agentic-systems/)
- [Product directory](https://savisaluwadana.github.io/products/)
- [Public source index](https://savisaluwadana.github.io/open-source/)

## Proposed articles (not published)

- **From Property Management OS: Why Agent Tools Should Use Application Permissions** — A project-backed note on routing tool actions through authenticated domain APIs rather than a second access path.
- **From FreshPick: Recurring Orders Are Not Recurring Payments** — How I separated repeat delivery scheduling from payment capture and what that leaves unfinished.
- **From Pain-Point-Analyzer: Building a Research Tool That Runs Locally** — A look at the Rust API, local data layer and the trade-offs between the web and desktop editions.
- **What a Deployment Contract Should Tell Developers** — A tool-neutral exploration of build inputs, configuration, ownership, health and failure signals.
- **CI/CD Is Not the Same as a Reliable Deployment** — A tool-neutral exploration of the gap between passing checks and operating a diagnosable deployment.

## Agent infrastructure and reliability

- [AI Agent Harness Architecture: Beyond the Model](https://savisaluwadana.github.io/insights/ai-agent-harness-architecture/) — Design an AI agent harness with bounded execution, tool policy, durable state, sandboxing and explicit evaluation.
- [The Bounded Agent Loop: Plan, Act, Observe, Stop](https://savisaluwadana.github.io/insights/bounded-agent-loop/) — Understand how to implement a bounded AI agent loop with tool validation, progress checks, retries, approvals and explicit termination.
- [Evaluating AI Agents: Outcomes, Traces and Safety](https://savisaluwadana.github.io/insights/agent-evaluation-observability/) — Build repeatable AI agent evaluations using outcome assertions, tool traces, failure fixtures, cost budgets and safety checks.
