# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Sign up for an account | US-001 | 1 | POST /auth/signup, accounts, api, postgres | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-002 | EPIC-001 | Verify my email address | US-002 | 1 | POST /auth/resend-verification, POST /auth/verify-email, accounts, api, email_tokens, sendgrid | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-003 | EPIC-001 | Reset a forgotten password | US-003 | 1 | POST /auth/password-reset/confirm, POST /auth/password-reset/request, accounts, api, email_tokens, sendgrid, sessions | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-004 | EPIC-001 | Sign in, sign out and session expiry | US-004 | 1 | POST /auth/login, POST /auth/logout, accounts, api, sessions | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-005 | EPIC-002 | Register a new website and receive a unique site key | US-005 | 2 | GET /sites/{id}, POST /sites, api, postgres, sites | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-006 | EPIC-002 | Switch between my websites | US-006 | 2 | GET /sites, dashboard_spa, sites | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-007 | EPIC-002 | View and remove my registered websites | US-007 | 2 | DELETE /sites/{id}, GET /sites, api, dashboard_spa, sites | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-008 | EPIC-003 | Capture pageviews via the installed snippet | US-008, US-008-T1, US-008-T2, US-008-T3, US-008-T4 | 3 | GET /script.js, POST /collect, collector, raw_events, redis, sites | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-009 | EPIC-003 | Fire custom events through the JavaScript API | US-009 | 3 | POST /collect, collector, raw_events | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-010 | EPIC-003 | Capture referrers, devices and browsers without personal data | US-010 | 3 | POST /collect, collector, raw_events | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-004 | Count unique visitors with a daily-rotating salted hash | US-011, US-011-T1, US-011-T2, US-011-T3 | 4 | POST /collect, collector, daily_salts, postgres, raw_events, worker | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-012 | EPIC-005 | Roll raw events into daily and hourly aggregates | US-012, US-012-T1, US-012-T2, US-012-T3 | 4 | daily_aggregates, hourly_aggregates, postgres, raw_events, worker | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-013 | EPIC-005 | Retain analytics for about 24 months then roll off | US-013 | 7 | daily_aggregates, hourly_aggregates, postgres, worker | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-006 | View visitors and pageviews charts | US-014, US-014-T1, US-014-T2, US-014-T3 | 5 | GET /sites/{id}/charts, api, daily_aggregates, dashboard_spa, hourly_aggregates | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-006 | View top pages, referrers and devices | US-015, US-015-T1, US-015-T2, US-015-T3 | 5 | GET /sites/{id}/breakdowns, api, daily_aggregates, dashboard_spa, hourly_aggregates | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-016 | EPIC-006 | Select the chart date range | US-016 | 5 | GET /sites/{id}/breakdowns, GET /sites/{id}/charts, dashboard_spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-017 | EPIC-006 | Use the dashboard on different screen sizes | US-017 | 7 | dashboard_spa | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-018 | EPIC-007 | See current visitors in real time | US-018, US-018-T1, US-018-T2, US-018-T3 | 6 | GET /sites/{id}/realtime/visitors, api, collector, dashboard_spa, raw_events, redis | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-019 | EPIC-007 | See incoming events in real time | US-019 | 6 | GET /sites/{id}/realtime/events, api, dashboard_spa, raw_events, redis | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-020 | EPIC-008 | Browse and search the docs | US-020 | 6 | GET /docs/search, docs_spa, meilisearch | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-021 | EPIC-008 | Follow install guides for common platforms | US-021 | 6 | docs_spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-022 | EPIC-008 | Learn to fire custom events and goals | US-022 | 6 | docs_spa | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-023 | EPIC-008 | Understand the privacy model | US-023 | 6 | docs_spa | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
<!-- sdlc:auto:end matrix -->
