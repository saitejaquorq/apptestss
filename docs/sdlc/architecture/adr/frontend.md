<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-24

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because Built as two React 19 SPAs with shadcn/ui on Vite: the dashboard re-renders charts, the site switcher and the live real-time view without full reloads, and the docs site is a static searchable surface. Both read the API base URL from VITE_API_BASE_URL.

## Consequences

Two separate SPA builds and origins to deploy; SEO for docs relies on static build output rather than server rendering, which is acceptable for content pages.
<!-- sdlc:auto:end adr -->