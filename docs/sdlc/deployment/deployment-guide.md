# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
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
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->
