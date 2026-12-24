# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Approved v1 architecture for a privacy-first, cookieless web-analytics platform on AWS, pairing two React SPAs with a split FastAPI backend, Redis-backed real-time/queue layer, and PostgreSQL 16 storage.

Design: React 19 + shadcn/ui dashboard SPA and a separate public React docs SPA; FastAPI 0.115 split into a lightweight high-traffic tracking collector and a dashboard/auth API; Redis (redis:7-alpine) for the real-time window and background-job queue; a Redis-driven worker for roll-ups, retention and email jobs; PostgreSQL 16 holding raw events and daily/hourly aggregates with ~24-month retention; Meilisearch for docs search; SendGrid for verification/reset email; Stripe reserved for a deferred billing tier. Auth uses server-side sessions with an opaque Bearer token (no cookies, since the SPAs and API are on different origins). Unique visitors are counted via a daily-rotating salted hash of IP+UA+site-key with no raw IP stored. All components deployed on AWS.

### ARCH-COMP-DASHBOARD-SPA · approved · source: architecture:component:dashboard_spa

Analytics Dashboard SPA (React 19): the owner-facing responsive dashboard for sign-in, site management, charts, date-range selection and the live real-time view.

Stores the opaque session token client-side and sends it as Authorization: Bearer on every API call. Covers sign-in, site management/switcher, core charts, date-range selection, and the real-time view. Built with React 19 and shadcn/ui.

**Related:** ARCH-COMP-API, ARCH-FLOW-CHART, ARCH-FLOW-REALTIME, ARCH-TECH-FRONTEND

### ARCH-COMP-DOCS-SPA · approved · source: architecture:component:docs_spa

Public Documentation Site (React 19): a content-driven, searchable, public docs site with no sign-in requirement.

Hosts install guides (HTML, WordPress, React/SPA, GTM), a custom-events/goals guide, and the privacy-model explanation. Uses full-text search against Meilisearch via the API proxy.

**Related:** ARCH-COMP-MEILISEARCH, ARCH-TECH-FRONTEND

### ARCH-COMP-API · approved · source: architecture:component:api

Dashboard & Auth API (FastAPI 0.115): handles account sign-up/verify/reset, opaque-token sessions, site CRUD/site-key issuance, chart/breakdown reads, real-time reads, and docs-search proxying.

Backend service for the dashboard SPA. Reads chart/breakdown data from pre-computed daily/hourly aggregates rather than scanning raw events; authorizes requests via opaque Bearer session tokens and confirms site ownership per account.

**Related:** ARCH-COMP-POSTGRES, ARCH-COMP-DASHBOARD-SPA, ARCH-COMP-MEILISEARCH, ARCH-API-SURFACE, ARCH-FLOW-SIGNUP, ARCH-FLOW-CHART, ARCH-FLOW-REALTIME, ARCH-TECH-BACKEND

### ARCH-COMP-COLLECTOR · approved · source: architecture:component:collector

Tracking Collector (FastAPI 0.115): a lightweight, globally reachable endpoint that validates the site key, derives device/browser info, enqueues raw events to Redis, and serves the tracking script.

Designed for high-concurrency, low-latency acknowledgement. No cookies are set and no raw IP is stored. Also serves /script.js (the tracking snippet), which is additionally cached at CloudFront.

**Related:** ARCH-COMP-REDIS, ARCH-COMP-CDN, ARCH-FLOW-COLLECT, ARCH-TECH-BACKEND

### ARCH-COMP-WORKER · approved · source: architecture:component:worker

Background Worker & Scheduler (FastAPI 0.115 codebase running RQ worker + scheduler): consumes the Redis queue to persist events, run roll-ups, rotate salts, enforce retention, index docs, and send email.

Responsibilities: persist raw events with the daily salted visitor hash; run hourly/daily roll-ups into aggregates; rotate the daily salt; apply 24-month retention roll-off; index documentation content into Meilisearch; send verification/reset email jobs via SendGrid.

**Related:** ARCH-COMP-REDIS, ARCH-COMP-POSTGRES, ARCH-COMP-MEILISEARCH, ARCH-COMP-SENDGRID, ARCH-FLOW-COLLECT, ARCH-FLOW-SIGNUP, ARCH-TECH-BACKEND

### ARCH-COMP-POSTGRES · approved · source: architecture:component:postgres

PostgreSQL 16 database storing accounts, sessions, email tokens, sites, raw events, daily/hourly aggregates and daily salts; enforces per-account site ownership.

Backs date-range chart queries via pre-computed rollups. JSONB column on raw_events (properties) holds custom-event data, avoiding a separate store.

**Related:** ARCH-DATA-MODEL, ARCH-COMP-API, ARCH-COMP-WORKER, ARCH-TECH-DATABASE

### ARCH-COMP-REDIS · approved · source: architecture:component:redis

Redis (redis:7-alpine) holds the last-few-minutes real-time event window and live visitor counters, and backs the background job queue.

Used for ingestion, roll-up, retention and email job queuing in addition to the real-time read path consumed by GET /sites/{id}/realtime/visitors and /realtime/events.

**Related:** ARCH-COMP-COLLECTOR, ARCH-COMP-WORKER, ARCH-FLOW-REALTIME, ARCH-FLOW-COLLECT

### ARCH-COMP-MEILISEARCH · approved · source: architecture:component:meilisearch

Meilisearch (v1.10.3) provides instant, typo-tolerant full-text search over documentation content.

Docs content is indexed by the worker; search requests are proxied from the API's /docs/search endpoint to Meilisearch.

**Related:** ARCH-COMP-DOCS-SPA, ARCH-COMP-WORKER, ARCH-COMP-API

### ARCH-COMP-SENDGRID · approved · source: architecture:component:sendgrid

SendGrid delivers transactional email for account verification and password-reset links.

Email sends are queued as background jobs and dispatched by the worker.

**Related:** ARCH-COMP-WORKER, ARCH-FLOW-SIGNUP

### ARCH-COMP-STRIPE · approved · source: architecture:component:stripe

Stripe is approved and provisioned for subscription billing but its flows are deferred beyond this Lightweight MVP.

No billing functionality is active in this phase; Stripe integration is reserved for a future paid tier.

### ARCH-COMP-CDN · approved · source: architecture:component:cdn

AWS CloudFront + S3 globally distributes the tracking script and hosts the dashboard and docs SPA static builds on separate origins.

Provides global reach for the lightweight tracking script as well as static hosting/CDN for both SPAs.

**Related:** ARCH-COMP-DASHBOARD-SPA, ARCH-COMP-DOCS-SPA, ARCH-COMP-COLLECTOR, ARCH-DEPLOY-TOPOLOGY

### ARCH-FLOW-COLLECT · approved · source: architecture:critical_path:cookieless_event_capture

Cookieless event capture and unique-visitor hashing: a visitor loads a tracked page, the collector enqueues the event, and the worker persists it with a salted visitor hash and no raw IP.

Flow: visitor loads a tracked page -> collector validates the site key, derives device/browser, enqueues the event to Redis, acknowledges immediately -> worker computes the daily salted visitor hash (IP+UA+site-key, salt rotated daily) and persists the raw event with no raw IP stored.

**Related:** ARCH-COMP-COLLECTOR, ARCH-COMP-REDIS, ARCH-COMP-WORKER, ARCH-COMP-POSTGRES

### ARCH-FLOW-SIGNUP · approved · source: architecture:critical_path:signup_email_verification

Sign-up with email verification: owner signs up, password is hashed, an unverified account and single-use time-limited token are created, and a verification email is queued via SendGrid.

Flow: owner signs up -> password hashed -> unverified account + single-use time-limited email token created -> verification email job queued and sent via SendGrid.

**Related:** ARCH-COMP-API, ARCH-COMP-WORKER, ARCH-COMP-SENDGRID, ARCH-COMP-POSTGRES

### ARCH-FLOW-CHART · approved · source: architecture:critical_path:dashboard_chart_read

Dashboard chart read from aggregates: the API authorizes the Bearer token, confirms site ownership, and reads pre-computed daily/hourly aggregates rather than scanning raw events.

Flow: dashboard requests a chart for a selected site and date range -> API authorizes Bearer token -> confirms ownership -> reads from pre-computed daily/hourly aggregates.

**Related:** ARCH-COMP-API, ARCH-COMP-DASHBOARD-SPA, ARCH-COMP-POSTGRES

### ARCH-FLOW-REALTIME · approved · source: architecture:critical_path:live_realtime_view

Live real-time view: reads the recent-activity window and live counter from Redis and streams updates to the browser without a page reload.

Backed by GET /sites/{id}/realtime/visitors (current active-visitor count) and GET /sites/{id}/realtime/events (Server-Sent Events stream of incoming pageviews/custom events).

**Related:** ARCH-COMP-REDIS, ARCH-COMP-DASHBOARD-SPA, ARCH-COMP-API

### ARCH-DATA-MODEL · approved · source: architecture:entities

Core data model spans accounts/sessions/email-token auth entities, site registration, raw event capture, and daily/hourly aggregates plus daily salts for hashing.

Entities: accounts(id, email, password_hash, is_verified, is_active, stripe_customer_id, created_at, deactivated_at); sessions(id, account_id, token_hash, created_at, last_active_at, expires_at, revoked_at); email_tokens(id, account_id, token_hash, kind, expires_at, used_at, created_at); sites(id, account_id, name, domain, site_key, is_active, created_at, removed_at); raw_events(id, site_id, event_type, event_name, page_path, referrer, device_category, browser, visitor_hash, properties, occurred_at); daily_aggregates(id, site_id, day, dimension_type, dimension_value, pageviews, unique_visitors); hourly_aggregates(id, site_id, hour, dimension_type, dimension_value, pageviews, unique_visitors); daily_salts(day, salt_value, created_at).

**Related:** ARCH-COMP-POSTGRES

### ARCH-API-SURFACE · approved · source: architecture:endpoints

API surface spans auth, site management, chart/breakdown reads, real-time reads, the public collector endpoint, tracking script delivery, and a docs-search proxy.

Auth: POST /auth/signup, /auth/verify-email, /auth/resend-verification, /auth/login, /auth/logout, /auth/password-reset/request, /auth/password-reset/confirm. Sites: GET/POST /sites, GET/DELETE /sites/{id}. Analytics reads: GET /sites/{id}/charts, /sites/{id}/breakdowns, /sites/{id}/realtime/visitors, /sites/{id}/realtime/events (SSE). Public collector: POST /collect (validates site key, enqueues event, rejects unknown/removed keys, no cookies), GET /script.js (tracking snippet, also CloudFront-cached). Docs: GET /docs/search (proxies to Meilisearch).

**Related:** ARCH-COMP-API, ARCH-COMP-COLLECTOR, ARCH-FLOW-SIGNUP, ARCH-FLOW-COLLECT, ARCH-FLOW-CHART, ARCH-FLOW-REALTIME

### ARCH-DEPLOY-TOPOLOGY · approved · source: architecture:deployment_nodes

Approved AWS deployment topology: static SPAs and tracking script on S3+CloudFront, three FastAPI-based services on ECS Fargate, managed RDS PostgreSQL 16, and containerized Redis/Meilisearch.

Nodes: dashboard-spa and docs-spa (S3 + CloudFront, React 19/Vite static builds); tracking-script (CloudFront + S3 static JS asset); api, collector and worker (ECS Fargate containers, FastAPI 0.115 on Uvicorn/Python 3.12 -- worker runs the same codebase as an RQ worker + scheduler); postgres (Amazon RDS for PostgreSQL 16); redis (container redis:7-alpine, noted to move to ElastiCache in higher environments); meilisearch (container getmeili/meilisearch:v1.10.3).

**Related:** ARCH-COMP-DASHBOARD-SPA, ARCH-COMP-DOCS-SPA, ARCH-COMP-API, ARCH-COMP-COLLECTOR, ARCH-COMP-WORKER, ARCH-COMP-POSTGRES, ARCH-COMP-REDIS, ARCH-COMP-MEILISEARCH, ARCH-TECH-CLOUD

### ARCH-TECH-FRONTEND · approved · source: architecture:technology:frontend

Frontend decision: React 19 (over Vue or Svelte), built as two SPAs with shadcn/ui on Vite.

Rationale: the dashboard needs to re-render charts, the site switcher and the live real-time view without full reloads; the docs site is a static searchable surface. Both SPAs read the API base URL from VITE_API_BASE_URL.

**Related:** ARCH-COMP-DASHBOARD-SPA, ARCH-COMP-DOCS-SPA

### ARCH-TECH-BACKEND · approved · source: architecture:technology:backend

Backend decision: FastAPI 0.115 (over Flask or Django REST Framework), one codebase running the collector, the dashboard/auth API, and the RQ worker/scheduler.

Rationale: async request handling suits the high-concurrency tracking endpoint, while Python keeps the salted-hash and roll-up logic simple.

**Related:** ARCH-COMP-API, ARCH-COMP-COLLECTOR, ARCH-COMP-WORKER

### ARCH-TECH-DATABASE · approved · source: architecture:technology:database

Database decision: PostgreSQL 16 (over ClickHouse or TimescaleDB) to store raw events and daily/hourly aggregates together.

Rationale: enforces per-account site ownership, answers date-range chart queries from pre-computed rollups, and JSONB holds custom-event properties without needing a separate store.

**Related:** ARCH-COMP-POSTGRES, ARCH-DATA-MODEL

### ARCH-TECH-CLOUD · approved · source: architecture:technology:cloud

Cloud decision: AWS (over Google Cloud or Azure) providing managed RDS PostgreSQL, S3+CloudFront, and ECS.

Rationale: managed RDS PostgreSQL 16, S3 + CloudFront for the global tracking script and SPA hosting, and ECS to scale the collector independently of the dashboard, all under one account with 24-month retention.

**Related:** ARCH-DEPLOY-TOPOLOGY, ARCH-COMP-CDN, ARCH-COMP-POSTGRES
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| dashboard_spa | Analytics Dashboard SPA | React 19 | Responsive owner dashboard: sign-in, site management/switcher, core charts, date-range selection, and the live real-time view. Stores the opaque session token and sends Authorization: Bearer on every API call. | api |
| docs_spa | Public Documentation Site | React 19 | Public, content-driven, searchable docs: install guides (HTML, WordPress, React/SPA, GTM), custom-events/goals guide, and the privacy-model explanation. No sign-in. | api, meilisearch |
| api | Dashboard & Auth API | FastAPI 0.115 | FastAPI service for account sign-up/verify/reset, opaque-token sessions, site CRUD and site-key issuance, chart/breakdown reads from aggregates, real-time read endpoints, and the docs-search proxy. | postgres, redis, meilisearch, sendgrid, stripe |
| collector | Tracking Collector | FastAPI 0.115 | Lightweight, globally reachable FastAPI endpoint that validates the site key, derives device/browser, enqueues the raw event to Redis and acknowledges fast. Serves the tracking script. No cookies, no raw IP stored. | redis, postgres |
| worker | Background Worker & Scheduler | FastAPI 0.115 | Consumes the Redis queue: persists raw events with the daily salted visitor hash, runs hourly/daily roll-ups, rotates the daily salt, applies 24-month retention roll-off, indexes docs into Meilisearch, and sends verification/reset email jobs. | postgres, redis, meilisearch, sendgrid |
| postgres | PostgreSQL Database | PostgreSQL 16 | Stores accounts, sessions, email tokens, sites, raw events, daily/hourly aggregates and daily salts. Enforces each account's ownership of its sites and powers date-range queries. | — |
| redis | Redis Cache & Queue | Redis (redis:7-alpine) | Holds the last-few-minutes real-time event window and live visitor counters, and backs the background job queue for ingestion, roll-ups, retention and email. | — |
| meilisearch | Meilisearch | Meilisearch (getmeili/meilisearch:v1.10.3) | Instant, typo-tolerant full-text search over the documentation content. | — |
| sendgrid | SendGrid Email | SendGrid | Transactional email delivery for account verification and password-reset links. | — |
| stripe | Stripe Billing | Stripe | Subscription plans and billing for the paid tiers. Approved and provisioned; billing flows are deferred beyond this Lightweight MVP. | — |
| cdn | AWS CloudFront + S3 | AWS CloudFront + S3 | Globally distributes the tiny tracking script and hosts the dashboard and docs SPA static builds on separate origins. | — |

```mermaid
graph TD
  c_dashboard_spa["Analytics Dashboard SPA"]
  c_docs_spa["Public Documentation Site"]
  c_api["Dashboard & Auth API"]
  c_collector["Tracking Collector"]
  c_worker["Background Worker & Scheduler"]
  c_postgres["PostgreSQL Database"]
  c_redis["Redis Cache & Queue"]
  c_meilisearch["Meilisearch"]
  c_sendgrid["SendGrid Email"]
  c_stripe["Stripe Billing"]
  c_cdn["AWS CloudFront + S3"]
  c_dashboard_spa --> c_api
  c_docs_spa --> c_api
  c_docs_spa --> c_meilisearch
  c_api --> c_postgres
  c_api --> c_redis
  c_api --> c_meilisearch
  c_api --> c_sendgrid
  c_api --> c_stripe
  c_collector --> c_redis
  c_collector --> c_postgres
  c_worker --> c_postgres
  c_worker --> c_redis
  c_worker --> c_meilisearch
  c_worker --> c_sendgrid
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Cookieless event capture and unique-visitor hashing

A visitor loads a tracked page; the collector validates the site key, derives device/browser, enqueues the event and acknowledges immediately. The worker computes the daily salted visitor hash and persists the raw event with no raw IP.

- **Components:** collector, redis, worker, postgres
- **Modules:** app/collector/ingest.py, app/collector/validation.py, app/workers/ingest_worker.py, app/services/visitor_hash.py, app/services/user_agent.py
- **Key functions:** validate_site_key(site_key: str) -> int, derive_device_browser(user_agent: str) -> dict, enqueue_event(payload: dict) -> None, compute_visitor_hash(ip: str, user_agent: str, site_key: str, daily_salt: str) -> str, persist_raw_event(event: dict) -> None

```mermaid
sequenceDiagram
  participant V as Visitor Browser
  participant C as Collector API
  participant Q as Redis Queue
  participant W as Worker
  participant DB as PostgreSQL
  V->>C: POST /collect site_key, path, referrer
  C->>C: validate site_key and derive device-browser
  C->>Q: enqueue raw event job
  C-->>V: 204 No Content
  W->>Q: dequeue event job
  W->>W: compute daily salted visitor hash
  W->>DB: insert raw_event without raw IP
```

### Sign-up with email verification

An owner signs up; the password is hashed, an unverified account and a single-use time-limited token are created, and a verification email is queued and sent via SendGrid.

- **Components:** dashboard_spa, api, postgres, worker, sendgrid
- **Modules:** app/auth/routes.py, app/auth/service.py, app/auth/tokens.py, app/integrations/sendgrid.py
- **Key functions:** hash_password(plain: str) -> str, create_unverified_account(email: str, password_hash: str) -> int, issue_email_token(account_id: int, kind: str) -> str, send_verification_email(to_email: str, verify_url: str) -> bool, verify_email_token(raw_token: str) -> int

```mermaid
sequenceDiagram
  participant U as Owner Browser
  participant A as API
  participant DB as PostgreSQL
  participant Q as Redis Queue
  participant W as Worker
  participant E as SendGrid
  U->>A: POST /auth/signup email, password
  A->>A: validate strength and hash password
  A->>DB: insert unverified account and email token
  A->>Q: enqueue verification email
  A-->>U: 201 check your email
  W->>Q: dequeue email job
  W->>E: send verification link
```

### Dashboard chart read from aggregates

The dashboard requests a chart for the selected site and date range; the API authorizes the Bearer token, confirms ownership, and reads from pre-computed daily/hourly aggregates rather than scanning raw events.

- **Components:** dashboard_spa, api, postgres
- **Modules:** app/dashboard/charts.py, app/dashboard/breakdowns.py, app/auth/session.py, app/services/ownership.py
- **Key functions:** resolve_session(token: str) -> int, assert_site_owned(account_id: int, site_id: int) -> None, get_timeseries(site_id: int, metric: str, start: str, end: str, grain: str) -> list, get_breakdown(site_id: int, dimension: str, start: str, end: str, page: int) -> dict

```mermaid
sequenceDiagram
  participant U as Dashboard SPA
  participant A as API
  participant DB as PostgreSQL
  U->>A: GET /sites/42/charts metric, from, to with Bearer token
  A->>A: resolve session and check ownership
  A->>DB: read daily and hourly aggregates for range
  DB-->>A: pre-computed totals
  A-->>U: timeseries points or empty state
```

### Live real-time view

The real-time view reads the recent-activity window and live counter from Redis and streams updates to the browser without a page reload.

- **Components:** dashboard_spa, api, redis
- **Modules:** app/realtime/routes.py, app/realtime/stream.py, app/services/realtime_store.py
- **Key functions:** current_visitors(site_id: int) -> int, recent_events(site_id: int, limit: int) -> list, stream_site_events(site_id: int)

```mermaid
sequenceDiagram
  participant U as Dashboard SPA
  participant A as API
  participant R as Redis
  U->>A: GET /sites/42/realtime/events SSE with Bearer token
  A->>R: read recent window and live counter
  R-->>A: current visitors and recent events
  A-->>U: stream initial state
  A-->>U: push new events as they arrive
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| dashboard-spa | S3 + CloudFront | React 19 static build (Vite) | CDN edge, static | dev |
| docs-spa | S3 + CloudFront | React 19 static build (Vite) | CDN edge, static | dev |
| tracking-script | CloudFront + S3 | static JavaScript asset | CDN edge, global | dev |
| api | ECS Fargate (container) | FastAPI 0.115 on Uvicorn (Python 3.12) | 1 task in dev, horizontal | dev |
| collector | ECS Fargate (container) | FastAPI 0.115 on Uvicorn (Python 3.12) | 1 task in dev, scales independently of api | dev |
| worker | ECS Fargate (container) | FastAPI 0.115 codebase running RQ worker + scheduler (Python 3.12) | 1 task in dev | dev |
| postgres | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | single instance in dev | dev |
| redis | Container redis:7-alpine (ElastiCache in higher envs) | Redis 7 | single node in dev | dev |
| meilisearch | Container getmeili/meilisearch:v1.10.3 | Meilisearch v1.10.3 | single node in dev | dev |

| Source | Target | Protocol |
|---|---|---|
| dashboard-spa | api | HTTPS |
| docs-spa | api | HTTPS |
| docs-spa | meilisearch | HTTPS |
| tracking-script | collector | HTTPS |
| api | postgres | TCP/TLS |
| api | redis | TCP |
| api | meilisearch | HTTPS |
| collector | redis | TCP |
| collector | postgres | TCP/TLS |
| worker | redis | TCP |
| worker | postgres | TCP/TLS |
| worker | meilisearch | HTTPS |

```mermaid
graph LR
  n_dashboard_spa["dashboard-spa<br/>S3 + CloudFront"]
  n_docs_spa["docs-spa<br/>S3 + CloudFront"]
  n_tracking_script["tracking-script<br/>CloudFront + S3"]
  n_api["api<br/>ECS Fargate (container)"]
  n_collector["collector<br/>ECS Fargate (container)"]
  n_worker["worker<br/>ECS Fargate (container)"]
  n_postgres["postgres<br/>Amazon RDS for PostgreSQL 16"]
  n_redis["redis<br/>Container redis:7-alpine (ElastiCache in higher envs)"]
  n_meilisearch["meilisearch<br/>Container getmeili/meilisearch:v1.10.3"]
  n_dashboard_spa -->|"HTTPS"| n_api
  n_docs_spa -->|"HTTPS"| n_api
  n_docs_spa -->|"HTTPS"| n_meilisearch
  n_tracking_script -->|"HTTPS"| n_collector
  n_api -->|"TCP/TLS"| n_postgres
  n_api -->|"TCP"| n_redis
  n_api -->|"HTTPS"| n_meilisearch
  n_collector -->|"TCP"| n_redis
  n_collector -->|"TCP/TLS"| n_postgres
  n_worker -->|"TCP"| n_redis
  n_worker -->|"TCP/TLS"| n_postgres
  n_worker -->|"HTTPS"| n_meilisearch
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
