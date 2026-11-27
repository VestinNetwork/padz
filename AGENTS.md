# AGENTS.md — PADZERO Engineering Rules

## Mission
Build PADZERO as an independently implemented, reliable on-chain intelligence platform. Treat the specifications in /docs as proposed requirements, not proof of implementation.

## Workflow
1. Inspect relevant code and docs before editing.
2. State assumptions and identify missing requirements.
3. Propose the smallest coherent implementation plan.
4. Never invent provider capabilities, API fields, benchmarks, or completed work.
5. Make small, reviewable changes.
6. Add tests and update docs for behavior changes.
7. Run relevant checks and report exact commands and outcomes.
8. Never claim success for commands or integrations that were not run.

## Clean-room / IP
- Use public product behavior only as high-level competitive research.
- Do not copy GMGN source, private APIs, proprietary assets, exact visual compositions, or branding.
- Create original PADZERO code, UI, naming, and assets.
- Do not bypass authentication, rate limits, access controls, or provider terms.

## Data integrity
- Treat provider responses as untrusted.
- Preserve chain, address, block/slot, observed time, ingestion time, provider, and quality status.
- Make ingestion idempotent; handle retries, duplicates, out-of-order data, outages, and reorganizations.
- Missing values are unknown/null, never silently converted to zero.
- Wallet clustering is heuristic; never present it as proof of common ownership.
- Separate observations, heuristics, and model-generated interpretations.

## Security / privacy
- Never request, store, log, or transmit seed phrases or private keys.
- Never embed provider secrets in Android builds.
- Apply least privilege, validation, rate limiting, secure transport, and audit logging.
- Avoid exposing personal data in logs and analytics.
- Default to read-only public-address analysis.

## Product boundaries
- Keep the baseline read-only and research-oriented.
- Label simulations unmistakably.
- Do not implement real-money execution, signing, custody, or token-launch flows in this baseline.
- Do not frame risk scores as guarantees or financial advice.

## Architecture
- Prefer a modular monolith until measured scaling needs justify service extraction.
- Put provider-specific code behind adapters.
- Keep domain logic independent of HTTP controllers and vendor SDKs.
- Use migrations, typed contracts, and versioned APIs.
- Avoid premature Kubernetes and microservice complexity.

## Definition of done
Acceptance criteria met; normal, failure, and boundary tests added; security reviewed; docs updated; no secrets or private data committed; test results reported truthfully.