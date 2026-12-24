<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-24

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- ClickHouse
- TimescaleDB

## Decision Outcome

Chosen option: PostgreSQL 16, because PostgreSQL 16 stores raw events and the daily/hourly aggregates together, enforces each account's ownership of its sites, and answers the date-range chart queries from pre-computed rollups. JSONB holds custom-event properties, so no separate store is needed.

## Consequences

At low-millions of events/month this is comfortable; a dedicated columnar time-series store would only matter at much higher volume, which is out of scope this release.
<!-- sdlc:auto:end adr -->