# FreshPick

By / portfolio contribution: Savi Saluwadana
Canonical page: https://savisaluwadana.github.io/products/freshpick/
Reviewed: 2026-12-31

A food discovery platform that starts in Sri Lanka. People find restaurants, coffee shops, bakeries and food makers, and businesses claim their page and take orders or bookings on WhatsApp. Savi Saluwadana is co-founder and CTO.

## Users and purpose

People looking for food, independent food businesses and administrators.

Food discovery, claimable business pages and WhatsApp orders and bookings in Sri Lanka.

## Capabilities

- Search for food, businesses, products and stories, filtered by town or area.
- Listings for coffee shops, bakeries, restaurants, food brands and food trucks.
- Business owners can claim an existing listing and manage the page themselves.
- Orders and bookings sent to the business on WhatsApp, if the owner turns them on.
- A Business Studio for menus, products and articles.
- Product search for AI agents through MCP.

## Workflow

1. FreshPick reviews and publishes an independent listing, or a business applies for its own page.
2. The owner claims the listing and adds a WhatsApp number and any corrections.
3. A person reviews the claim, then the page moves to the owner’s account.
4. A customer sends an order or booking request on WhatsApp, and the owner confirms it directly.

## Architecture

Next.js → Prisma / PostgreSQL → WhatsApp handoff + media storage

- Next.js: Public listings, Business Studio, admin review and API routes.
- Prisma + PostgreSQL: Listing, claim, request and account records.
- WhatsApp handoff: Opens a prepared message from the customer to the business.
- MCP server: Lets AI agents search the product catalogue.
- Storage adapter: Business, product and article images.

## Current scope

FreshPick does not sell food, take payments or deliver. A saved request is not a confirmed order until the business confirms it. The earlier grocery and recurring-delivery service is no longer the public product.

## Run locally

Set development environment variables; npm ci; npm run db:migrate; npm run dev

## Design decision and trade-off

Details sent with a claim are held for review and never written straight to the public listing.

Trade-off: A person checks every claim, which protects businesses but takes longer than automatic approval.

## Unfinished

Paid plans are activated by hand. Automated billing is not live.

Licence: No licence identified

Source: https://github.com/FreshOnTime/newfreshontimewebsite/blob/main/README.md
