# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Single-owner accounts for website owners: sign up/sign in with email and password, verify email, reset forgotten password. Security outcomes (hashed passwords, idle session expiry, sign-out ends session) are specified; mechanism left to engineering.

Confirmed assumptions: accounts are single-owner in this release (no teams/invitations/roles). Subscription SaaS billing (Stripe, tiers, free tier) is intentionally deferred out of this MVP's scope, to be addressed in a later version. Stories: US-001 sign up, US-002 verify email, US-003 reset password, US-004 sign in/out and session expiry.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Each account can register multiple websites (properties), each with a unique per-site key used by the tracking snippet; the dashboard supports switching between sites and managing the site list.

Confirmed assumption: a site belongs to exactly one account, and only that account's owner can view its data or key. Stories: US-005 register site and receive unique key, US-006 switch between sites, US-007 view and remove registered sites.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Website integration via a small JavaScript snippet carrying a per-site key; captures pageviews automatically and exposes a JS API for custom events. Capture is cookieless and stores no personal data.

Confirmed assumption: JavaScript-only integration via per-site key; custom events fired through a small JS API. Confirmed out-of-scope: no cookie-consent/consent-management flow, since no cookies are set and no personal data is stored. Assumption: load/throughput testing of the event-capture endpoint is out of scope for this version; target is low-millions of events/month across all sites. Stories: US-008 capture pageviews, US-009 fire custom events via JS API, US-010 capture referrer/device/browser without personal data.

**Related:** US-008, US-009, US-010

### EPIC-004 · approved · source: planning:EPIC-004

Unique visitors are counted without cookies or persistent identifiers, using a daily-rotating salted hash of IP + user-agent + site key.

Open assumption (confirmed understanding, flagged for engineering/privacy review): salt rotates every 24 hours, no raw IP is stored, so a visitor cannot be tracked across days. Story: US-011 count unique visitors with a daily-rotating salted hash.

**Related:** US-011

### EPIC-005 · approved · source: planning:EPIC-005

Raw events are rolled into daily/hourly aggregates so dashboard charts read from pre-computed data, with recent raw events supporting the real-time view. Analytics data is retained for about 24 months and then rolled off.

Confirmed assumption: built on a cloud provider with a time-series-capable data store; specific stack chosen by engineering. Assumption: load/scale testing is out of scope for this version; design target is low-millions of events/month across all sites. Stories: US-012 roll raw events into daily/hourly aggregates, US-013 retain analytics ~24 months then roll off.

**Related:** US-012, US-013

### EPIC-006 · approved · source: planning:EPIC-006

A responsive dashboard showing core charts for the selected site over a selectable date range: visitors, pageviews, top pages, referrers, and devices/browsers.

Deferred assumption: goals/conversion tracking and scheduled email summary reports with traffic-spike alerts were named as headline features in the confirmed understanding but are deferred to a later version, outside this Lightweight MVP; this version covers core charts and the real-time view only (the docs site still explains how to fire custom events used for goals). Stories: US-014 visitors/pageviews charts, US-015 top pages/referrers/devices breakdowns, US-016 date-range selection, US-017 responsive layout.

**Related:** US-014, US-015, US-016, US-017

### EPIC-007 · approved · source: planning:EPIC-007

A live view of current visitors and incoming events for the selected site, powered by recent raw events.

Stories: US-018 see current visitors in real time, US-019 see incoming events (pageviews and custom events) in real time.

**Related:** US-018, US-019

### EPIC-008 · approved · source: planning:EPIC-008

A public, searchable, content-driven documentation site covering snippet installation across common platforms, firing custom events/goals, and the privacy model.

Confirmed assumption: the cookieless, no-PII design is intended to remain broadly GDPR/ePrivacy- and CCPA-friendly for a global audience without per-region consent flows; no regulated-industry requirements are assumed, and the docs explain this privacy posture. Stories: US-020 browse/search docs, US-021 platform install guides (HTML, WordPress, React/SPA, GTM), US-022 custom events/goals documentation, US-023 privacy model explanation.

**Related:** US-020, US-021, US-022, US-023

### SPRINT-1 · approved · source: planning:Sprint 1

Sprint 1 of the approved v1 plan, capacity 30, goal: deliver EPIC-001 Account Sign-up & Authentication.

Plan item table (attached separately) lists the backlog items and role assignments for this epic's stories and tasks; not restated here.

**Related:** EPIC-001, US-001, US-002, US-003, US-004

### SPRINT-2 · approved · source: planning:Sprint 2

Sprint 2 of the approved v1 plan, capacity 30, goal: deliver EPIC-002 Website Registration & Multi-site Management.

Plan item table (attached separately) lists the backlog items and role assignments for this epic's stories and tasks; not restated here.

**Related:** EPIC-002, US-005, US-006, US-007

### SPRINT-3 · approved · source: planning:Sprint 3

Sprint 3 of the approved v1 plan, capacity 30, goal: deliver EPIC-003 Tracking Snippet & Cookieless Event Capture.

Plan item table (attached separately) lists the backlog items and role assignments, including collector endpoint, snippet serving, and Redis-queued writes; not restated here.

**Related:** EPIC-003, US-008, US-009, US-010

### SPRINT-4 · approved · source: planning:Sprint 4

Sprint 4 of the approved v1 plan, capacity 30, goal: deliver EPIC-004 Cookieless Unique-Visitor Counting and EPIC-005 Event Aggregation, Rollups & Retention.

Plan item table (attached separately) lists the backlog items and role assignments, including salt rotation and hourly/daily aggregation jobs; not restated here.

**Related:** EPIC-004, EPIC-005, US-011, US-012, US-013

### SPRINT-5 · approved · source: planning:Sprint 5

Sprint 5 of the approved v1 plan, capacity 30, goal: deliver EPIC-006 Dashboard Core Charts & Date Ranges.

Plan item table (attached separately) lists the backlog items and role assignments for charts, breakdowns, date range, and responsive layout; not restated here.

**Related:** EPIC-006, US-014, US-015, US-016, US-017

### SPRINT-6 · approved · source: planning:Sprint 6

Sprint 6 of the approved v1 plan, capacity 30, goal: deliver EPIC-007 Live Real-time View and EPIC-008 Public Documentation Site.

Plan item table (attached separately) lists the backlog items and role assignments for real-time visitor/event features and the docs site; not restated here.

**Related:** EPIC-007, EPIC-008, US-018, US-019, US-020, US-021, US-022, US-023

### SPRINT-7 · approved · source: planning:Sprint 7

Sprint 7 of the approved v1 plan, capacity 30, goal: non-functional requirements and validation.

No specific epic or story is named for this sprint's goal in the plan input; it is designated for addressing non-functional requirements and overall validation.
<!-- sdlc:auto:end narrative -->
