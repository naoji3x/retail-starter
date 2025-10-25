# Non-Functional Requirements (NFR)
*Last updated: 2025-10-25 (Asia/Tokyo)*

## 1. Performance
- Response time: P95 < 1.5s on inventory screens
- Throughput: peak transactions/minute
- Batch windows

## 2. Availability & Resilience
- Uptime target: ≥ 99.5% business hours
- Recovery objectives: RTO/RPO
- Degradation modes, circuit breakers, retries

## 3. Security
- Authentication & authorization (SSO/MFA, RBAC)
- Data protection (at rest/in transit), key management
- Logging, monitoring, alerting
- Compliance (PII, invoices, regional tax laws)

## 4. Scalability
- Initial footprint (1–3 stores, 1 warehouse)
- Horizontal/vertical scaling strategy
- Capacity planning assumptions

## 5. Maintainability & Operability
- Deployment model (CI/CD), IaC references
- Observability (metrics, logs, traces)
- Feature flags, configuration management

## 6. Reliability & Data Integrity
- Transactional guarantees, idempotency
- Consistency model, reconciliation processes

## 7. Localization / Internationalization
- Language, currency, number/date formatting
- Tax display & rounding

## 8. Compliance & Audit
- Retention, data subject requests
- Access reviews, audit evidence

## 9. Backup & DR
- Backup frequency, retention
- DR test cadence

## 10. Environmental & Legal Constraints
- Browser/OS support matrix
- Third-party licenses
