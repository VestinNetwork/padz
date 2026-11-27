# Testing and Quality

## Test layers
- Unit: domain calculations, normalization, filters.
- Contract: provider adapters and API schemas.
- Integration: database, cache, queue, ingestion.
- End-to-end: discovery and read-only wallet workflows.
- Load: ingestion throughput, API latency, notification fanout.
- Security: authorization, rate limits, injection, dependency scanning.
- Data quality: reconciliation, duplicates, gaps, decimals, timestamp integrity.

## Critical cases
Duplicate and out-of-order events; provider timeout/quota; missing metadata; stale price/liquidity; chain reorganization; incorrect decimals; transfer misclassified as trade; partial wallet history; AI answer without evidence.

## Proposed targets
Cached read API p95 < 500 ms under a defined test profile; no duplicate canonical events after retry; every observation has source and timestamp; missing values remain null; provider outages are visible. These are targets, not achieved results.

## Release gate
Green CI, reviewed migrations, security review, known-issues list, monitoring dashboards, rollback plan, and verified backups.