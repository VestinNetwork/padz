# Product Requirements

Priority: P0 = MVP critical; P1 = follow-up; P2 = advanced.

## P0 functional requirements
- Search tokens and pools by supported identifiers and text where provider coverage allows.
- Display token/pool detail with chain identity, contract address, market metrics, source, and last-updated time.
- Show price/liquidity/volume history only when the underlying data is available and its interval is clear.
- Inspect public wallet activity and holdings without connecting a signing wallet.
- Save and remove watchlist entries.
- Configure basic alerts with clear delivery status.
- Display explainable risk findings with evidence, method version, and limitations.
- Expose provider/data freshness state.

## P1
- Wallet activity labels with evidence and confidence.
- Portfolio watch-only dashboard.
- Advanced alert conditions and notification channels.
- Historical comparison and export.
- Cross-chain asset identity where mapping is reliable.

## P2
- Evidence-linked AI research assistant.
- Relationship graph exploration.
- Team workspaces and enterprise data access.

## Non-functional requirements
- Correctness and provenance take precedence over apparent real-time completeness.
- API contracts are versioned and validated.
- Sensitive configuration is stored outside source control.
- Graceful degradation when providers fail.
- Accessibility, localization readiness, and responsive layouts.
- Measurable latency, freshness, availability, and cost objectives.

## Acceptance principles
Every displayed metric must identify its unit, source, observed time, and applicable methodology. Unknown values remain unknown. Heuristic labels disclose confidence and limitations. No feature may require seed phrases or private keys.