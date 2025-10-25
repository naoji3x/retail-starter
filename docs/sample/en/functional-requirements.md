# Functional Requirements (FR)
*Last updated: 2025-10-25 (Asia/Tokyo)*

> Tip: Link each FR to a BRD objective (BR-xx) and to test cases (TC-xx).

## 1. Data Requirements / Information Model
### 1.1 Entities & Attributes
- SKU: code, name, price, cost, tax class, ...
- Inventory: location, qty_on_hand, status, ...

### 1.2 Relationships
- ERD reference (link / image)

### 1.3 Data Validation & Quality
- Required fields, formats, ranges, uniqueness
- Import validation rules

## 2. Process Requirements / Use Cases
> Use a consistent template per use case.

### UC-001 Receive Stock
- **Primary actor**: Store staff
- **Preconditions**: PO exists (optional)
- **Main flow**: step 1 → step 2 → …
- **Alternate/Exception flows**: A1, E1 …
- **Postconditions**: inventory updated, variance logged
- **Business rules**: BR-101, BR-102
- **Metrics/Events**: event names, audit entries

### UC-002 Transfer Stock
- ... (same template)

## 3. Interfaces
### 3.1 User Interfaces (UI)
- Screen list & wireframe links
- Field-level behavior (read-only, mandatory, defaults)
- Accessibility (labels, focus, keyboard ops)

### 3.2 Software Interfaces (APIs / Integrations)
- Endpoint list (method, path, auth, rate limits)
- Request/response schemas
- Error codes

### 3.3 Import / Export Interfaces
- CSV layout (columns, types, example rows)
- File naming, encoding, schedule

## 4. Business Rules
- BR-101: Discount cap requires manager approval when …
- BR-102: Allocation priority: Store > Warehouse > EC …

## 5. Users & Access Control (RBAC)
- Roles: Clerk / Inventory Manager / Approver / Admin
- Permissions per role (matrix)
- Approval flows (who can approve what)

## 6. Workflow / State Transitions
- State machine diagrams / tables
- Guards, transitions, timeouts

## 7. Reporting & Analytics
- Report list (purpose, filters, columns, cadence)
- KPI definitions (formula, source, granularity)

## 8. Notifications & Scheduled Jobs
- Trigger conditions, recipients, channels
- Frequency, retry, escalation

## 9. Audit & Traceability
- Events to log (who/when/what/before-after)
- Retention policy, exportability

## 10. Error & Exception Handling
- Retries, fallbacks, user messages
- Offline/queue behavior (if any)

## 11. Configuration & Parameters
- Reorder point, safety stock, thresholds
- Tenant/store-level overrides

## 12. Traceability
| FR ID | BRD Ref | Test Case | Status |
|---|---|---|---|
| FR-001 | BR-001 | TC-001 | Draft |
