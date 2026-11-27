# API Specification (Proposed)

Base path: /api/v1. All schemas are proposals and must be validated during implementation.

## Conventions
- JSON request/response.
- Explicit chain identifiers and canonical addresses.
- Cursor pagination for large activity lists.
- UTC timestamps in ISO 8601.
- Null for unknown values.
- Consistent error envelope with code, message, request_id, and retryable.

## Candidate endpoints
- GET /chains
- GET /tokens?chain_id=&query=&sort=&cursor=
- GET /tokens/{chain_id}/{address}
- GET /tokens/{chain_id}/{address}/market?interval=&from=&to=
- GET /pools?chain_id=&token_address=
- GET /wallets/{chain_id}/{address}/activity?cursor=
- GET /wallets/{chain_id}/{address}/holdings
- GET /risk/{chain_id}/{address}
- GET /watchlists
- POST /watchlists
- POST /watchlists/{id}/items
- DELETE /watchlists/{id}/items/{item_id}
- POST /alerts
- GET /alerts

## Example observation
{
  "chain_id": "example-chain",
  "address": "0x...",
  "price": null,
  "currency": "USD",
  "source": "provider-id",
  "observed_at": "2026-01-01T00:00:00Z",
  "quality": "unavailable"
}

## API requirements
Validate all inputs; enforce authorization and per-user rate limits; do not expose provider credentials; document freshness and partial coverage; version breaking changes; generate OpenAPI from implementation contracts.