# Full Production System Architecture

## End-to-End Order Workflow

```mermaid
flowchart TD
    A[Farmer places order] --> B[Warehouse confirms stock]
    B --> C{Stock sufficient?}
    C -- Yes --> D[Dispatch assigned]
    C -- No --> E[Production notified]
    E --> F[Batch produced and QC approved]
    F --> D
    D --> G[Delivery tracking active]
    G --> H[Delivery confirmed]
    H --> I[Invoice settled]
```

## Platform Domains

1. E-commerce: product catalog, cart, ordering, recurring supply
2. ERP: feed formulas, operators, QC, production oversight
3. Inventory: raw material stock, reorder levels, low-stock alerts
4. Livestock: poultry, fish, pig performance and health indicators
5. Fertilizer: manure, compost, fermentation, bagging, sales
6. Logistics: dispatch, driver, GPS, proof of delivery
7. Accounting: revenue, expenses, ledgers, margins
8. Executive dashboard: KPI aggregation for leadership
9. AI services: feed optimization, disease-risk flags, demand forecast

## Data Ownership

- API app owns business logic and access control
- DB package owns schema and migrations
- Web app consumes API contracts and renders operations UI

## Deployment Topology

- Web app on Vercel or Render
- API app on Render or DigitalOcean App Platform
- PostgreSQL managed database
- Object storage for invoices, delivery proofs, and batch reports

## Security and Compliance

- Role-based access per module
- Audit logs for sensitive write operations
- Password hashing and tokenized sessions
- Daily backups and restore drills
- HTTPS-only traffic for public and internal endpoints
