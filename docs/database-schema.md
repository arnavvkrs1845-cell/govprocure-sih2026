# GovProcure — Database Schema

## Entity Relationship Diagram

```
Users (1) ──── (0..1) Startups ──── (N) Solutions
  │                     │
  │                     ├──── (N) Applications ──── (0..1) Pilots
  │                     │                                    │
  │                     └────────────────────────────────────┘
  │                                                          │
  ├──── (0..1) Departments ──── (N) Challenges               │
  │              │                                           │
  │              ├───────────────── (N) Pilots ───────────────┘
  │              │                     │
  │              └─── (N) Procurements─┘
  │                        │
  │                        ├──── (N) ProcurementDocs
  │                        ├──── (N) Payments
  │                        └──── (N) AuditLogs
  │
  ├──── (N) Evaluations
  └──── (N) Notifications
```

## Tables Summary

| Table | Description | Key Relations |
|-------|-------------|---------------|
| users | All platform users | 1:1 with startup or department |
| startups | DPIIT-recognized startups | Has many solutions, applications, pilots |
| solutions | Startup product/service listings | Belongs to startup |
| departments | Government departments | Has many challenges, pilots, procurements |
| challenges | Govt requirements/problem statements | Belongs to department, has many applications |
| applications | Startup applies to challenge | Links startup ↔ challenge, may create pilot |
| pilots | Controlled evaluation of startup solution | Has milestones, KPIs, evaluations |
| milestones | Pilot progress checkpoints | Belongs to pilot |
| kpis | Key Performance Indicators for pilots | Belongs to pilot |
| evaluations | Expert scoring of pilots | Links pilot ↔ evaluator |
| procurements | Formal procurement process | Links to pilot, has docs/payments/audit |
| procurement_docs | RFPs, contracts, certificates | Belongs to procurement |
| payments | Milestone-based payments | Belongs to procurement |
| audit_logs | Blockchain-backed audit trail | Belongs to procurement |
| notifications | User notifications | Belongs to user |

## Full Schema

See: `backend/src/database/schema.prisma`
