# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

EPIC-001 Account Sign-up & Authentication

Capacity: 30 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Sign up for an account | 5 | backend-agent | — |
| US-002 | Story | Verify my email address | 5 | backend-agent | US-001 |
| US-004 | Story | Sign in, sign out and session expiry | 5 | backend-agent | US-002 |
| US-003 | Story | Reset a forgotten password | 5 | backend-agent | US-001 |

## Sprint 2: Sprint 2

EPIC-002 Website Registration & Multi-site Management

Capacity: 30 points · Committed: 9

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Register a new website and receive a unique site key | 3 | backend-agent | US-004 |
| US-006 | Story | Switch between my websites | 3 | frontend-agent | US-005 |
| US-007 | Story | View and remove my registered websites | 3 | backend-agent | US-005 |

## Sprint 3: Sprint 3

EPIC-003 Tracking Snippet & Cookieless Event Capture

Capacity: 30 points · Committed: 16

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-008 | Story | Capture pageviews via the installed snippet | 8 | backend-agent | US-005 |
| ↳ US-008-T1 | Task | Implement POST /collect endpoint with site-key validation and rejection | — | backend-agent | — |
| ↳ US-008-T2 | Task | Serve tracking snippet via GET /script.js | — | backend-agent | — |
| ↳ US-008-T3 | Task | Queue raw event writes through Redis before async persistence | — | backend-agent | — |
| ↳ US-008-T4 | Task | Add test suite for invalid site-key rejection and no-cookie/no-PII capture | — | qa-agent | — |
| US-009 | Story | Fire custom events through the JavaScript API | 5 | backend-agent | US-008 |
| US-010 | Story | Capture referrers, devices and browsers without personal data | 3 | backend-agent | US-008 |

## Sprint 4: Sprint 4

EPIC-004 Cookieless Unique-Visitor Counting + EPIC-005 Event Aggregation, Rollups & Retention

Capacity: 30 points · Committed: 16

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-011 | Story | Count unique visitors with a daily-rotating salted hash | 8 | backend-agent | US-008 |
| ↳ US-011-T1 | Task | Add daily_salts table and nightly salt-generation migration | — | backend-agent | — |
| ↳ US-011-T2 | Task | Compute salted visitor hash in collector at capture time | — | backend-agent | — |
| ↳ US-011-T3 | Task | Build scheduled salt-rotation job in worker | — | backend-agent | — |
| US-012 | Story | Roll raw events into daily and hourly aggregates | 8 | backend-agent | US-008, US-011 |
| ↳ US-012-T1 | Task | Implement hourly aggregation job from raw_events into hourly_aggregates | — | backend-agent | — |
| ↳ US-012-T2 | Task | Implement daily aggregation job rolling hourly_aggregates into daily_aggregates | — | backend-agent | — |
| ↳ US-012-T3 | Task | Wire incremental re-aggregation for late-arriving events | — | backend-agent | — |

## Sprint 5: Sprint 5

EPIC-006 Dashboard Core Charts & Date Ranges

Capacity: 30 points · Committed: 21

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-014 | Story | View visitors and pageviews charts | 8 | frontend-agent | US-012 |
| ↳ US-014-T1 | Task | Implement GET /sites/{id}/charts endpoint reading daily/hourly aggregates | — | backend-agent | — |
| ↳ US-014-T2 | Task | Build visitors and pageviews chart components in dashboard SPA | — | frontend-agent | — |
| ↳ US-014-T3 | Task | Add empty/zero-state handling for date ranges with no data | — | frontend-agent | — |
| US-015 | Story | View top pages, referrers and devices | 8 | frontend-agent | US-012 |
| ↳ US-015-T1 | Task | Implement GET /sites/{id}/breakdowns endpoint with pagination | — | backend-agent | — |
| ↳ US-015-T2 | Task | Build top-pages, referrers and devices breakdown tables | — | frontend-agent | — |
| ↳ US-015-T3 | Task | Add paginated 'load more' control for breakdown lists | — | frontend-agent | — |
| US-016 | Story | Select the chart date range | 5 | frontend-agent | US-014 |

## Sprint 6: Sprint 6

EPIC-007 Live Real-time View + EPIC-008 Public Documentation Site

Capacity: 30 points · Committed: 25

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-021 | Story | Follow install guides for common platforms | 3 | frontend-agent | — |
| US-018 | Story | See current visitors in real time | 8 | backend-agent | US-008 |
| ↳ US-018-T1 | Task | Implement Redis-backed active-visitor counter updated from collector events | — | backend-agent | — |
| ↳ US-018-T2 | Task | Implement GET /sites/{id}/realtime/visitors endpoint | — | backend-agent | — |
| ↳ US-018-T3 | Task | Build live-updating current-visitor count UI with polling | — | frontend-agent | — |
| US-020 | Story | Browse and search the docs | 5 | integration-agent | US-021 |
| US-019 | Story | See incoming events in real time | 5 | backend-agent | US-008, US-009 |
| US-022 | Story | Learn to fire custom events and goals | 2 | frontend-agent | — |
| US-023 | Story | Understand the privacy model | 2 | frontend-agent | — |

## Sprint 7: Sprint 7

Non-functional requirements and validation

Capacity: 30 points · Committed: 6

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-013 | Story | Retain analytics for about 24 months then roll off | 3 | backend-agent | US-012 |
| US-017 | Story | Use the dashboard on different screen sizes | 3 | frontend-agent | US-014 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
