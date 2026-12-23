# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Single-owner accounts for website owners: sign up/sign in with email and password, verify email, reset forgotten password. Each account owns its own sites and data.

Assumption: accounts are single-owner this release -- no team members, invitations, or multi-user roles. Assumption (deferred): subscription SaaS billing via Stripe with free and event/site-based paid tiers is intended long-term but is deferred, not part of this Lightweight MVP. Security stated as checkable outcomes: passwords stored hashed (never plain text), sessions expire after inactivity, sign-out/deactivation ends the session; mechanism left to engineering.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Each account can register multiple websites, each with a unique per-site key for the tracking snippet; the dashboard lets the owner switch between sites and manage the list.

Assumption: a site belongs to exactly one account, and only that account's owner can view its data or key.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Websites integrate via a small JavaScript snippet carrying their site key; it captures pageviews automatically and exposes a JS API for custom events, cookieless and with no personal data stored.

Assumption: integration is JavaScript-only via a per-site key; custom events fired through a small JS API. Out of scope (confirmed): no cookie-consent banner or consent-management flow is built, because the design sets no cookies and stores no personal data. Assumption: load/throughput testing of the event-capture endpoint is out of scope this version; target is low-millions of events/month across all sites.

**Related:** US-008, US-009, US-010

### EPIC-004 · approved · source: planning:EPIC-004

Unique visitors are counted without cookies and without persistent identifiers.

Assumption (open): unique visitors counted via a daily-rotating, salted hash of IP + user-agent + site key; salt rotates every 24 hours and no raw IP is stored, so a visitor cannot be tracked across days. Flagged as an assumption to be validated with engineering and privacy review.

**Related:** US-011

### EPIC-005 · approved · source: planning:EPIC-005

Raw events are rolled into daily/hourly aggregates so dashboard charts read from pre-computed data, while recent raw events support the real-time view; analytics retained ~24 months then rolled off.

Assumption: built on a cloud provider with a time-series-capable data store; specific stack chosen by engineering. Assumption: load/scale testing is out of scope this version; design target is low-millions of events/month across all sites.

**Related:** US-012, US-013

### EPIC-006 · approved · source: planning:EPIC-006

A responsive dashboard showing core charts for the selected site over a selectable date range: visitors, pageviews, top pages, referrers, and devices/browsers.

Assumption (deferred): goals/conversion tracking and scheduled email summary reports with traffic-spike alerts were named as headline features in the confirmed understanding, but are not part of this Lightweight MVP capability set; deferred to a later version. This version's dashboard covers core charts and the real-time view only (the docs site still explains how to fire custom events used for goals).

**Related:** US-014, US-015, US-016, US-017

### EPIC-007 · approved · source: planning:EPIC-007

A live view of current visitors and incoming events for the selected site, powered by recent raw events.

No additional assumptions stated beyond the epic goal.

**Related:** US-018, US-019

### EPIC-008 · approved · source: planning:EPIC-008

A public, searchable documentation site (content-driven) covering snippet installation across common platforms, firing custom events/goals, and the privacy model.

Assumption: the global audience is served by a cookieless, no-PII design intended to remain broadly GDPR/ePrivacy- and CCPA-friendly without per-region consent flows; no regulated-industry requirements are assumed. The docs explain this privacy posture.

**Related:** US-020, US-021, US-022, US-023
<!-- sdlc:auto:end narrative -->
