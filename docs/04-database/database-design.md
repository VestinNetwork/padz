# Database Design

## Principles
Use PostgreSQL as the canonical operational store. Prefer normalized identity and provenance, with time-series partitioning introduced only after volume justifies it.

## Proposed entities
- chains(chain_id, name, namespace, finality_policy)
- providers(provider_id, name, capabilities, status)
- tokens(chain_id, address, symbol, name, decimals, metadata_status)
- pools(chain_id, address, protocol, token0, token1)
- chain_events(chain_id, event_id, block_ref, observed_at, ingested_at, provider_id, payload_hash)
- market_observations(chain_id, asset_or_pool, observed_at, price, liquidity, volume, source_id)
- wallet_activity(chain_id, wallet_address, tx_hash, event_index, activity_type, observed_at)
- holder_snapshots(chain_id, token_address, snapshot_at, holder_count, concentration_metrics)
- risk_findings(chain_id, address, finding_type, severity, evidence, method_version, created_at)
- watchlists(user_id, name, created_at)
- watchlist_items(watchlist_id, chain_id, address)
- alert_rules(user_id, rule_json, enabled, created_at)
- alert_deliveries(rule_id, event_id, status, attempted_at)
- research_reports(report_id, subject, generated_at, data_as_of, methodology_version)

## Constraints
Use composite chain-aware keys. Enforce idempotency with unique constraints. Store decimals/large quantities safely; avoid floating-point for exact token quantities. Include source IDs and timestamps for observations. Use migrations for every schema change.

This is a logical starting model; physical indexes, partitioning, and retention require workload measurements.