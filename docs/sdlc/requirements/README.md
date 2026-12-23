# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK-001 · approved · source: requirements:technology-stack

Product owner approved an exact technology stack: FastAPI backend, AWS cloud, PostgreSQL 16 database, React 19 frontend with shadcn/ui. Design must use these, not substitutes.

Backend: FastAPI 0.115 -- chosen for the high-traffic, low-latency tracking collector endpoint, dashboard API, and scheduled report jobs; Python base simplifies the daily salted-hash logic and raw-to-aggregate roll-ups. Cloud: AWS -- needed for a globally reachable, always-on tracking endpoint, 24-month retention, managed PostgreSQL, object storage, a CDN for the tracking script, and independent scaling of collector vs dashboard. Database: PostgreSQL 16 -- stores both raw events and daily/hourly aggregates in one place, enforces per-account site ownership, handles date-range chart queries, and comfortably covers low-millions of events/month. Frontend: React 19 -- powers the interactive dashboard (live visitor counts, date-range charts, site switching) and the public docs site; matches the React/SPA install-guide audience. UI library: shadcn/ui, bundled with React.

### REQ-SVC-001 · approved · source: requirements:services

Five runtime services approved: Redis as cache, Redis as queue, Meilisearch for docs search, SendGrid for email, Stripe for payments. Required API keys: REDIS_URL, SENDGRID_API_KEY, STRIPE_SECRET_KEY.

Cache: Redis (redis:7-alpine) -- serves the last few minutes of events and live counters for the real-time 'who is on my site now' view without hitting the main database. Queue: Redis (as a queue, redis:7-alpine) -- drives background jobs for ingesting tracking pings, raw-to-aggregate roll-ups, scheduled email summaries, and spike-alert checks, keeping the collector endpoint fast. Search: Meilisearch (getmeili/meilisearch:v1.10.3) -- instant, typo-tolerant search over docs content (install guides, privacy explanation). Email: SendGrid (SaaS, env SENDGRID_API_KEY) -- sole notification channel for account verification, password reset, scheduled summaries, and spike alerts. Payments: Stripe (SaaS, env STRIPE_SECRET_KEY) -- handles subscription plans, billing and upgrades for the free + paid-tier SaaS model.

### REQ-SCOPE-001 · approved · source: requirements:scope

Delivery scope is 'lightweight' MVP. In-scope capabilities cover site registration/keys, cookieless event capture, core charts, real-time view, aggregation/retention, auth, and docs. Cookie-consent banner / consent management is explicitly out of scope.

In scope: website registration with unique per-site key; JS tracking snippet install; cookieless no-PII event capture (pageviews + custom events); unique visitor counting without cookies; core charts (visitors, pageviews, top pages, referrers, devices); selectable date ranges; switching between multiple sites; live real-time view; raw-event aggregation into daily/hourly rollups; account sign-up with email verification and password reset; install/privacy docs for HTML, WordPress, React/SPA, GTM; unique visitors via daily-rotating salted hash with no raw IP stored; custom events via a per-site JS API; single-owner accounts with no team/multi-user roles. Out of scope: cookie-consent banner / consent management flows (design relies on no cookies / no PII instead).

### REQ-FEAT-001 · approved · source: requirements:functional:sign-in-accounts

Covers account creation, email verification, password reset, and sign-in/sign-out with session expiry for single-owner website-owner accounts.

Create an account: sign up with email + password meeting strength rules; account starts unverified; duplicate emails rejected with a clear message; failing password rule shown explicitly. Verify email: time-limited unique verification link sent on sign-up; valid link activates account; expired/used link refused with option to request a new one. Reset forgotten password: time-limited reset link by email; new password must meet strength rules; successful reset ends all existing sessions. Sign in/out: verified owner signs in with correct email/password to reach dashboard; incorrect sign-ins show a generic failure; idle sessions expire after the configured lifetime and require re-authentication; sign-out ends the session immediately.

### REQ-FEAT-002 · approved · source: requirements:functional:your-websites

Covers adding websites with unique site keys, switching the active site context, and viewing/removing registered sites.

Add a website and get a site key: signed-in owner registers a website by domain/name, receives a unique site key distinct from all others; settings page shows the key and a ready-to-use tracking snippet; further sites each get their own distinct key and data. Switch between websites: a selector lets an owner with multiple sites pick one so all charts/views show only that site's data; selection persists while navigating; selector lists only the owner's own sites. View and remove websites: owner sees a list of sites with name/domain and key; removing a site (after confirmation) stops it accepting new events and removes it from the selector.

### REQ-FEAT-003 · approved · source: requirements:functional:tracking-events

Covers automatic pageview recording, custom events via a JS API, referrer/device capture, and private daily-rotating-hash unique visitor counting.

Record pageviews automatically: installed snippet records a pageview per page load, capturing path, referrer, device/browser type against the correct site; events with an unknown site key are rejected and not stored. Fire custom events: small JS API fires named custom events with optional non-personal properties, recorded against the site; a call with a missing/empty event name is rejected and not stored. Capture referrers and devices: each pageview records referring source and derives device category/browser without storing the full raw user-agent as personal data. Count unique visitors privately: unique visitors counted via a daily-rotating salted hash of IP + user-agent + site key; only the hash is stored, no raw IP kept; repeat same-day visits count once; rotating salt prevents cross-day linking.

### REQ-FEAT-004 · approved · source: requirements:functional:aggregation-retention

Covers rolling raw events into daily/hourly aggregates for fast reporting and retaining aggregated analytics for about 24 months before roll-off.

Roll events into aggregates: raw events rolled into daily and hourly totals (e.g. pageviews, unique visitors) per site; dashboard charts read from these aggregates; later aggregation runs update them with newly arrived events. Keep data for about 24 months: aggregated analytics remain viewable for ranges within roughly the last 24 months; when retention roll-off runs, data older than the window is removed and no longer returned by dashboard queries.

### REQ-FEAT-005 · approved · source: requirements:functional:dashboard-charts

Covers core dashboard charts (visitors, pageviews, top pages, referrers, devices), date-range selection, and responsive layout.

Visitors and pageviews charts: shows traffic trend for selected site/date range; empty/zero state when no events, not an error. Top pages, referrers and devices: breakdowns of most-visited pages, top referring sources, and device/browser groupings for the selected range; long breakdowns paginate with a bounded number of rows per page. Choose the date range: presets (today, last 7/30 days) or custom start/end date; all charts and breakdowns update accordingly; a custom range with end before start is refused with a validation message. View on any screen size: responsive layout reflows on narrow mobile-width screens without horizontal scrolling or overlap.

### REQ-FEAT-006 · approved · source: requirements:functional:real-time-view

Covers the live current-visitor count and the live incoming event feed for the selected site.

Live current-visitor count: shows active visitor count based on recent activity, updating without page reload; shows zero (not an error) when there is no recent activity. Live event feed: shows incoming pageviews and custom events shortly after they occur, with page path or event name; switching the selected site updates the feed to that site's events only.

### REQ-FEAT-007 · approved · source: requirements:functional:documentation-site

Covers the public, searchable docs site: platform install guides, custom events/goals explanation, and the privacy model explanation.

Browse and search the docs: public docs readable without an account; searching a term (e.g. an install platform name) returns matching pages. Platform install guides: step-by-step guides for plain HTML, WordPress, React/SPA and Google Tag Manager, each showing how to add the snippet with the owner's site key; example snippets show the site key as a placeholder such as <your-site-key>, never a real-looking key. Custom events and goals guide: explains calling the JS API to fire a named custom event and using events as goals/conversions. Privacy model explanation: explains no cookies, no personal data or raw IPs stored, unique visitors via daily-rotating salted hash, and why this is intended to be broadly GDPR/ePrivacy- and CCPA-friendly without a consent banner.

### NFR-001 · approved · source: requirements:nfr:NFR-001

[security] Passwords are stored only as a hash; plain-text password is never saved or shown back to the user.

Account passwords are stored only as a hash and the plain-text password is never persisted or displayed.

### NFR-002 · approved · source: requirements:nfr:NFR-002

[security] Sessions expire after inactivity and end immediately on sign-out, password reset, or account deactivation.

Signed-in sessions expire after a period of inactivity. Signing out, completing a password reset, or deactivating an account ends any existing session immediately so the dashboard cannot be used without signing in again.

### NFR-003 · approved · source: requirements:nfr:NFR-003

[security] Email verification and password-reset links are unique, time-limited and single-use.

Verification and reset links stop working once used or expired.

### NFR-004 · approved · source: requirements:nfr:NFR-004

[security] Failed sign-in shows a generic message that does not reveal whether the email belongs to an existing account.

A failed sign-in does not disclose account existence, preventing email enumeration via error messages.

### NFR-005 · approved · source: requirements:nfr:NFR-005

[privacy] Each account can view and manage only its own sites, site keys and analytics data.

No account can see or access another account's sites or data.

### NFR-006 · approved · source: requirements:nfr:NFR-006

[privacy] Event capture sets no cookies and stores no personal data: no raw IP, no full raw user-agent -- only a derived device category and browser.

Supports the cookieless, no-PII design across all tracking capture.

### NFR-007 · approved · source: requirements:nfr:NFR-007

[privacy] Daily salt rotation (every 24 hours) prevents linking the same visitor across days.

Unique visitors are identified only by a salted hash; the salt rotates every 24 hours so the same visitor produces different hashes on different days. Target: salt rotates every 24 hours.

### NFR-008 · approved · source: requirements:nfr:NFR-008

[compliance] Cookieless, no-PII design is intended to remain broadly GDPR/ePrivacy- and CCPA-friendly for a global audience without a cookie-consent banner or per-region consent flows.

No regulated-industry requirements are assumed for this release. This is a design intent for a human/legal reviewer to confirm, not a compliance guarantee.

### NFR-009 · approved · source: requirements:nfr:NFR-009

[performance] Dashboard charts and breakdowns over past date ranges read from pre-computed daily/hourly rollups rather than scanning raw events.

This keeps chart load times fast regardless of raw event volume.

### NFR-010 · approved · source: requirements:nfr:NFR-010

[performance] Real-time view updates live from recent activity shortly after events occur, without the user reloading the page.

Applies to both the current-visitor count and the live event feed.

### NFR-011 · approved · source: requirements:nfr:NFR-011

[performance] Tracking endpoint acknowledges incoming pings quickly so the snippet does not noticeably slow a visitor's page load.

Heavier processing (aggregation, etc.) is handled in the background via the queue, keeping the collector endpoint fast.

### NFR-012 · approved · source: requirements:nfr:NFR-012

[availability] The tracking collector is intended to stay reachable worldwide so visitor events are captured rather than lost.

Global reachability is a design goal for the always-on collector endpoint.

### NFR-013 · approved · source: requirements:nfr:NFR-013

[scalability] (Accepted risk) Load/throughput testing of the event-capture endpoint is out of scope this release.

Design target is low-millions of events per month across all sites; this volume has not been load-tested. Target: low-millions of events per month across all sites.

### NFR-014 · approved · source: requirements:nfr:NFR-014

[usability] Charts and the real-time view show an empty or zero state rather than an error when there's no data or no recent activity.

Applies when a selected site has no data for the chosen date range or no recent activity.

### NFR-015 · approved · source: requirements:nfr:NFR-015

[usability] Public documentation search returns matching pages quickly and tolerates minor spelling mistakes.

Backed by Meilisearch for instant, typo-tolerant search over docs content.

### NFR-016 · approved · source: requirements:nfr:NFR-016

[compatibility] The tracking snippet is plain JavaScript installable across common platforms, with documented install guides for HTML, WordPress, React/SPA and Google Tag Manager.

Compatibility is achieved via a plain-JS snippet rather than platform-specific code, paired with per-platform install documentation.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-23

**Capabilities in scope:** Website registration with a unique per-site key, JavaScript tracking snippet installation, Cookieless, no-PII event capture (pageviews and custom events), Unique visitor counting without cookies, Core charts: visitors, pageviews, top pages, referrers, devices, Selectable date ranges on charts, Switching between a user's multiple sites, Live real-time view of current visitors and incoming events, Raw-event aggregation into daily/hourly rollups for fast reporting, Account sign-up with email verification and password reset, Install and privacy docs (HTML, WordPress, React/SPA, GTM), Unique visitors via a daily-rotating salted hash, with no raw IP stored, Custom events fired through a small JavaScript API keyed to each site, Single-owner accounts with no team or multi-user roles

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The heart of this product is a lightweight, very high-traffic endpoint that accepts tracking pings from every visitor to every customer site, plus a dashboard API and scheduled report jobs. FastAPI is built for exactly this kind of small, fast JSON endpoint and handles many concurrent requests efficiently, which matters when millions of events a month funnel through one collector. Its Python base also makes the daily salted-hash logic and the raw-to-aggregate roll-ups straightforward to write and maintain. |
| cloud | AWS | You're serving a global audience with a tracking endpoint that must stay fast and always-on worldwide, 24-month data retention, and scheduled jobs. AWS gives you managed PostgreSQL, object storage, a global content network for the tiny tracking script, and room to scale the collector independently of the dashboard — all under one account you can grow into. It's also the supported option here. |
| database | PostgreSQL | Your data is event records rolled into daily/hourly aggregates, retained ~24 months, read mostly from the aggregates for charts. PostgreSQL stores both the raw events and the aggregate tables in one place, enforces each account's ownership of its sites cleanly, and handles the date-range queries your charts need. At low-millions of events a month it comfortably covers you, and it's the available option closest to the 'time-series store' your team assumed. |
| frontend | React | Your product is really two web surfaces — a responsive analytics dashboard where owners switch between sites and watch live visitor counts tick in, and a public docs site. React handles the interactive dashboard well: live-updating real-time view, date-range charts, and goal setup all benefit from a component model that updates parts of the screen without reloads. It's also the only option offered here, and it matches the React/SPA audience you already plan to document a snippet for. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Account Sign-up & Authentication

Single-owner accounts for website owners. Account holders sign up and sign in with email and password, verify their email, and can reset a forgotten password. Each account owns its own sites and data.

Assumption (from confirmed understanding): accounts are single-owner in this release — there are no team members, invitations, or multi-user roles.

Assumption (deferred): the product is intended to be offered as subscription SaaS with event/site-based tiers, a free tier, and Stripe billing, but billing/subscription management is not part of the Lightweight MVP capability set and is deferred to a later version.

Security is stated as checkable outcomes: passwords are stored hashed (never in plain text), sessions expire after a period of inactivity, and signing out or deactivating an account ends the session. Mechanism is left to engineering.

### US-001: Sign up for an account

**Priority:** critical

> As a website owner, I want to create an account with my email address and a password, so that I can start tracking my websites from one place.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the sign-up page and have no existing account | I enter a valid email address and a password of <my-chosen-password> that meets the stated strength rules and submit | an account is created in an unverified state and I am told to check my email to verify it |
| AC-002 | I am on the sign-up page | I enter an email address that already belongs to an account | the account is not duplicated and I am shown a message that the email is already registered |
| AC-003 | a new account has been created | the password is stored | it is stored only as a hash and the plain-text password is never persisted or displayed |
| AC-004 | I am on the sign-up page | I submit a password that does not meet the stated strength rules | the account is not created and I am shown which rule failed |

### US-002: Verify my email address

**Priority:** high

> As a newly registered website owner, I want to confirm my email address via a verification link, so that my account is activated and trusted.

| ID | Given | When | Then |
|---|---|---|---|
| AC-005 | I have just signed up and an account is unverified | the sign-up completes | a verification email containing a unique, time-limited link is sent to my email address |
| AC-006 | I have received the verification email | I open the verification link before it expires | my account becomes verified and I can sign in |
| AC-007 | I have a verification link that has expired or already been used | I open it | I am told it is no longer valid and I can request a new verification email |

### US-003: Reset a forgotten password

**Priority:** high

> As a website owner who cannot remember my password, I want to reset my password from my email, so that I can regain access to my account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am on the password-reset page | I enter the email of an existing account and submit | a time-limited reset link is sent to that email address |
| AC-009 | I open a valid reset link | I set a new password <my-new-password> that meets the strength rules | my password is updated (stored as a hash) and I can sign in with the new password |
| AC-010 | a password reset has completed successfully | the reset finishes | any existing sessions for that account are ended so the old password can no longer be used to stay signed in |

### US-004: Sign in, sign out and session expiry

**Priority:** critical

> As a registered website owner, I want to sign in and out securely and have idle sessions expire, so that my analytics data stays protected.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | I have a verified account | I sign in with the correct email and password | I am granted access to my dashboard |
| AC-012 | I am signed in | I enter an incorrect password | I am not signed in and I am shown a generic failure message that does not reveal whether the email exists |
| AC-013 | I am signed in and then remain inactive beyond the configured session lifetime | I next try to use the dashboard | my session has expired and I am prompted to sign in again |
| AC-014 | I am signed in | I choose to sign out | my session ends immediately and I must sign in again to access the dashboard |

## EPIC-002: Website Registration & Multi-site Management

Each account can register multiple websites (properties), each identified by a unique per-site key used by the tracking snippet. The dashboard lets the owner switch between their sites and manage the list.

Assumption (from confirmed understanding): a site belongs to exactly one account, and only that account's owner can view its data or key.

### US-005: Register a new website and receive a unique site key

**Priority:** critical

> As a website owner, I want to add a website to my account and get a unique site key, so that I can install tracking on that site.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I am signed in | I add a new website by providing its domain/name | the website is created under my account with a unique site key that differs from every other site key |
| AC-016 | I have just registered a website | I view the site's settings | I can see and copy its unique site key and the ready-to-use tracking snippet containing that key |
| AC-017 | I am signed in | I register a second or further website | it is added alongside my existing sites, each keeping its own distinct site key and data |

### US-006: Switch between my websites

**Priority:** high

> As a website owner with multiple sites, I want to switch the dashboard between my sites, so that I can view analytics for one site at a time.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I have more than one registered website | I open the site selector and choose a site | all dashboard charts and views update to show only that site's data |
| AC-019 | I have selected a particular site | I navigate between dashboard pages | the selected site remains the active context until I change it |
| AC-020 | I am viewing the site selector | it lists my sites | it shows only sites that belong to my account and no other account's sites |

### US-007: View and remove my registered websites

**Priority:** medium

> As a website owner, I want to see a list of my registered sites and remove ones I no longer track, so that I can keep my account tidy.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I am signed in | I open my sites list | I see each registered website with its name/domain and site key |
| AC-022 | I am viewing a website I own | I remove it and confirm | the site stops accepting new tracked events and is no longer shown in my site selector |

## EPIC-003: Tracking Snippet & Cookieless Event Capture

Websites integrate by adding a small JavaScript snippet (script tag) carrying their unique site key. The snippet captures pageviews automatically and exposes a small JS API for firing custom events. Capture is cookieless and stores no personal data.

Assumption (from confirmed understanding): integration is JavaScript-only via a per-site key; custom events are fired through a small JS API.

Out of scope (confirmed): no cookie-consent banner or consent-management flow is built, because the design sets no cookies and stores no personal data.

Assumption: load/throughput testing of the event-capture endpoint is out of scope for this version; the target is low-millions of events per month across all sites.

### US-008: Capture pageviews via the installed snippet

**Priority:** critical

> As a website owner, I want the installed snippet to record pageviews automatically, so that I can see traffic to my site without manual tagging.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | the tracking snippet with my site key is installed on a page | a visitor loads that page | a pageview event is recorded against my site, including the page path, referrer, and device/browser type |
| AC-024 | a snippet is sent with a site key that does not belong to any registered website | it reports an event | the event is rejected and not stored |
| AC-025 | a visitor loads a tracked page | the pageview is captured | no cookie is set and no personal data (such as a raw IP address) is stored |

### US-009: Fire custom events through the JavaScript API

**Priority:** high

> As a website owner, I want a small JavaScript API to fire named custom events from my site, so that I can track interactions beyond pageviews.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | the tracking snippet is installed | my site calls the custom-event API with an event name | a custom event with that name is recorded against my site |
| AC-027 | a custom event is fired with optional non-personal properties | it is recorded | the event name and its properties are stored without any personal data |
| AC-028 | the custom-event API is called with a missing or empty event name | it is processed | the event is rejected and not stored |

### US-010: Capture referrers, devices and browsers without personal data

**Priority:** high

> As a website owner, I want referrer and device/browser information captured with each visit, so that I can understand where traffic comes from and what visitors use.

| ID | Given | When | Then |
|---|---|---|---|
| AC-029 | a visitor arrives from an external link | the pageview is captured | the referring source is recorded |
| AC-030 | a visitor loads a tracked page | the pageview is captured | a device category and browser are derived and stored without storing the full raw user-agent as personal data |

## EPIC-004: Cookieless Unique-Visitor Counting

Unique visitors are counted without cookies and without persistent identifiers.

Assumption (open, from confirmed understanding): unique visitors are counted via a daily-rotating, salted hash of IP + user-agent + site key. The salt rotates every 24 hours and no raw IP address is stored, so a visitor cannot be tracked across days. This approach is an assumption to be validated with engineering and privacy review.

### US-011: Count unique visitors with a daily-rotating salted hash

**Priority:** critical

> As a website owner, I want unique visitors counted without cookies or stored IPs, so that I get visitor counts while staying privacy-first.

| ID | Given | When | Then |
|---|---|---|---|
| AC-031 | two pageviews occur on the same day from the same IP, user-agent and site | unique visitors are counted | they resolve to the same daily hash and count as one unique visitor |
| AC-032 | the visitor identity is computed | an event is stored | only the salted hash is persisted and the raw IP address is never stored |
| AC-033 | the same IP and user-agent visit the same site on two different days | the salt has rotated after 24 hours | the two days produce different hashes so the visitor is not linkable across days |

## EPIC-005: Event Aggregation, Rollups & Retention

Raw events are rolled into daily/hourly aggregates so dashboard charts read from pre-computed aggregates, while recent raw events support the real-time view. Analytics data is retained for about 24 months and then rolled off.

Assumption (from confirmed understanding): the system is built on a cloud provider with a time-series-capable data store; the specific stack is chosen by engineering.

Assumption: load/scale testing is out of scope for this version; the design target is low-millions of events/month across all sites.

### US-012: Roll raw events into daily and hourly aggregates

**Priority:** high

> As a website owner, I want my events summarised into daily and hourly totals, so that the dashboard loads quickly from pre-computed data.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | raw events have been captured for my site | aggregation runs | daily and hourly rollups (such as pageviews and unique visitors) are produced for that site |
| AC-035 | I open a dashboard chart over a past date range | the chart loads | it reads from the aggregates rather than scanning raw events |
| AC-036 | new events arrive after the last rollup | aggregation next runs | the aggregates are updated to include those events |

### US-013: Retain analytics for about 24 months then roll off

**Priority:** medium

> As a website owner, I want my analytics kept for around 24 months and old data removed after that, so that I have useful history without unbounded storage.

| ID | Given | When | Then |
|---|---|---|---|
| AC-037 | aggregated analytics exist that are within about the last 24 months | I select a date range inside that window | the data is available to view |
| AC-038 | analytics data is older than the ~24-month retention window | the retention roll-off runs | that data is removed and is no longer returned by dashboard queries |

## EPIC-006: Dashboard Core Charts & Date Ranges

A responsive dashboard showing core charts for the selected site over a selectable date range: visitors, pageviews, top pages, referrers, and devices/browsers.

Assumption (deferred): the confirmed understanding named goals/conversion tracking and scheduled email summary reports with traffic-spike alerts as headline features, but these are not part of the chosen Lightweight MVP capability set. They are deferred to a later version; this version's dashboard covers core charts and the real-time view only. (The docs site still explains how to fire custom events used for goals.)

### US-014: View visitors and pageviews charts

**Priority:** critical

> As a website owner, I want charts of visitors and pageviews for my selected site, so that I can see my site's traffic trend.

| ID | Given | When | Then |
|---|---|---|---|
| AC-039 | my selected site has recorded events | I open the dashboard | I see a visitors chart and a pageviews chart for that site over the current date range |
| AC-040 | my selected site has no events in the chosen range | I view the charts | the charts show an empty/zero state rather than an error |

### US-015: View top pages, referrers and devices

**Priority:** high

> As a website owner, I want breakdowns of top pages, referrers and devices/browsers, so that I understand what content performs and where visitors come from.

| ID | Given | When | Then |
|---|---|---|---|
| AC-041 | my selected site has recorded pageviews | I view the top pages breakdown | I see the most-visited page paths ranked by pageviews for the selected range |
| AC-042 | my selected site has recorded referrers | I view the referrers breakdown | I see the top referring sources ranked for the selected range |
| AC-043 | my selected site has recorded visits | I view the devices breakdown | I see visits grouped by device category and browser for the selected range |
| AC-044 | a breakdown has many entries | it is displayed | it shows a bounded number of rows per page (for example 20 per page) with a way to see more |

### US-016: Select the chart date range

**Priority:** high

> As a website owner, I want to choose the date range for the dashboard, so that I can analyse different periods.

| ID | Given | When | Then |
|---|---|---|---|
| AC-045 | I am viewing the dashboard | I choose a preset range (such as today, last 7 days, last 30 days) or a custom start and end date | all charts and breakdowns update to that range |
| AC-046 | I choose a custom range with the end date before the start date | I apply it | I am shown a validation message and the range is not applied |

### US-017: Use the dashboard on different screen sizes

**Priority:** medium

> As a website owner, I want the dashboard to be responsive, so that I can view my analytics on desktop or mobile.

| ID | Given | When | Then |
|---|---|---|---|
| AC-047 | I open the dashboard on a narrow (mobile-width) screen | the page renders | charts and controls reflow to fit without horizontal scrolling or overlapping content |

## EPIC-007: Live Real-time View

A live view of current visitors and incoming events for the selected site, powered by recent raw events.

### US-018: See current visitors in real time

**Priority:** high

> As a website owner, I want a live count of visitors currently active on my site, so that I can see activity as it happens.

| ID | Given | When | Then |
|---|---|---|---|
| AC-048 | my selected site is receiving traffic | I open the real-time view | I see a count of currently active visitors based on recent activity |
| AC-049 | activity changes on my site | I keep the real-time view open | the current-visitor count updates without me reloading the page |
| AC-050 | my selected site has no recent activity | I open the real-time view | the count shows zero rather than an error |

### US-019: See incoming events in real time

**Priority:** medium

> As a website owner, I want a live feed of incoming pageviews and custom events, so that I can verify tracking is working and watch live behaviour.

| ID | Given | When | Then |
|---|---|---|---|
| AC-051 | my site is sending events | I view the real-time feed | new pageviews and custom events appear shortly after they occur with their page or event name |
| AC-052 | I am watching the real-time feed | I switch to a different site | the feed updates to show only the newly selected site's incoming events |

## EPIC-008: Public Documentation Site

A public, searchable documentation site (content-driven, not interactive) covering snippet installation across common platforms, firing custom events/goals, and the privacy model.

Assumption (from confirmed understanding): the global audience is served by a cookieless, no-PII design intended to remain broadly GDPR/ePrivacy- and CCPA-friendly without per-region consent flows; no regulated-industry requirements are assumed. The docs explain this privacy posture.

### US-020: Browse and search the docs

**Priority:** high

> As a website owner or prospective user, I want a public, searchable documentation site, so that I can find setup and privacy information without signing in.

| ID | Given | When | Then |
|---|---|---|---|
| AC-053 | I am not signed in | I visit the documentation site | I can read the documentation without an account |
| AC-054 | I am on the documentation site | I search for a term such as an install platform name | I see matching documentation pages in the results |

### US-021: Follow install guides for common platforms

**Priority:** critical

> As a website owner, I want step-by-step install guides for HTML, WordPress, React/SPA and Google Tag Manager, so that I can add the snippet whatever my platform.

| ID | Given | When | Then |
|---|---|---|---|
| AC-055 | I open the installation docs | I choose my platform | I find a guide for plain HTML, WordPress, React/SPA and Google Tag Manager each explaining how to add the snippet with my site key |
| AC-056 | I am viewing an install guide that shows an example snippet | I read the example | the site key is shown as a placeholder such as <your-site-key> rather than a real-looking key |

### US-022: Learn to fire custom events and goals

**Priority:** medium

> As a website owner, I want documentation on using the JavaScript API to fire custom events and goals, so that I can track the interactions that matter to me.

| ID | Given | When | Then |
|---|---|---|---|
| AC-057 | I open the custom events documentation | I read it | it explains how to call the JS API to fire a named custom event and how such events are used as goals/conversions |

### US-023: Understand the privacy model

**Priority:** medium

> As a prospective or current user, I want a clear explanation of the cookieless, no-PII privacy model, so that I can judge whether it fits my compliance needs.

| ID | Given | When | Then |
|---|---|---|---|
| AC-058 | I open the privacy documentation | I read it | it explains that the product uses no cookies, stores no personal data or raw IPs, counts unique visitors via a daily-rotating salted hash, and why it is intended to be broadly GDPR/ePrivacy- and CCPA-friendly without a consent banner |
<!-- sdlc:auto:end epics -->
