# ADR-0001: Start with a Modular Monolith

- Status: Proposed
- Date: 2026-11-28

## Context
The product is pre-implementation. Early microservices add deployment and operational complexity before workload boundaries are known.

## Decision
Use a NestJS modular monolith with clear domain modules and adapter boundaries. Ingestion workers may run as separate processes from the same codebase when needed.

## Consequences
Positive: faster delivery, shared contracts, simpler local development.
Negative: module boundaries require discipline; independent scaling is limited.

## Revisit when
Measured load, fault isolation, team ownership, or deployment cadence justifies service extraction.