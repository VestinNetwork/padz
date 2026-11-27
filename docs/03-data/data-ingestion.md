# Data Ingestion

## Sources
Potential source categories: blockchain RPC, indexers, market-data APIs, token metadata services, and security-analysis providers. Select vendors only after validating coverage, terms, cost, rate limits, and data rights.

## Adapter contract
Each adapter should expose capabilities, health, quota/latency metadata, and normalized methods. Do not assume all providers support every chain or historical range.

## Pipeline
1. Schedule discovery/backfill or receive supported stream.
2. Fetch with bounded concurrency and retry policy.
3. Validate schema, chain identity, addresses, units, and timestamps.
4. Normalize to canonical models.
5. Deduplicate using stable source/chain event identity.
6. Persist with source and ingestion provenance.
7. Update derived metrics and freshness state.
8. Publish operational metrics and failures.

## Reliability
Handle timeouts, rate limits, provider outages, duplicate and out-of-order events, partial history, and chain reorganizations. Use exponential backoff with jitter and dead-letter handling for repeatedly invalid records.

## Data quality
Track coverage, freshness, completeness, consistency, and confidence. Never substitute zero for missing data. Reconcile sampled results across independent sources when possible.

## Compliance
Respect provider terms, rate limits, retention rules, and redistribution rights. Do not scrape restricted interfaces or bypass controls.