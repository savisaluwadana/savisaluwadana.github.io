# Blu.lk

By / portfolio contribution: Savi Saluwadana
Canonical page: https://savisaluwadana.github.io/products/blu/
Reviewed: 2026-12-31

A professional network and discovery platform for Sri Lanka’s blue-collar workers. Tradespeople build a public profile, show their work and find jobs, and employers search for them by trade and district. Built end to end by Savi Saluwadana.

## Users and purpose

Tradespeople and technicians, employers and platform administrators.

A professional network, talent directory and job board for skilled workers in Sri Lanka.

## Capabilities

- Public worker profiles at blu.lk/in/ with skills, qualifications and past projects.
- A shareable Blu Card with a QR code and contact details.
- A directory of professionals, searchable by trade and district.
- Company pages, job listings and applications using a Blu profile.
- Identity and qualification checks, shown separately from self-declared details.
- A work updates feed with before and after posts, filtered by trade.
- The Blu Journal, with trade guides and home care advice.
- A hardware store finder covering all 25 districts.
- Free trade tools, including quotes, invoices, warranty certificates and wire sizing.
- The site in English, Sinhala and Tamil.

## Workflow

1. A worker creates a profile with their trade, district, qualifications and project photos.
2. Blu reviews submitted identity and qualification documents and marks what has been verified.
3. The worker shares their profile link or Blu Card, and appears in the directory.
4. Employers register a company, publish jobs and review applicants’ profiles.

## Architecture

Next.js web platform → Laravel API → MySQL

- Next.js web platform: Public profiles, directory, work updates, Blu Journal, job listings, employer portal and trade tools.
- Laravel API: Accounts, profiles, verification, companies, jobs and administration.
- MySQL: Profile, company, job and verification records.

## Current scope

This summary covers the web platform. It describes the main parts of the system, not usage figures or every service it connects to.

Source: https://blu.lk/
