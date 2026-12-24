# Travrenzo

Travrenzo is a customer-engagement platform for businesses, starting with WhatsApp. An AI agent answers product questions and collects lead or booking details, then hands the conversation to a person when it needs judgement.

By: Savi Saluwadana
Canonical page: https://savisaluwadana.github.io/projects/travrenzo/
Reviewed: 2026-12-24

## The problem

Small businesses take orders, questions and bookings over chat. The same questions repeat all day, good leads wait too long, and a generic bot guesses when it should ask a person.

## How it is built

| Part | Responsibility |
| --- | --- |
| WhatsApp agents | Answer enquiries using the business’s own catalogue and policies. |
| FastAPI gateway | Receives messages and runs the agent for the right business. |
| Tenant MCP tools | Give each business’s agent access only to the tools approved for that business. |
| PostgreSQL and Redis | Store business data and conversation state. |
| Next.js dashboard | Lets staff follow conversations and take over. |

## When a person takes over

Uncertain or sensitive conversations go to staff with the context they need to continue. The business decides what the agent may do alone and what needs a person.

Related reading: [MCP permission boundaries](https://savisaluwadana.github.io/insights/mcp-permission-boundaries/) and [bounded agent loops](https://savisaluwadana.github.io/insights/bounded-agent-loop/).

## Current status and evidence

Travrenzo is in pre-release, with WhatsApp pilots scoped individually. Instagram and website chat are planned, not available. The source code is private.

Visit the [Travrenzo website](https://www.travrenzo.com/) for the product overview.
