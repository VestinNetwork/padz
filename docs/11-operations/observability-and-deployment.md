# Observability and Deployment

## Environments
Local development: Docker Compose. CI: isolated services. Staging: production-like configuration with synthetic/test data. Production: managed database/cache and controlled deployment.

## Metrics
Provider latency/errors/quota; ingestion lag and throughput; duplicate/rejected events; queue depth/dead letters; database latency/connections; API latency/errors; WebSocket delivery lag; alert delivery success/failure.

## Logs and traces
Structured JSON logs with request/correlation IDs, service name, and severity. Never log secrets or unnecessary personal data. Propagate trace IDs through background jobs where practical.

## Deployment
Infrastructure as code where practical; managed secret storage; backward-compatible migrations; health/readiness probes; gradual rollout and rollback; tested backups; documented incident response.

## Cost controls
Track provider spend, storage, egress, compute, queue volume, and AI inference separately. Configure budgets and alerts before scaling.