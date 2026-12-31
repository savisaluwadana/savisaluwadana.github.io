# Travrenzo

Travrenzo is an agentic e-commerce platform, starting with clothing and fashion retailers. It gives a shop its own online store and an AI agent that checks real stock and prices, prepares the cart and hands the conversation to staff when it needs a person.

By: Savi Saluwadana
Canonical page: https://savisaluwadana.github.io/projects/travrenzo/
Reviewed: 2026-12-31

## The problem

Small retailers sell through chat. The same questions about size, stock and price repeat all day, good leads wait too long, and a generic bot guesses when it should check the stock or ask a person.

## How it is built

| Part | Responsibility |
| --- | --- |
| Shopping agent | Answers questions from the shop’s own catalogue, recommends products and prepares carts. Customers confirm orders themselves. |
| FastAPI gateway | Receives messages and runs the agent for the right business. |
| Tenant MCP tools | Give each business’s agent access only to the tools approved for that business. |
| PostgreSQL and Redis | Store business data and conversation state. |
| Next.js store and workspace | The shop’s storefront, plus one place for staff to manage products, orders and conversations. |

## When a person takes over

Uncertain or sensitive conversations go to staff with the context they need to continue. The business decides what the agent may do alone and what needs a person.

Related reading: [MCP permission boundaries](https://savisaluwadana.github.io/insights/mcp-permission-boundaries/) and [bounded agent loops](https://savisaluwadana.github.io/insights/bounded-agent-loop/).

## Current status and evidence

The platform is in pre-release and offered as a pilot. Website chat is in the development build, WhatsApp is a test channel and Instagram is planned. The source code is private.

Visit the [Travrenzo website](https://www.travrenzo.com/) for the product overview.
