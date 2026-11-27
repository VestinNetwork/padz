# Security and Privacy

## Threat areas
Credential leakage, malicious token metadata, compromised dependencies, API abuse, provider compromise, cross-user data exposure, replay/duplicate events, and inaccurate risk claims.

## Controls
- Never collect seed phrases or private keys.
- Keep provider secrets on backend secret storage.
- TLS in transit; encryption at rest where supported.
- Least-privilege service and database accounts.
- Input validation, output encoding, rate limits, and abuse monitoring.
- Dependency scanning, secret scanning, and reviewed upgrades.
- Structured logs with redaction and retention limits.
- Access controls and audit events for user data.
- Backups with tested restore procedures.

## Privacy
Collect the minimum required account data. Public wallet addresses may still be sensitive when linked to a user. Define retention, deletion, analytics, and export policies before launch. Avoid unnecessary identity inference.

## External content
Treat token names, descriptions, websites, and provider payloads as untrusted. Escape rendered content and isolate external links.

## Incident readiness
Document severity levels, escalation, containment, evidence preservation, user notification criteria, and post-incident review. Configure a private vulnerability reporting channel before production.