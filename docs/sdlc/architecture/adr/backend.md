<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-24

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Flask
- Django REST Framework

## Decision Outcome

Chosen option: FastAPI 0.115, because One FastAPI 0.115 codebase runs the small fast JSON collector, the dashboard/auth API and the RQ worker/scheduler; async request handling suits the high-concurrency tracking endpoint while Python keeps the salted-hash and roll-up logic simple.

## Consequences

Collector and dashboard share a codebase but deploy as separate services to scale independently; CPU-bound work is pushed to the worker to keep the endpoint fast (NFR-011).
<!-- sdlc:auto:end adr -->