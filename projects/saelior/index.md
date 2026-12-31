# Saelior

Saelior is my agentic business platform, in development. The idea: you say what you want done, Saelior finds the approved workflow for it and attaches an AI agent, and people approve the decisions that matter.

By: Savi Saluwadana
Canonical page: https://savisaluwadana.github.io/projects/saelior/
Reviewed: 2026-12-31

## The problem

Business work often crosses departmental boundaries. Information, approvals and operational tools are fragmented across systems. Saelior explores how agents and structured workflows can coordinate work without removing human accountability.

## How it is meant to work

| Step | What happens |
| --- | --- |
| Ask | Someone describes the result they need, such as fewer invoice corrections. |
| Match | Saelior looks for a workflow the business has already approved. |
| Run | It sets up the workflow and attaches an agent with the right context and permitted tools. |
| Approve | A person reviews the decisions that matter, and each result can be traced back to its decision. |

This describes the design. The demos on the website use fictional data and do not run live agents.

## What you can try today

The [Saelior website](https://saelior.com/) has a Studio for designing agent workflows on a node canvas and exporting them as PDF, SVG, JSON or Markdown.

## Architecture direction

| Layer | Responsibility |
| --- | --- |
| Department context | Organize work around business functions and their responsibilities. |
| Agents and tools | Connect task-oriented agents to permitted capabilities and relevant business context. |
| Workflow coordination | Represent work, dependencies and handoffs between departments. |
| Human review | Keep consequential decisions subject to explicit human oversight. |

The intended architecture separates orchestration and business authority. This is a product direction, not a claim that every runtime component is implemented or deployed.

## Engineering questions

- How should workflows preserve state, support retries and avoid duplicate side effects?
- How should tool permissions be enforced independently of model-generated requests?
- How can teams inspect execution, human decisions and outcomes?
- How can the same platform support different departmental workflows without hard-coding business rules?

Read [agentic systems architecture](https://savisaluwadana.github.io/engineering/agentic-systems/) and [durable agentic workflows](https://savisaluwadana.github.io/insights/durable-agentic-workflows/) for related engineering principles.

## Current status and evidence

The platform is in development. The public website presents the product direction and illustrative workflows; it does not show live customers or production use.

Visit the [official Saelior website](https://saelior.com/) for the public product overview. Source code is not listed as public in this portfolio.
