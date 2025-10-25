# MVP Scope — Inventory-First Retail System
*Last updated: 2025-10-25 (Asia/Tokyo)*

## 1. In Scope (This Release)
- **Product & Inventory Master (Basics)**
  - SKU, barcode, variant (color/size), price, cost, tax class
  - Location-level stock visibility (store / warehouse / backroom)
- **Inventory Operations**
  - Receiving (optional PO ref), inter-store transfers, adjustments, returns intake
  - Status handling: sellable / non-sellable (damage, loss)
- **Sales Linkage (Minimal)**
  - Stock allocation/deallocation on sale/cancel; stock return on refund
- **Counting**
  - Cycle count workflow (assign → count → approve variance → post)
- **Pricing (Minimal)**
  - Single regular price; manual markdown with approval & reason code
- **Replenishment (Starter)**
  - Reorder point (ROP) & safety stock; low-stock/stockout alerts
  - Replenishment proposal CSV export (by supplier)
- **Reporting & Audit**
  - Current stock, movement history, receiving variance, loss/damage
  - Audit logs (who/when/what, before/after)
- **I/O**
  - CSV import (products, initial stock); CSV export (stock, movements, proposals, daily sales summary)

## 2. Out of Scope (Next Phases)
- Complex promotions, loyalty programs, member tiers
- Full e-commerce integration, OMS/WMS integration
- Lots/serials/expiry tracking; FEFO/expiration logic
- Automatic PO document generation/approval flows
- Prolonged offline POS; advanced reconciliation across channels
- Multi-currency pricing; store-specific price lists
- Advanced forecasting, EOQ optimization, price elasticity models

## 3. Assumptions
- 1–3 stores and 1 warehouse during MVP
- Online-first operation; short retry queue only
- Current local tax/invoice compliance is sufficient for MVP
- Barcode-first operations at receiving and POS

## 4. Constraints
- Timeboxed MVP: <define target date>
- Budget and team capacity: <add figures/roles>
- Dependency systems: payment gateway, accounting (daily summary only)
- Supported environments: <browsers/OS/hardware>

## 5. Acceptance Criteria (Exit for MVP)
- Same-day recording rate for inventory events **≥ 95%**
- Post-stocktake inventory variance (qty) **≤ 1.0%**
- Uptime during business hours **≥ 99.5%**
- P95 response on key inventory screens **< 1.5s**
- Go-live checklist completed; critical defects (P1) = 0

## 6. Non-Goals (Deliberate Exclusions)
- Advanced analytics dashboards beyond defined KPIs
- Automated replenishment orders to suppliers (documents/workflow)
- Cross-border tax rules and multi-entity consolidation

## 7. Milestones (Guideline)
- **M0**: Agree workflows, KPIs, scope baseline
- **M1**: E2E for receiving/transfers/adjustments/sale linkage + base reports
- **M2**: Cycle count, alerts, replenishment proposal CSV
- **GA**: Production go-live & D+30/60/90 KPI review

## 8. Roles & Responsibilities (RACI – Snapshot)
| Workstream | R | A | C | I |
|---|---|---|---|---|
| Inventory operations (receive/transfer/adjust) | <role> | <role> | <role> | <role> |
| Pricing & markdown approvals | <role> | <role> | <role> | <role> |
| Reporting & KPIs | <role> | <role> | <role> | <role> |
| Data migration (CSV imports) | <role> | <role> | <role> | <role> |

## 9. Dependencies & Interfaces
- User interfaces: POS, inventory mobile/desktop screens
- Software interfaces: CSV import/export; (future) REST APIs for integrations
- Scheduled jobs: alerts, daily sales summary export
