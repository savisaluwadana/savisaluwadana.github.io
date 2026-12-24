# Parallel

Parallel is a playable simulation of an online shop in a Black Friday crisis. You can rewind to any hour, fork a new reality, and compete against an AI manager under identical conditions. It was built for the Kiroween 2026 hackathon.

By: Savi Saluwadana
Canonical page: https://savisaluwadana.github.io/projects/parallel/
Reviewed: 2026-12-24

## The problem

People ask what would happen if they made a different decision now, in a business where every decision affects the next. Spreadsheets struggle with queues and delays, and a language model gives plausible text rather than a computed result. Parallel runs a model instead: the same inputs always produce the same outcome.

## Architecture

A modular monolith: one Go API, one command-line tool, one Next.js app and one PostgreSQL database.

| Part | Responsibility |
| --- | --- |
| Simulation engine | A pure Go package that advances the business one hour at a time, using whole-number arithmetic so results are repeatable. |
| Go API | Manages worlds, forks and duels, and streams updates to the browser. |
| PostgreSQL | Stores an append-only log of decisions. All other state can be rebuilt from it. |
| Next.js studio | Shows the warehouse and results. It never calculates them. |
| AI manager | Proposes decisions, using rules or an optional language model. It never computes outcomes. |

## Engineering decisions

- Rewinding only reads the past. Changing it creates a fork, and the original run is never altered.
- Demand, supplier failures and staff shortages arrive identically for the person and the AI manager, so the comparison is fair.
- Every state has a hash, so a result can be recomputed and checked.
- Profit and service figures trace back to entries in a double-entry ledger.

## Current status and evidence

Parallel is a teaching and exploration tool based on synthetic assumptions. It does not predict how a real business will perform.

The [source code is on GitHub](https://github.com/savisaluwadana/KiroFrankenstein) under the MIT licence.
