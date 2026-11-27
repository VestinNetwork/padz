# ADR-0002: Provider Abstraction

- Status: Proposed
- Date: 2026-11-28

## Context
Blockchain data vendors differ in coverage, schemas, latency, pricing, limits, and terms.

## Decision
Provider-specific calls live behind adapter interfaces. Domain logic consumes PADZERO canonical models, not vendor SDK models.

## Consequences
Provider replacement becomes feasible, but mapping requires maintenance. Provider-specific features must be represented as explicit capabilities.

## Acceptance
At least one adapter contract test suite and provider health dashboard before production.