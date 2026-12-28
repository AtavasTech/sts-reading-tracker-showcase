# Architecture overview

These diagrams are simplified descriptions of the reviewed implementation, omitting internal configuration, endpoints, credentials and exact policy definitions.

## Logical system
```mermaid
flowchart LR
 A[Administrator] --> UI[React web interface]
 S[Staff] --> UI
 UI --> ID[Managed identity]
 UI --> APP[TanStack server functions]
 ID --> APP
 APP --> CHECK[Validated identity and active role]
 CHECK --> DATA[Scoped data access]
 DATA --> DB[(PostgreSQL)]
 DB --> POLICY[Row-level policies and constraints]
 POLICY --> DB
 DATA --> REP[Monthly aggregation]
 REP --> UI
 REP --> CSV[Authorized CSV export]
```

The application obtains authenticated identity and active roles from trusted backend records. Server functions and database authorization both participate in protecting data. Reports are scoped before aggregation; historical reading sessions remain reportable to authorized administrators.

## Conceptual entity relationships
```mermaid
erDiagram
 ORGANIZATION ||--o{ SITE : contains
 ORGANIZATION ||--o{ PROFILE : contains
 PROFILE ||--o{ ROLE : holds
 ORGANIZATION ||--o{ STUDENT : has
 STUDENT ||--o{ ENROLLMENT : has
 SITE ||--o{ ENROLLMENT : receives
 SITE ||--o{ STAFF_ASSIGNMENT : has
 PROFILE ||--o{ STAFF_ASSIGNMENT : receives
 STUDENT ||--o{ READING_SESSION : logs
 SITE ||--o{ READING_SESSION : hosts
 PROFILE ||--o{ READING_SESSION : records
```

Future audience access (parents and approved supporters) has assignment relationships in the data design but was not enabled for the restricted pilot.

## Reporting flow
```mermaid
flowchart TD
 A[Month and optional site filter] --> B[Server validates caller and filters]
 B --> C[Retrieve scoped sessions in pages]
 C --> D[Aggregate student and site totals]
 D --> E[Show sessions, minutes and distinct students]
 B --> F[Regenerate authorized report for download]
 F --> G[Quote fields and neutralize formula-leading text]
 G --> H[CSV with limited report columns]
```

The diagrams show logical responsibilities, not a deployable architecture blueprint.
