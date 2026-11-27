# PADZERO

**On-Chain Intelligence Terminal**

PADZERO is an independently implemented, multi-chain on-chain intelligence platform concept. It focuses on token and pool discovery, market data, public-wallet analytics, explainable risk indicators, watchlists, alerts, and evidence-backed research.

> **Repository status:** documentation baseline / pre-implementation. No production trading system is included.

## Principles
- Clean-room implementation; do not copy GMGN source, proprietary assets, branding, or protected UI expression.
- Public-chain data with source attribution, timestamps, and data-quality metadata.
- Read-only wallet inspection. Never request or store seed phrases or private keys.
- Simulations must be clearly marked and isolated from real on-chain activity.
- Risk indicators are informational, not guarantees or investment advice.
- Provider adapters prevent vendor lock-in.
- Security, privacy, and data provenance are first-class requirements.

## Documentation map
- [Product overview](docs/00-product/overview.md)
- [Requirements](docs/00-product/requirements.md)
- [Competitive research](docs/01-research/competitive-analysis.md)
- [System architecture](docs/02-architecture/system-architecture.md)
- [Data ingestion](docs/03-data/data-ingestion.md)
- [Database design](docs/04-database/database-design.md)
- [API specification](docs/05-api/api-specification.md)
- [Android architecture](docs/06-android/android-architecture.md)
- [Security and privacy](docs/07-security/security-privacy.md)
- [Risk methodology](docs/08-analytics/risk-and-wallet-methodology.md)
- [AI research](docs/09-ai/ai-research.md)
- [Roadmap](docs/10-delivery/roadmap.md)
- [Testing](docs/10-delivery/testing-and-quality.md)
- [Operations](docs/11-operations/observability-and-deployment.md)
- [Engineering rules](AGENTS.md)

## Initial scope
Read-only market intelligence, public-wallet analytics, watchlists, alerts, and clearly labeled paper/simulation tools. Real-money execution, custody, transaction signing, and user-facing token-launch functionality are out of scope for this baseline.

All stack choices, API contracts, targets, and provider assumptions are proposals requiring validation before production use.

## Website (first implementation)

The initial PADZERO web application is built with React, TypeScript, and Vite.

### Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

### Production build

```bash
npm run typecheck
npm run build
npm run preview
```

### Current web modules

- Overview dashboard
- Asset discovery and token snapshot
- Public wallet explorer interface (provider integration pending)
- Browser-session watchlist
- Alert preferences interface (delivery integration pending)
- Research and methodology page
- Responsive desktop, tablet, and mobile layouts

### Important implementation status

This is the first frontend foundation. Market values and chart shapes are illustrative demo data, not live quotes. Wallet lookup, alerts, provider ingestion, authentication, persistence, and backend APIs are not connected yet. Do not use demo values to make financial decisions.

The web client intentionally does not request seed phrases, private keys, transaction signatures, or wallet permissions.
