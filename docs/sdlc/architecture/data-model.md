# Data Model

<!-- sdlc:auto:start entities -->
### accounts

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| email | citext | False | — | False |
| password_hash | text | False | — | False |
| is_verified | boolean | False | — | False |
| is_active | boolean | False | — | False |
| stripe_customer_id | text | False | — | True |
| created_at | timestamptz | False | — | False |
| deactivated_at | timestamptz | False | — | True |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| account_id | bigint | False | accounts.id | False |
| token_hash | text | False | — | False |
| created_at | timestamptz | False | — | False |
| last_active_at | timestamptz | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |

### email_tokens

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| account_id | bigint | False | accounts.id | False |
| token_hash | text | False | — | False |
| kind | text | False | — | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |
| created_at | timestamptz | False | — | False |

### sites

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| account_id | bigint | False | accounts.id | False |
| name | text | False | — | False |
| domain | text | False | — | True |
| site_key | text | False | — | False |
| is_active | boolean | False | — | False |
| created_at | timestamptz | False | — | False |
| removed_at | timestamptz | False | — | True |

### raw_events

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| site_id | bigint | False | sites.id | False |
| event_type | text | False | — | False |
| event_name | text | False | — | True |
| page_path | text | False | — | True |
| referrer | text | False | — | True |
| device_category | text | False | — | True |
| browser | text | False | — | True |
| visitor_hash | text | False | — | False |
| properties | jsonb | False | — | True |
| occurred_at | timestamptz | False | — | False |

### daily_aggregates

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| site_id | bigint | False | sites.id | False |
| day | date | False | — | False |
| dimension_type | text | False | — | False |
| dimension_value | text | False | — | True |
| pageviews | bigint | False | — | False |
| unique_visitors | bigint | False | — | False |

### hourly_aggregates

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| site_id | bigint | False | sites.id | False |
| hour | timestamptz | False | — | False |
| dimension_type | text | False | — | False |
| dimension_value | text | False | — | True |
| pageviews | bigint | False | — | False |
| unique_visitors | bigint | False | — | False |

### daily_salts

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| day | date | True | — | False |
| salt_value | text | False | — | False |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| accounts | sessions | one-to-many |
| accounts | email_tokens | one-to-many |
| accounts | sites | one-to-many |
| sites | raw_events | one-to-many |
| sites | daily_aggregates | one-to-many |
| sites | hourly_aggregates | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  accounts {
    bigint id PK
    citext email
    text password_hash
    boolean is_verified
    boolean is_active
    text stripe_customer_id
    timestamptz created_at
    timestamptz deactivated_at
  }
  sessions {
    bigint id PK
    bigint account_id FK
    text token_hash
    timestamptz created_at
    timestamptz last_active_at
    timestamptz expires_at
    timestamptz revoked_at
  }
  email_tokens {
    bigint id PK
    bigint account_id FK
    text token_hash
    text kind
    timestamptz expires_at
    timestamptz used_at
    timestamptz created_at
  }
  sites {
    bigint id PK
    bigint account_id FK
    text name
    text domain
    text site_key
    boolean is_active
    timestamptz created_at
    timestamptz removed_at
  }
  raw_events {
    bigint id PK
    bigint site_id FK
    text event_type
    text event_name
    text page_path
    text referrer
    text device_category
    text browser
    text visitor_hash
    jsonb properties
    timestamptz occurred_at
  }
  daily_aggregates {
    bigint id PK
    bigint site_id FK
    date day
    text dimension_type
    text dimension_value
    bigint pageviews
    bigint unique_visitors
  }
  hourly_aggregates {
    bigint id PK
    bigint site_id FK
    timestamptz hour
    text dimension_type
    text dimension_value
    bigint pageviews
    bigint unique_visitors
  }
  daily_salts {
    date day PK
    text salt_value
    timestamptz created_at
  }
  accounts ||--o{ sessions : "one-to-many"
  accounts ||--o{ email_tokens : "one-to-many"
  accounts ||--o{ sites : "one-to-many"
  sites ||--o{ raw_events : "one-to-many"
  sites ||--o{ daily_aggregates : "one-to-many"
  sites ||--o{ hourly_aggregates : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
