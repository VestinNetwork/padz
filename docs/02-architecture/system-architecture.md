# System Architecture

## Proposed baseline
- Android: Kotlin + Jetpack Compose.
- Backend: NestJS modular monolith, with separately runnable ingestion workers from the same codebase if required.
- Primary store: PostgreSQL.
- Cache and ephemeral coordination: Redis.
- Local development: Docker Compose.
- External integrations: RPC, indexing, market-data, and security-data providers behind adapters.

These are proposed defaults, not implemented or benchmarked decisions.

## Logical modules
1. Identity and access.
2. Chain registry.
3. Asset and pool catalog.
4. Market observations.
5. Event ingestion and normalization.
6. Wallet activity and holdings.
7. Risk findings.
8. Watchlists and alerts.
9. Research/reporting.
10. Provider health and operations.

## Data flow
Provider/RPC -> adapter -> validation -> canonical event/observation -> persistence -> derived metrics -> API -> Android client.

Keep raw provider payloads only when permitted, useful, and retention-safe. Store provenance and normalization version with derived records.

## Architectural constraints
- Domain modules must not depend directly on provider SDK models.
- Provider-specific behavior stays behind capability-aware interfaces.
- Use asynchronous jobs for backfills and expensive calculations.
- Make writes idempotent.
- Use explicit chain finality/reorganization handling.
- Cache only with documented freshness semantics.
- Avoid microservices until metrics justify extraction.

## Deployment shape
A single backend application, worker process, PostgreSQL, and Redis are sufficient for early development. Production topology must follow measured load, provider terms, recovery objectives, and operational capability.