<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-24

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Google Cloud
- Azure

## Decision Outcome

Chosen option: AWS, because AWS provides managed RDS PostgreSQL 16, S3 + CloudFront for the global tracking script and SPA hosting, and ECS to scale the collector independently of the dashboard, all under one account with 24-month retention.

## Consequences

Multiple managed services to wire up; dev runs Redis and Meilisearch as containers rather than managed equivalents to keep the footprint small.
<!-- sdlc:auto:end adr -->